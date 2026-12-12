// ---------- RENDER TRIK DARI DATA (tricks-data.js) ----------
function renderTrickCard(t,idx,total){
  const examplesHtml=(t.examples||[]).map(ex=>`<div class="example"><b>Contoh:</b> ${ex}</div>`).join('');
  const numbering=total>1?`Trik ${idx+1}: `:'';
  return `<div class="card trick-card">
    <h2>💡 ${numbering}${t.title}</h2>
    <p>${t.description}</p>
    <div class="formula">${t.trick}</div>
    ${examplesHtml}
  </div>`;
}
function renderAllTricks(){
  if(typeof TRICKS_DATA==='undefined') return;
  Object.keys(TRICKS_DATA).forEach(cat=>{
    const container=document.getElementById('tricks-'+cat);
    if(!container) return;
    const list=TRICKS_DATA[cat];
    container.innerHTML=list.map((t,i)=>renderTrickCard(t,i,list.length)).join('');
  });
}
renderAllTricks();

// ---------- MAINAN ANGKA (demo interaktif di halaman Belajar) ----------
const rep=(e,n)=>Array(n).fill(e).join('');
const gridHtml=s=>`<div class="sq-grid" style="grid-template-columns:repeat(${s},24px)">${rep('<i></i>',s*s)}</div>`;
const DEMOS={
  tambah:{
    title:'🎮 Mainan Angka: Tambah',
    intro:'Geser tombolnya, lihat apel dan jeruk bergabung!',
    ctrls:[{id:'a',label:'Jumlah apel 🍎',min:1,max:10,val:3},{id:'b',label:'Jumlah jeruk 🍊',min:1,max:10,val:4}],
    draw:v=>({
      board:`<span>${rep('<span class="item">🍎</span>',v.a)}</span><span class="op">+</span><span>${rep('<span class="item">🍊</span>',v.b)}</span>`,
      text:`${v.a} + ${v.b} = ${v.a+v.b}`,
      say:`${v.a} apel digabung ${v.b} jeruk. Semuanya ada ${v.a+v.b} buah!`})
  },
  kurang:{
    title:'🎮 Mainan Angka: Kurang',
    intro:'Geser untuk mengambil kue. Kue yang diambil jadi pudar.',
    ctrls:[{id:'a',label:'Jumlah kue 🧁',min:1,max:12,val:8},{id:'b',label:'Kue yang diambil',min:0,max:12,val:3,cap:'a'}],
    draw:v=>({
      board:Array.from({length:v.a},(_,i)=>`<span class="item${i>=v.a-v.b?' gone':''}">🧁</span>`).join(''),
      text:`${v.a} − ${v.b} = ${v.a-v.b}`,
      say:`Ada ${v.a} kue. Diambil ${v.b}. Tersisa ${v.a-v.b} kue.`})
  },
  kali:{
    title:'🎮 Mainan Angka: Kali',
    intro:'Atur jumlah piring dan isi tiap piring. Lihat kali = tambah berulang!',
    ctrls:[{id:'a',label:'Jumlah piring 🍽️',min:1,max:6,val:3},{id:'b',label:'Isi tiap piring 🍪',min:1,max:8,val:4}],
    draw:v=>({
      board:Array.from({length:v.a},()=>`<div class="group">${rep('🍪',v.b)}</div>`).join(''),
      text:`${v.a} × ${v.b} = ${Array(v.a).fill(v.b).join(' + ')} = ${v.a*v.b}`,
      say:`${v.a} piring, tiap piring ${v.b} kue. Semuanya ${v.a*v.b} kue!`})
  },
  bagi:{
    title:'🎮 Mainan Angka: Bagi',
    intro:'Permen dibagi rata ke teman-teman. Perhatikan: bagi dan kali saling menjaga!',
    ctrls:[{id:'f',label:'Jumlah teman 🧒',min:1,max:6,val:3},{id:'e',label:'Permen tiap teman 🍬',min:1,max:8,val:4}],
    draw:v=>({
      board:Array.from({length:v.f},()=>`<div class="group">🧒<br>${rep('🍬',v.e)}</div>`).join(''),
      text:`${v.f*v.e} ÷ ${v.f} = ${v.e}`,
      say:`${v.f*v.e} permen dibagi rata ke ${v.f} teman, tiap teman dapat ${v.e}. Cek: ${v.f} × ${v.e} = ${v.f*v.e} ✅`})
  },
  pangkat:{
    title:'🎮 Mainan Angka: Pangkat Dua',
    intro:'Geser panjang sisinya. Persegi ini selalu jumlah kotaknya sisi × sisi.',
    ctrls:[{id:'s',label:'Panjang sisi',min:1,max:9,val:3}],
    draw:v=>({board:gridHtml(v.s),text:`${v.s}² = ${v.s} × ${v.s} = ${v.s*v.s}`,say:`Ada ${v.s} baris, tiap baris ${v.s} kotak. Jadi ${v.s*v.s} kotak.`})
  },
  akar:{
    title:'🎮 Mainan Angka: Akar',
    intro:'Lihat persegi ini. Kalau kamu tahu jumlah kotak, kamu bisa cari satu sisinya.',
    ctrls:[{id:'s',label:'Panjang sisi',min:1,max:9,val:4}],
    draw:v=>({board:gridHtml(v.s),text:`√${v.s*v.s} = ${v.s}`,say:`Ada ${v.s*v.s} kotak tersusun jadi persegi. Satu sisinya ${v.s} kotak.`})
  },
  faktorial:{
    title:'🎮 Mainan Angka: Faktorial',
    intro:'Tambah bukunya. Lihat berapa banyak cara menyusunnya!',
    ctrls:[{id:'n',label:'Jumlah buku 📚',min:1,max:7,val:3}],
    draw:v=>{
      let f=1; for(let i=2;i<=v.n;i++) f*=i;
      const steps=Array.from({length:v.n},(_,i)=>v.n-i).join(' × ');
      return {board:rep('<span class="item">📕</span>',v.n),text:`${v.n}! = ${steps} = ${f}`,say:`${v.n} buku bisa disusun berjajar dengan ${f} cara yang berbeda.`};
    }
  }
};
function buildDemo(el){
  const d=DEMOS[el.dataset.demo]; if(!d) return;
  const uid='demo-'+el.dataset.demo;
  el.innerHTML=`<h2>${d.title}</h2><p>${d.intro}</p>`+
    d.ctrls.map(c=>`<div class="demo-ctrl"><label for="${uid}-${c.id}">${c.label} <output id="${uid}-${c.id}-o">${c.val}</output></label>
      <input type="range" id="${uid}-${c.id}" min="${c.min}" max="${c.max}" value="${c.val}"></div>`).join('')+
    `<div class="board" id="${uid}-board" aria-live="polite"></div><div class="demo-text" id="${uid}-text"></div><div class="demo-say" id="${uid}-say"></div>`;
  const inputs={}; d.ctrls.forEach(c=>inputs[c.id]=document.getElementById(`${uid}-${c.id}`));
  function update(){
    const v={};
    d.ctrls.forEach(c=>{
      if(c.cap){ inputs[c.id].max=inputs[c.cap].value; }
      v[c.id]=parseInt(inputs[c.id].value,10);
      document.getElementById(`${uid}-${c.id}-o`).textContent=v[c.id];
    });
    const r=d.draw(v);
    document.getElementById(`${uid}-board`).innerHTML=r.board;
    document.getElementById(`${uid}-text`).textContent=r.text;
    document.getElementById(`${uid}-say`).textContent=r.say;
  }
  d.ctrls.forEach(c=>inputs[c.id].addEventListener('input',update));
  update();
}
document.querySelectorAll('[data-demo]').forEach(buildDemo);

// ---------- SOUND EFFECTS (Web Audio API, tanpa file eksternal) ----------
let soundOn=true;
let audioCtx=null;
function getCtx(){
  if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended') audioCtx.resume();
  return audioCtx;
}
function beep(freq,dur,type='sine',vol=0.15,delay=0){
  if(!soundOn) return;
  const ctx=getCtx();
  const osc=ctx.createOscillator();
  const gain=ctx.createGain();
  osc.type=type; osc.frequency.value=freq;
  gain.gain.setValueAtTime(vol, ctx.currentTime+delay);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+delay+dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(ctx.currentTime+delay);
  osc.stop(ctx.currentTime+delay+dur);
}
const sfx={
  click:()=>beep(440,0.08,'square',0.08),
  start:()=>{beep(523,0.1);beep(659,0.1,'sine',0.15,0.1);beep(784,0.15,'sine',0.15,0.2);},
  correct:()=>{beep(660,0.1,'sine',0.18);beep(880,0.15,'sine',0.18,0.1);},
  wrong:()=>{beep(220,0.25,'sawtooth',0.15);},
  finish:()=>{beep(523,0.12);beep(659,0.12,'sine',0.18,0.12);beep(784,0.12,'sine',0.18,0.24);beep(1047,0.25,'sine',0.2,0.36);}
};
document.getElementById('soundToggle').onclick=function(){
  soundOn=!soundOn;
  this.textContent=soundOn?'🔊':'🔇';
  if(soundOn) sfx.click();
};

// ---------- CONFETTI ----------
function launchConfetti(){
  const layer=document.getElementById('confetti-layer');
  const emojis=['🎉','✨','⭐','🎊','💫'];
  for(let i=0;i<28;i++){
    const el=document.createElement('span');
    el.className='confetti-piece';
    el.textContent=emojis[rnd(0,emojis.length-1)];
    el.style.left=rnd(0,100)+'vw';
    el.style.animationDuration=(rnd(18,32)/10)+'s';
    el.style.fontSize=(rnd(12,26))+'px';
    layer.appendChild(el);
    setTimeout(()=>el.remove(),3300);
  }
}

// ---------- NAVIGATION ----------
document.querySelectorAll('.nav button[data-nav]').forEach(btn=>{
  btn.onclick=()=>{
    sfx.click();
    document.querySelectorAll('.nav button[data-nav]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.wrap > section').forEach(s=>s.classList.remove('active'));
    document.getElementById(btn.dataset.nav).classList.add('active');
    if(btn.dataset.nav==='statistik' && typeof renderStatsCloud==='function') renderStatsCloud();
  };
});
// tab topik materi (jangan ikut tab Login/Daftar). Isinya diatur di learn-modes.js
document.querySelectorAll('#belajar .tabs button').forEach(btn=>{
  btn.onclick=()=>{ sfx.click(); setTopic(btn.dataset.tab); };
});

// ---------- HELPER SOAL ----------
function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a;}
function pick(a){return a[rnd(0,a.length-1)];}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
function factorial(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
function doubleFactorial(n){let r=1;for(let i=n;i>1;i-=2)r*=i;return r;}
function factSteps(n){return Array.from({length:n},(_,i)=>n-i).join(' × ');}
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
function sup(n){return String(n).split('').map(d=>SUP[d]).join('');}
const NAMES=['Budi','Sari','Dina','Rafi','Tia','Adit','Nina','Joko'];
const ITEMS=[['apel','🍎'],['permen','🍬'],['kelereng','🔵'],['stiker','⭐'],['balon','🎈'],['kue','🧁'],['pensil','✏️'],['bunga','🌼']];

// Bentuk objek soal. Opsional: visual (emoji), opts (pilihan ganda), extra (tambahan detik)
function Q(q,ans,expl,hint,o){return Object.assign({q,ans,expl,hint:hint||''},o||{});}
function makeOpts(ans){
  const set=new Set([ans]);
  const pool=[-10,-5,-3,-2,-1,1,2,3,5,10];
  let guard=0;
  while(set.size<4 && guard++<200){
    const v=ans+pick(pool);
    if(v>=0) set.add(v);
  }
  let k=1; while(set.size<4){ set.add(ans+10+k++); }
  return shuffle([...set]);
}
function asChoice(q){q.opts=makeOpts(q.ans);return q;}
// rantai langkah tambah/kurang per puluhan & satuan
function parts(b){return [Math.floor(b/100)*100,Math.floor(b%100/10)*10,b%10].filter(x=>x>0);}
function addChain(a,b){let cur=a;return parts(b).map(p=>{const s=`${cur} + ${p} = ${cur+p}`;cur+=p;return s;}).join(', lalu ');}
function subChain(a,b){let cur=a;return parts(b).map(p=>{const s=`${cur} − ${p} = ${cur-p}`;cur-=p;return s;}).join(', lalu ');}

// ---------- TAMBAH ----------
function genTambah(level){
  const R=level==='easy'?[1,9]:level==='medium'?[11,69]:[120,640];
  const a=rnd(...R), b=rnd(...R);
  const nm=pick(NAMES), [it,em]=pick(ITEMS);
  const types=level==='easy'?['direct','story','missing','choice','pattern']
    :level==='medium'?['direct','story','missing','choice','pattern','three']
    :['direct','story','missing','three','pattern','tricky'];
  const t=pick(types);
  const small=level==='easy';
  const hintAdd=small?'Mulai dari angka pertama, lalu hitung maju pakai jari 🖐️':'Pecah angka kedua jadi puluhan dan satuan, tambah satu per satu';
  const direct=()=>Q(`${a} + ${b} = ?`,a+b,small?`${a} + ${b}: mulai dari ${a}, hitung maju ${b} kali → ${a+b}`:addChain(a,b)+` → ${a+b}`,hintAdd,small?{visual:rep('🍎',a)+' ➕ '+rep('🍊',b)}:{});
  if(t==='direct') return direct();
  if(t==='choice') return asChoice(direct());
  if(t==='story') return Q(`${nm} punya ${a} ${it}. Lalu ${nm} dikasih ${b} ${it} lagi. Sekarang ${nm} punya berapa ${it}?`,a+b,`${a} + ${b} = ${a+b}`,'Kata "dikasih lagi" artinya digabung. Pakai tambah!',{extra:10,visual:a+b<=14?rep(em,a)+' ➕ '+rep(em,b):''});
  if(t==='missing') return Q(`${a} + ? = ${a+b}`,b,`${a+b} − ${a} = ${b}. Jadi ${a} + ${b} = ${a+b}`,`Kebalikan tambah itu kurang. Coba hitung ${a+b} − ${a}`);
  if(t==='pattern'){
    const d=level==='easy'?rnd(1,5):level==='medium'?rnd(5,15):rnd(20,90);
    const s=rnd(1,level==='easy'?10:level==='medium'?50:200);
    return Q(`Lanjutkan pola: ${s}, ${s+d}, ${s+2*d}, ${s+3*d}, ?`,s+4*d,`Polanya selalu ditambah ${d}. Jadi ${s+3*d} + ${d} = ${s+4*d}`,'Lihat selisih dua angka yang bersebelahan',{extra:5});
  }
  if(t==='three'){
    const r=level==='medium'?[5,30]:[20,200];
    const x=rnd(...r),y=rnd(...r),z=rnd(...r);
    return Q(`${x} + ${y} + ${z} = ?`,x+y+z,`${x} + ${y} = ${x+y}, lalu ${x+y} + ${z} = ${x+y+z}`,'Tambahkan dua angka dulu, hasilnya baru tambah angka ketiga',{extra:5});
  }
  // tricky (hard)
  const r=rnd(1,2), x=rnd(2,9)*100-r, y=rnd(15,99);
  return Q(`${x} + ${y} = ?`,x+y,`${x} hampir ${x+r}. ${x+r} + ${y} = ${x+r+y}, lalu kurangi ${r} → ${x+y}`,`Anggap ${x} jadi ${x+r} dulu, nanti hasilnya dikurangi ${r}`);
}

// ---------- KURANG ----------
function genKurang(level){
  let a,b;
  if(level==='easy'){ a=rnd(3,10); b=rnd(1,a-1); }
  else if(level==='medium'){ a=rnd(25,99); b=rnd(11,a-5); }
  else { a=rnd(250,950); b=rnd(110,a-20); }
  const nm=pick(NAMES), [it,em]=pick(ITEMS);
  const types=level==='easy'?['direct','story','missing','choice','pattern']
    :level==='medium'?['direct','story','missing','choice','pattern','three']
    :['direct','story','missing','three','pattern','tricky'];
  const t=pick(types);
  const small=level==='easy';
  const direct=()=>Q(`${a} − ${b} = ?`,a-b,small?`${a} − ${b}: mulai dari ${a}, hitung mundur ${b} kali → ${a-b}`:subChain(a,b)+` → ${a-b}`,small?`Ambil ${b} dari ${a}. Hitung mundur pakai jari 🖐️`:'Pecah angka kedua jadi puluhan dan satuan, kurangi satu per satu',small?{visual:rep('🍎',a)}:{});
  if(t==='direct') return direct();
  if(t==='choice') return asChoice(direct());
  if(t==='story') return Q(`${nm} punya ${a} ${it}. ${nm} memberikan ${b} ${it} ke temannya. Sisa ${it} ${nm} ada berapa?`,a-b,`${a} − ${b} = ${a-b}`,'Kata "memberikan" dan "sisa" artinya dikurangi. Pakai kurang!',{extra:10,visual:small?rep(em,a):''});
  if(t==='missing'){
    if(Math.random()<0.5) return Q(`${a} − ? = ${a-b}`,b,`${a} − ${a-b} = ${b}. Cek: ${a} − ${b} = ${a-b}`,`Cari berapa yang diambil. Coba hitung ${a} − ${a-b}`);
    return Q(`? − ${b} = ${a-b}`,a,`${a-b} + ${b} = ${a}. Cek: ${a} − ${b} = ${a-b}`,`Kebalikan kurang itu tambah. Coba hitung ${a-b} + ${b}`);
  }
  if(t==='pattern'){
    const d=level==='easy'?rnd(1,3):level==='medium'?rnd(5,15):rnd(20,70);
    const s=4*d+rnd(1,level==='easy'?5:level==='medium'?20:100);
    return Q(`Lanjutkan pola: ${s}, ${s-d}, ${s-2*d}, ${s-3*d}, ?`,s-4*d,`Polanya selalu dikurangi ${d}. Jadi ${s-3*d} − ${d} = ${s-4*d}`,'Lihat selisih dua angka yang bersebelahan',{extra:5});
  }
  if(t==='three'){
    const A=level==='medium'?rnd(60,99):rnd(500,950), B=rnd(5,level==='medium'?20:150), C=rnd(5,level==='medium'?20:150);
    return Q(`${A} − ${B} − ${C} = ?`,A-B-C,`${A} − ${B} = ${A-B}, lalu ${A-B} − ${C} = ${A-B-C}`,'Kurangi satu per satu dari kiri ke kanan',{extra:5});
  }
  // tricky (hard)
  const r=rnd(1,2), y=rnd(2,5)*100-r, x=rnd(y+30,y+380);
  return Q(`${x} − ${y} = ?`,x-y,`${y} hampir ${y+r}. ${x} − ${y+r} = ${x-y-r}, lalu tambah ${r} → ${x-y}`,`Kurangi ${y+r} dulu (lebih gampang), lalu tambahkan ${r} kembali`);
}

// ---------- KALI ----------
function genPerkalian(level){
  const nm=pick(NAMES), [it,em]=pick(ITEMS);
  const types=level==='easy'?['direct','story','missing','choice','skip']
    :level==='medium'?['direct','nine','story','missing','choice','skip','bigger']
    :['direct','square5','story','missing','double','five','bigger'];
  const t=pick(types);
  if(level==='easy'){
    const a=rnd(2,9), b=rnd(2,9);
    const direct=()=>Q(`${a} × ${b} = ?`,a*b,`${a} × ${b} = ${Array(a).fill(b).join(' + ')} = ${a*b}`,`${a} × ${b} artinya ${a} kelompok, isi tiap kelompok ${b}. Tambahkan ${b} sebanyak ${a} kali`,(a<=5&&b<=6)?{visual:Array(a).fill(rep('🍪',b)).join(' | ')}:{});
    if(t==='direct') return direct();
    if(t==='choice') return asChoice(direct());
    if(t==='story') return Q(`Ada ${a} piring. Di tiap piring ada ${b} ${it}. Semuanya ada berapa ${it}?`,a*b,`${a} × ${b} = ${a*b}`,'Kata "tiap" artinya pakai kali',{extra:10,visual:(a<=5&&b<=6)?Array(a).fill(rep(em,b)).join(' | '):''});
    if(t==='missing') return Q(`${a} × ? = ${a*b}`,b,`${a*b} ÷ ${a} = ${b}, karena ${a} × ${b} = ${a*b}`,`Kebalikan kali itu bagi. Coba hitung ${a*b} ÷ ${a}`);
    const s=rnd(2,9); // skip
    return Q(`Lanjutkan pola: ${s}, ${2*s}, ${3*s}, ?`,4*s,`Tiap lompatan ditambah ${s}. Jadi ${3*s} + ${s} = ${4*s}`,`Lompat ${s} langkah setiap kali`,{extra:5});
  }
  if(level==='medium'){
    const a=rnd(12,30), b=rnd(2,9);
    const tens=Math.floor(a/10)*10, ones=a-tens;
    const direct=()=>Q(`${a} × ${b} = ?`,a*b,`${tens} × ${b} = ${tens*b}, ${ones} × ${b} = ${ones*b}. Jumlah = ${a*b}`,'Pecah angkanya jadi puluhan dan satuan, kalikan masing-masing');
    if(t==='direct') return direct();
    if(t==='choice') return asChoice(direct());
    if(t==='nine'){ const n=rnd(11,30); return Q(`${n} × 9 = ?`,n*9,`Trik ×9: ${n} × 10 − ${n} = ${n*10} − ${n} = ${n*9}`,`Kalikan 10 dulu, lalu kurangi ${n}`); }
    if(t==='story'){ const x=rnd(6,15), y=rnd(6,12); return Q(`${nm} membeli ${x} bungkus ${it}. Isi tiap bungkus ${y}. Total ${it} ${nm} ada berapa?`,x*y,`${x} × ${y} = ${x*y}`,'Kata "tiap bungkus" artinya kali',{extra:10}); }
    if(t==='missing'){ const x=rnd(3,9), y=rnd(6,15); return Q(`${x} × ? = ${x*y}`,y,`${x*y} ÷ ${x} = ${y}`,`Coba bagi ${x*y} dengan ${x}`); }
    if(t==='skip'){ const s=rnd(11,25); return Q(`Lanjutkan pola: ${s}, ${2*s}, ${3*s}, ?`,4*s,`Tiap lompatan ditambah ${s}. ${3*s} + ${s} = ${4*s}`,`Tambah ${s} setiap kali`,{extra:5}); }
    // bigger
    return biggerQ(2,9);
  }
  // hard
  if(t==='square5'){ const x=rnd(1,9), n=x*10+5, head=x*(x+1);
    return Q(`${n}² = ?`,head*100+25,`Trik kuadrat akhiran 5: ${x}×${x+1}=${head}, tempel 25 → ${head*100+25}`,`Ambil ${x}, kalikan dengan ${x+1}, lalu tempel angka 25`); }
  if(t==='story'){ const x=rnd(12,25), y=rnd(11,20); return Q(`Di sekolah ada ${x} kelas. Tiap kelas ada ${y} murid. Semua murid ada berapa?`,x*y,`${x} × ${y} = ${x*y}`,`Pecah ${y} jadi 10 + ${y-10}. Kalikan masing-masing lalu jumlahkan`,{extra:15}); }
  if(t==='missing'){ const x=rnd(11,19), y=rnd(3,9); return Q(`${x} × ? = ${x*y}`,y,`${x*y} ÷ ${x} = ${y}`,`Coba tebak: ${x} × 3, ${x} × 4, dan seterusnya`,{extra:5}); }
  if(t==='double'){ const n=rnd(12,60); return Q(`${n} × 4 = ?`,n*4,`Trik ×4: ${n} × 2 = ${n*2}, lalu × 2 = ${n*4}`,'Gandakan dua kali',{extra:5}); }
  if(t==='five'){ const n=rnd(12,80); return Q(`${n} × 5 = ?`,n*5,`Trik ×5: ${n} × 10 = ${n*10}, lalu ÷ 2 = ${n*5}`,`Kali 10 dulu lalu bagi 2`,{extra:5}); }
  if(t==='bigger') return biggerQ(6,15);
  const a=rnd(11,25), b=rnd(11,25);
  return Q(`${a} × ${b} = ?`,a*b,`${a} × ${b}: ${a} × 10 = ${a*10}, ${a} × ${b-10} = ${a*(b-10)}. Jumlah = ${a*b}`,`Pecah ${b} jadi 10 + ${b-10}`,{extra:10});
}
function biggerQ(lo,hi){
  let a,b,c,d,tries=0;
  do{ a=rnd(lo,hi);b=rnd(lo,hi);c=rnd(lo,hi);d=rnd(lo,hi);tries++; }while(a*b===c*d && tries<50);
  const big=Math.max(a*b,c*d);
  return Q(`Mana yang lebih besar: ${a} × ${b} atau ${c} × ${d}? Tulis hasil yang lebih besar.`,big,`${a} × ${b} = ${a*b} dan ${c} × ${d} = ${c*d}. Yang lebih besar: ${big}`,'Hitung keduanya, lalu pilih yang paling besar',{extra:10});
}

// ---------- BAGI ----------
function genPembagian(level){
  const nm=pick(NAMES), [it,em]=pick(ITEMS);
  const types=level==='easy'?['direct','story','missing','choice','half']
    :level==='medium'?['five','direct','story','missing','sisa','choice']
    :['four','five','direct','story','missing','sisa'];
  const t=pick(types);
  let a,b;
  if(level==='easy'){ b=rnd(2,9); a=rnd(2,9); }
  else if(level==='medium'){ b=rnd(2,9); a=rnd(10,20); }
  else { b=rnd(6,12); a=rnd(12,30); }
  const n=a*b;
  const direct=()=>Q(`${n} ÷ ${b} = ?`,a,`${n} ÷ ${b} = ${a}, karena ${b} × ${a} = ${n}`,`Cari angka yang kalau dikali ${b} hasilnya ${n}`,(level==='easy'&&n<=30)?{visual:rep('🍬',n)}:{});
  if(t==='direct') return direct();
  if(t==='choice') return asChoice(direct());
  if(t==='half'){ const h=rnd(2,20); return Q(`Setengah dari ${h*2} adalah?`,h,`${h*2} ÷ 2 = ${h}`,'Bagi dua sama besar',{}); }
  if(t==='five'){ const x=level==='hard'?rnd(15,80):rnd(2,40); return Q(`${x*5} ÷ 5 = ?`,x,`Trik ÷5: ${x*5} × 2 = ${x*10}, lalu ÷ 10 = ${x}`,'Kalikan 2 dulu, lalu bagi 10',{extra:5}); }
  if(t==='four'){ const x=rnd(10,60); return Q(`${x*4} ÷ 4 = ?`,x,`Trik ÷4: ${x*4} ÷ 2 = ${x*2}, lalu ÷ 2 = ${x}`,'Bagi 2 dua kali',{extra:5}); }
  if(t==='story') return Q(`${nm} punya ${n} ${it}. ${nm} mau bagi rata ke ${b} teman. Tiap teman dapat berapa ${it}?`,a,`${n} ÷ ${b} = ${a}`,'Kata "bagi rata" artinya pakai bagi',{extra:10});
  if(t==='missing'){
    if(Math.random()<0.5) return Q(`? ÷ ${b} = ${a}`,n,`${b} × ${a} = ${n}`,`Kebalikan bagi itu kali. Coba hitung ${b} × ${a}`,{extra:5});
    return Q(`${n} ÷ ? = ${a}`,b,`${n} ÷ ${a} = ${b}, karena ${a} × ${b} = ${n}`,`Cari angka yang dikali ${a} hasilnya ${n}`,{extra:5});
  }
  // sisa
  const bb=rnd(2,9), qq=rnd(2,level==='hard'?12:6), r=rnd(1,bb-1), nn=bb*qq+r;
  return Q(`${nn} ${it} dibagi rata ke ${bb} anak. Sisa ${it} berapa?`,r,`${bb} × ${qq} = ${bb*qq}. ${nn} − ${bb*qq} = ${r}. Jadi sisanya ${r}`,`Cari kelipatan ${bb} yang paling dekat tapi tidak lebih dari ${nn}`,{extra:10});
}

// ---------- PANGKAT ----------
function genPangkat(level){
  const types=level==='easy'?['sq','story','missing','choice','ten']
    :level==='medium'?['cube','sq2','story','missing','two','choice']
    :['square5','sq3','missing','pow4','two'];
  const t=pick(types);
  if(level==='easy'){
    const a=rnd(2,9);
    const direct=()=>Q(`${a}² = ?`,a*a,`${a}² = ${a} × ${a} = ${a*a}`,`Kalikan ${a} dengan dirinya sendiri`);
    if(t==='sq') return direct();
    if(t==='choice') return asChoice(direct());
    if(t==='story'){ const s=rnd(2,6); return Q(`Kotak persegi: ada ${s} baris, tiap baris ${s} kotak kecil. Semuanya ada berapa kotak kecil?`,s*s,`${s} × ${s} = ${s*s}`,'Baris dikali kotak per baris',{extra:10,visual:Array(s).fill(rep('🟪',s)).join('<br>')}); }
    if(t==='missing') return Q(`?² = ${a*a}`,a,`${a} × ${a} = ${a*a}`,`Cari angka yang dikali dirinya sendiri hasilnya ${a*a}`,{extra:5});
    const k=rnd(2,3); return Q(`10${sup(k)} = ?`,10**k,`10${sup(k)} = ${Array(k).fill(10).join(' × ')} = ${10**k}`,`Angka 1 diikuti ${k} buah nol`);
  }
  if(level==='medium'){
    const a=rnd(2,6);
    const cube=()=>Q(`${a}³ = ?`,a**3,`${a}³ = ${a} × ${a} × ${a} = ${a**3}`,`Kalikan ${a} sebanyak 3 kali. Kalikan dua dulu, hasilnya kalikan lagi`);
    if(t==='cube') return cube();
    if(t==='choice') return asChoice(cube());
    if(t==='sq2'){ const x=rnd(11,15); return Q(`${x}² = ?`,x*x,`${x} × ${x}: ${x} × 10 = ${x*10}, ${x} × ${x-10} = ${x*(x-10)}. Jumlah = ${x*x}`,`Pecah ${x} jadi 10 + ${x-10}`,{extra:5}); }
    if(t==='story'){ const s=rnd(2,4); return Q(`Kubus mainan sisinya ${s} kotak kecil (panjang, lebar, tinggi sama). Isinya ada berapa kubus kecil?`,s**3,`${s}³ = ${s} × ${s} × ${s} = ${s**3}`,'Panjang × lebar × tinggi',{extra:10}); }
    if(t==='missing') return Q(`?³ = ${a**3}`,a,`${a} × ${a} × ${a} = ${a**3}`,`Coba angka 2, 3, 4... yang dikali 3 kali hasilnya ${a**3}`,{extra:10});
    const n=rnd(4,9); return Q(`2${sup(n)} = ?`,2**n,`2${sup(n)} = ${Array(n).fill(2).join(' × ')} = ${2**n}`,'Gandakan angka 2 terus-menerus',{extra:5});
  }
  if(t==='square5'){ const x=rnd(1,9), n=x*10+5, head=x*(x+1);
    return Q(`${n}² = ?`,head*100+25,`Trik kuadrat akhiran 5: ${x}×${x+1}=${head}, tempel 25 → ${head*100+25}`,`Ambil ${x}, kalikan dengan ${x+1}, lalu tempel angka 25`); }
  if(t==='sq3'){ const x=rnd(16,30), tt=Math.floor(x/10), u=x-tt*10;
    return Q(`${x}² = ?`,x*x,`(${tt*10} + ${u})²: ${tt*10}² = ${tt*tt*100}, 2 × ${tt*10} × ${u} = ${2*tt*10*u}, ${u}² = ${u*u}. Jumlah = ${x*x}`,`Pecah ${x} jadi ${tt*10} + ${u}, lalu hitung ${x} × ${x} bertahap`,{extra:15}); }
  if(t==='missing'){ const x=rnd(11,25); return Q(`?² = ${x*x}`,x,`${x} × ${x} = ${x*x}`,`Lihat angka terakhir ${x*x}, tebak angka terakhir jawabannya`,{extra:15}); }
  if(t==='pow4'){ const x=rnd(2,5); return Q(`${x}⁴ = ?`,x**4,`${x}⁴ = ${x}² × ${x}² = ${x*x} × ${x*x} = ${x**4}`,`${x}⁴ sama dengan ${x}² dikali ${x}²`,{extra:10}); }
  const n=rnd(8,12); return Q(`2${sup(n)} = ?`,2**n,`2${sup(n)} = ${2**n} (gandakan 2 sebanyak ${n} kali)`,'2⁵ = 32, 2¹⁰ = 1024. Gunakan itu sebagai patokan',{extra:10});
}

// ---------- AKAR ----------
const LAST_DIGIT_HINT={0:'0',1:'1 atau 9',4:'2 atau 8',5:'5',6:'4 atau 6',9:'3 atau 7'};
function genAkar(level){
  const [lo,hi]=level==='easy'?[1,10]:level==='medium'?[8,20]:[15,40];
  const n=rnd(lo,hi), sq=n*n;
  const types=level==='easy'?['direct','story','missing','back','choice']
    :level==='medium'?['direct','story','sum','between','choice']
    :['direct','story','sum','between','product'];
  const t=pick(types);
  const direct=()=>Q(`√${sq} = ?`,n,`√${sq} = ${n}, karena ${n} × ${n} = ${sq}`,level==='hard'?`Lihat angka terakhir ${sq}: akarnya berakhiran ${LAST_DIGIT_HINT[sq%10]}`:`Cari angka yang dikali dirinya sendiri hasilnya ${sq}`,level==='hard'?{extra:10}:{});
  if(t==='direct') return direct();
  if(t==='choice') return asChoice(direct());
  if(t==='story'){ const s=level==='easy'?n:level==='medium'?rnd(6,15):rnd(12,30); return Q(`Sebuah taman berbentuk persegi, luasnya ${s*s} petak. Satu sisinya berapa petak?`,s,`√${s*s} = ${s}, karena ${s} × ${s} = ${s*s}`,'Luas persegi = sisi × sisi. Cari sisinya',{extra:10}); }
  if(t==='missing') return Q(`? × ? = ${sq} (dua angka yang sama). Berapa angkanya?`,n,`${n} × ${n} = ${sq}`,`Cari angka yang dikali dirinya sendiri hasilnya ${sq}`,{extra:5});
  if(t==='back'){ const m=rnd(2,9); return Q(`Angka berapa yang akar kuadratnya ${m}?`,m*m,`√${m*m} = ${m}. Jadi angkanya ${m*m}`,`Kebalikan akar itu pangkat dua. Hitung ${m} × ${m}`,{extra:5}); }
  if(t==='sum'){ const [x,y]=level==='medium'?[rnd(3,12),rnd(3,12)]:[rnd(10,25),rnd(10,25)];
    return Q(`√${x*x} + √${y*y} = ?`,x+y,`√${x*x} = ${x} dan √${y*y} = ${y}. Jumlah = ${x+y}`,'Cari akar masing-masing, lalu tambahkan',{extra:10}); }
  if(t==='between'){ const m=rnd(level==='medium'?5:12,level==='medium'?15:40), k=rnd(1,2*m), x=m*m+k;
    return Q(`√${x} ada di antara dua bilangan bulat. Tulis bilangan yang lebih kecil.`,m,`${m}² = ${m*m} dan ${m+1}² = ${(m+1)**2}. ${x} ada di antaranya, jadi √${x} di antara ${m} dan ${m+1}`,`Cari dua kuadrat sempurna yang mengapit ${x}`,{extra:10}); }
  const x=rnd(2,9), y=rnd(2,9);
  return Q(`√${x*x} × √${y*y} = ?`,x*y,`√${x*x} = ${x} dan √${y*y} = ${y}. ${x} × ${y} = ${x*y}`,'Cari akar masing-masing, lalu kalikan',{extra:10});
}

// ---------- FAKTORIAL ----------
function genFaktorial(level){
  const types=level==='easy'?['direct','story','missing','choice','zero']
    :level==='medium'?['direct','story','ratio','sum','missing']
    :['double','direct','ratio2','missing'];
  const t=pick(types);
  const fact=n=>Q(`${n}! = ?`,factorial(n),`${n}! = ${factSteps(n)} = ${factorial(n)}`,`Kalikan ${n} dengan angka di bawahnya, turun terus sampai 1`);
  if(level==='easy'){
    if(t==='direct') return fact(rnd(2,5));
    if(t==='choice') return asChoice(fact(rnd(2,5)));
    if(t==='zero') return Q(pick(['0! = ?','1! = ?']),1,'0! = 1 (kesepakatan matematika) dan 1! = 1','Dua-duanya hasilnya sama, angka yang paling kecil');
    if(t==='story'){ const n=rnd(2,4); return Q(`${n} buku mau disusun berjajar di rak. Ada berapa cara susunan yang berbeda?`,factorial(n),`${n}! = ${factSteps(n)} = ${factorial(n)}`,`Pilihan pertama ada ${n}, lalu ${n-1}, dan seterusnya. Kalikan`,{extra:10}); }
    const n=rnd(3,5); return Q(`?! = ${factorial(n)}`,n,`${n}! = ${factSteps(n)} = ${factorial(n)}`,'Coba 2!, 3!, 4!... sampai hasilnya cocok',{extra:10});
  }
  if(level==='medium'){
    if(t==='direct') return fact(rnd(6,8));
    if(t==='story'){ const n=rnd(4,5); return Q(`${n} orang mau antri berjajar. Ada berapa cara urutan antrian yang berbeda?`,factorial(n),`${n}! = ${factSteps(n)} = ${factorial(n)}`,`Kalikan ${n} dengan angka di bawahnya sampai 1`,{extra:10}); }
    if(t==='ratio'){ const n=rnd(5,9); return Q(`${n}! ÷ ${n-1}! = ?`,n,`${n}! = ${n} × ${n-1}!, jadi ${n}! ÷ ${n-1}! = ${n}`,`${n}! sudah mengandung ${n-1}! di dalamnya`,{extra:5}); }
    if(t==='sum'){ const a=rnd(3,4), b=rnd(2,3); return Q(`${a}! + ${b}! = ?`,factorial(a)+factorial(b),`${a}! = ${factorial(a)} dan ${b}! = ${factorial(b)}. Jumlah = ${factorial(a)+factorial(b)}`,'Hitung masing-masing faktorial dulu, lalu tambahkan',{extra:10}); }
    const n=rnd(6,7); return Q(`?! = ${factorial(n)}`,n,`${n}! = ${factSteps(n)} = ${factorial(n)}`,'Coba 5!, 6!, 7!... sampai hasilnya cocok',{extra:10});
  }
  if(t==='double'){
    const n=rnd(6,9), steps=[]; for(let i=n;i>1;i-=2) steps.push(i);
    return Q(`${n}‼ = ?`,doubleFactorial(n),`${n}‼ (loncat 2) = ${steps.join(' × ')} = ${doubleFactorial(n)}`,`Kalikan ${n}, lalu loncat 2 angka ke bawah, terus sampai 1 atau 2`,{extra:10});
  }
  if(t==='direct') return Object.assign(fact(rnd(9,10)),{extra:10});
  if(t==='ratio2'){ const n=rnd(6,10); return Q(`${n}! ÷ ${n-2}! = ?`,n*(n-1),`${n}! = ${n} × ${n-1} × ${n-2}!, jadi hasilnya ${n} × ${n-1} = ${n*(n-1)}`,`Sisakan ${n} × ${n-1}, sisanya saling habis`,{extra:10}); }
  const n=rnd(7,9); return Q(`?! = ${factorial(n)}`,n,`${n}! = ${factSteps(n)} = ${factorial(n)}`,'Coba 6!, 7!, 8!... sampai hasilnya cocok',{extra:15});
}

function genQuestion(cat,level){
  if(cat==='penjumlahan') return genTambah(level);
  if(cat==='pengurangan') return genKurang(level);
  if(cat==='perkalian') return genPerkalian(level);
  if(cat==='pembagian') return genPembagian(level);
  if(cat==='pangkat') return genPangkat(level);
  if(cat==='akar') return genAkar(level);
  return genFaktorial(level);
}

// ---------- QUIZ STATE ----------
let quizState={};
const timeLimitByLevel={easy:15,medium:20,hard:30};
const PRAISE=['Hebat! 🌟','Keren banget! 🎉','Mantap! 💪','Pintar! 🧠','Yeay, benar! ✨'];

function genUniqueQuestion(cat,level,usedSet){
  let q, tries=0;
  do{
    q=genQuestion(cat,level);
    tries++;
  } while(usedSet.has(q.q) && tries<100);
  usedSet.add(q.q);
  return q;
}

document.getElementById('startBtn').onclick=()=>{
  sfx.start();
  const cat=document.getElementById('qCategory').value;
  const level=document.getElementById('qLevel').value;
  const count=parseInt(document.getElementById('qCount').value);
  const questions=[];
  const usedSet=new Set(); // soal yang sudah keluar di sesi latihan ini, gak boleh dobel
  for(let i=0;i<count;i++) questions.push(genUniqueQuestion(cat,level,usedSet));
  quizState={cat,level,count,questions,idx:0,results:[],startTime:0,timerInt:null,answered:false};
  document.getElementById('quiz-setup').style.display='none';
  document.getElementById('quiz-result').style.display='none';
  document.getElementById('quiz-play').style.display='block';
  showQuestion();
};

function showQuestion(){
  const s=quizState;
  const q=s.questions[s.idx];
  document.getElementById('qProgress').textContent=`Soal ${s.idx+1}/${s.count}`;
  document.getElementById('progBar').style.width=`${(s.idx/s.count)*100}%`;
  const qTextEl=document.getElementById('qText');
  qTextEl.textContent=q.q;
  qTextEl.classList.toggle('story',q.q.length>30);
  qTextEl.classList.remove('pop'); void qTextEl.offsetWidth; qTextEl.classList.add('pop');
  document.getElementById('qVisual').innerHTML=q.visual||'';
  document.getElementById('qHint').textContent='';
  const hintBtn=document.getElementById('hintBtn');
  hintBtn.style.display='inline-block';
  const ans=document.getElementById('qAnswer');
  ans.value=''; ans.disabled=false; ans.readOnly=false;
  ans.classList.remove('shake','good-pulse');
  const box=document.getElementById('choiceBox');
  box.innerHTML='';
  if(q.opts){
    ans.style.display='none';
    box.style.display='grid';
    q.opts.forEach(o=>{
      const b=document.createElement('button');
      b.type='button'; b.className='choice-btn'; b.textContent=o; b.dataset.v=o;
      b.onclick=()=>{ if(s.answered) return; ans.value=String(o); submitAnswer(); };
      box.appendChild(b);
    });
    document.getElementById('submitBtn').style.display='none';
  } else {
    ans.style.display='block';
    box.style.display='none';
    document.getElementById('submitBtn').style.display='inline-block';
    document.getElementById('submitBtn').textContent='Jawab';
  }
  document.getElementById('qFeedback').innerHTML='';
  s.answered=false;
  s.startTime=performance.now();
  clearInterval(s.timerInt);
  s.timerInt=setInterval(()=>{
    const el=document.getElementById('qTimer');
    const t=(performance.now()-s.startTime)/1000;
    el.textContent=t.toFixed(1)+'s';
  },100);
  if(!q.opts) ans.focus();
}

document.getElementById('hintBtn').onclick=()=>{
  sfx.click();
  const q=quizState.questions[quizState.idx];
  document.getElementById('qHint').textContent='💡 '+(q.hint||'Pelan-pelan saja, kamu pasti bisa!');
};

function submitAnswer(){
  const s=quizState;
  if(s.answered) { nextQuestion(); return; }
  s.answered=true;
  clearInterval(s.timerInt);
  const timeTaken=(performance.now()-s.startTime)/1000;
  const q=s.questions[s.idx];
  const userVal=document.getElementById('qAnswer').value.trim();
  const correct=parseInt(userVal,10)===q.ans;
  const limit=timeLimitByLevel[s.level]+(q.extra||0);
  let speedScore;
  if(timeTaken<=3){ speedScore=30; }
  else{ speedScore=Math.max(0, 30*(limit-timeTaken)/(limit-3)); }
  const correctScore=correct?70:0;
  const score=correct?Math.round(correctScore+speedScore):0;
  s.results.push({q:q.q, userVal:userVal||'(kosong)', correctAns:q.ans, correct, timeTaken, score, expl:q.expl});

  const fb=document.getElementById('qFeedback');
  const answerEl=document.getElementById('qAnswer');
  answerEl.readOnly=true;
  document.getElementById('hintBtn').style.display='none';
  if(q.opts){
    document.querySelectorAll('#choiceBox .choice-btn').forEach(b=>{
      b.disabled=true;
      if(parseInt(b.dataset.v,10)===q.ans) b.classList.add('correct');
      else if(b.dataset.v===userVal) b.classList.add('wrong');
    });
  }
  if(correct){
    sfx.correct();
    answerEl.classList.add('good-pulse');
    fb.innerHTML=`<div class="feedback ok">✅ ${PRAISE[rnd(0,PRAISE.length-1)]} Waktu: ${timeTaken.toFixed(1)}s — Skor soal ini: ${score}</div>`;
  } else {
    sfx.wrong();
    answerEl.classList.add('shake');
    fb.innerHTML=`<div class="feedback no">❌ Belum tepat, gak apa-apa! Jawaban kamu: ${userVal||'-'} | Jawaban benar: ${q.ans}<br><br>📘 Cara menghitungnya:<br>${q.expl}</div>`;
  }
  const btn=document.getElementById('submitBtn');
  btn.style.display='inline-block';
  btn.textContent = (s.idx===s.count-1) ? 'Lihat Hasil' : 'Soal Berikutnya →';
}

function nextQuestion(){
  const s=quizState;
  s.idx++;
  if(s.idx>=s.count){ showResult(); } else { showQuestion(); }
}

document.getElementById('submitBtn').onclick=submitAnswer;
document.getElementById('qAnswer').addEventListener('keydown',e=>{ if(e.key==='Enter') submitAnswer(); });
document.getElementById('qAnswer').addEventListener('input',function(){
  this.value=this.value.replace(/[^0-9]/g,'');
});

function showResult(){
  sfx.finish();
  const s=quizState;
  if(typeof updateStatsCloud==='function') updateStatsCloud(s.cat, s.level, s.results);
  document.getElementById('quiz-play').style.display='none';
  document.getElementById('quiz-result').style.display='block';
  const totalScore=Math.round(s.results.reduce((a,r)=>a+r.score,0)/s.count);
  const correctCount=s.results.filter(r=>r.correct).length;
  const totalTime=s.results.reduce((a,r)=>a+r.timeTaken,0);
  const scoreEl=document.getElementById('finalScore');
  scoreEl.textContent=totalScore;
  scoreEl.classList.remove('reveal'); void scoreEl.offsetWidth; scoreEl.classList.add('reveal');
  document.getElementById('resultMsg').textContent=
    totalScore>=80?'🏆 Luar biasa! Kamu jago banget!':
    totalScore>=50?'👍 Bagus! Sedikit lagi. Latihan lagi biar makin lancar ya.':
    '📚 Gak apa-apa, belajar itu pelan-pelan. Baca materinya dulu, lalu coba lagi!';
  if(totalScore>=80) launchConfetti();
  document.getElementById('statCorrect').textContent=correctCount;
  document.getElementById('statWrong').textContent=s.count-correctCount;
  document.getElementById('statTime').textContent=totalTime.toFixed(1)+'s';

  const list=document.getElementById('resultList');
  list.innerHTML='';
  s.results.forEach((r,i)=>{
    const div=document.createElement('div');
    div.className='result-item'+(r.correct?'':' wrong');
    div.innerHTML=`<div class="qtext">Soal ${i+1}: ${r.q}</div>
      <div class="meta">Jawabanmu: ${r.userVal} | Jawaban benar: ${r.correctAns} | Waktu: ${r.timeTaken.toFixed(1)}s | Skor: ${r.score}</div>
      ${r.correct?'':`<div class="expl">📘 ${r.expl}</div>`}`;
    list.appendChild(div);
  });
}

document.getElementById('retryBtn').onclick=()=>{
  document.getElementById('quiz-result').style.display='none';
  document.getElementById('quiz-setup').style.display='block';
};
