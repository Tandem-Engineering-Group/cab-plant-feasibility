# Market Research & Rev A0 Critical Review

**Status:** 🟡 AMBER — planning-grade research pass, retrieved **July 2026**. Not for construction.
**Purpose:** Ground the Rev A0 feasibility model in the actual US medium-duty market, the mid-2026
trade regime, and real-world plant benchmarks — and record the critical review of everything built so far.
Distilled findings live on the site's [Market page](docs/market.html); reference data used in computations
lives in `MODEL.MARKET` inside [`docs/model.js`](docs/model.js). This file carries the full citations for
Phase-B verification.

**Method note:** compiled from public web sources; several primary pages (BLS/EIA/ttnews/S&P) blocked
direct fetch, so some figures come via search excerpts of the cited primaries — spot-check before any
customer-facing use. Trade policy has been moving monthly; re-verify all rates at Phase B.

---

## 1. US medium-duty market (Class 4–7)

| Year | US Class 4–7 retail sales | Source |
|---|---|---|
| 2022 | 221,834 | Wards Intelligence via [Transport Topics](https://www.ttnews.com/articles/december-medium-duty-sales) |
| 2023 | 240,525 (+10.8%) | ATD/NADA via [Trucks Parts & Service](https://www.truckpartsandservice.com/trucks-trailers/article/15662725/truck-sales-surpassed-500000-units-in-2023-atd-reports) |
| 2024 | 242,025 (+0.8%) | [NADA ATD Truck Beat](https://www.nada.org/atd/atd-insider/december-2024-truck-beat-new-commercial-truck-sales-down-48-end-2024) |
| 2025 | ~208,200 (−13.9%) | [ATD via Trucks Parts & Service](https://www.truckpartsandservice.com/trucks-trailers/class-7-8/article/15815790/commercial-truck-sales-down-14-in-2025-per-atd-report) |
| 2026 | Recovery expected; no public unit forecast found | [ACT Research forecast blog](https://www.actresearch.net/resources/blog/northamerica-commercialvehicle-forecast-blog) |

- **20,000 cabs/yr ≈ 8–10% of the whole US Class 4–7 market** — one mid-tier OEM's entire program.
  It equals the nameplate capacity of Paccar Ste-Thérèse QC, the only NA plant building all
  Kenworth/Peterbilt medium-duty ([Trucking Info](https://www.truckinginfo.com/85727/paccar-opens-new-canadian-plant)).
- Demand outlook: EPA-2027 NOx rule held at 2027 timeline ([CCJ](https://www.ccjdigital.com/regulations/emissions/article/15771994/epa-rejects-trucking-industry-plea-will-keep-2027-nox-rule-timeline));
  moderate pre-buy expected; GHG Phase 3 under reconsideration. ZEV medium-duty is ~0.33% of new
  registrations and shrinking ([ICCT, Jan 2026](https://theicct.org/publication/r2z-zero-emission-bus-and-truck-market-us-july-september-2025-jan26/)) —
  plan for ICE-dominant mix through 2030.
- Share leaders: Ford ~30%, Freightliner ~21% (2023–24, ATD); Isuzu leads Class 4.
  Full 2024/25 OEM share table is paywalled (Wards/ATD) — **Phase-B gap**.

### Who builds medium-duty cabs today
- **Ford** — in-house (Ohio Assembly, Kentucky Truck). F-650/750 ≈ 13.7k/yr.
- **Freightliner** — in-house, Mount Holly NC, ~19k trucks/yr, ~1,550 employees ([DTNA](https://northamerica.daimlertruck.com/news-stories/2023/daimler-truck-north-america-commemorates-750000th-vehicle-produced-at-mount-holly-truck-manufacturing)).
- **International** — Springfield OH **sold to Roshel; CV-series ends Sept 2026**; MV-series landing spot unconfirmed ([International PR, Mar 2026](https://news.international.com/2026-03-30-International-enters-agreement-to-sell-Springfield,-Ohio-facilities-to-defense-manufacturer-Roshel)).
- **Isuzu** — diesel N-series imported complete; gas/EV **contract-built by Builtmore (Shyft Group), Charlotte MI** since 2011 (>100k units); $280M own plant in SC from 2027 ([Isuzu](https://www.isuzucv.com/en/meet/), [CCJ](https://www.ccjdigital.com/business/article/15767928/isuzu-building-280m-truck-plant-in-south-carolina-creating-700-jobs)).
- **Hino** — in-house, Mineral Wells WV (cab production onshored 2019); merged with Fuso under ARCHION Apr 2026 — NA strategy in flux.
- **Paccar** — in-house Ste-Thérèse; **prior COE generation used imported DAF LF cab kits finished at Mexicali** — direct precedent ([Wikipedia/Kenworth](https://en.wikipedia.org/wiki/Kenworth)).
- **Mack** — Roanoke Valley VA final assembly of **purchased painted cabs** (~3–4k/yr); cab supplier rumored JAC (China) — **unverified, Phase-B check** (import records/teardown).
- **GM Silverado MD** — contract-built by International, **discontinued Sept 2026**.

Contract precedents validating the business model: Builtmore/Shyft (Isuzu), International-for-GM,
Roshel (entering the space with Springfield's 2M sf + paint booth), Fontaine Modification (10 OEM-adjacent
paint/mod centers — a siting pattern reference), Morgan Olson (body-level).
**The Phase-B threshold task is identifying the anchor OEM customer.**

## 2. Trade policy (mid-2026 status) — the controlling constraint

- **Section 232 MHDV** (Proclamation 10984, eff. Nov 1 2025): **25% on Class 3–8 trucks AND parts**;
  HTS 8707 cab bodies are covered parts ([Federal Register](https://www.federalregister.gov/documents/2025/10/22/2025-19639/adjusting-imports-of-medium--and-heavy-duty-vehicles-medium--and-heavy-duty-vehicle-parts-and-buses),
  [CBP MHDV FAQs](https://www.cbp.gov/trade/programs-administration/entry-summary/section-232-additional-faqs-mhdv)).
  Country caps: **Japan/EU 15%, UK 10%** (framework deals); **Korea 15% for autos/parts but MHDV
  extension unverified — carry 15–29%**; China +25% §301 → **~54% total**.
- **USMCA-qualifying MHDV parts enter at 0%** (HTS 9903.74.10) — but the proclamation's
  **knock-down-kit / "equivalent parts compilation" clause** pays full tariff regardless of USMCA and is
  offset-ineligible. Whether a cab-only BIW kit is a "part" or a "compilation" is CBP discretion —
  **0↔25% swing; get a binding ruling** ([White House proclamation](https://www.whitehouse.gov/presidential-actions/2025/10/adjusting-imports-of-medium-and-heavy-duty-vehicles-medium-and-heavy-duty-vehicle-parts-and-buses-into-the-united-states/), [Troutman Pepper](https://www.troutman.com/insights/tariffs-imposed-on-medium-and-heavy-duty-vehicles-parts-and-buses-under-section-232/)).
- **Import-adjustment offset:** US MHDV assemblers earn **3.75% of US-assembled-vehicle value through
  Oct 2030**, usable against parts duty; flows to suppliers since Nov 2025 — importer-of-record structure
  with the OEM customer matters ([BDO](https://www.bdo.com/insights/tax/new-section-232-tariffs-on-trucks-and-buses-take-effect-offset-program-extended-through-2030)). A cab plant alone does not qualify.
- **Non-stacking:** MHDV-232 goods are exempt from steel/aluminum 232 (50%/25% derivative regime,
  Apr 2026 restructure) ([Sheppard Mullin](https://www.globaltradelawblog.com/2025/10/29/not-only-tariffs-on-trucks-trump-administrations-proclamation-amends-the-tariff-landscape-on-automobiles-steel-and-aluminum/)).
  Only kit line-items outside the MHDV annex could take the 50% wholly-steel rate — map the kit BOM by HTS at Phase B.
- **IEEPA reciprocal tariffs struck down** by SCOTUS Feb 20 2026; replacement **§122 10% surcharge
  expires ~July 24 2026** and does not stack on 232 goods anyway ([Skadden](https://www.skadden.com/insights/publications/2026/02/the-supreme-court-ends-ieepa-tariffs)).
  Watch: **new §301 country actions expected H2 2026**.
- **Chicken tax (25%, HTS 8704)** applies to complete trucks, not cabs/parts — it's what the customer's
  US-assembled truck avoids. The Mercedes-Sprinter SKD play (Gaffney SC, 2001–2006) is now explicitly
  closed by the knock-down clause; Ford's Transit Connect sham-seats case cost $365M — CBP polices this space.
- **USMCA rules of origin, heavy trucks:** 64% RVC → **70% July 2027** + 70% NA steel/al + 45% LVC.
  A US-finished cab from an Asian kit likely fails origination and hurts the OEM's RVC math — commercial
  headwind independent of duty ([CRS IF12082](https://www.congress.gov/crs-product/IF12082)).
- **FTZ/drawback:** MHDV goods must enter FTZs in privileged foreign status (no inverted tariff);
  drawback effectively unavailable for US-market cabs — FTZ value is cash-flow deferral only
  ([CBP CSMS #66665333](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/3f93b75)).

**Duty scenarios adopted in the model** (`MODEL.MARKET.duty`, on kit customs value):
USMCA-qualifying 0% (risk 25%) · Japan/EU 15% · Korea 15% (risk 29%) · Mexico/Canada non-qualifying 29% · China 54%.
At the $6,000 default kit value and Japan/EU baseline: **$900/cab duty ≈ the inbound ocean+rail freight itself ($690/cab); $18M/yr at 20k**.

## 3. Capex benchmarks — the model's program is high

| Program | Capex | Capacity/yr | $/unit-yr | Scope |
|---|---|---|---|---|
| **This study (model baseline)** | **$520M** | 20,000 | **~$26,000** | Cab finishing only |
| Isuzu Piedmont SC (2027) | $280M | 50,000 | ~$5,600 | Complete MD truck plant, 1.0M sf ([CCJ](https://www.ccjdigital.com/business/article/15767928/isuzu-building-280m-truck-plant-in-south-carolina-creating-700-jobs)) |
| Hino Mineral Wells WV (2019) | ~$140M | 15,000 | ~$9,300 | MD/HD assembly incl. cab production, retrofit ([Assembly Mag](https://www.assemblymag.com/articles/95197-hino-opens-truck-assembly-plant-in-west-virginia-pledges-to-expand)) |
| Nikola Coolidge AZ (2021) | $600M | 35,000 | ~$17,000 | Greenfield Class 8 BEV/FCEV ([Forbes](https://www.forbes.com/sites/alanohnsman/2020/07/23/nikola-building-600-million-plant-in-arizona-desert-to-get-hydrogen-big-rigs-rolling-by-2023/)) |
| Mercedes Sprinter Charleston SC (2018) | ~$500M | ~40,000 | ~$10–17k | **Full van body + paint + assembly**, 1.8M sf ([MBUSA](https://media.mbusa.com/releases/release-186a588f9437b92c4e76c05fca0123a3-mercedes-benz-vans-opens-new-sprinter-plant-in-north-charleston-amazon-becomes-the-worlds-largest-sprinter-customer)) |
| Scout Motors SC (2027) | $2,000M | 200,000 | ~$10,000 | Greenfield EV body+paint+assembly |
| Mack MD Roanoke VA (2020) | $13M | ~5,000 | ~$1–3k | Trim/final only, purchased painted cabs ([Virginia Business](https://virginiabusiness.com/mack-trucks-plant-in-roanoke-county-to-create-250-jobs/)) |
| Kenworth paint bldg, Chillicothe OH (2023) | $140M | — | — | Class-8 **paint addition alone**, 120k sf ([CCJ](https://www.ccjdigital.com/business/article/14938303/paccar-kenworth-officially-break-ground-on-140m-facility)) |

Paint-shop references: GM Flint $600M · Honda Marysville $210M · Toyota Georgetown $922M (all high-volume);
CAR full-plant rule of thumb ~$15k/unit-yr at 200k/yr ([AAPC 2025](https://americanautomakers.org/sites/default/files/2025%20AAPC%20Economic%20Contribution%20Report_1.pdf)).
A 20k/yr cab-only paint shop plausibly lands **$80–180M installed**.

**Verdicts:** Facility $210M (~$485/sf blended) — AMBER, high-side but defensible given the paint block
(light-mfg all-in $150–300/sf, precision-grade $400–650/sf, C&W/Cumming/Turner 2025).
**Equipment $307M — RED, reads 2–4× above benchmark.** Program $26k per cab-yr vs. $5.6–17k per
*full-truck*-yr observed. Recalibrate with integrator quotes at Phase B — not silently re-baselined.

## 4. Operating-cost input verification (mid-2026)

| Model input | Benchmark found | Verdict |
|---|---|---|
| Labor $45/hr loaded | Non-union MI mfg all-in ~$45–49 (BLS ECEC Jun 2025: non-union mfg $45.42; MI mfg AHE $33.50 × 1.35–1.46 burden). **UAW/OEM scale $65–70/hr** ($40.82–41.17 top rate × 1.6–1.7 union burden) | ✅ Reasonable non-union; **LOW if organized** — carry union sensitivity |
| Ocean $4,000–7,000/FEU Asia | Drewry WCI Jul 2026: Shanghai–NY $7,902, Shanghai–LA $6,349; spring 2026 ~$3,200 WC. Volatile ×2 within 2026 | ✅ Band brackets spot; EC peak just pierced top |
| — Europe origin | Rotterdam–NY $2,000–2,600/FEU | ⚠️ Band HIGH for EU kits |
| Rail+dray port→Midwest | IPI adder ~$1,900–2,500/FEU; dray $300–800/move | ⚠️ Not an explicit model line — add at Phase B |
| Energy $300/cab | Paint = 45–60% of plant energy; ~1,290 kWh/vehicle DOE; ~$115–150 pure energy at OEM scale; low-volume penalty 1.5–2.5× | ✅ Reasonable-conservative (label utilities-inclusive) |
| Outbound $1,200/8-cab, ~300 mi | Flatbed spot $2.95–3.60/mi + securement/accessorials | ✅ Reasonable (flatbed basis) |
| Maintenance 3%/yr equip capex | MC/RAV typical 2–5%, world-class <2.5% | ✅ Mid-band |
| Overhead 3%/yr facility capex | ≈$4.50–7.50/sf vs. IFMA/BOMA $4–10/sf | ✅ In band (keep energy out to avoid double count) |
| 15-yr SL amortization | Convention (MACRS 7–10 yr equip / 39 yr bldg) | ➖ Label as convention |
| Michigan utilities | Industrial electricity 8.7–10.5¢/kWh (MPSC Jun 2026); gas $7–9/Mcf delivered | Reference for Phase B energy build-up |

Key sources: [BLS ECEC Sep 2025](https://www.bls.gov/news.release/archives/ecec_09122025.htm) ·
[Drewry WCI](https://www.drewry.co.uk/supply-chain-advisors/supply-chain-expertise/world-container-index-assessed-by-drewry) ·
[Freightos FBX](https://www.freightos.com/freight-industry-updates/weekly-freight-updates/ocean-rates-steady-as-shippers-brace-for-july-hikes-june-30-2026-update/) ·
[DAT trendlines](https://www.dat.com/trendlines/van/national-rates) · [ACT flatbed](https://www.actresearch.net/resources/data-tracking/flatbed-rates) ·
[UAW contract](https://uaw.org/uaw-members-ratify-historic-contracts-at-ford-gm-and-stellantis/) ·
[MPSC rate book](https://www.michigan.gov/-/media/Project/Websites/mpsc/consumer/electric/rates1.pdf) ·
[Fiix MC/RAV](https://fiixsoftware.com/maintenance-metrics/mcrav/) · [Stellantis paint energy](https://www.stellantis.com/en/news/insights/paint-by-numbers)

## 5. Rev A0 critical-review register

Rendered live on the [Market page](docs/market.html), §E. Summary:

| # | Finding | Severity |
|---|---|---|
| 1 | No anchor customer / demand basis — 20k/yr ≈ 10% of the market | 🔴 RED |
| 2 | Import duty (0–54% by origin) was entirely unmodeled | 🔴 RED (now modeled) |
| 3 | Equipment capex ~2–4× above benchmark | 🔴 RED |
| 4 | Scope inconsistency: "imported kits" vs. on-site stamping + 30-robot weld shop | 🟡 AMBER |
| 5 | 96% utilization with no OEE allowance | 🟡 AMBER |
| 6 | Michigan-only site screen unjustified until the anchor OEM (and its plant) is known | 🟡 AMBER |
| 7 | Labor rate assumes non-union; UAW scale +~45% | 🟡 AMBER |
| 8 | Freight gaps: EU-origin band, rail+dray line, Great Lakes winter reroute | 🟡 AMBER |
| 9 | No cost of capital in conversion cost (disclosed) | 🟡 AMBER |
| 10 | Operating-cost inputs verified in-band | 🟢 GREEN |
| 11 | Facility $/sf defensible | 🟢 GREEN |

## 6. Phase-B verification list (carried from research)

1. Anchor-customer scan: which OEM would outsource 20k cabs/yr (Mack-style purchased-cab programs, post-Springfield International MV, ARCHION NA plans).
2. CBP binding ruling: cab-only BIW kit = "part" vs. "knock-down kit / parts compilation"; Korea MHDV-parts rate; importer-of-record / 3.75% offset structure with the OEM.
3. Kit BOM mapped to HTS line-items (residual steel-232 exposure) + USMCA origination math for the finished cab (2027 70% RVC step-up).
4. Integrator budgetary quotes to recalibrate the equipment line (paint, BIW automation, conveyor) — expect major reduction vs. Rev A0.
5. Paywalled data: Wards/ATD 2024–25 OEM share table; ACT/FTR MD forecasts 2026–2030.
6. Mack MD cab supplier verification; Isuzu Charlotte paint scope (do cabs arrive painted?).
7. Utilization/OEE convention with Richard: design rate vs. 85% planning OEE.
8. Site screen re-run once anchor customer location is known (incl. non-Michigan candidates); Fontaine's OEM-adjacent siting pattern as reference.
9. Door-to-door freight RFP per routing (incl. EU lane and port→Midwest rail+dray as explicit lines; Great Lakes winter contingency cost).
10. Spot-check all search-excerpt figures against primaries (BLS/EIA/ttnews/S&P were fetch-blocked).
