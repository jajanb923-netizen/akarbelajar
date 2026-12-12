"use strict";
/* AkarBelajar — misconception-first diagnostic engine.
   Every distractor is tagged with the misconception it reveals and the
   prerequisite node it points to. No network, no account, no tracking. */

const NODES = [
  {id:"partwhole", x:90,  y:150, en:"Part–whole", idn:"Bagian–keseluruhan"},
  {id:"equivalence", x:270, y:70, en:"Equivalence", idn:"Kesetaraan pecahan"},
  {id:"commonunit", x:270, y:235, en:"Common unit", idn:"Satuan bersama"},
  {id:"percentbase", x:470, y:150, en:"Percent base", idn:"Basis persen"},
  {id:"scaling", x:650, y:70, en:"Ratio scaling", idn:"Skala rasio"},
  {id:"realworld", x:650, y:235, en:"Pay & discounts", idn:"Gaji & diskon"},
];
const EDGES = [["partwhole","equivalence"],["partwhole","commonunit"],["equivalence","percentbase"],["commonunit","percentbase"],["percentbase","scaling"],["percentbase","realworld"],["scaling","realworld"]];

const MISCONCEPTIONS = {
  biggerDenominator:{node:"partwhole", en:{name:"“Bigger denominator = bigger fraction”", why:"Treats the denominator as a size instead of a count of equal parts.", repair:"Cut one cake into 4 vs 8: more cuts, smaller slices. The denominator names the slice size, not the amount."},
    idn:{name:"“Penyebut besar = pecahan besar”", why:"Menganggap penyebut sebagai ukuran, bukan jumlah bagian sama besar.", repair:"Satu kue dipotong 4 vs 8: makin banyak potongan, makin kecil tiap potong. Penyebut menamai ukuran potongan, bukan jumlahnya."}},
  addAcross:{node:"commonunit", en:{name:"Adding straight across", why:"Adds numerators and denominators separately, as if fractions were two whole numbers.", repair:"You can only add pieces of the same size. First re-cut both fractions into a common unit, then add."},
    idn:{name:"Menjumlah lurus ke samping", why:"Menjumlah pembilang dan penyebut sendiri-sendiri, seolah pecahan dua bilangan bulat.", repair:"Hanya potongan seukuran yang bisa dijumlah. Samakan dulu satuannya, baru jumlahkan."}},
  equivalenceBlind:{node:"equivalence", en:{name:"“Different numbers, different value”", why:"Does not see that scaling top and bottom by the same factor keeps the value.", repair:"2/4 and 3/6 cover the same part of the bar. Multiplying top and bottom is re-cutting, not growing."},
    idn:{name:"“Angka beda, nilai beda”", why:"Belum melihat bahwa mengalikan atas dan bawah dengan faktor sama menjaga nilai.", repair:"2/4 dan 3/6 menutupi bagian yang sama. Mengalikan atas-bawah itu memotong ulang, bukan memperbesar."}},
  percentAdd:{node:"percentbase", en:{name:"Adding percents with different bases", why:"Adds 20% + 10% although the second percent acts on a smaller, already-discounted price.", repair:"Each percent needs its base. After the first discount the base shrinks, so the second 10% is 10% of less."},
    idn:{name:"Menjumlah persen beda basis", why:"Menjumlah 20% + 10% padahal persen kedua bekerja pada harga yang sudah lebih kecil.", repair:"Setiap persen butuh basisnya. Setelah diskon pertama basis menyusut, jadi 10% kedua adalah 10% dari jumlah yang lebih kecil."}},
  percentOfWrong:{node:"percentbase", en:{name:"Percent of the wrong whole", why:"Computes a percent of the part instead of the whole it refers to.", repair:"Ask first: “percent of what?” Name the whole in rupiah before touching the percent."},
    idn:{name:"Persen dari keseluruhan yang salah", why:"Menghitung persen dari bagian, bukan dari keseluruhan yang dimaksud.", repair:"Tanya dulu: “persen dari apa?” Sebut keseluruhannya dalam rupiah sebelum menghitung persen."}},
  additiveScaling:{node:"scaling", en:{name:"Scaling by adding instead of multiplying", why:"Keeps a ratio by adding the same amount to both sides instead of multiplying.", repair:"A recipe for 2 → 6 people triples every ingredient. Ratios grow by multiplication, not addition."},
    idn:{name:"Menskalakan dengan menambah", why:"Menjaga rasio dengan menambah jumlah sama di kedua sisi, bukan mengalikan.", repair:"Resep 2 → 6 orang berarti semua bahan dikali tiga. Rasio tumbuh dengan perkalian, bukan penambahan."}},
};

const QUESTIONS = [
 {node:"partwhole", context:{en:"Two identical cakes.",idn:"Dua kue yang sama."},
  q:{en:"Which is more cake: 1/4 or 1/8?",idn:"Mana yang lebih banyak: 1/4 atau 1/8 kue?"},
  options:[{t:"1/4",correct:true},{t:"1/8",mis:"biggerDenominator"},{t:{en:"They are equal",idn:"Sama besar"},mis:"equivalenceBlind"}]},
 {node:"equivalence", context:{en:"A ribbon is cut into equal parts.",idn:"Sebuah pita dipotong sama besar."},
  q:{en:"Which fraction equals 2/4?",idn:"Pecahan mana yang sama dengan 2/4?"},
  options:[{t:"3/6",correct:true},{t:"2/6",mis:"equivalenceBlind"},{t:"4/6",mis:"addAcross"}]},
 {node:"commonunit", context:{en:"You eat 1/2 of a pizza at lunch and 1/4 at dinner.",idn:"Kamu makan 1/2 pizza saat siang dan 1/4 saat malam."},
  q:{en:"How much pizza in total?",idn:"Total pizza yang dimakan?"},
  options:[{t:"3/4",correct:true},{t:"2/6",mis:"addAcross"},{t:"1/6",mis:"addAcross"}]},
 {node:"commonunit", context:{en:"A worker finishes 2/3 of a task in the morning and 1/6 in the afternoon.",idn:"Seorang pekerja menyelesaikan 2/3 tugas pagi hari dan 1/6 sore hari."},
  q:{en:"What fraction is done?",idn:"Berapa bagian yang selesai?"},
  options:[{t:"5/6",correct:true},{t:"3/9",mis:"addAcross"},{t:"3/6",mis:"equivalenceBlind"}]},
 {node:"percentbase", context:{en:"A shirt costs Rp100.000. It is discounted 20%, then another 10% at the till.",idn:"Baju Rp100.000 didiskon 20%, lalu 10% lagi di kasir."},
  q:{en:"What do you pay?",idn:"Berapa yang dibayar?"},
  options:[{t:"Rp72.000",correct:true},{t:"Rp70.000",mis:"percentAdd"},{t:"Rp68.000",mis:"percentOfWrong"}]},
 {node:"percentbase", context:{en:"Your wage rises from Rp2.000.000 to Rp2.200.000.",idn:"Gajimu naik dari Rp2.000.000 ke Rp2.200.000."},
  q:{en:"What is the percentage increase?",idn:"Berapa persen kenaikannya?"},
  options:[{t:"10%",correct:true},{t:"20%",mis:"percentOfWrong"},{t:{en:"Rp200.000, so 200%",idn:"Rp200.000, jadi 200%"},mis:"percentOfWrong"}]},
 {node:"scaling", context:{en:"A recipe for 2 people uses 3 cups of rice.",idn:"Resep untuk 2 orang memakai 3 gelas beras."},
  q:{en:"How much rice for 6 people?",idn:"Berapa gelas untuk 6 orang?"},
  options:[{t:{en:"9 cups",idn:"9 gelas"},correct:true},{t:{en:"7 cups",idn:"7 gelas"},mis:"additiveScaling"},{t:{en:"6 cups",idn:"6 gelas"},mis:"additiveScaling"}]},
 {node:"realworld", context:{en:"A phone is Rp1.000.000 with a 25% discount.",idn:"HP Rp1.000.000 dengan diskon 25%."},
  q:{en:"What is the discount in rupiah?",idn:"Berapa diskonnya dalam rupiah?"},
  options:[{t:"Rp250.000",correct:true},{t:"Rp25.000",mis:"percentOfWrong"},{t:"Rp750.000",mis:"percentOfWrong"}]},
];

/* Isomorphic retest items: same misconception, new surface numbers. */
const RETEST = {
  biggerDenominator:{q:{en:"Which is more: 1/3 or 1/6 of the same bottle?",idn:"Mana lebih banyak: 1/3 atau 1/6 dari botol yang sama?"},options:[{t:"1/3",correct:true},{t:"1/6",mis:"biggerDenominator"}]},
  addAcross:{q:{en:"What is 1/3 + 1/6?",idn:"Berapa 1/3 + 1/6?"},options:[{t:"1/2",correct:true},{t:"2/9",mis:"addAcross"}]},
  equivalenceBlind:{q:{en:"Which equals 3/9?",idn:"Mana yang sama dengan 3/9?"},options:[{t:"1/3",correct:true},{t:"3/3",mis:"equivalenceBlind"}]},
  percentAdd:{q:{en:"Rp200.000, discounted 50% then 10%. You pay…",idn:"Rp200.000, diskon 50% lalu 10%. Kamu bayar…"},options:[{t:"Rp90.000",correct:true},{t:"Rp80.000",mis:"percentAdd"}]},
  percentOfWrong:{q:{en:"15% of Rp400.000 is…",idn:"15% dari Rp400.000 adalah…"},options:[{t:"Rp60.000",correct:true},{t:"Rp15.000",mis:"percentOfWrong"}]},
  additiveScaling:{q:{en:"4 workers finish in 6 days. Same job, 12 workers (same pace):",idn:"4 pekerja selesai 6 hari. Pekerjaan sama, 12 pekerja:"},options:[{t:{en:"2 days",idn:"2 hari"},correct:true},{t:{en:"14 days",idn:"14 hari"},mis:"additiveScaling"}]},
};

function diagnose(answers){
  const counts={}, nodes={}, sureWrong=[];
  let correct=0;
  answers.forEach((a,i)=>{
    const opt=QUESTIONS[i].options[a.choice];
    if(opt.correct){correct++; nodes[QUESTIONS[i].node]=(nodes[QUESTIONS[i].node]||0)+1;}
    else if(opt.mis){counts[opt.mis]=(counts[opt.mis]||0)+1; if(a.confidence==="sure") sureWrong.push(opt.mis);}
  });
  const ranked=Object.entries(counts).sort((x,y)=>y[1]-x[1]).map(([mis,count])=>({mis,count,node:MISCONCEPTIONS[mis].node}));
  return {correct,total:answers.length,ranked,mastered:Object.keys(nodes),sureWrong:[...new Set(sureWrong)]};
}

/* Deterministic simulation (seeded) — assumptions stated in the UI. */
function simulate(seed=42,n=240){
  let s=seed; const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648;};
  const keys=Object.keys(MISCONCEPTIONS);
  const before={},after={}; keys.forEach(k=>{before[k]=0;after[k]=0;});
  let preScore=0,postScore=0;
  for(let i=0;i<n;i++){
    const ability=rnd();
    keys.forEach(k=>{
      const pMis=Math.max(.05,.55-.45*ability);          // assumption: misconception prevalence falls with ability
      if(rnd()<pMis){before[k]++; if(rnd()<.38) after[k]++;} // assumption: 62% repaired after targeted repair
    });
    preScore+=Math.round(2+ability*5+rnd()*1.5);
    postScore+=Math.round(4+ability*4+rnd()*1.5);
  }
  return {n,before,after,preMean:+(preScore/n).toFixed(2),postMean:+(postScore/n).toFixed(2)};
}

if(typeof module!=="undefined"&&module.exports){module.exports={QUESTIONS,MISCONCEPTIONS,NODES,EDGES,RETEST,diagnose,simulate};}

/* ---------- Browser UI ---------- */
if(typeof document!=="undefined"){
let lang="en", step=0, answers=[], picked=null, confidence=null, result=null;
const $=id=>document.getElementById(id);
const L=o=>typeof o==="string"?o:o[lang];
const STR={
 en:{q:"Question",of:"of",conf:"How sure are you?",sure:"Sure",unsure:"Not sure",guess:"Guessing",next:"Next question",see:"See my root map",right:"Correct — and the map marks this node as solid.",wrong:"Not quite. That specific answer tells us something useful:",restart:"Restart diagnostic",noMis:"No misconception detected",noMisBody:"Every answer was correct. Try the evaluation lab, or restart and answer as a learner who is stuck — the diagnosis is the product.",root:"Primary root to repair",also:"Also detected",evidence:"times chosen",sureWrong:"⚠️ Sure-but-wrong: high confidence on a misconception is the strongest signal to repair first — the learner will not self-correct what they believe they know.",repair:"Repair this root (3 minutes)",retest:"Now a fresh question — same idea, new numbers:",check:"Check",retestRight:"✅ Repaired. The misconception did not recur on a question you had never seen — that is the outcome we measure.",retestWrong:"The misconception is still active. That is useful data, not failure: the repair needs a second representation (try the visual bar again, then retest).",doesntFit:"This diagnosis doesn’t fit me",doesntFitBody:"Noted. A label is a hypothesis, never a verdict — in the pilot, a teacher reviews every label, and the learner can always reject it.",simHead:["Misconception (simulated)","Before","After repair","Reduction"],simFoot:"Assumptions: misconception prevalence 5–55% by ability; 62% of targeted misconceptions repaired; n=240 synthetic learners, seeded and reproducible. Replace with pilot data before making any claim.",score:"Mean score (of 8)",pre:"pre",post:"post"},
 idn:{q:"Soal",of:"dari",conf:"Seberapa yakin?",sure:"Yakin",unsure:"Ragu",guess:"Menebak",next:"Soal berikutnya",see:"Lihat peta akarku",right:"Benar — peta menandai simpul ini sebagai kuat.",wrong:"Belum tepat. Jawaban spesifik itu memberi tahu hal berguna:",restart:"Ulangi diagnostik",noMis:"Tidak ada miskonsepsi terdeteksi",noMisBody:"Semua jawaban benar. Coba lab evaluasi, atau ulangi dan jawab sebagai pelajar yang sedang buntu — diagnosisnya adalah produknya.",root:"Akar utama untuk diperbaiki",also:"Juga terdeteksi",evidence:"kali dipilih",sureWrong:"⚠️ Yakin-tapi-salah: keyakinan tinggi pada miskonsepsi adalah sinyal terkuat untuk diperbaiki dulu — pelajar tidak akan mengoreksi sendiri hal yang ia kira sudah tahu.",repair:"Perbaiki akar ini (3 menit)",retest:"Sekarang soal baru — ide sama, angka baru:",check:"Periksa",retestRight:"✅ Terperbaiki. Miskonsepsi tidak muncul lagi di soal yang belum pernah kamu lihat — itulah hasil yang kami ukur.",retestWrong:"Miskonsepsi masih aktif. Itu data berguna, bukan kegagalan: perbaikan butuh representasi kedua (coba lagi batang visualnya, lalu tes ulang).",doesntFit:"Diagnosis ini tidak cocok untukku",doesntFitBody:"Dicatat. Label adalah hipotesis, bukan vonis — dalam pilot, guru meninjau setiap label, dan pelajar selalu bisa menolaknya.",simHead:["Miskonsepsi (simulasi)","Sebelum","Setelah perbaikan","Penurunan"],simFoot:"Asumsi: prevalensi miskonsepsi 5–55% menurut kemampuan; 62% miskonsepsi target terperbaiki; n=240 pelajar sintetis, ber-seed dan dapat direproduksi. Ganti dengan data pilot sebelum membuat klaim apa pun.",score:"Rata-rata skor (dari 8)",pre:"sebelum",post:"sesudah"}
};
const T=()=>STR[lang];

function renderQuestion(){
  const card=$("quizCard");
  $("progressLabel").textContent=`${Math.min(step,8)} / 8`;
  $("progressBar").style.width=`${Math.min(step,8)/8*100}%`;
  if(step>=QUESTIONS.length){card.innerHTML=`<p class="q-text">${result.correct} / ${result.total}</p><button class="btn" onclick="location.reload()">${T().restart}</button>`;return;}
  const q=QUESTIONS[step]; picked=null; confidence=null;
  card.innerHTML=`<p class="q-context">${T().q} ${step+1} ${T().of} 8 · ${L(q.context)}</p>
    <p class="q-text">${L(q.q)}</p>
    <div class="options">${q.options.map((o,i)=>`<button type="button" class="option" data-i="${i}">${L(o.t)}</button>`).join("")}</div>
    <div class="confidence"><span>${T().conf}</span>
      ${[["sure",T().sure],["unsure",T().unsure],["guess",T().guess]].map(([v,t])=>`<button type="button" class="chip" data-c="${v}">${t}</button>`).join("")}</div>
    <div id="feedback"></div>`;
  card.querySelectorAll(".option").forEach(b=>b.onclick=()=>{picked=+b.dataset.i;card.querySelectorAll(".option").forEach(x=>x.classList.toggle("selected",x===b));maybeFeedback();});
  card.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{confidence=b.dataset.c;card.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x===b));maybeFeedback();});
}
function maybeFeedback(){
  if(picked===null||!confidence)return;
  const q=QUESTIONS[step], opt=q.options[picked];
  answers[step]={choice:picked,confidence};
  const fb=$("feedback");
  fb.innerHTML=`<div class="feedback ${opt.correct?"":"wrong"}"><p>${opt.correct?T().right:T().wrong+(opt.mis?` <strong>${MISCONCEPTIONS[opt.mis][lang].name}</strong> — ${MISCONCEPTIONS[opt.mis][lang].why}`:"")}</p>
    <button class="btn primary" id="nextBtn" type="button">${step===7?T().see:T().next}</button></div>`;
  $("nextBtn").onclick=()=>{step++; if(step>=QUESTIONS.length){result=diagnose(answers);renderMap();renderRepair();document.getElementById("map").scrollIntoView({behavior:"smooth"});} renderQuestion();};
}
function renderMap(){
  const hot=new Set(result?result.ranked.map(r=>r.node):[]);
  const solid=new Set(result?result.mastered:[]);
  const pos=Object.fromEntries(NODES.map(n=>[n.id,n]));
  $("mapWrap").innerHTML=`<svg viewBox="0 0 760 320" role="img" aria-label="Prerequisite graph">
    ${EDGES.map(([a,b])=>`<line x1="${pos[a].x}" y1="${pos[a].y}" x2="${pos[b].x}" y2="${pos[b].y}" stroke="#2a4a3a" stroke-width="2.5"/>`).join("")}
    ${NODES.map(n=>`<g><circle cx="${n.x}" cy="${n.y}" r="34" fill="${hot.has(n.id)?"#4a211b":solid.has(n.id)?"#1d4a34":"#12261e"}" stroke="${hot.has(n.id)?"#ff8a7a":solid.has(n.id)?"#7be0a3":"#2a4a3a"}" stroke-width="2.5"/>
      <text x="${n.x}" y="${n.y+4}" text-anchor="middle" fill="#eef7f0" font-size="12.5" font-weight="650">${lang==="en"?n.en:n.idn}</text></g>`).join("")}
  </svg>`;
  const d=$("diagnosis");
  if(!result){d.innerHTML="";return;}
  if(!result.ranked.length){d.innerHTML=`<article class="diag-card"><span class="tag">${result.correct}/8</span><h3>${T().noMis}</h3><p>${T().noMisBody}</p></article>`;return;}
  d.innerHTML=result.ranked.map((r,i)=>{const m=MISCONCEPTIONS[r.mis][lang];return `<article class="diag-card ${i===0?"hot":""}">
    <span class="tag">${i===0?T().root:T().also} · ${r.count}× ${T().evidence}</span><h3>${m.name}</h3><p>${m.why}</p>
    ${result.sureWrong.includes(r.mis)?`<p>${T().sureWrong}</p>`:""}</article>`;}).join("")
    +`<article class="diag-card"><span class="tag">?</span><h3>${T().doesntFit}</h3><p>${T().doesntFitBody}</p></article>`;
}
function renderRepair(){
  const w=$("repairWrap");
  if(!result||!result.ranked.length){w.innerHTML=`<p class="muted">${lang==="en"?"Finish the diagnostic and your personalised repair + retest will appear here.":"Selesaikan diagnostik dan perbaikan + tes ulang personalmu akan muncul di sini."}</p>`;return;}
  const mis=result.ranked[0].mis, m=MISCONCEPTIONS[mis][lang], rt=RETEST[mis];
  w.innerHTML=`<h3>${T().repair}: ${m.name}</h3>
   <div class="repair-steps">
     <div class="step"><div class="num">1</div><p>${m.why}</p></div>
     <div class="step"><div class="num">2</div><p>${m.repair}</p>
       <div class="visual-bar"><div style="width:72%;background:#7be0a3">72</div><div style="width:28%;background:#ffd166">28</div></div>
       <p class="small muted">${lang==="en"?"See it: after a 20% then 10% discount on 100, you keep 72 — each percent shrinks what remains.":"Lihat: setelah diskon 20% lalu 10% dari 100, tersisa 72 — tiap persen menyusutkan sisanya."}</p></div>
     <div class="step"><div class="num">3</div><p>${T().retest}</p><p class="q-text" style="font-size:1.05rem">${L(rt.q)}</p>
       <div class="options">${rt.options.map((o,i)=>`<button type="button" class="option" data-r="${i}">${L(o.t)}</button>`).join("")}</div>
       <div id="retestFb"></div></div>
   </div>`;
  w.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{
    const ok=rt.options[+b.dataset.r].correct;
    $("retestFb").innerHTML=`<div class="feedback ${ok?"":"wrong"}"><p>${ok?T().retestRight:T().retestWrong}</p></div>`;
    try{localStorage.setItem("akarbelajar-last",JSON.stringify({mis,retestPassed:ok,at:new Date().toISOString()}));}catch(e){}
  });
}
$("simBtn").onclick=()=>{
  const s=simulate();
  const rows=Object.keys(MISCONCEPTIONS).map(k=>{
    const b=s.before[k],a=s.after[k],red=b?Math.round((1-a/b)*100):0;
    return `<tr><td>${MISCONCEPTIONS[k][lang].name}</td><td>${b}</td><td>${a}</td><td>−${red}%</td></tr>
      <tr><td colspan="4"><div class="bar-row"><span>${T().pre}</span><div class="bar-track"><div class="bar-fill" style="width:${b/s.n*100}%"></div></div><span>${Math.round(b/s.n*100)}%</span></div>
      <div class="bar-row"><span>${T().post}</span><div class="bar-track"><div class="bar-fill after" style="width:${a/s.n*100}%"></div></div><span>${Math.round(a/s.n*100)}%</span></div></td></tr>`;
  }).join("");
  $("simOut").innerHTML=`<p><strong>${T().score}:</strong> ${s.preMean} → ${s.postMean} &nbsp;·&nbsp; n=${s.n} (simulated)</p>
    <table class="sim-table"><thead><tr>${T().simHead.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>
    <p class="small muted">${T().simFoot}</p>`;
};
$("exportBtn").onclick=()=>{
  const payload={app:"AkarBelajar",exportedAt:new Date().toISOString(),answers,result,note:"Generated on-device. No data was sent anywhere."};
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));a.download="akarbelajar-report.json";a.click();URL.revokeObjectURL(a.href);
};
$("demoBtn").onclick=()=>{ // worked example: percentAdd path
  answers=QUESTIONS.map((q,i)=>{const idx=q.options.findIndex(o=>o.mis==="percentAdd"||o.mis==="percentOfWrong");return{choice:idx>=0?idx:q.options.findIndex(o=>o.correct),confidence:idx>=0?"sure":"unsure"};});
  step=QUESTIONS.length;result=diagnose(answers);renderQuestion();renderMap();renderRepair();
  document.getElementById("map").scrollIntoView({behavior:"smooth"});
};
const I18N={en:{},idn:{eyebrow:"ConstructEd 2026 · Memahami & Mendiagnosis",h1:"Jawaban salah adalah gejala.<br><span>Temukan akarnya.</span>",lede:"Kebanyakan kuis memberi tahu pelajar <em>bahwa</em> mereka salah. AkarBelajar membaca <em>jawaban salah mana</em> yang dipilih, menamai miskonsepsi di baliknya, mundur ke prasyarat yang hilang, memperbaikinya dalam tiga menit, lalu menguji ulang dengan soal baru yang tidak bisa dihafal.",start:"Mulai diagnostik 8 soal",demo:"Lihat contoh terkerja",t1:"Jalan offline di browser",t2:"Tanpa akun, data tidak meninggalkan perangkat",t3:"Untuk pelajar yang kembali setelah bertahun-tahun jauh dari sekolah",stat:"anak Indonesia usia akhir SD belum mahir membaca pada data pra-COVID terbaru yang dilaporkan brief Learning Poverty Bank Dunia / UNESCO-UIS (April 2024).",stat2:"Bertahun-tahun kemudian, banyak dari mereka adalah pekerja dan orang tua. Skor “4/10” tidak memberi tahu dari mana mulai lagi. Peta akar memberi tahu.",mini:"Contoh: “diskon 20% lalu 10% = 30%” bukan kecerobohan — itu prasyarat basis-persen yang hilang.",dEyebrow:"Langkah 1 · Diagnosis",dH:"Delapan soal, tiap jawaban salah berarti sesuatu",mEyebrow:"Langkah 2 · Lihat akarnya",mH:"Peta akar prasyaratmu",export:"Ekspor laporanku (.json)",rEyebrow:"Langkah 3 · Perbaiki & tes ulang",rH:"Perbaikan tiga menit, lalu soal yang belum pernah kamu lihat",lEyebrow:"Lab evaluasi · simulasi jujur",lH:"Bagaimana kami akan tahu ini bekerja — sebelum mengklaimnya",runSim:"Jalankan kohort simulasi (n=240)",simNotice:"⚠️ Semua di lab ini adalah simulasi berlabel jelas dengan asumsi tertulis. Ini instrumen pengukuran yang siap untuk pilot nyata — bukan bukti dari pelajar nyata, dan kami tidak pernah menyajikannya sebagai bukti.",eval1h:"Hasil utama",eval1:"Kemunculan ulang miskonsepsi pada soal tes-ulang isomorfik 7 hari kemudian — bukan soal yang sama, jadi hafalan tidak bisa menggelembungkan hasil.",eval2h:"Metrik pengaman",eval2:"Kalibrasi keyakinan (tingkat yakin-tapi-salah), waktu-perbaikan, dan titik berhenti per posisi soal, dipisah menurut kelas perangkat.",eval3h:"Desain pilot",eval3:"30–50 pelajar dewasa lewat pusat belajar komunitas, pre/post dengan bentuk soal berimbang, tinjauan guru atas setiap label diagnosis sebelum skala apa pun.",pEyebrow:"Kedalaman perencanaan",pH:"Dari prototipe ke ruang belajar",rm1h:"Sekarang (prototipe ini)",rm1:"Graf pecahan → persen → gaji/diskon, 8 soal diagnostik, perbaikan + tes ulang isomorfik, offline, dwibahasa EN/ID.",rm2h:"Pilot (bulan 1–2)",rm2:"Validasi label miskonsepsi dengan dua guru matematika Indonesia; kalibrasi kesulitan soal; tambah graf pemahaman bacaan.",rm3h:"Perluas (bulan 3–6)",rm3:"Dasbor guru yang menggabungkan peta akar kelas (di perangkat dulu), kartu perbaikan cetak untuk ruang minim koneksi, mata pelajaran lain sebagai graf — mesinnya agnostik mata pelajaran.",rm4h:"Risiko yang kami sebut",rm4:"Label yang salah bisa menyesatkan, jadi tiap diagnosis menunjukkan buktinya dan jalan keluar “ini tidak cocok untukku”. Simulasi tidak pernah dipasarkan sebagai hasil."}};
const orig={};document.querySelectorAll("[data-i18n]").forEach(el=>orig[el.dataset.i18n]=el.innerHTML);
$("langBtn").onclick=()=>{
  lang=lang==="en"?"idn":"en";
  $("langBtn").textContent=lang==="en"?"Bahasa Indonesia":"English";
  document.documentElement.lang=lang==="en"?"en":"id";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;el.innerHTML=lang==="en"?orig[k]:(I18N.idn[k]||orig[k]);});
  if(step<QUESTIONS.length)renderQuestion(); renderMap(); renderRepair();
};
renderQuestion();renderMap();renderRepair();
}
