# Test results — cucumber-bd (factory run #731, 2026-12-24)

Run locally before publishing; real output, nothing invented.

## Unit tests — `node tests/run-tests.js`

**184/184 passed.** Covers: 8 fact cards / 8 variety & look-alike cards / 8 quiz questions / 9 nutrients / 3 yield levels with EN+বাংলা completeness and Bengali-script checks; variety kinds (4 local, 3 BAMIS-listed hybrids, 1 bitter-gourd look-alike labelled NOT cucumber); unique ids; the honest "no verified BARI Shosha-1" note present; yield levels exactly [10.7, 15, 25] t/ha; planner (100 decimal = 0.404686 ha / 4,046.86 m²; yields 4,330 kg national / 6,070 traditional / 10,117 FRG goal; range [4,330, 10,117]; seed BBS 150 g vs BARC-derived 1,011.72–1,416.4 g, asserted to disagree by >5×; 1-decimal values; zero/negative/huge/NaN/string rejected); sowing helper (2026-02-01 → harvest window 2026-03-18 to 2026-03-28, kharif; October rabi; June/December outside; impossible date 2026-02-30 rejected); nutrition (200 g → 30 kcal, water 190.4 g, potassium 294 mg, fibre 1 g, vitamin C 5.6 mg, vitamin K 32.8 µg; 100 g base values; invalid grams rejected); harvest-log validation (future dates, string/negative kg, long notes rejected), strict import validation (extra keys, future/bad entries rejected), and totals.

## Browser smoke — `node tests/smoke.mjs`

**48/48 passed** in headless Chromium at 1280 px and 390 px: title, 6 tabs, 8 fact cards, শসা visible, no horizontal overflow, variety list/search/empty state, favourite persisted (`cucumber-favs`) + favourites filter, planner (4,330 / 10,117 kg, both seed sources 150 g and 1,011.72 g shown, invalid land rejected), sowing helper (2026-03-18 → 2026-03-28), nutrition calculator (200 g → water 190.4 g, potassium 294 mg), log empty/add/future-date rejection/typed-DELETE erase, 8 quiz questions, বাংলা toggle persisted (`cucumber-lang`), **0 page errors, 0 network requests** at both widths.

Two fixes during development: (1) app — planner/nutrition now reject string inputs explicitly (a unit test caught `"100"` being coerced); (2) test-side — the smoke search term "Patia Giant" correctly matched two cards (the Barsati card mentions it), so the test now searches "Naogaon" for a single match. App search behaviour was correct.
