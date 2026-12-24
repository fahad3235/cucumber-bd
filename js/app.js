"use strict";
const C=window.CUCUMBER;
let lang=localStorage.getItem("cucumber-lang")||"en";
let tab="guide";
const T={
en:{title:"Cucumber BD — শসা",sub:"Offline bilingual guide to cucumber (শসা, Cucumis sativus) in Bangladesh — Khira and Shosha types, BBS production, the yield gap, disagreeing seasons and seed rates shown apart, local and BAMIS-listed hybrid varieties, bitter-gourd look-alike, planner, nutrition, harvest log and quiz. No live prices, no medical claims, no pesticide doses.",
tabs:{guide:"Guide",types:"Varieties & look-alikes",planner:"Planner",nutrition:"Nutrition",log:"Harvest log",quiz:"Quiz"},
search:"Search varieties…",all:"All",local:"Local types",hybrid:"Hybrids (BAMIS-listed)",lookalike:"Look-alike (not cucumber)",favOnly:"Favourites only",fav:"Favourite",empty:"No variety matches. Try another search.",
source:"Source",field:"Field planner (labelled yield levels)",decimal:"Land (decimal / শতক)",yieldLevel:"Expected yield level",calc:"Calculate",
estYield:"Estimated harvest at chosen level",range:"Full labelled range (national average → FRG goal)",
seedBbs:"Seed by BBS calendar (150 g/acre)",seedBarc:"Seed by BARC-derived page (2.5-3.5 kg/ha)",
seedWarn:"⚠ These two seed sources disagree sharply — this app picks neither. Check your seed packet and ask the Upazila agriculture officer before buying.",
ha:"hectares",estimate:"Yield levels are labelled and kept apart: national average ~10.7 t/ha (BBS 2024-25, calculated), traditional cultivar potential ~15 t/ha (BARI PGRC paper), FRG 2024 goal 25 t/ha (BARC) — a goal, not a promise for your field. 1 decimal = 40.4686 m²; 1 ha = 247.105 decimal; 1 acre = 100 decimal.",
sow:"Sowing date helper",sowDate:"Sowing date",harvestOn:"First harvest window (+45 to +55 days, Banglapedia)",
rabi:"Rabi window (extension summary: sow October-November, first picking late December-January). Other sources differ — see Guide.",
kharif:"Kharif window (extension summary: sow late January-March; BAMIS February-March, Banglapedia February-April).",
outWin:"Outside the rabi (Oct-Nov) and kharif (late Jan-Mar) windows in the extension summary. Published windows disagree — BBS calendar sows mid-Sep to mid-Oct — so check local practice before sowing.",
err:"Please check the values — land and grams must be above 0 (land max 100,000 decimal, grams max 5,000), and the date must be a real date.",
nutT:"Nutrition calculator (raw cucumber with peel, USDA FDC 168409)",grams:"Raw cucumber (grams)",per:"Nutrient",amount:"Amount",
nutNote:"About 95% water: mainly hydration with modest nutrients. Nutrient contents only — no medical claims.",
logT:"Harvest log (saved on this device only)",date:"Date",kg:"Harvested (kg)",noteL:"Note (optional, max 120 chars)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"entries",emptyLog:"No entries yet. Add your first harvest above.",badLog:"Entry rejected: a real date (not in the future) and kg above 0 are required.",
quizT:"Quiz — 8 questions",score:"Best score",check:"Check answers",again:"Try again",foot:"Cucumber BD · factory run #731 · works fully offline · facts web-checked 2026-12-24, sources on every card."},
bn:{title:"শসা BD — Cucumber",sub:"বাংলাদেশে শসার (Cucumis sativus) অফলাইন দ্বিভাষিক গাইড — খিরা ও শসা ধরন, BBS উৎপাদন, ফলনের ব্যবধান, মতভেদ থাকা মৌসুম ও বীজের হার আলাদা করে দেখানো, স্থানীয় ও BAMIS-তালিকাভুক্ত হাইব্রিড জাত, করলা মিল-ভুল, প্ল্যানার, পুষ্টি, তোলার লগ ও কুইজ। লাইভ দাম নেই, চিকিৎসার দাবি নেই, কীটনাশকের মাত্রা নেই।",
tabs:{guide:"গাইড",types:"জাত ও মিল-ভুল",planner:"প্ল্যানার",nutrition:"পুষ্টি",log:"তোলার লগ",quiz:"কুইজ"},
search:"জাত খুঁজুন…",all:"সব",local:"স্থানীয় ধরন",hybrid:"হাইব্রিড (BAMIS-তালিকাভুক্ত)",lookalike:"মিল-ভুল (শসা নয়)",favOnly:"শুধু প্রিয়",fav:"প্রিয়",empty:"কোনো জাত মেলেনি। অন্য শব্দে খুঁজুন।",
source:"সূত্র",field:"জমির প্ল্যানার (লেবেলযুক্ত ফলনের স্তর)",decimal:"জমি (শতক / decimal)",yieldLevel:"প্রত্যাশিত ফলনের স্তর",calc:"হিসাব করুন",
estYield:"বেছে নেওয়া স্তরে আনুমানিক ফলন",range:"পূর্ণ লেবেলযুক্ত পরিসর (জাতীয় গড় → FRG লক্ষ্য)",
seedBbs:"BBS ক্যালেন্ডারে বীজ (১৫০ গ্রাম/একর)",seedBarc:"BARC-ভিত্তিক পৃষ্ঠায় বীজ (২.৫-৩.৫ কেজি/হেক্টর)",
seedWarn:"⚠ এই দুই বীজ-সূত্রে বড় মতভেদ — এই অ্যাপ কোনোটাই বেছে নেয় না। কেনার আগে বীজের প্যাকেট দেখুন ও উপজেলা কৃষি কর্মকর্তাকে জিজ্ঞেস করুন।",
ha:"হেক্টর",estimate:"ফলনের স্তর লেবেলসহ আলাদা রাখা: জাতীয় গড় ~১০.৭ টন/হেক্টর (BBS ২০২৪-২৫, হিসাব করা), ঐতিহ্যবাহী জাতের সম্ভাবনা ~১৫ টন/হেক্টর (BARI PGRC গবেষণাপত্র), FRG ২০২৪ লক্ষ্য ২৫ টন/হেক্টর (BARC) — লক্ষ্য, আপনার জমির প্রতিশ্রুতি নয়। ১ শতক = ৪০.৪৬৮৬ বর্গমিটার; ১ হেক্টর = ২৪৭.১০৫ শতক; ১ একর = ১০০ শতক।",
sow:"বপনের তারিখ সহায়ক",sowDate:"বপনের তারিখ",harvestOn:"প্রথম তোলার সময় (+৪৫ থেকে +৫৫ দিন, বাংলাপিডিয়া)",
rabi:"রবি সময় (সম্প্রসারণ সারাংশ: বপন অক্টোবর-নভেম্বর, প্রথম তোলা ডিসেম্বরের শেষ–জানুয়ারি)। অন্য সূত্রে ভিন্ন — গাইড দেখুন।",
kharif:"খরিপ সময় (সম্প্রসারণ সারাংশ: বপন জানুয়ারির শেষ–মার্চ; BAMIS ফেব্রুয়ারি-মার্চ, বাংলাপিডিয়া ফেব্রুয়ারি-এপ্রিল)।",
outWin:"সম্প্রসারণ সারাংশের রবি (অক্টোবর-নভেম্বর) ও খরিপ (জানুয়ারির শেষ–মার্চ) সময়ের বাইরে। প্রকাশিত সময়ে মতভেদ আছে — BBS ক্যালেন্ডারে বপন সেপ্টেম্বরের মাঝামাঝি–অক্টোবরের মাঝামাঝি — তাই বপনের আগে স্থানীয় প্রচলন যাচাই করুন।",
err:"মান যাচাই করুন — জমি ও গ্রাম ০-এর বেশি হতে হবে (জমি সর্বোচ্চ ১,০০,০০০ শতক, গ্রাম সর্বোচ্চ ৫,০০০), তারিখ হতে হবে আসল তারিখ।",
nutT:"পুষ্টি হিসাব (খোসাসহ কাঁচা শসা, USDA FDC 168409)",grams:"কাঁচা শসা (গ্রাম)",per:"পুষ্টি উপাদান",amount:"পরিমাণ",
nutNote:"প্রায় ৯৫% পানি: মূলত পানির উৎস, পুষ্টি মাঝারি। শুধু পুষ্টির পরিমাণ — চিকিৎসার দাবি নয়।",
logT:"তোলার লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",kg:"তুলেছেন (কেজি)",noteL:"নোট (ঐচ্ছিক, সর্বোচ্চ ১২০ অক্ষর)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"এন্ট্রি",emptyLog:"এখনো এন্ট্রি নেই। প্রথম তোলা উপরে যোগ করুন।",badLog:"এন্ট্রি বাতিল: আসল তারিখ (ভবিষ্যতের নয়) ও ০-এর বেশি কেজি লাগবে।",
quizT:"কুইজ — ৮ প্রশ্ন",score:"সেরা স্কোর",check:"উত্তর যাচাই",again:"আবার চেষ্টা",foot:"Cucumber BD · ফ্যাক্টরি রান #731 · সম্পূর্ণ অফলাইন · তথ্য যাচাই ২০২৬-১২-২৪, প্রতি কার্ডে সূত্র।"}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>lang==="bn"?C.bnNum(v):String(v);
const fmt=v=>num(Number(v).toLocaleString("en-IN"));
function card(x){const d=x[lang];return `<article class="card"><h3>${esc(d.t)}</h3><p>${esc(d.b)}</p><p class="src">${T[lang].source}: ${esc(d.s)}</p></article>`;}
function render(){
  const t=T[lang];
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  const app=$("app");
  if(tab==="guide"){app.innerHTML=`<div class="grid">${C.FACTS.map(card).join("")}</div>`;}
  else if(tab==="types"){
    let favs=[];try{favs=JSON.parse(localStorage.getItem("cucumber-favs")||"[]");}catch(e){favs=[];}
    app.innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
    <select id="kind" aria-label="kind"><option value="">${t.all}</option><option value="local">${t.local}</option><option value="hybrid">${t.hybrid}</option><option value="lookalike">${t.lookalike}</option></select>
    <label class="row"><input id="favOnly" type="checkbox"> ${t.favOnly}</label></div><div id="list" class="grid"></div>`;
    const draw=()=>{const q=$("q").value.toLowerCase(),k=$("kind").value,fo=$("favOnly").checked;
      const rows=C.TYPES.filter(x=>(!k||x.kind===k)&&(!fo||favs.includes(x.id))&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d+" "+x.bn.d).toLowerCase().includes(q)));
      $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><button type="button" class="fav${favs.includes(x.id)?" on":""}" data-fav="${x.id}" aria-pressed="${favs.includes(x.id)}">★ ${t.fav}</button><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p></article>`).join(""):`<p class="empty">${t.empty}</p>`;
      document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
        favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];
        localStorage.setItem("cucumber-favs",JSON.stringify(favs));draw();});};
    $("q").oninput=draw;$("kind").onchange=draw;$("favOnly").onchange=draw;draw();
  }
  else if(tab==="planner"){
    app.innerHTML=`<section class="card"><h3>${t.field}</h3>
    <label>${t.decimal}<input id="dec" type="number" min="0" step="any" value="100"></label>
    <label>${t.yieldLevel}<select id="yLevel">${C.YIELD_LEVELS.map(y=>`<option value="${y.key}">${esc(y[lang])}</option>`).join("")}</select></label>
    <button id="fBtn" type="button">${t.calc}</button><div id="fOut" class="out"></div></section>
    <section class="card"><h3>${t.sow}</h3>
    <label>${t.sowDate}<input id="sowDate" type="date" value="2026-02-01"></label>
    <button id="sBtn" type="button">${t.calc}</button><div id="sOut" class="out"></div></section>
    <p class="src">${t.estimate}</p>`;
    $("fBtn").onclick=()=>{const r=C.planner(parseFloat($("dec").value),$("yLevel").value);
      $("fOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${num(r.ha)} ${t.ha} (${fmt(r.m2)} m²)<br>
      ${t.estYield}: <b>${fmt(r.yieldKg)} kg</b><br>
      ${t.range}: <b>${fmt(r.rangeKg[0])}–${fmt(r.rangeKg[1])} kg</b><br>
      ${t.seedBbs}: <b>${fmt(r.seedBbsG)} g</b><br>
      ${t.seedBarc}: <b>${fmt(r.seedBarcLowG)}–${fmt(r.seedBarcHighG)} g</b><br>
      <span class="warn">${t.seedWarn}</span></p>`;};
    $("sBtn").onclick=()=>{const r=C.sowingHelper($("sowDate").value);
      const note=r.season==="rabi"?t.rabi:r.season==="kharif"?t.kharif:t.outWin;
      $("sOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${t.harvestOn}: <b>${r.harvestWindow.map(d=>num(d)).join(" → ")}</b><br><span class="${r.inWindow?"why good":"why bad"}">${note}</span></p>`;};
  }
  else if(tab==="nutrition"){
    app.innerHTML=`<section class="card"><h3>${t.nutT}</h3>
    <label>${t.grams}<input id="grams" type="number" min="0" step="any" value="200"></label>
    <button id="nBtn" type="button">${t.calc}</button><div id="nOut" class="out"></div>
    <p class="src">${t.nutNote}</p></section>`;
    $("nBtn").onclick=()=>{const r=C.nutrition(parseFloat($("grams").value));
      $("nOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<table><tr><th>${t.per}</th><th>${t.amount}</th></tr>${r.rows.map(x=>`<tr><td>${esc(x[lang])}</td><td><b>${num(x.amount)}</b> ${esc(x.unit)}</td></tr>`).join("")}</table>`;};
  }
  else if(tab==="log"){
    let list=[];try{list=JSON.parse(localStorage.getItem("cucumber-log")||"[]");}catch(e){list=[];}
    const save=()=>localStorage.setItem("cucumber-log",JSON.stringify(list));
    const today=new Date().toLocaleDateString("en-CA");
    app.innerHTML=`<section class="card"><h3>${t.logT}</h3>
    <label>${t.date}<input id="lDate" type="date" max="${today}"></label>
    <label>${t.kg}<input id="lKg" type="number" min="0" step="any"></label>
    <label>${t.noteL}<input id="lNote" type="text" maxlength="120"></label>
    <button id="lAdd" type="button">${t.add}</button><div id="lMsg" class="out"></div>
    <div id="lList"></div>
    <div class="bar"><button id="lExp" type="button">${t.export}</button>
    <label class="file">${t.import}<input id="lImp" type="file" accept="application/json"></label></div>
    <div class="bar"><input id="lDel" type="text" placeholder="${t.eraseHint}" aria-label="${t.eraseHint}"><button id="lErase" type="button">${t.erase}</button></div></section>`;
    const draw=()=>{const tot=C.logTotals(list);
      $("lList").innerHTML=list.length?`<p><b>${num(tot.count)} ${t.total} · ${num(tot.kg)} kg</b></p>`+list.map((e,i)=>`<p class="row">${num(e.date)} · ${num(e.kg)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}" aria-label="delete">×</button></p>`).join(""):`<p class="empty">${t.emptyLog}</p>`;
      document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.del),1);save();draw();});};
    draw();
    $("lAdd").onclick=()=>{const e={date:$("lDate").value,kg:parseFloat($("lKg").value),note:$("lNote").value.trim()};
      if(C.validateLog(e,today).error){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;return;}
      list.push(e);save();$("lMsg").innerHTML="";draw();};
    $("lExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="cucumber-harvest-log.json";a.click();};
    $("lImp").onchange=ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(txt=>{try{const arr=JSON.parse(txt);
      if(C.validateImport(arr,today).error)throw new Error("bad");
      list=arr;save();draw();}catch(e){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;}});};
    $("lErase").onclick=()=>{if($("lDel").value!=="DELETE"){$("lMsg").innerHTML=`<p class="err">${t.eraseHint}</p>`;return;}list=[];save();draw();};
  }
  else if(tab==="quiz"){
    const best=localStorage.getItem("cucumber-quiz-best");
    app.innerHTML=`<section class="card"><h3>${t.quizT}${best!==null?` · ${t.score}: ${num(best)}/${num(C.QUIZ.length)}`:""}</h3>
    ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="why" id="why${i}" hidden></p></fieldset>`).join("")}
    <button id="qBtn" type="button">${t.check}</button> <button id="qAgain" type="button">${t.again}</button><div id="qOut" class="out"></div></section>`;
    $("qBtn").onclick=()=>{let score=0;C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      const ok=sel&&Number(sel.value)===q.answer;if(ok)score++;
      const w=$("why"+i);w.hidden=false;w.textContent=(ok?"✓ ":"✗ ")+q[lang].why;w.className="why "+(ok?"good":"bad");});
      const prev=Number(localStorage.getItem("cucumber-quiz-best")||-1);
      if(score>prev)localStorage.setItem("cucumber-quiz-best",String(score));
      $("qOut").innerHTML=`<p><b>${num(score)}/${num(C.QUIZ.length)}</b></p>`;};
    $("qAgain").onclick=render;
  }
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("cucumber-lang",lang);render();};
render();
