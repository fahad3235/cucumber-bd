# Cucumber BD — শসা

Offline, bilingual (English / বাংলা) field guide to cucumber — শসা (shosha), *Cucumis sativus* — in Bangladesh. Built as MUSE Project Factory run **#731** (2026-12-24, 12:00 slot).

**Live site:** https://fahad3235.github.io/cucumber-bd/
**Repository:** https://github.com/fahad3235/cucumber-bd

## Problem

Cucumber advice for Bangladesh is scattered and sometimes contradictory. Two fruit types (round late-winter Khira vs long year-round Shosha) are easily confused; published sowing windows differ by source (BBS calendar, BAMIS, Banglapedia, extension summaries); and seed-rate sources disagree sharply — the BBS calendar says 150 g/acre while a BARC-derived page says 2.5–3.5 kg/ha. Yield figures also span a wide gap: national average ~10.7 t/ha, traditional-cultivar potential ~15 t/ha, FRG 2024 goal 25 t/ha. This app puts the verified figures in one offline page, labels every card with its source, and keeps disagreeing numbers apart instead of silently averaging or picking one.

## Features

1. **Guide** — 8 source-labelled fact cards: identity and the Khira/Shosha types; BBS production (109k → 111k → 117k tonnes, 2022-23 to 2024-25; ~27k acres and 4,334 kg/acre in 2024-25; Meherpur 8,577.30 t, Mymensingh 8,051 t, Jamalpur 5,132 t leading districts); the yield gap (~10.7 national vs ~15 traditional potential vs 25 t/ha FRG goal vs Banglapedia's older 10–12, each labelled); two seasons with disagreeing windows shown apart; varieties (BAMIS hybrids, Banglapedia local types, BARI PGRC 217 landraces collected / 103 studied, and the honest note that no verified "BARI Shosha-1" release was found); growing (high to medium-high land, pH 6.0–7.0, harvest 45–55 days, trellis/macha, and the seed-rate clash flagged); a pest/disease watch-list (fruit fly first; no pesticide doses); and USDA nutrition (~95% water, 15 kcal/100 g).
2. **Varieties & look-alikes** — 8 searchable/filterable cards (local: Baromasi, Barsati, Patia Giant, Khira type; BAMIS-listed hybrids: Green King F1, Titumir F-1, Bulbul F-1; look-alike: bitter gourd / করলা, clearly labelled NOT cucumber) with favourites persisted in localStorage and an empty state.
3. **Planner** — land in decimal/shatak (1 decimal = 40.4686 m²) plus a labelled yield-level choice (national ~10.7 / traditional potential ~15 / FRG goal 25 t/ha) → estimated harvest kg and the full labelled range; seed estimate showing **both** sources apart (BBS 150 g/acre vs BARC-derived 2.5–3.5 kg/ha) with a warning to check the seed packet / Upazila officer. A sowing-date helper gives the first-harvest window at +45 to +55 days (Banglapedia) with rabi/kharif season notes.
4. **Nutrition** — grams of raw cucumber with peel → 9 scaled nutrients from the USDA per-100 g table (FDC 168409): energy, water, protein, carbohydrate, fibre, potassium, calcium, vitamin C, vitamin K.
5. **Harvest log** — validated localStorage log (real dates, no future dates, kg above 0), totals, delete one, JSON export, strict import validation, typed-DELETE erase. Ships empty.
6. **Quiz** — 8 bilingual questions with explanations and a persisted best score.

EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests, responsive at 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend. `js/core.js` holds data + pure calculators (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/cucumber-bd.git
cd cucumber-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no API keys, no secrets. All data is embedded; the harvest log, favourites, quiz best and language choice live in `localStorage` (keys prefixed `cucumber-`) on the user's device only.

## Testing

```bash
node tests/run-tests.js   # 184 unit checks: data integrity, calculators, validation
node tests/smoke.mjs      # 48 headless-Chromium checks at 1280px + 390px
```

Real results for this build are in [TEST_RESULTS.md](TEST_RESULTS.md).

## Deployment

Static site — GitHub Pages from `main` branch, root folder. Any static host works; the page also runs from `file://`.

## Data sources (web-checked 2026-12-24)

- Banglapedia — cucumber identity (*Cucumis sativus*, Cucurbitaceae, South Asian origin), local types Baromasi/Barsati/Patia giant + foreign F1 hybrids, direct sow Feb–Apr / transplant 15–20-day seedlings, harvest 45–55 days, older yield 10–12 t/ha
- BARI PGRC landrace paper (PMC9409761) — round Khira (late winter) vs long Shosha (year-round); 217 landraces collected, 103 studied; location types Potia giant (Chattogram), Morma (Barishal), Marpha (hill districts), Naogaon khira, Vui sosha (Jashore); traditional-cultivar potential ~15 t/ha
- BBS Yearbook of Agricultural Statistics 2025 — production 109k t (2022-23), 111k t (2023-24), 117k t (2024-25); area ~27k acres and yield 4,334 kg/acre in 2024-25 (~10.7 t/ha calculated); BBS crop calendar sow mid-Sep–mid-Oct, harvest mid-Jan–mid-Jun, seed 150 g/acre
- BBS district table 2024-25 via AgroNews review — Meherpur 8,577.30 t, Mymensingh 8,051 t, Jamalpur 5,132 t; extension season summary (rabi sow Oct–Nov, first picking late Dec–Jan; kharif sow late Jan–Mar); fruit fly as key pest topic; SAU 2019 on lack of high-yielding local varieties
- BAMIS — hybrid list (Daddy 2231 F-1, Titumir F-1, Green King, Sheela, Bermasi, Destiny, Bulbul F-1); Feb–Mar sowing
- BARC Fertilizer Recommendation Guide (FRG) 2024 — yield goal 25 t/ha; names no BARI cucumber variety
- BARC via agriculturelearning — high to medium-high land, soil pH 6.0–7.0 best; BARC-derived seed rate 2.5–3.5 kg/ha (disagrees with BBS calendar — both shown)
- USDA FoodData Central, "Cucumber, raw, with peel" (FDC 168409) — per-100 g nutrition

## Limitations

- Disagreeing figures are shown apart on purpose: sowing windows (BBS/BAMIS/Banglapedia/extension) and seed rates (BBS 150 g/acre vs BARC-derived 2.5–3.5 kg/ha) are not reconciled here — check your seed packet and Upazila agriculture officer. Yield levels are labelled (national average / traditional potential / FRG goal); none is a promise for a specific field.
- No verified "BARI Shosha-1" release was found (only weak social-media mentions; FRG 2024 names no BARI variety), so none is claimed. No verified per-variety yield figures were found for the listed local types or hybrids, so none are shown.
- No live prices, no pesticide recommendations or doses, no medical advice or disease-cure claims; nutrition values are USDA nutrient contents only.

## Status

Built and tested locally for factory run #731 — see TEST_RESULTS.md for real results. Publication status is recorded in the factory ledger.
