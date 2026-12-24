"use strict";
/* Cucumber BD core data + calculators. Facts web-checked 2026-12-24; source on every card.
   Disagreeing figures are kept apart and labelled, never averaged. */
const FACTS=[
{id:"identity",en:{t:"Cucumber (শসা, shosha): Cucumis sativus, South Asian native",b:"Cucumber is Cucumis sativus in the Cucurbitaceae (gourd) family, native to South Asia. Bangladesh grows two fruit types: round 'Khira', mainly a late-winter fruit, and long 'Shosha', grown year-round. Knowing which type you are buying seed for matters — shape and season differ.",s:"Banglapedia (identity, family, origin); BARI PGRC landrace paper, PMC9409761 (Khira vs Shosha types)"},bn:{t:"শসা (shosha): Cucumis sativus, দক্ষিণ এশিয়ার native",b:"শসা হলো Cucumis sativus, Cucurbitaceae (লাউ-কুমড়া) পরিবারের ফসল, উৎপত্তি দক্ষিণ এশিয়ায়। বাংলাদেশে দুই ধরনের ফল হয়: গোল ‘খিরা’, মূলত শেষ-শীতের ফল, আর লম্বা ‘শসা’, সারা বছর চাষ হয়। কোন ধরনের বীজ কিনছেন তা জানা জরুরি — আকার ও মৌসুম আলাদা।",s:"বাংলাপিডিয়া (পরিচয়, পরিবার, উৎপত্তি); BARI PGRC ল্যান্ডরেস গবেষণাপত্র, PMC9409761 (খিরা বনাম শসা ধরন)"}},
{id:"production",en:{t:"Production rising: 109k → 111k → 117k tonnes",b:"National cucumber production was about 109 thousand tonnes in 2022-23, 111 thousand tonnes in 2023-24 and 117 thousand tonnes in 2024-25, on about 27 thousand acres in 2024-25 — a yield of 4,334 kg per acre, about 10.7 t/ha calculated from those figures. In the 2024-25 district table Meherpur led with 8,577.30 t, then Mymensingh 8,051 t and Jamalpur 5,132 t.",s:"BBS Yearbook of Agricultural Statistics 2025 (production, area, yield); BBS district table 2024-25 via AgroNews review (Meherpur/Mymensingh/Jamalpur); 10.7 t/ha calculated"},bn:{t:"উৎপাদন বাড়ছে: ১০৯ হাজার → ১১১ হাজার → ১১৭ হাজার টন",b:"জাতীয় শসা উৎপাদন ছিল ২০২২-২৩-এ প্রায় ১০৯ হাজার টন, ২০২৩-২৪-এ ১১১ হাজার টন ও ২০২৪-২৫-এ ১১৭ হাজার টন; ২০২৪-২৫-এ জমি প্রায় ২৭ হাজার একর — ফলন একরপ্রতি ৪,৩৩৪ কেজি, ওই হিসাব থেকে প্রায় ১০.৭ টন/হেক্টর। ২০২৪-২৫ জেলা তালিকায় মেহেরপুর শীর্ষে ৮,৫৭৭.৩০ টন, তারপর ময়মনসিংহ ৮,০৫১ টন ও জামালপুর ৫,১৩২ টন।",s:"BBS Yearbook of Agricultural Statistics 2025 (উৎপাদন, জমি, ফলন); AgroNews পর্যালোচনায় BBS জেলা তালিকা ২০২৪-২৫ (মেহেরপুর/ময়মনসিংহ/জামালপুর); ১০.৭ টন/হেক্টর হিসাব করা"}},
{id:"yield-gap",en:{t:"Yield gap: national ~10.7 vs goal 25 t/ha — kept apart",b:"Three different yield figures, not one average: the national average works out to about 10.7 t/ha (BBS 2024-25, calculated); traditional cultivars have a potential of about 15 t/ha; and the FRG 2024 yield goal is 25 t/ha. Banglapedia's older figure is 10-12 t/ha. The gap between farm average and goal is the opportunity — and the warning not to budget on the goal.",s:"BBS 2025 via calculation (~10.7 t/ha); BARI PGRC paper PMC9409761 (traditional potential ~15 t/ha); BARC Fertilizer Recommendation Guide FRG 2024 (goal 25 t/ha); Banglapedia (older 10-12 t/ha)"},bn:{t:"ফলনের ব্যবধান: জাতীয় ~১০.৭ বনাম লক্ষ্য ২৫ টন/হেক্টর — আলাদা রাখা",b:"তিনটি আলাদা ফলনের হিসাব, একটি গড় নয়: জাতীয় গড় দাঁড়ায় প্রায় ১০.৭ টন/হেক্টর (BBS ২০২৪-২৫, হিসাব করা); ঐতিহ্যবাহী জাতের সম্ভাবনা প্রায় ১৫ টন/হেক্টর; আর FRG ২০২৪-এর ফলন লক্ষ্য ২৫ টন/হেক্টর। বাংলাপিডিয়ার পুরনো হিসাব ১০-১২ টন/হেক্টর। খামারের গড় ও লক্ষ্যের ব্যবধানই সুযোগ — আবার লক্ষ্য ধরে বাজেট না করার সতর্কতাও।",s:"BBS ২০২৫ হিসাব থেকে (~১০.৭ টন/হেক্টর); BARI PGRC গবেষণাপত্র PMC9409761 (ঐতিহ্যবাহী সম্ভাবনা ~১৫ টন/হেক্টর); BARC Fertilizer Recommendation Guide FRG ২০২৪ (লক্ষ্য ২৫ টন/হেক্টর); বাংলাপিডিয়া (পুরনো ১০-১২ টন/হেক্টর)"}},
{id:"seasons",en:{t:"Two seasons, and sources disagree on windows",b:"Cucumber is grown in two seasons, but the published windows differ — shown apart, not merged. BBS crop calendar: sow mid-September to mid-October, harvest mid-January to mid-June. BAMIS lists February-March sowing. Banglapedia says direct-sow February-April, sometimes transplanting 15-20-day seedlings. Extension sources summarise: rabi crop sown October-November with first picking late December-January; kharif sowing late January-March. Check your district's practice before sowing.",s:"BBS crop calendar; BAMIS; Banglapedia; extension sources via AgroNews review — windows differ by source"},bn:{t:"দুই মৌসুম, আর সময় নিয়ে সূত্রে মতভেদ",b:"শসা দুই মৌসুমে হয়, কিন্তু প্রকাশিত সময়সূচি আলাদা — এক করা হয়নি, পাশাপাশি দেখানো হয়েছে। BBS ফসল ক্যালেন্ডার: বপন সেপ্টেম্বরের মাঝামাঝি–অক্টোবরের মাঝামাঝি, তোলা জানুয়ারির মাঝামাঝি–জুনের মাঝামাঝি। BAMIS-এ ফেব্রুয়ারি-মার্চ বপন। বাংলাপিডিয়া বলে সরাসরি বপন ফেব্রুয়ারি-এপ্রিল, কখনো ১৫-২০ দিনের চারা রোপণ। সম্প্রসারণ সূত্রের সারাংশ: রবি ফসল বপন অক্টোবর-নভেম্বর, প্রথম তোলা ডিসেম্বরের শেষ–জানুয়ারি; খরিপ বপন জানুয়ারির শেষ–মার্চ। বপনের আগে নিজ জেলার প্রচলন যাচাই করুন।",s:"BBS ফসল ক্যালেন্ডার; BAMIS; বাংলাপিডিয়া; AgroNews পর্যালোচনায় সম্প্রসারণ সূত্র — সূত্রভেদে সময় আলাদা"}},
{id:"varieties",en:{t:"Varieties: local types, BAMIS hybrids, no verified BARI release",b:"BAMIS lists hybrids Daddy 2231 F-1, Titumir F-1, Green King, Sheela, Bermasi, Destiny and Bulbul F-1. Banglapedia names local types Baromasi, Barsati and Patia giant, plus foreign F1 hybrids. BARI's gene bank collected 217 landraces and studied 103, including location types Potia giant (Chattogram), Morma (Barishal), Marpha (hill districts), Naogaon khira and Vui sosha (Jashore); lack of high-yielding local varieties limits production. Honestly: no verified 'BARI Shosha-1' release was found — only weak social-media mentions, and FRG 2024 names no BARI variety — so this app does not claim one.",s:"BAMIS variety list; Banglapedia; BARI PGRC paper PMC9409761 (217 collected, 103 studied, location types); SAU 2019 via AgroNews (high-yielding local varieties lacking); BARI Shosha-1 check 2026-12-24"},bn:{t:"জাত: স্থানীয় ধরন, BAMIS হাইব্রিড, যাচাইকৃত বারি জাত নেই",b:"BAMIS-এর তালিকায় হাইব্রিড Daddy 2231 F-1, Titumir F-1, Green King, Sheela, Bermasi, Destiny ও Bulbul F-1। বাংলাপিডিয়ায় স্থানীয় ধরন বারোমাসি, বর্ষাতি ও পটিয়া জায়ান্ট, সঙ্গে বিদেশি F1 হাইব্রিড। বারির জিন ব্যাংক ২১৭টি ল্যান্ডরেস সংগ্রহ করে ১০৩টি নিয়ে গবেষণা করেছে — এলাকাভিত্তিক ধরন পটিয়া জায়ান্ট (চট্টগ্রাম), মরমা (বরিশাল), মারফা (পার্বত্য জেলা), নওগাঁ খিরা ও ভুঁই শসা (যশোর); উচ্চফলনশীল স্থানীয় জাতের অভাব উৎপাদন সীমিত রাখে। সৎভাবে: যাচাইকৃত ‘বারি শসা-১’ জাত পাওয়া যায়নি — শুধু দুর্বল সামাজিক-মাধ্যমের উল্লেখ, আর FRG ২০২৪-এ কোনো বারি জাতের নাম নেই — তাই এই অ্যাপ তা দাবি করে না।",s:"BAMIS জাত তালিকা; বাংলাপিডিয়া; BARI PGRC গবেষণাপত্র PMC9409761 (২১৭ সংগৃহীত, ১০৩ গবেষিত, এলাকার ধরন); AgroNews-এ SAU ২০১৯ (উচ্চফলনশীল স্থানীয় জাতের অভাব); বারি শসা-১ যাচাই ২০২৬-১২-২৪"}},
{id:"growing",en:{t:"Growing: high land, pH 6.0-7.0, harvest 45-55 days — seed rates clash",b:"Grow on high to medium-high land; soil pH 6.0-7.0 is best. Harvest begins 45-55 days after sowing, and vines are commonly trained up a trellis or macha. Warning — seed-rate sources disagree sharply: the BBS calendar says 150 g per acre, while a BARC-derived page says 2.5-3.5 kg per hectare (many times more). This app shows both in the planner and picks neither: check your seed packet and ask the Upazila agriculture officer before buying.",s:"BARC via agriculturelearning (land, pH 6.0-7.0); Banglapedia (harvest 45-55 days); common trellis/macha practice; BBS calendar (150 g/acre) vs BARC-derived page (2.5-3.5 kg/ha) — seed rates disagree"},bn:{t:"চাষ: উঁচু জমি, pH ৬.০-৭.০, তোলা ৪৫-৫৫ দিনে — বীজের হারে গরমিল",b:"উঁচু থেকে মাঝারি-উঁচু জমিতে চাষ করুন; মাটির pH ৬.০-৭.০ সবচেয়ে ভালো। বপনের ৪৫-৫৫ দিনে তোলা শুরু হয়, লতা সাধারণত মাচা বা ট্রেলিসে তোলা হয়। সতর্কতা — বীজের হারে সূত্রে বড় গরমিল: BBS ক্যালেন্ডারে একরপ্রতি ১৫০ গ্রাম, আর BARC-ভিত্তিক পৃষ্ঠায় হেক্টরপ্রতি ২.৫-৩.৫ কেজি (বহুগুণ বেশি)। এই অ্যাপ প্ল্যানারে দুটোই দেখায়, কোনোটাই বেছে নেয় না: কেনার আগে বীজের প্যাকেট দেখুন ও উপজেলা কৃষি কর্মকর্তাকে জিজ্ঞেস করুন।",s:"agriculturelearning-এ BARC (জমি, pH ৬.০-৭.০); বাংলাপিডিয়া (তোলা ৪৫-৫৫ দিনে); প্রচলিত মাচা/ট্রেলিস প্রথা; BBS ক্যালেন্ডার (১৫০ গ্রাম/একর) বনাম BARC-ভিত্তিক পৃষ্ঠা (২.৫-৩.৫ কেজি/হেক্টর) — বীজের হারে মতভেদ"}},
{id:"pests",en:{t:"Watch-list: fruit fly first, then beetle and mildews",b:"The key pest to watch is fruit fly, which spoils developing fruit. Also watch for red pumpkin beetle on young plants, powdery and downy mildew on leaves, and mosaic virus. This is a watch-list only — no pesticide names or doses are recommended here; for control measures ask your Upazila agriculture officer or DAE office with a sample or photo.",s:"AgroNews review (fruit fly as headline pest topic); general cucurbit pest/disease watch-list — no dosage advice"},bn:{t:"নজরদারির তালিকা: আগে ফলের মাছি, তারপর পোকা ও মিলডিউ",b:"সবচেয়ে গুরুত্বপূর্ণ পোকা ফলের মাছি, যা বাড়ন্ত ফল নষ্ট করে। আরও নজর রাখুন কচি গাছে লাল কুমড়া পোকা (রেড পাম্পকিন বিটল), পাতায় পাউডারি ও ডাউনি মিলডিউ, আর মোজাইক ভাইরাসে। এটি শুধু নজরদারির তালিকা — এখানে কোনো কীটনাশকের নাম বা মাত্রা সুপারিশ করা হয় না; দমনের জন্য নমুনা বা ছবিসহ উপজেলা কৃষি কর্মকর্তা বা কৃষি অফিসে যান।",s:"AgroNews পর্যালোচনা (ফলের মাছি প্রধান পোকা-বিষয়); কুমড়াজাতীয় ফসলের সাধারণ পোকা/রোগ নজরদারি — মাত্রার পরামর্শ নয়"}},
{id:"nutrition",en:{t:"~95% water: 15 kcal per 100 g (USDA)",b:"Raw cucumber with peel per 100 g (USDA FDC 168409): 15 kcal, water 95.2 g, protein 0.65 g, carbohydrate 3.63 g, fibre 0.5 g, potassium 147 mg, calcium 16 mg, vitamin C 2.8 mg, vitamin K 16.4 µg. At about 95% water it is mainly hydration with modest nutrients — nutrient contents only, no medical claims.",s:"USDA FoodData Central, Cucumber, raw, with peel (FDC 168409)"},bn:{t:"~৯৫% পানি: প্রতি ১০০ গ্রামে ১৫ কিলোক্যালরি (USDA)",b:"খোসাসহ কাঁচা শসা প্রতি ১০০ গ্রামে (USDA FDC 168409): ১৫ কিলোক্যালরি, পানি ৯৫.২ গ্রাম, প্রোটিন ০.৬৫ গ্রাম, শর্করা ৩.৬৩ গ্রাম, আঁশ ০.৫ গ্রাম, পটাশিয়াম ১৪৭ মিগ্রা, ক্যালসিয়াম ১৬ মিগ্রা, ভিটামিন C ২.৮ মিগ্রা, ভিটামিন K ১৬.৪ µg। প্রায় ৯৫% পানি বলে এটি মূলত পানির উৎস, পুষ্টি মাঝারি — শুধু পুষ্টির পরিমাণ, চিকিৎসার দাবি নয়।",s:"USDA FoodData Central, Cucumber, raw, with peel (FDC 168409)"}}
];
const TYPES=[
{id:"baromasi",kind:"local",en:{n:"Baromasi (local type)",d:"Local type named by Banglapedia; 'baromasi' suggests a year-round habit, matching the long Shosha type grown through the year. No verified yield figure is shown for it — none was found."},bn:{n:"বারোমাসি (স্থানীয় ধরন)",d:"বাংলাপিডিয়ায় নাম থাকা স্থানীয় ধরন; ‘বারোমাসি’ নামে সারা বছরের স্বভাব বোঝায়, সারা বছর চাষ হওয়া লম্বা শসা ধরনের সঙ্গে মেলে। এর যাচাইকৃত ফলনের হিসাব দেখানো হয়নি — পাওয়া যায়নি।"}},
{id:"barsati",kind:"local",en:{n:"Barsati (local type)",d:"Local type named by Banglapedia alongside Baromasi and Patia giant. Treat packet claims with care: local-type seed quality varies, so check germination percentage and expiry on the packet."},bn:{n:"বর্ষাতি (স্থানীয় ধরন)",d:"বারোমাসি ও পটিয়া জায়ান্টের পাশাপাশি বাংলাপিডিয়ায় নাম থাকা স্থানীয় ধরন। প্যাকেটের দাবিতে সাবধান থাকুন: স্থানীয় ধরনের বীজের মান ওঠানামা করে, তাই অঙ্কুরোদগমের হার ও মেয়াদ দেখুন।"}},
{id:"patia-giant",kind:"local",en:{n:"Patia Giant (local, Chattogram)",d:"Large-fruited local type from the Patia area of Chattogram; BARI's gene bank lists 'Potia giant' among its location types. A named local landrace, not a released hybrid."},bn:{n:"পটিয়া জায়ান্ট (স্থানীয়, চট্টগ্রাম)",d:"চট্টগ্রামের পটিয়া এলাকার বড় ফলের স্থানীয় ধরন; বারির জিন ব্যাংকে এলাকার ধরন হিসেবে ‘Potia giant’ তালিকাভুক্ত। এটি নামকরা স্থানীয় ল্যান্ডরেস, মুক্ত হাইব্রিড নয়।"}},
{id:"khira",kind:"local",en:{n:"Khira type (round, late winter)",d:"The round-fruited type, mainly a late-winter fruit, distinct from the long year-round Shosha. BARI's landrace list includes a Naogaon khira. Buy seed by type name so the shape matches your market."},bn:{n:"খিরা ধরন (গোল, শেষ-শীত)",d:"গোল ফলের ধরন, মূলত শেষ-শীতের ফল, সারা বছরের লম্বা শসা থেকে আলাদা। বারির ল্যান্ডরেস তালিকায় নওগাঁ খিরা আছে। বাজারের সঙ্গে আকার মেলাতে ধরনের নাম দেখে বীজ কিনুন।"}},
{id:"green-king",kind:"hybrid",en:{n:"Green King F1 (BAMIS-listed hybrid)",d:"Hybrid on the BAMIS cucumber variety list. BAMIS listing confirms the name is in official advisory material; no verified yield figure was found for this app, so none is shown."},bn:{n:"Green King F1 (BAMIS-তালিকাভুক্ত হাইব্রিড)",d:"BAMIS-এর শসা জাত তালিকায় থাকা হাইব্রিড। BAMIS তালিকা মানে নামটি সরকারি পরামর্শ-সামগ্রীতে আছে; এই অ্যাপের জন্য যাচাইকৃত ফলনের হিসাব পাওয়া যায়নি, তাই দেখানো হয়নি।"}},
{id:"titumir",kind:"hybrid",en:{n:"Titumir F-1 (BAMIS-listed hybrid)",d:"F-1 hybrid on the BAMIS list, alongside Daddy 2231 F-1 and Bulbul F-1. F1 seed is bought fresh each season — saved seed from F1 fruit does not grow true to type."},bn:{n:"Titumir F-1 (BAMIS-তালিকাভুক্ত হাইব্রিড)",d:"Daddy 2231 F-1 ও Bulbul F-1-এর পাশাপাশি BAMIS তালিকায় থাকা F-1 হাইব্রিড। F1 বীজ প্রতি মৌসুমে নতুন কিনতে হয় — F1 ফলের রাখা বীজে একই ধরন হয় না।"}},
{id:"bulbul",kind:"hybrid",en:{n:"Bulbul F-1 (BAMIS-listed hybrid)",d:"F-1 hybrid named in the BAMIS variety list. As with the other hybrids here, check the packet for germination and expiry, and ask locally what actually performs in your district."},bn:{n:"Bulbul F-1 (BAMIS-তালিকাভুক্ত হাইব্রিড)",d:"BAMIS জাত তালিকায় নাম থাকা F-1 হাইব্রিড। এখানকার অন্য হাইব্রিডের মতোই প্যাকেটে অঙ্কুরোদগম ও মেয়াদ দেখুন, আর নিজ জেলায় আসলে কোনটি ভালো করে খোঁজ নিন।"}},
{id:"bitter-gourd",kind:"lookalike",en:{n:"Bitter gourd (করলা) — NOT cucumber",d:"Look-alike warning: bitter gourd (korola) is a warty, ridged, distinctly bitter gourd-family fruit. Its bumpy skin and bitterness separate it from smooth, mild cucumber — and its seed is not a substitute in a cucumber plot."},bn:{n:"করলা — শসা নয়",d:"মিল-ভুলের সতর্কতা: করলা হলো এবড়োখেবড়ো, খাঁজকাটা, স্পষ্ট তেতো লাউ-পরিবারের ফল। এর খসখসে খোসা ও তেতো স্বাদ মসৃণ, হালকা শসা থেকে আলাদা করে — আর এর বীজ শসার প্লটে বিকল্প নয়।"}}
];
const QUIZ=[
{answer:1,en:{q:"Cucumber (শসা) has which scientific name?",o:["Cucurbita pepo","Cucumis sativus","Luffa acutangula","Momordica charantia"],why:"Cucumis sativus, Cucurbitaceae family, native to South Asia (Banglapedia)."},bn:{q:"শসার বৈজ্ঞানিক নাম কোনটি?",o:["Cucurbita pepo","Cucumis sativus","Luffa acutangula","Momordica charantia"],why:"Cucumis sativus, Cucurbitaceae পরিবার, উৎপত্তি দক্ষিণ এশিয়া (বাংলাপিডিয়া)।"}},
{answer:2,en:{q:"The round, late-winter cucumber type in Bangladesh is called…",o:["Shosha","Baromasi","Khira","Korola"],why:"Round 'Khira' is the late-winter type; long 'Shosha' is grown year-round (BARI PGRC paper)."},bn:{q:"বাংলাদেশে গোল, শেষ-শীতের শসার ধরনকে বলে…",o:["শসা","বারোমাসি","খিরা","করলা"],why:"গোল ‘খিরা’ শেষ-শীতের ধরন; লম্বা ‘শসা’ সারা বছর হয় (BARI PGRC গবেষণাপত্র)।"}},
{answer:0,en:{q:"National production in 2024-25 was about…",o:["117 thousand tonnes","57 thousand tonnes","217 thousand tonnes","27 thousand tonnes"],why:"117k t in 2024-25 (BBS Yearbook 2025), up from 109k and 111k; 27k was the acreage."},bn:{q:"২০২৪-২৫-এ জাতীয় উৎপাদন ছিল প্রায়…",o:["১১৭ হাজার টন","৫৭ হাজার টন","২১৭ হাজার টন","২৭ হাজার টন"],why:"২০২৪-২৫-এ ১১৭ হাজার টন (BBS Yearbook ২০২৫), আগের ১০৯ ও ১১১ হাজার থেকে বেড়ে; ২৭ হাজার ছিল একরের হিসাব।"}},
{answer:3,en:{q:"Which district led cucumber production in 2024-25?",o:["Jamalpur","Mymensingh","Chattogram","Meherpur (8,577.30 t)"],why:"Meherpur 8,577.30 t, then Mymensingh 8,051 t and Jamalpur 5,132 t (BBS district table via AgroNews)."},bn:{q:"২০২৪-২৫-এ শসা উৎপাদনে শীর্ষ জেলা কোনটি?",o:["জামালপুর","ময়মনসিংহ","চট্টগ্রাম","মেহেরপুর (৮,৫৭৭.৩০ টন)"],why:"মেহেরপুর ৮,৫৭৭.৩০ টন, তারপর ময়মনসিংহ ৮,০৫১ টন ও জামালপুর ৫,১৩২ টন (AgroNews-এ BBS জেলা তালিকা)।"}},
{answer:1,en:{q:"The FRG 2024 yield goal vs the national average (~10.7 t/ha) is…",o:["12 t/ha","25 t/ha","15 t/ha","10.7 t/ha"],why:"FRG 2024 goal 25 t/ha; ~15 t/ha is traditional-cultivar potential, ~10.7 the national average — kept apart."},bn:{q:"জাতীয় গড়ের (~১০.৭ টন/হেক্টর) বিপরীতে FRG ২০২৪ ফলন লক্ষ্য…",o:["১২ টন/হেক্টর","২৫ টন/হেক্টর","১৫ টন/হেক্টর","১০.৭ টন/হেক্টর"],why:"FRG ২০২৪ লক্ষ্য ২৫ টন/হেক্টর; ~১৫ ঐতিহ্যবাহী জাতের সম্ভাবনা, ~১০.৭ জাতীয় গড় — আলাদা রাখা।"}},
{answer:2,en:{q:"Harvest begins how long after sowing (Banglapedia)?",o:["15-20 days","90-100 days","45-55 days","Only after flowering ends"],why:"45-55 days after sowing; 15-20 days is the seedling age sometimes transplanted."},bn:{q:"বপনের কত দিনে তোলা শুরু হয় (বাংলাপিডিয়া)?",o:["১৫-২০ দিনে","৯০-১০০ দিনে","৪৫-৫৫ দিনে","ফুল শেষ হওয়ার পরই"],why:"বপনের ৪৫-৫৫ দিনে; ১৫-২০ দিন হলো কখনো রোপণ করা চারার বয়স।"}},
{answer:0,en:{q:"Seed-rate advice in this app is…",o:["Both sources shown apart: BBS 150 g/acre vs BARC-derived 2.5-3.5 kg/ha — check packet/officer","150 g/acre is definitely right","3.5 kg/ha is definitely right","Seed rate does not matter"],why:"The sources disagree sharply, so the app shows both and picks neither silently."},bn:{q:"এই অ্যাপে বীজের হারের পরামর্শ হলো…",o:["দুই সূত্র আলাদা দেখানো: BBS ১৫০ গ্রাম/একর বনাম BARC-ভিত্তিক ২.৫-৩.৫ কেজি/হেক্টর — প্যাকেট/কর্মকর্তা যাচাই করুন","১৫০ গ্রাম/একরই নিশ্চিত ঠিক","৩.৫ কেজি/হেক্টরই নিশ্চিত ঠিক","বীজের হার গুরুত্বপূর্ণ নয়"],why:"সূত্রে বড় মতভেদ, তাই অ্যাপ দুটোই দেখায়, চুপচাপ কোনোটা বেছে নেয় না।"}},
{answer:3,en:{q:"Raw cucumber with peel is about how much water (USDA)?",o:["50%","75%","87%","95.2 g per 100 g — about 95%"],why:"USDA FDC 168409: 95.2 g water and only 15 kcal per 100 g."},bn:{q:"খোসাসহ কাঁচা শসায় পানি প্রায় কত (USDA)?",o:["৫০%","৭৫%","৮৭%","প্রতি ১০০ গ্রামে ৯৫.২ গ্রাম — প্রায় ৯৫%"],why:"USDA FDC 168409: প্রতি ১০০ গ্রামে পানি ৯৫.২ গ্রাম, মাত্র ১৫ কিলোক্যালরি।"}}
];
/* Conversions: 1 decimal = 40.4686 m2; 1 ha = 247.105 decimal; 1 acre = 100 decimal. */
const DECIMAL_M2=40.4686,DECIMAL_PER_HA=247.105;
/* Yield levels, labelled and kept apart (t/ha). */
const YIELD_LEVELS=[
{key:"national",tHa:10.7,en:"National average ~10.7 t/ha (BBS 2024-25, calculated)",bn:"জাতীয় গড় ~১০.৭ টন/হেক্টর (BBS ২০২৪-২৫, হিসাব করা)"},
{key:"traditional",tHa:15,en:"Traditional cultivar potential ~15 t/ha (BARI PGRC paper)",bn:"ঐতিহ্যবাহী জাতের সম্ভাবনা ~১৫ টন/হেক্টর (BARI PGRC গবেষণাপত্র)"},
{key:"frg",tHa:25,en:"FRG 2024 yield goal 25 t/ha (BARC) — a goal, not an average",bn:"FRG ২০২৪ ফলন লক্ষ্য ২৫ টন/হেক্টর (BARC) — লক্ষ্য, গড় নয়"}
];
/* USDA FoodData Central, Cucumber, raw, with peel (FDC 168409), per 100 g. */
const NUTRIENTS=[
{key:"kcal",per100:15,unit:"kcal",en:"Energy",bn:"শক্তি"},
{key:"water",per100:95.2,unit:"g",en:"Water",bn:"পানি"},
{key:"protein",per100:0.65,unit:"g",en:"Protein",bn:"প্রোটিন"},
{key:"carbs",per100:3.63,unit:"g",en:"Carbohydrate",bn:"শর্করা"},
{key:"fibre",per100:0.5,unit:"g",en:"Fibre",bn:"আঁশ"},
{key:"potassium",per100:147,unit:"mg",en:"Potassium",bn:"পটাশিয়াম"},
{key:"calcium",per100:16,unit:"mg",en:"Calcium",bn:"ক্যালসিয়াম"},
{key:"vitC",per100:2.8,unit:"mg",en:"Vitamin C",bn:"ভিটামিন C"},
{key:"vitK",per100:16.4,unit:"µg",en:"Vitamin K",bn:"ভিটামিন K"}
];
function bnNum(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function round2(x){return Math.round(x*100)/100;}
function parseISO(s){
  if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;
  const[y,m,d]=s.split("-").map(Number);
  const dt=new Date(Date.UTC(y,m-1,d));
  if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d)return null;
  return dt;
}
function planner(decimal,yieldKey){
  if(typeof decimal!=="number"||!(decimal>0)||decimal>100000)return{error:"decimal"};
  const level=YIELD_LEVELS.find(y=>y.key===yieldKey)||YIELD_LEVELS[0];
  const ha=decimal/DECIMAL_PER_HA;
  /* Seed: two disagreeing sources, both shown, neither picked.
     BBS calendar 150 g/acre = 1.5 g/decimal.
     BARC-derived page 2.5-3.5 kg/ha. */
  const yields={};
  for(const y of YIELD_LEVELS)yields[y.key]=Math.round(ha*y.tHa*1000);
  return{
    decimal,yieldKey:level.key,ha:round2(ha*10000)/10000,m2:round2(decimal*DECIMAL_M2),
    yieldKg:yields[level.key],yields,
    rangeKg:[yields.national,yields.frg],
    seedBbsG:round2(decimal*1.5),
    seedBarcLowG:round2(ha*2500),seedBarcHighG:round2(ha*3500)
  };
}
function sowingHelper(sowISO){
  const d=parseISO(sowISO);
  if(!d)return{error:"date"};
  const fmt=n=>new Date(d.getTime()+n*864e5).toISOString().slice(0,10);
  const month=d.getUTCMonth()+1,day=d.getUTCDate();
  /* Season labels follow extension summary; published windows disagree (see Guide). */
  let season="other";
  if(month===10||month===11)season="rabi";
  else if((month===1&&day>=21)||month===2||month===3)season="kharif";
  return{harvestWindow:[fmt(45),fmt(55)],season,inWindow:season!=="other"};
}
function nutrition(grams){
  if(typeof grams!=="number"||!(grams>0)||grams>5000)return{error:"grams"};
  const rows=NUTRIENTS.map(n=>({key:n.key,unit:n.unit,en:n.en,bn:n.bn,amount:round2(n.per100*grams/100)}));
  return{grams,rows};
}
function validateLog(e,todayISO){
  if(!e||typeof e!=="object"||Array.isArray(e))return{error:"entry"};
  const d=parseISO(e.date);
  if(!d)return{error:"date"};
  const today=todayISO?parseISO(todayISO):parseISO(new Date().toISOString().slice(0,10));
  if(today&&d>today)return{error:"future"};
  if(typeof e.kg!=="number"||!(e.kg>0)||e.kg>100000)return{error:"kg"};
  if(e.note!==undefined&&e.note!==null&&(typeof e.note!=="string"||e.note.length>120))return{error:"note"};
  return{ok:true};
}
function validateImport(arr,todayISO){
  if(!Array.isArray(arr))return{error:"array"};
  if(arr.length>1000)return{error:"size"};
  for(const e of arr){
    if(!e||typeof e!=="object"||Array.isArray(e))return{error:"entry"};
    if(Object.keys(e).some(k=>!["date","kg","note"].includes(k)))return{error:"keys"};
    const v=validateLog(e,todayISO);
    if(v.error)return v;
  }
  return{ok:true};
}
function logTotals(list){
  const kg=list.reduce((a,e)=>a+Number(e.kg||0),0);
  return{count:list.length,kg:round2(kg)};
}
const api={FACTS,TYPES,QUIZ,NUTRIENTS,YIELD_LEVELS,DECIMAL_M2,DECIMAL_PER_HA,bnNum,parseISO,planner,sowingHelper,nutrition,validateLog,validateImport,logTotals};
if(typeof module!=="undefined")module.exports=api;
if(typeof window!=="undefined")window.CUCUMBER=api;
