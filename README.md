# Cab Paint &amp; Assembly Plant — Feasibility

**Status:** 🟡 AMBER — early feasibility / basis-of-design (Rev A0, draft)
**Owner:** Richard Letts · Tandem Engineering Group
**Scope:** Sizing, ROM cost, headcount, site plan and flow simulation for a greenfield
medium-duty truck-cab finishing plant (imported BIW kits → paint → trim → ship).
**Confidential — proprietary to TEG. Not for construction. Not for external distribution without approval.**

---

## What this is

A single-assumption feasibility model rendered as a small static website. One file —
[`docs/model.js`](docs/model.js) — is the **single source of truth**. Every page reads from it,
so changing an assumption in one place moves the whole study. Hostable on GitHub Pages as the
live online presentation; it's the seed for a future floor simulation as the project grows out.

### The ten views (`/docs`)
| Page | Purpose |
|------|---------|
| `index.html` | Overview + live KPIs + scope statement |
| `market.html` | US Class 4–7 market context, OEM/cab-builder landscape, **import-duty scenarios by kit origin (§232)**, capex benchmarks vs. real plants, and the Rev A0 critical-review register (research basis July 2026; citations in [`MARKET-RESEARCH.md`](MARKET-RESEARCH.md)) |
| `whitepaper.html` | Floor area, building ROM cost, headcount by shop (with methodology) |
| `equipment.html` | Line-item process &amp; automation capital by shop (robots, presses, paint, conveyor, test) |
| `cost.html` | Planning-grade **conversion** cost per cab (labor, energy, freight, overhead, amortized capex) + flexibility curve vs. volume; excludes pass-through purchased material |
| `site-selection.html` | Candidate Michigan locations screened against the model's land, logistics, power and labor requirements (planning-grade regional screen) |
| `freight.html` | Inbound kit-routing and outbound cab-mode options (4 each) — transit, cost tier, seasonality, JIT fit; inbound choice drives the location screen and freight cost |
| `site-plan.html` | Scaled schematic block layout + site-area breakdown |
| `simulation.html` | Inbound material quantities + animated takt-paced line flow |
| `vsm.html` | Value-stream map — lead-time ladder, value-added vs. wait time, process-cycle efficiency |

## Baseline result (20,000 cabs/yr, 40/shift, 2 shifts)
- **~433,000 sf** under roof (~10 acres) · ~25–30 acre site
- Facility (building + site + soft) **~$210M**; equipment &amp; automation **~$307M**; **program ~$520M**
- **~370 heads** (≈256 direct / ≈116 indirect)
- Paint is the dominant cost in both the building and the equipment
- **Market context (July 2026 research):** 20k cabs/yr ≈ 10% of the US Class 4–7 market — one mid-tier
  OEM's entire program. Imported kits are §232 MHDV parts: duty **0–54% of kit value by origin**
  (baseline Japan/EU 15% ≈ $900/cab — about equal to the ocean freight). The equipment capex line
  screens **2–4× above real-plant benchmarks** and is flagged RED for Phase-B recalibration.
  Full review register on the [Market page](docs/market.html).

## Scope guardrails (confirm before Rev B)
This sizes a **cab finishing** plant only. It **excludes**:
- A full stamping-fed BIW shop (major panels are imported)
- Any chassis / cab-to-frame marriage / full-truck final line

If the customer wants full trucks assembled on site, add a chassis &amp; final line — a materially
larger building and crew. That fork is the single biggest open question.

---

## Run locally
Static site, no build step. Either:
```bash
# any static server, e.g.
python -m http.server 8080 --directory docs
# then open http://localhost:8080
```
or just open `docs/index.html` in a browser.

## Publish on GitHub Pages
This repo serves Pages from `/docs` on the default branch.
1. Push to GitHub (private repo under `Tandem-Engineering-Group`).
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch.**
3. Branch: `main` · Folder: `/docs` · Save.
4. Live at `https://tandem-engineering-group.github.io/cab-plant-feasibility/`
   (a `.nojekyll` file is included so assets serve as-is).

## Roadmap
- [ ] **Identify the anchor OEM customer** — the Phase-B threshold task (20k/yr presumes one OEM's whole cab program)
- [ ] **CBP binding ruling** on kit classification (part vs. knock-down kit: 0↔25% duty swing) + importer-of-record / 3.75% offset structure
- [ ] Recalibrate the equipment line against integrator budgetary quotes (screens 2–4× high vs. benchmarks)
- [ ] Calibrate area-per-station and $/sf against TEG reference shop drawings
- [ ] Replace work-content assumptions with an OEM cab BOM / time study
- [ ] Integrator budgetary quotes for paint, BIW automation, conveyor
- [ ] Resolve cab-only vs. full-truck scope; add chassis line if needed
- [ ] Harden the flow model (SimPy / FlexSim) with variability + downtime + buffer policy
- [ ] Optional: CesiumJS / 3D floor twin once the layout firms up

## Conventions
Numbered local slot under `C:\0XX`; private under the `Tandem-Engineering-Group` org; one
concern per repo; `CLAUDE.md` charter; **no secrets in repo**; planning-grade outputs are clearly
labeled GREEN/AMBER/RED and "not for construction".
