# CLAUDE.md — Charter

Charter for Claude Code working in this repo. Read before making changes.

## Purpose
Early-feasibility sizing model for a greenfield medium-duty truck-cab **finishing** plant
(imported BIW kits → paint → trim → ship). Deliverable is a small static website that doubles as
the online presentation and the seed of a future floor simulation.

## Status framing
Use GREEN / AMBER / RED in summaries. Current: **AMBER** (Rev A0 draft, planning-grade).
Every output is labeled **"not for construction"** until calibrated against real drawings and quotes.

## Architecture — one rule above all
`docs/model.js` is the **single source of truth**. All numbers (area, cost, equipment, headcount,
logistics, flow) come from `MODEL.compute(inputs)`. Pages must not hard-code derived figures —
read them from the model. Add a new metric? Add it to the model first, then surface it on pages.

## Working conventions
- One concern per repo. This repo is the cab-plant feasibility study, nothing else.
- **No secrets, ever.** No API keys, tenant IDs, client IDs, connection strings, or customer-identifying
  contract data. This is a public-ish artifact (Pages). Keep it generic.
- Static site only — no build step, no framework, no external runtime calls. Vanilla JS + one CSS file.
- Keep it Pages-friendly: relative paths, `.nojekyll` present, serve from `/docs`.
- Accessibility floor: keyboard focus visible, `prefers-reduced-motion` respected (see simulation).
- Money in USD, 2026 basis. State assumptions inline next to the number they drive.

## Phase gates (STOP at each)
1. **A — Basis of design** (current). Sizing, cost, heads, site, flow from stated assumptions. ✅ built
   — **STOP**: review assumptions with Richard before investing further.
2. **B — Calibration.** Replace assumptions with TEG reference drawings + OEM BOM/time study +
   integrator quotes. Resolve cab-only vs. full-truck scope.
   — **STOP**: confirm scope and calibrated rates before detailing.
3. **C — Presentation hardening.** Print/PDF export, customer-facing polish, narrative.
4. **D — Simulation.** Discrete-event model (variability/downtime/buffers); optional 3D twin.

## What NOT to do
- Don't present any figure as final or "for construction".
- Don't add the chassis / full-truck line silently — it's a scope decision, flag it.
- Don't pull live data or add dependencies that break offline / Pages hosting.
- Don't bake customer identity or contract values into the repo.
