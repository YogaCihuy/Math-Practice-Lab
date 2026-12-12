/* =========================================================================
   LEARN-MODES.JS — 3 cara belajar: Biasa, Flashcard, Mind Map
   Bergantung pada: script.js (sfx, shuffle, launchConfetti), learn-data.js
   ========================================================================= */

let currentTopic='tambah';
let currentMode='normal';
const TOPIC_TITLES={tambah:'Tambah ➕',kurang:'Kurang ➖',basic:'Kali ✖️',pembagian:'Bagi ➗',pangkat:'Pangkat 🔺',akar:'Akar √',faktorial:'Faktorial ❗'};

function showMode(){
  ['normal','flash','mind'].forEach(m=>{
    document.getElementById('mode-'+m).style.display=(m===currentMode)?'block':'none';
  });
  document.querySelectorAll('#belajar .modes button').forEach(b=>b.classList.toggle('active',b.dataset.mode===currentMode));
  document.querySelectorAll('#belajar .tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===currentTopic));
  if(currentMode==='normal'){
    document.querySelectorAll('#belajar .tab-content').forEach(t=>t.style.display='none');
    document.getElementById('tab-'+currentTopic).style.display='block';
  } else if(currentMode==='flash'){ startFlash(false); }
  else { renderMind(); }
}
function setTopic(t){ currentTopic=t; showMode(); }

document.querySelectorAll('#belajar .modes button').forEach(btn=>{
  btn.onclick=()=>{ sfx.click(); currentMode=btn.dataset.mode; showMode(); };
});

// =====================================================================
// FLASHCARD
// =====================================================================
const FS={deck:[],queue:[],known:0};

function startFlash(doShuffle){
  let deck=(typeof FLASH_DATA!=='undefined'&&FLASH_DATA[currentTopic]||[]).slice();
  if(doShuffle) deck=shuffle(deck);
  FS.deck=deck; FS.queue=deck.map((_,i)=>i); FS.known=0;
  drawFlash();
}

function drawFlash(){
  const box=document.getElementById('mode-flash');
  const total=FS.deck.length;
  const pct=total?Math.round(FS.known/total*100):0;
  const head=`<h2>🃏 Flashcard: ${TOPIC_TITLES[currentTopic]}</h2>`;

  if(total===0){ box.innerHTML=`<div class="card">${head}<p>Belum ada kartu untuk topik ini.</p></div>`; return; }

  if(FS.queue.length===0){
    box.innerHTML=`<div class="card fc-wrap">${head}
      <div class="fc-done"><div class="big-emoji">🎉</div>
      <p><b>Hebat!</b> Semua ${total} kartu sudah kamu kuasai.</p>
      <p>Mau ulang lagi untuk memantapkan, atau coba latihan soal?</p></div>
      <div class="fc-actions">
        <button class="btn secondary" id="fcRestart">↩️ Main Lagi</button>
        <button class="btn" id="fcGoQuiz">🎯 Latihan Soal</button>
      </div></div>`;
    document.getElementById('fcRestart').onclick=()=>{sfx.click();startFlash(true);};
    document.getElementById('fcGoQuiz').onclick=()=>{ sfx.click(); document.querySelector('.nav button[data-nav="latihan"]').click(); };
    sfx.finish(); launchConfetti();
    return;
  }

  const c=FS.deck[FS.queue[0]];
  box.innerHTML=`<div class="card fc-wrap">${head}
    <p>Baca pertanyaannya, tebak dulu jawabannya, lalu <b>balik kartu</b>. Kalau sudah bisa, tekan ✅. Kalau belum, tekan 🔁 dan kartunya muncul lagi nanti.</p>
    <div class="fc-meta"><span>Kartu tersisa: <b>${FS.queue.length}</b></span><span>Sudah bisa: <b>${FS.known}/${total}</b></span></div>
    <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div>
    <button type="button" class="fc-card" id="fcCard" aria-label="Kartu. Tekan untuk membalik">
      <span class="fc-inner">
        <span class="fc-face fc-front"><small>Pertanyaan ❓</small><span class="fc-text">${c.f}</span><small class="fc-tap">Ketuk kartu untuk membalik</small></span>
        <span class="fc-face fc-back"><small>Jawaban ✅</small><span class="fc-text">${c.b}</span><span class="fc-extra">${c.e||''}</span></span>
      </span>
    </button>
    <div class="fc-actions">
      <button class="btn secondary" id="fcAgain" disabled>🔁 Belum Hafal</button>
      <button class="btn secondary" id="fcFlip">🔄 Balik Kartu</button>
      <button class="btn" id="fcKnow" disabled>✅ Sudah Bisa</button>
    </div>
    <div class="fc-actions">
      <button class="btn secondary small" id="fcShuffle">🔀 Acak Kartu</button>
      <button class="btn secondary small" id="fcRestart">↩️ Mulai Ulang</button>
    </div></div>`;

  const card=document.getElementById('fcCard');
  const again=document.getElementById('fcAgain');
  const know=document.getElementById('fcKnow');
  const flip=()=>{
    sfx.click();
    const on=card.classList.toggle('flipped');
    again.disabled=!on; know.disabled=!on;
  };
  card.onclick=flip;
  document.getElementById('fcFlip').onclick=flip;
  again.onclick=()=>{ sfx.wrong(); FS.queue.push(FS.queue.shift()); drawFlash(); };
  know.onclick=()=>{ sfx.correct(); FS.queue.shift(); FS.known++; drawFlash(); };
  document.getElementById('fcShuffle').onclick=()=>{ sfx.click(); startFlash(true); };
  document.getElementById('fcRestart').onclick=()=>{ sfx.click(); startFlash(false); };
}

// =====================================================================
// MIND MAP  (peta pikiran radial, klik cabang untuk buka/tutup isinya)
// =====================================================================
const MM_COLORS=['#6558e8','#12805a','#c9354e','#96600a','#1f6fa8'];

function renderMind(){
  const box=document.getElementById('mode-mind');
  const data=typeof MIND_DATA!=='undefined'&&MIND_DATA[currentTopic];
  if(!data){ box.innerHTML='<div class="card"><p>Belum ada mind map untuk topik ini.</p></div>'; return; }

  const N=data.branches.length;
  const sector=360/N;
  const rad=d=>d*Math.PI/180;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const pos=(deg,rx,ry)=>({x:clamp(50+rx*Math.cos(rad(deg)),11,89),y:clamp(50+ry*Math.sin(rad(deg)),8,92)});
  const curve=(a,b)=>{
    const mx=(a.x+b.x)/2, my=(a.y+b.y)/2, dx=b.x-a.x, dy=b.y-a.y;
    return `M${a.x} ${a.y} Q${mx-dy*0.12} ${my+dx*0.12} ${b.x} ${b.y}`;
  };

  const center={x:50,y:50};
  let lines='', nodes='';
  data.branches.forEach((br,i)=>{
    const col=MM_COLORS[i%MM_COLORS.length];
    const ang=-90+sector*i+sector/2;
    const bp=pos(ang,22,27);
    lines+=`<path d="${curve(center,bp)}" stroke="${col}" stroke-width="3.5"/>`;
    nodes+=`<button type="button" class="mm-node mm-branch" data-b="${i}" aria-expanded="true" style="left:${bp.x}%;top:${bp.y}%;--c:${col}">${br.label}</button>`;
    const n=br.leaves.length;
    const step=Math.min(28,sector/3.2)*(n===2?1.7:1);
    br.leaves.forEach((lf,j)=>{
      const f=j%2?0.8:1; // daun tengah sedikit lebih dekat supaya tidak bertumpuk
      const lp=pos(ang+(j-(n-1)/2)*step,44*f,45*f);
      lines+=`<path class="mm-line" data-b="${i}" d="${curve(bp,lp)}" stroke="${col}" stroke-width="2"/>`;
      nodes+=`<span class="mm-node mm-leaf" data-b="${i}" style="left:${lp.x}%;top:${lp.y}%;--c:${col}">${lf}</span>`;
    });
  });

  box.innerHTML=`<div class="card">
    <h2>🧠 Mind Map: ${TOPIC_TITLES[currentTopic]}</h2>
    <p>Peta pikiran merangkum satu topik dalam satu gambar. Ketuk <b>cabang berwarna</b> untuk membuka atau menutup isinya. Coba tutup semua, lalu tebak isinya!</p>
    <div class="fc-actions" style="justify-content:flex-start">
      <button class="btn secondary small" id="mmOpen">👁️ Buka Semua</button>
      <button class="btn secondary small" id="mmClose">🙈 Tutup Semua (uji ingatan)</button>
    </div>
    <p class="mm-hint">Di layar kecil, geser peta ke samping ↔️</p>
    <div class="mm-scroll"><div class="mm-canvas">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
      <div class="mm-node mm-center" style="left:50%;top:50%">${data.center}</div>
      ${nodes}
    </div></div></div>`;

  const setBranch=(i,open)=>{
    box.querySelectorAll(`[data-b="${i}"]`).forEach(el=>{
      if(el.classList.contains('mm-branch')) el.setAttribute('aria-expanded',open);
      else el.classList.toggle('mm-hidden',!open);
    });
  };
  box.querySelectorAll('.mm-branch').forEach(b=>{
    b.onclick=()=>{ sfx.click(); setBranch(b.dataset.b,b.getAttribute('aria-expanded')!=='true'); };
  });
  document.getElementById('mmOpen').onclick=()=>{ sfx.click(); data.branches.forEach((_,i)=>setBranch(i,true)); };
  document.getElementById('mmClose').onclick=()=>{ sfx.click(); data.branches.forEach((_,i)=>setBranch(i,false)); };
}
