/* =====================================================================
   CAB PAINT & ASSEMBLY PLANT — SINGLE SOURCE OF TRUTH
   Tandem Engineering Group · Industrial Facilities · Rev A0 (draft)

   All sizing, cost, headcount, logistics and flow numbers derive from
   MODEL.compute(inputs). Every page reads from here. Change an assumption
   in ONE place and the whole site moves. Planning-grade only.
   ===================================================================== */
(function (root) {
  "use strict";

  var DAYS = 260;            // working days / yr
  var BASE_JPH = 40 / 7;     // baseline line rate used to scale equipment

  var defaults = {
    vol: 20000,              // cabs / yr
    rate: 40,                // design cabs / shift  (line sized to this, not avg demand)
    shifts: 2,
    net: 7.0,                // net productive hr / shift
    loss: 12,                // line balance loss %
    biwC: 5.0,               // BIW work content  hr/cab
    paintC: 3.0,             // Paint work content hr/cab
    trimC: 8.0,              // Trim/final work content hr/cab
    bufWk: 3.0,              // inbound BIW buffer on hand (weeks)
    kitsPerCtr: 8,           // BIW cab kits per 40' container
    transitWk: 5.0,          // ocean + inland transit (weeks)
    cabsPerTruck: 8,         // finished cabs per outbound carrier
    ctrPerDockDay: 6,        // containers a dock door can turn per day

    // ---- operating-cost assumptions (planning-grade, for cost/build) ----
    wage: 45,                // fully-loaded labor $/hr
    lifeYr: 15,              // capex amortization life (yr, straight-line)
    maintPct: 3.0,           // annual maintenance & spares, % of equipment capex
    ohPct: 3.0,              // annual facility overhead (property/insurance/G&A), % of facility capex
    energyPerCab: 300,       // energy & utilities $/cab (paint-dominated)
    inboundId: "coastal-rail", // selected inbound routing (see FREIGHT)
    outboundId: "otr",       // selected outbound mode (see FREIGHT)

    // ---- market & trade assumptions (planning-grade, see market page) ----
    kitUsd: 6000,            // assumed customs value of one imported BIW kit ($/cab — no OEM BOM yet)
    originId: "japan-eu"     // kit country-of-origin duty scenario (see MARKET.duty)
  };

  // Building construction $/sf (2026 USD, Windsor/Detroit)
  var RATE = { storage:175, receiving:200, stamping:300, biw:300, paint:750, trim:250, support:250 };
  var SITE_DEV = 20e6;       // grading, utilities, roads, parking, stormwater
  var SOFT = 0.18;           // design, PM, permits, contingency

  // ---- Equipment & automation buildup (base $M at BASE_JPH) ----
  // scale: 'fixed' | 'linear' (with JPH) | 'sub' (sublinear 0.55 + 0.45*ratio)
  var EQUIP = {
    stamping: [
      ["Stamping presses",            "3 × 400–800 ton servo @ ~$2.5M installed", 7.5, "sub"],
      ["Blanking & coil feed line",   "1 line",                                    3.0, "fixed"],
      ["Die sets — small parts",      "~40 dies @ ~$125k avg",                     5.0, "fixed"],
      ["Press automation",            "destacker, transfer, tending robots",       2.5, "sub"],
      ["Material handling & scrap",   "coil / blank / scrap conveyance",           2.0, "sub"]
    ],
    biw: [
      ["Weld & handling robots",      "~30 robots @ ~$300k installed (cell+gun+EOAT)", 9.0, "linear"],
      ["Framing / geo fixtures",      "main framer + respot geo",                  9.0, "sub"],
      ["Subassembly fixtures",        "bodyside L/R, underbody, doors, cowl",      7.0, "sub"],
      ["Conveyor & body shuttle",     "EMS / skillet + lift assists",              7.0, "sub"],
      ["Weld utilities & controllers","timers, tip dress, dress packages",         4.0, "linear"],
      ["Manual weld / MIG stations",  "fixtures + guns",                           3.0, "linear"],
      ["Material handling & dunnage", "lineside racks (AGV optional)",             3.0, "sub"],
      ["Integration, install, PM, spares","~18% of BIW equipment",                 7.7, "sub"]
    ],
    paint: [
      ["Pretreatment / e-coat system","PT stages, ecoat tank, UF, rectifiers",     30,  "sub"],
      ["Paint conveyor (dip + skid)", "dip carrier + body skids / P&F",            14,  "sub"],
      ["Ovens",                       "ecoat, primer, base/clear cure",            16,  "sub"],
      ["Spray booths + flash",        "sealer/PVC, primer, base, clear",           22,  "sub"],
      ["Application robots & bells",  "~24 robots @ ~$350k installed",             9,   "linear"],
      ["Sealer / PVC robots & pumps", "underbody + seam",                          6,   "linear"],
      ["Color change, mix room, kitchen","dosing, circulation",                    10,  "sub"],
      ["Air supply houses (ASU/AHU)", "conditioned makeup air",                    14,  "sub"],
      ["Regenerative thermal oxidizer","VOC abatement + stacks",                   9,   "sub"],
      ["Sludge / wastewater / scrubbers","detack, WWT",                            6,   "sub"],
      ["Special-hazard fire & controls","booth suppression, PLC",                  6,   "sub"],
      ["Integration, install, PM, spares","~15% of paint equipment",              23,  "sub"]
    ],
    trim: [
      ["Conveyor (overhead + floor)", "carriers, lift / tilt",                     10,  "sub"],
      ["DC torque tools & error-proofing","nutrunners, poka-yoke",                 4,   "linear"],
      ["Glazing dispense / robots",   "windshield / backlight urethane",           3,   "linear"],
      ["Door line equipment",         "off-line door build",                       3,   "sub"],
      ["End-of-line test",            "electrical EOL, water/leak, lamp aim",      6,   "sub"],
      ["Cockpit / IP subassembly",    "decking assist arms",                       3,   "sub"],
      ["Sequencing / ASRS",           "kitting for purchased parts",               3,   "sub"],
      ["Ship prep / cab-set",         "rack load (cab-only scope)",                2,   "sub"],
      ["Integration, install, PM, spares","~15%",                                  5,   "sub"]
    ],
    plant: [
      ["Controls platform & Andon/MES","PLC/SCADA, line monitoring",              10,  "sub"],
      ["IT / OT network & cybersecurity","compute, segmentation",                 6,   "fixed"],
      ["Compressed air, chillers, dust","central utilities",                      8,   "sub"],
      ["Facilities equipment",        "cranes, dock levelers, fleet charging",     5,   "sub"],
      ["Commissioning, training, spares","plant-wide",                            4,   "sub"]
    ]
  };
  var EQUIP_LABEL = { stamping:"Stamping", biw:"BIW weld & respot", paint:"Paint process",
                      trim:"Trim & final", plant:"Plant-wide" };

  // ---- Freight strategy options (planning-grade assumptions) ----
  // Inbound = how imported BIW kits reach Michigan; fit{} scores each candidate
  // site 1-5 for that routing (keys match site-selection candidate ids).
  // Outbound = how finished cabs ship to the OEM line. cost tier 1=$ 2=$$ 3=$$$.
  // perMoveX = cabs per outbound move as a multiple of the truck baseline.
  var FREIGHT = {
    inbound: [
      { id:"coastal-rail", name:"East / Gulf coast port → rail intermodal",
        entry:"Savannah · Norfolk · Houston",
        mode:"Ocean → Class-I rail → Detroit / Chicago ramp → dray",
        transitWk:5.0, cost:2, seasonal:false, usdPerCtr:5500,
        note:"Highest-frequency containerized routing; proximity to a rail ramp drives the dray cost.",
        fit:{ monroe:4, marshall:5, saginaw:4, porthuron:4 } },
      { id:"west-rail", name:"West coast port → rail land-bridge",
        entry:"LA / Long Beach · Prince Rupert",
        mode:"Ocean → transcontinental rail → Midwest ramp → dray",
        transitWk:5.5, cost:3, seasonal:false, usdPerCtr:7000,
        note:"Shorter trans-Pacific ocean leg but a long, costlier rail land-bridge; ramp-served sites win.",
        fit:{ monroe:4, marshall:5, saginaw:4, porthuron:3 } },
      { id:"canada-border", name:"Eastern-Canadian port → cross-border",
        entry:"Montréal · Halifax",
        mode:"Ocean → rail / truck across Windsor–Detroit or Port Huron–Sarnia",
        transitWk:4.5, cost:2, seasonal:false, usdPerCtr:5000,
        note:"Competitive Atlantic transit; favors border-corridor sites and Canadian supply integration.",
        fit:{ monroe:5, marshall:3, saginaw:4, porthuron:5 } },
      { id:"great-lakes", name:"Great Lakes direct marine (St. Lawrence Seaway)",
        entry:"Port of Monroe · Detroit · Cleveland",
        mode:"Ocean → Seaway → Great Lakes port → short dray",
        transitWk:6.0, cost:1, seasonal:true, usdPerCtr:4000,
        note:"Fewest dray miles and lowest line-haul cost, but the Seaway ice-closes ~Jan–Mar and container service is limited — needs a winter contingency.",
        fit:{ monroe:5, marshall:2, saginaw:3, porthuron:4 } }
    ],
    outbound: [
      { id:"otr", name:"Over-the-road truck (cab racks)", mode:"Tractor + cab-rack trailer",
        perMoveX:1, suited:"< 500 mi to the OEM line", cost:2, jit:"Excellent", usdPerMove:1200,
        note:"Baseline. Door-to-door and easy to resequence; scales with carrier capacity." },
      { id:"rail", name:"Rail (specialized multi-cab car)", mode:"Rail car, cabs in protective racks",
        perMoveX:2.5, suited:"> 500 mi, steady volume", cost:1, jit:"Lower", usdPerMove:1800,
        note:"Cheapest per cab over distance; needs a rail spur here and a rail-served OEM dock." },
      { id:"multimodal", name:"Multimodal (rail line-haul + dray)", mode:"Rail to a regional ramp → truck final leg",
        perMoveX:2.5, suited:"400–1,000 mi", cost:2, jit:"Moderate", usdPerMove:2000,
        note:"Balances cost and reach; adds a handling step at the ramp." },
      { id:"dedicated", name:"Dedicated fleet / milk-run", mode:"Dedicated carrier on a fixed loop",
        perMoveX:1, suited:"JIT / in-sequence to one OEM plant", cost:3, jit:"Best", usdPerMove:1600,
        note:"Highest control for sequenced cab delivery; premium cost for guaranteed slots." }
    ]
  };

  // ---- Market & trade reference data (Rev A0 research pass, retrieved 2026-07) ----
  // Sources are named per row for the Phase-B verification list (see MARKET-RESEARCH.md).
  // Static planning-grade snapshots — NOT live data; re-verify before customer use.
  var MARKET = {
    asOf: "July 2026",
    // US Class 4–7 retail sales, units/yr  [year, units, source]
    class47: [
      [2022, 221834, "Wards Intelligence via Transport Topics"],
      [2023, 240525, "ATD/NADA"],
      [2024, 242025, "ATD/NADA"],
      [2025, 208200, "ATD (−13.9% yr/yr; MD downturn)"]
    ],
    class47Ref: 208200,      // latest full year — basis for the market-share KPI

    // Import-duty scenarios for the BIW kit by country of origin (mid-2026 status).
    // §232 MHDV parts (25% base, Nov 2025) controls; HTS 8707 cabs are covered.
    // ratePct = planning rate · riskPct = adverse-case rate carried as the band.
    duty: [
      { id:"usmca",    name:"Mexico / Canada — USMCA-qualifying part", ratePct:0,  riskPct:25,
        note:"0% under HTS 9903.74.10 if the kit genuinely originates AND CBP treats it as a 'part' — the proclamation's knock-down-kit clause makes this a 0↔25% classification risk. Binding ruling required before committing." },
      { id:"japan-eu", name:"Japan / EU", ratePct:15, riskPct:15,
        note:"15% inclusive cap on §232 MHDV parts under the 2025 framework deals. Lowest-risk non-North-American option." },
      { id:"korea",    name:"South Korea", ratePct:15, riskPct:29,
        note:"Korea's Nov 2025 deal cut autos/parts to 15%, but MHDV-parts coverage is unverified — carry 15–29% until counsel confirms." },
      { id:"mx-nonq",  name:"Mexico / Canada — non-qualifying", ratePct:29, riskPct:29,
        note:"4% MFN + 25% §232 MHDV parts when the kit fails USMCA origination." },
      { id:"china",    name:"China", ratePct:54, riskPct:54,
        note:"4% MFN + 25% §232 + 25% §301. Effectively rules out China sourcing." }
    ],

    // Benchmark plant programs (announced $, scope varies — see notes)
    bench: [
      { name:"Isuzu — Piedmont, SC (SOP 2027)",         capexM:280,  capacity:50000,
        scope:"Complete MD truck plant, 1.0M sf, gas/EV + diesel", src:"CCJ / SC Governor, 2025" },
      { name:"Hino — Mineral Wells, WV (2019)",          capexM:140,  capacity:15000,
        scope:"MD/HD assembly incl. cab production (1M sf retrofit)", src:"Assembly Mag / WV MetroNews, 2019" },
      { name:"Paccar — Ste-Thérèse, QC (ref.)",          capexM:null, capacity:20000,
        scope:"All Kenworth/Peterbilt NA medium-duty, 425k sf — same volume as this study", src:"Trucking Info / CCJ" },
      { name:"Mercedes Sprinter — Charleston, SC (2018)",capexM:500,  capacity:40000,
        scope:"Full van body + paint + assembly, 1.8M sf (2015–18 $)", src:"MBUSA, 2018" },
      { name:"Nikola — Coolidge, AZ (2021)",             capexM:600,  capacity:35000,
        scope:"Greenfield Class 8 BEV/FCEV, 1.0M sf, both phases", src:"Forbes, 2020" },
      { name:"Mack MD — Roanoke Valley, VA (2020)",      capexM:13,   capacity:5000,
        scope:"Trim/final assembly only — purchased painted cabs, leased bldg", src:"Virginia Business, 2020" },
      { name:"Kenworth paint bldg — Chillicothe, OH (2023)", capexM:140, capacity:null,
        scope:"Class 8 paint addition alone (+50% paint capacity, 120k sf)", src:"CCJ / FreightWaves" },
      { name:"Scout Motors — Blythewood, SC (SOP 2027)", capexM:2000, capacity:200000,
        scope:"Greenfield EV body + paint + assembly (excl. supplier park)", src:"Scout / SC, 2023" }
    ]
  };

  function factor(scale, jph) {
    var r = jph / BASE_JPH;
    if (scale === "fixed")  return 1;
    if (scale === "linear") return r;
    return 0.55 + 0.45 * r;            // sublinear
  }

  function compute(inp) {
    var d = Object.assign({}, defaults, inp || {});
    var daily = d.vol / DAYS;
    var jph = d.rate / d.net;
    var taktHr = 1 / jph, taktMin = 60 / jph;
    var cap = d.rate * d.shifts * DAYS, util = d.vol / cap * 100;
    var loss = d.loss / 100;

    // ---- direct heads / shift ----
    var dir = function (c) { return Math.ceil((c / taktHr) * (1 + loss)); };
    var biwDir = dir(d.biwC), paintDir = dir(d.paintC), trimDir = dir(d.trimC);
    var stampDir = 6, logDir = 18;

    // ---- stations ----
    var biwStn  = Math.ceil((d.biwC  / taktHr) / 1.4);
    var trimStn = Math.ceil((d.trimC / taktHr) / 1.3);

    // ---- area (sf) ----
    var aStor   = d.bufWk * daily * 5 * 38 * 1.5;
    var aRecv   = 18000;
    var aStamp  = 24000 + 1000 * jph;
    var aBiw    = biwStn * 1800 + 26000;
    var aPaint  = 60000 + 7500 * jph;
    var aTrim   = trimStn * 1800 + 28000;
    var prodSum = aStor + aRecv + aStamp + aBiw + aPaint + aTrim;
    var aSupport = Math.max(60000, 0.16 * prodSum);
    var totalArea = prodSum + aSupport;

    var area = {
      storage:aStor, receiving:aRecv, stamping:aStamp, biw:aBiw,
      paint:aPaint, trim:aTrim, support:aSupport, total:totalArea,
      inbound:aStor + aRecv, acres: totalArea / 43560
    };

    // ---- building cost ----
    var bc = {
      storage:aStor*RATE.storage, receiving:aRecv*RATE.receiving, stamping:aStamp*RATE.stamping,
      biw:aBiw*RATE.biw, paint:aPaint*RATE.paint, trim:aTrim*RATE.trim, support:aSupport*RATE.support
    };
    var building = Object.keys(bc).reduce(function (s, k){ return s + bc[k]; }, 0);
    var soft = SOFT * (building + SITE_DEV);
    var facility = building + SITE_DEV + soft;

    // ---- equipment ----
    var equip = {}, equipSub = {}, equipTotal = 0;
    Object.keys(EQUIP).forEach(function (k) {
      var rows = EQUIP[k].map(function (it) {
        var cost = it[2] * factor(it[3], jph);
        return { name:it[0], note:it[1], cost:cost, scale:it[3] };
      });
      var sub = rows.reduce(function (s, r){ return s + r.cost; }, 0);
      equip[k] = rows; equipSub[k] = sub; equipTotal += sub;
    });
    var program = facility + equipTotal * 1e6;

    // ---- headcount ----
    var heads = [
      { n:"Stamping (direct)", ps:stampDir, sh:d.shifts, direct:true },
      { n:"BIW (direct)", ps:biwDir, sh:d.shifts, direct:true },
      { n:"Paint (direct)", ps:paintDir, sh:d.shifts, direct:true },
      { n:"Trim / final (direct)", ps:trimDir, sh:d.shifts, direct:true },
      { n:"In-shop logistics / line feed", ps:logDir, sh:d.shifts, direct:true },
      { n:"Skilled trades / maintenance", ps:12, sh:d.shifts },
      { n:"Quality", ps:10, sh:d.shifts },
      { n:"Supervision / team leads", ps:14, sh:d.shifts },
      { n:"Mfg & process engineering", ps:10, sh:1, day:true },
      { n:"Materials / receiving planning", ps:12, sh:1, day:true },
      { n:"Plant mgmt · EHS · HR · finance · IT", ps:16, sh:1, day:true },
      { n:"Facilities / maintenance planning", ps:6, sh:1, day:true }
    ];
    var hcTotal = 0, hcDirect = 0;
    heads.forEach(function (h){ h.total = h.ps * h.sh; hcTotal += h.total; if (h.direct) hcDirect += h.total; });

    // ---- inbound / outbound logistics ----
    var inCtrDay   = daily / d.kitsPerCtr;
    var inDocks    = Math.max(2, Math.ceil(inCtrDay / d.ctrPerDockDay) + 1);
    var kitsOnHand = d.bufWk * 5 * daily;
    var ctrOnHand  = kitsOnHand / d.kitsPerCtr;
    var kitsTransit= d.transitWk * 5 * daily;
    var outTruckDay= daily / d.cabsPerTruck;
    var log = {
      daily:daily, inCtrDay:inCtrDay, inDocks:inDocks, kitsOnHand:kitsOnHand,
      ctrOnHand:ctrOnHand, kitsTransit:kitsTransit, outTruckDay:outTruckDay,
      bufferDays: d.bufWk * 5
    };

    // ---- site (acres) — single source for site-plan + site-selection ----
    var depthFt   = 420;                                         // building bay depth
    var widthFt   = totalArea / depthFt;
    var acBldg    = area.acres;
    var acInYard  = Math.max(1.5, (ctrOnHand * 700) / 43560);    // container yard + drayage court
    var acOutYard = Math.max(0.8, (daily * 0.5 * 350) / 43560);  // finished-cab carrier staging
    var stalls    = Math.round(Math.max(120, hcDirect / d.shifts + (hcTotal - hcDirect) + 40));
    var acPark    = (stalls * 350) / 43560;
    var acStorm   = Math.max(1.5, acBldg * 0.18);                // detention placeholder
    var acExp     = acBldg * 0.30;                               // future-bay reserve
    var acSite    = acBldg + acInYard + acOutYard + acPark + acStorm + acExp;
    var site = {
      depthFt:depthFt, widthFt:widthFt,
      dims: Math.round(widthFt) + " × " + depthFt + " ft",
      acBldg:acBldg, inYard:acInYard, outYard:acOutYard,
      stalls:stalls, park:acPark, storm:acStorm, expansion:acExp, total:acSite
    };

    // ---- unit economics — planning-grade CONVERSION cost / cab ----
    // (the cost TEG's plant adds; excludes pass-through purchased material/kit)
    var inb  = FREIGHT.inbound.filter(function (o){ return o.id === d.inboundId; })[0]  || FREIGHT.inbound[0];
    var outb = FREIGHT.outbound.filter(function (o){ return o.id === d.outboundId; })[0] || FREIGHT.outbound[0];
    var cabsPerMove    = outb.perMoveX * d.cabsPerTruck;
    var inboundPerCab  = inb.usdPerCtr / d.kitsPerCtr;
    var outboundPerCab = outb.usdPerMove / cabsPerMove;
    var laborYr = hcTotal * d.wage * 2080;            // fixed once line + shifts are set
    var amortYr = program / d.lifeYr;                 // straight-line capex amortization
    var maintYr = (equipTotal * 1e6) * d.maintPct / 100;
    var ohYr    = facility * d.ohPct / 100;
    var fixedYr = laborYr + amortYr + maintYr + ohYr;
    var varPerCab = d.energyPerCab + inboundPerCab + outboundPerCab;   // scales with volume
    var opYr   = fixedYr + varPerCab * d.vol;
    var perCab = d.vol > 0 ? opYr / d.vol : 0;
    var unit = {
      perCab: perCab,
      fixedPerCab: d.vol > 0 ? fixedYr / d.vol : 0,
      varPerCab: varPerCab,
      fixedYr: fixedYr, opYr: opYr,
      comp: {                                         // $/cab by component
        labor:    d.vol > 0 ? laborYr / d.vol : 0,
        capex:    d.vol > 0 ? amortYr / d.vol : 0,
        maint:    d.vol > 0 ? maintYr / d.vol : 0,
        overhead: d.vol > 0 ? ohYr / d.vol : 0,
        energy:   d.energyPerCab,
        inbound:  inboundPerCab,
        outbound: outboundPerCab
      },
      annual: { labor:laborYr, capex:amortYr, maint:maintYr, overhead:ohYr,
                energy:d.energyPerCab * d.vol,
                freight:(inboundPerCab + outboundPerCab) * d.vol, total:opYr },
      inb:inb, outb:outb, cabsPerMove:cabsPerMove,
      inboundPerCab:inboundPerCab, outboundPerCab:outboundPerCab
    };

    // ---- market share & landed-kit economics (see market page) ----
    // Duty applies to the kit's customs value — pass-through material, so it is
    // OUTSIDE conversion cost, but it is the single largest trade-policy lever
    // on the landed cab and belongs in the feasibility screen.
    var org = MARKET.duty.filter(function (o){ return o.id === d.originId; })[0] || MARKET.duty[1];
    var dutyPerCab     = d.kitUsd * org.ratePct / 100;
    var dutyRiskPerCab = d.kitUsd * org.riskPct / 100;
    var landedKit      = d.kitUsd + dutyPerCab + inboundPerCab;
    var market = {
      org: org, kitUsd: d.kitUsd,
      dutyPerCab: dutyPerCab, dutyRiskPerCab: dutyRiskPerCab,
      dutyYr: dutyPerCab * d.vol,
      landedKit: landedKit,
      landedRisk: d.kitUsd + dutyRiskPerCab + inboundPerCab,
      sharePct: d.vol / MARKET.class47Ref * 100,
      programPerUnit: d.vol > 0 ? program / d.vol : 0   // capex per unit of annual volume
    };

    // ---- value-stream timing (for the VSM) ----
    var workDayHr  = d.net * d.shifts;                // productive hr / day
    var bufDays    = d.bufWk * 5;                     // inbound buffer (working days)
    var fgDays     = 1;                               // finished-cab staging
    var wipDays    = (biwStn * taktMin + 240 + trimStn * taktMin) / 60 / workDayHr;
    var leadDays   = bufDays + wipDays + fgDays;
    var vaHr       = d.biwC + d.paintC + d.trimC;     // touch / value-added time
    var vsm = {
      workDayHr: workDayHr, taktMin: taktMin,
      stages: [
        { id:"recv",  name:"Receive & store", kind:"inv",  days:bufDays, ct:null,    stn:null,    va:0 },
        { id:"biw",   name:"BIW cab build",   kind:"proc", days:(biwStn*taktMin)/60/workDayHr, ct:taktMin, stn:biwStn, va:d.biwC },
        { id:"paint", name:"Paint",           kind:"proc", days:240/60/workDayHr,     ct:taktMin, stn:null,    va:d.paintC, dwellMin:240 },
        { id:"trim",  name:"Trim & final",    kind:"proc", days:(trimStn*taktMin)/60/workDayHr, ct:taktMin, stn:trimStn, va:d.trimC },
        { id:"ship",  name:"Ship & stage",    kind:"inv",  days:fgDays,  ct:null,    stn:null,    va:0 }
      ],
      bufDays:bufDays, wipDays:wipDays, fgDays:fgDays, leadDays:leadDays,
      vaHr:vaHr, pce: leadDays > 0 ? (vaHr / (leadDays * workDayHr)) * 100 : 0,
      transitDays: d.transitWk * 5
    };

    // ---- flow zones (for the simulation) ----
    var zones = [
      { id:"recv",  name:"Receiving & Storage", kind:"buffer",  detail: Math.round(ctrOnHand) + " ctr on hand" },
      { id:"biw",   name:"BIW Cab Build",        kind:"line",    stations:biwStn,  direct:biwDir },
      { id:"paint", name:"Paint Shop",           kind:"process", dwellMin: 240,    direct:paintDir },
      { id:"trim",  name:"Trim & Final",         kind:"line",    stations:trimStn, direct:trimDir },
      { id:"ship",  name:"Ship & Stage",         kind:"buffer",  detail: outTruckDay.toFixed(1) + " trucks/day" }
    ];

    return {
      d:d, daily:daily, jph:jph, taktMin:taktMin, taktHr:taktHr, cap:cap, util:util,
      biwStn:biwStn, trimStn:trimStn,
      direct:{ stamping:stampDir, biw:biwDir, paint:paintDir, trim:trimDir, logistics:logDir },
      area:area,
      cost:{ byShop:bc, building:building, site:SITE_DEV, soft:soft, facility:facility,
             equipTotal:equipTotal*1e6, program:program },
      equip:equip, equipSub:equipSub, equipLabel:EQUIP_LABEL, equipTotal:equipTotal,
      heads:heads, hcTotal:hcTotal, hcDirect:hcDirect, hcIndirect:hcTotal - hcDirect,
      log:log, site:site, unit:unit, market:market, vsm:vsm, zones:zones
    };
  }

  // helpers
  var fmt  = function (n){ return Math.round(n).toLocaleString("en-US"); };
  var ksf  = function (n){ return (n/1000).toFixed(0); };
  var M    = function (n){ return (n/1e6).toFixed(0); };
  var M1   = function (n){ return (n/1e6).toFixed(1); };

  root.MODEL = { defaults:defaults, compute:compute, DAYS:DAYS, BASE_JPH:BASE_JPH,
                 RATE:RATE, FREIGHT:FREIGHT, MARKET:MARKET, fmt:fmt, ksf:ksf, M:M, M1:M1 };
})(window);
