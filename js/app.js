const APP_VERSION='2.7 (28 Nov 2026)';
/* ===== Mesin halaman: kartu hover, navigasi bab, latihan. Jarang perlu diubah. ===== */
/* Data dibaca dari: data/glosarium.js (T), data/<matkul>.js (COURSES), data/latihan.js (P) */

const esc = s => s.replace(/\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g, m => m.replace(/</g,'&lt;').replace(/>/g,'&gt;'));
/* Komponen tampilan di dalam teks bab (tulis di data/*.js):
   ⟦soal|teks⟧  ⟦teorema|teks⟧  ⟦int|teks⟧  ⟦bukti|teks⟧  ⟦def|teks⟧  ⟦dik|teks⟧  ⟦tanya|teks⟧  ⟦kes|teks⟧  ⟦catatan|teks⟧
   ⟦waktu|0,1,⋯,k,k+1|sorot 2-3 (boleh kosong)|titik bulat 3:1;4:1|catatan 0:teks;3:teks⟧
   ⟦langkah|nomor|judul|isi⟧   ⟦garis|batas bawah|batas atas|simbol, mis. μ₁−μ₂⟧ */
function garis(lo,hi,sim){
 lo=+lo; hi=+hi; sim=sim||'μ';
 const W=640,H=122,P=46,y=56,mn=Math.min(lo,0),mx=Math.max(hi,0),sp=(mx-mn)||1,a=mn-sp*.2,b=mx+sp*.2;
 const X=v=>(P+(v-a)/(b-a)*(W-2*P)).toFixed(1), f=v=>String(+(+v).toFixed(4)).replace('-','−').replace('.',',');
 const ps=sim.split('−'), A=ps[0], B=ps[1];
 const msg = hi<0 ? 'Selang seluruhnya negatif, jadi '+(B?A+' < '+B:sim+' < 0')
           : lo>0 ? 'Selang seluruhnya positif, jadi '+(B?A+' > '+B:sim+' > 0')
           : 'Selang memuat 0, jadi tidak dapat disimpulkan ada perbedaan';
 let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Garis bilangan selang kepercayaan">'
  +'<line class="nl-ax" x1="'+(P-26)+'" y1="'+y+'" x2="'+(W-P+26)+'" y2="'+y+'"/>'
  +'<polygon points="'+(W-P+30)+','+y+' '+(W-P+18)+','+(y-6)+' '+(W-P+18)+','+(y+6)+'" fill="currentColor" style="color:var(--ink)"/>';
 if(lo<0) s+='<line class="nl-neg" x1="'+X(lo)+'" y1="'+y+'" x2="'+X(Math.min(hi,0))+'" y2="'+y+'"/><text class="nl-s" x="'+((+X(lo)+ +X(Math.min(hi,0)))/2).toFixed(1)+'" y="'+(y-18)+'">− − − −</text>';
 if(hi>0) s+='<line class="nl-pos" x1="'+X(Math.max(lo,0))+'" y1="'+y+'" x2="'+X(hi)+'" y2="'+y+'"/><text class="nl-s" x="'+((+X(Math.max(lo,0))+ +X(hi))/2).toFixed(1)+'" y="'+(y-18)+'">+ + + +</text>';
 s+='<line class="nl-tk" x1="'+X(0)+'" y1="'+(y-11)+'" x2="'+X(0)+'" y2="'+(y+11)+'"/><text class="nl-z" x="'+X(0)+'" y="'+(y+30)+'">0</text>'
  +'<line class="nl-tk" x1="'+X(lo)+'" y1="'+(y-8)+'" x2="'+X(lo)+'" y2="'+(y+8)+'"/><text class="nl-t" x="'+X(lo)+'" y="'+(y+50)+'">'+f(lo)+'</text>'
  +'<line class="nl-tk" x1="'+X(hi)+'" y1="'+(y-8)+'" x2="'+X(hi)+'" y2="'+(y+8)+'"/><text class="nl-t" x="'+X(hi)+'" y="'+(y+50)+'">'+f(hi)+'</text>'
  +'<text class="nl-v" x="'+(W-8)+'" y="'+(y-14)+'">'+sim+'</text></svg><div class="nl-msg">'+msg+'</div>';
 return s;
}
function waktu(ticks,bar,bub,notes){
 const T=ticks.split(','), N=T.length, pos=i=>((i+.5)/N*100).toFixed(2)+'%';
 let h='<div class="wt"><div class="wt-line"></div>';
 if(bar&&bar.trim()){ const r=bar.split('-').map(Number); h+='<div class="wt-bar" style="left:'+pos(r[0])+';width:'+((r[1]-r[0])/N*100).toFixed(2)+'%"></div>'; }
 T.forEach((t,i)=>{ h+='<span class="wt-d" style="left:'+pos(i)+'"></span><span class="wt-t" style="left:'+pos(i)+'">'+t.trim()+'</span>'; });
 (bub||'').split(';').filter(x=>x.trim()).forEach(x=>{ const k=x.indexOf(':'); h+='<span class="wt-b" style="left:'+pos(+x.slice(0,k))+'">'+x.slice(k+1)+'</span>'; });
 (notes||'').split(';').filter(x=>x.trim()).forEach(x=>{ const k=x.indexOf(':'), i=+x.slice(0,k); h+='<span class="wt-n'+(i===0?' l':i===N-1?' r':'')+'" style="left:'+pos(i)+'">'+x.slice(k+1)+'</span>'; });
 return h+'</div>';
}
const komp = s => s.replace(/⟦([\s\S]*?)⟧/g,(m,b)=>{
 const p=b.split('|'), t=p[0].trim();
 if(t==='waktu') return waktu(p[1],p[2],p[3],p.slice(4).join('|'));
 if(t==='garis') return '<div class="nl">'+garis(p[1],p[2],p[3])+'</div>';
 if(t==='langkah') return '<div class="stp"><span class="no">'+p[1]+'</span><div class="stp-b"><div class="stp-t">'+p[2]+'</div><div class="stp-c">'+p.slice(3).join('|')+'</div></div></div>';
 const lab={soal:'Soal',dik:'Diketahui',tanya:'Ditanyakan',kes:'Kesimpulan',int:'Interpretasi',bukti:'Bukti',def:'Definisi',catatan:'Catatan',teorema:'Teorema'}[t];
 return lab?'<div class="pbox '+t+'"><span class="tag">'+lab+'</span> '+p.slice(1).join('|')+'</div>':m;
});
const link = s => komp(esc(s)).replace(/\[\[(\w+)\|([^\]]+)\]\]/g,'<span class="term" data-t="$1" tabindex="0" role="button">$2</span>');

const cards = []; let timer = null, openT = null, pinnedMode = false, lastTerm = null;
const hoverMQ = matchMedia('(hover:hover)');
function closeFrom(l){ while(cards.length>l){ cards.pop().el.remove(); } }
/* pinned = dibuka dengan ketukan atau keyboard: kartu tetap terbuka sampai ditutup. */
function openCard(id, anchor, level, pinned){
  if(cards[level] && cards[level].id===id){ if(pinned) closeFrom(level); else closeFrom(level+1); return; }
  closeFrom(level);
  const t = T[id]; if(!t) return;
  const el = document.createElement('div'); el.className='card'+(pinned?' pin':'');
  el.setAttribute('role','dialog'); el.setAttribute('aria-label',t.n); el.tabIndex=-1;
  el.innerHTML = (pinned?'<button class="cx" type="button" aria-label="Tutup">×</button>':'')+`<h3>${t.n}</h3><p>${link(t.d)}</p><div class="lbl">Rumus</div><div class="f">\\[${t.f}\\]</div>`+(t.e?`<div class="lbl">Contoh</div><div class="ex">${t.e}</div>`:'');
  document.body.appendChild(el);
  const r = anchor.getClientRects()[0] || anchor.getBoundingClientRect();
  const w = el.offsetWidth, h = el.offsetHeight;
  let x = Math.min(Math.max(8, r.left), innerWidth-w-8);
  let y = r.bottom + 6; if(y+h > innerHeight-8) y = Math.max(8, r.top-h-6);
  el.style.left = x+'px'; el.style.top = y+'px';
  const rec = {id, el, level, pinned:!!pinned}; cards[level] = rec;
  el.addEventListener('mouseenter', ()=>{ clearTimeout(timer); closeFrom(level+1); });
  el.addEventListener('mouseleave', ()=>{ if(!rec.pinned) schedule(); });
  const cx = el.querySelector('.cx'); if(cx) cx.addEventListener('click', ()=>{ closeFrom(level); if(!level && lastTerm) lastTerm.focus({preventScroll:true}); });
  if(window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([el]).then(()=>{
    const hh = el.offsetHeight; if(y+hh > innerHeight-8 && r.top-hh-6 > 8) el.style.top=(r.top-hh-6)+'px';
  });
}
function schedule(){ clearTimeout(timer); timer = setTimeout(()=>{ if(!pinnedMode) closeFrom(0); }, 300); }
function openTerm(term, pinned, focusCard){
  const host = term.closest('.card');
  const level = host ? cards.findIndex(c=>c.el===host)+1 : 0;
  if(!host) lastTerm = term;
  pinnedMode = !!pinned;
  openCard(term.dataset.t, term, level, pinned);
  const rec = cards[level];
  if(focusCard && rec && rec.id===term.dataset.t) rec.el.focus({preventScroll:true});
}
document.addEventListener('mouseover', e=>{
  if(!hoverMQ.matches) return;               /* layar sentuh: pakai ketukan, bukan hover */
  const term = e.target.closest('.term'); if(!term) return;
  clearTimeout(timer); clearTimeout(openT);
  const host = term.closest('.card');
  const level = host ? cards.findIndex(c=>c.el===host)+1 : 0;
  openT = setTimeout(()=>{ pinnedMode=false; openCard(term.dataset.t, term, level, false); }, 150);
});
document.addEventListener('mouseout', e=>{
  if(!hoverMQ.matches) return;
  if(e.target.closest && e.target.closest('.term')){ clearTimeout(openT); schedule(); }
});
document.addEventListener('click', e=>{
  const term = e.target.closest('.term');
  if(term){
    /* mouse: kartu sudah dibuka oleh hover. Sentuh atau pena: buka dengan ketukan. */
    const touchy = e.pointerType ? e.pointerType!=='mouse' : !hoverMQ.matches;
    if(!touchy) return;
    e.preventDefault(); openTerm(term, true, false); return;
  }
  if(!e.target.closest('.card')) closeFrom(0);   /* ketuk di luar kartu = tutup */
});
document.addEventListener('keydown', e=>{
  const term = e.target.closest && e.target.closest('.term');
  if(term && (e.key==='Enter' || e.key===' ')){ e.preventDefault(); openTerm(term, true, true); }
});
addEventListener('scroll', ()=>{ if(pinnedMode && cards.length && !document.documentElement.classList.contains('noscroll')) closeFrom(0); }, {passive:true});

/* ===== Navigasi mata kuliah dan bab ===== */
const C = window.COURSES;
const flat = {}; Object.entries(C).forEach(([k,c])=>c.ch.forEach(x=>flat[x.id]={...x,k}));
const pick=document.getElementById('pick'), chap=document.getElementById('chap');
pick.innerHTML=Object.entries(C).map(([k,c])=>'<option value="'+k+'">'+c.t+'</option>').join('');

function setMode(m){ document.body.className=m; }
function remember(id){ try{ localStorage.setItem('lastChapter',id); }catch(e){} }
function recall(){ try{ return localStorage.getItem('lastChapter'); }catch(e){ return null; } }
/* Progres belajar: daftar id bab yang ditandai selesai (disimpan di browser). */
let memDone=new Set();   /* cadangan di memori jika penyimpanan browser diblokir (mis. mode privat) */
function doneSet(){ try{ memDone=new Set(JSON.parse(localStorage.getItem('doneChapters')||'[]')); }catch(e){} return new Set(memDone); }
function toggleDone(id){ const d=doneSet(); d.has(id)?d.delete(id):d.add(id); memDone=d; try{ localStorage.setItem('doneChapters',JSON.stringify([...d])); }catch(e){} return d.has(id); }
function doneIn(k){ const d=doneSet(); return C[k].ch.filter(x=>d.has(x.id)).length; }
const doneNote = k => { const n=doneIn(k); return n?' · '+n+' selesai':''; };
const chLabel = (k,i) => (C[k].ch[i].t.startsWith('Lampiran')?'':'Bab '+(i+1)+': ')+C[k].ch[i].t;
const hintText = () => (hoverMQ.matches?'Arahkan kursor ke':'Ketuk')+' kata bertitik-titik untuk melihat definisi dan rumusnya.';
function setHash(h){ try{ if(location.hash!=='#'+h) history.replaceState(null,'','#'+h); }catch(e){} }

/* Struktur semester dan kelas mandiri (dari data/struktur.js). */
const TREE = window.TREE || [];
const STANDALONE = window.STANDALONE || [];
const semOf = k => TREE.find(s=>s.kids.some(m=>m.k===k));
const standaloneOf = k => STANDALONE.find(m=>m.k===k);
const nMatkul = n => n ? n+' mata kuliah' : 'Belum ada mata kuliah';

/* Kartu jadwal kuliah (data/jadwal.js), tampil di bawah beranda */
function jadwalHTML(){
 const J=window.JADWAL; if(!J||!J.hari||!J.hari.length) return '';
 return '<section class="jadwal"><h2>'+J.judul+'</h2>'+J.hari.map(d=>'<div class="jd"><div class="jd-h">'+d.h+'</div><ul>'
  +d.kelas.map(k=>'<li><span class="jd-w">'+k.w+'</span><span class="jd-n">'+k.n+'</span><span class="jd-r">'+k.r+'</span></li>').join('')+'</ul></div>').join('')+'</section>';
}

/* Lobby: halaman awal, berisi kartu Semester 1 sampai 5 dan kelas mandiri. */
function showLobby(){
 setMode('lobby'); const el=document.getElementById('content');
 const last=recall(), lc=last&&flat[last];
 el.innerHTML='<div class="hero"><p class="by">By ShiroAkari</p><h1>Catatan Aktuaria</h1><p class="sub">Catatan belajar dengan definisi, rumus, dan contoh yang muncul saat istilah disentuh atau diarahkan kursor.</p>'
  +(lc?'<a class="resume" href="#'+lc.id+'">Lanjutkan belajar<span>'+lc.t+' · '+C[lc.k].t+'</span></a>':'')+'</div>'
  +'<div class="grid">'+TREE.map(s=>{
    const isi=s.kids.filter(m=>m.k).length;
    return '<a class="ccard" href="#'+s.id+'"><h2>'+s.n+'</h2><p>'+(s.kids.length?s.kids.map(m=>m.n).join(', ')+'.':'Belum ada mata kuliah di semester ini.')+'</p><span class="meta">'+nMatkul(s.kids.length)+(isi?' · '+isi+' sudah ada catatan':'')+'</span></a>';
  }).join('')
  +STANDALONE.map(m=>{
    const c=C[m.k];
    if(!c) return '<div class="ccard kosong"><h2>'+m.n+'</h2><p>Belum ada catatan.</p><span class="meta">Segera hadir</span></div>';
    return '<a class="ccard" href="#'+m.k+'"><h2>'+m.n+'</h2><p>'+(c.desc||'')+'</p><span class="meta">'+c.ch.length+' bab'+doneNote(m.k)+'</span></a>';
  }).join('')+'</div>'
  +jadwalHTML()
  +'<p class="foot">'+TREE.length+' semester · '+STANDALONE.length+' kelas mandiri · '+Object.keys(C).length+' mata kuliah bercatatan · '+Object.keys(T).length+' istilah di glosarium · versi '+APP_VERSION+'</p>';
 document.title='Catatan Aktuaria'; setHash('home'); scrollTo(0,0);
}

/* Halaman satu semester: kartu mata kuliah */
function showSemester(id){
 setMode('semester'); const s=TREE.find(x=>x.id===id), el=document.getElementById('content');
 el.innerHTML='<p class="crs">Semester</p><h1>'+s.n+'</h1><p class="sub">'+nMatkul(s.kids.length)+'</p>'
  +(s.kids.length?'<div class="grid">'+s.kids.map(m=>{
    const kode=m.kode?' · '+m.kode:'';
    if(m.k&&C[m.k]) return '<a class="ccard" href="#'+m.k+'"><h2>'+m.n+'</h2><p>'+(C[m.k].desc||'')+'</p><span class="meta">'+C[m.k].ch.length+' bab'+doneNote(m.k)+kode+'</span></a>';
    return '<div class="ccard kosong"><h2>'+m.n+'</h2><p>Belum ada catatan.</p><span class="meta">Segera hadir'+kode+'</span></div>';
  }).join('')+'</div>':'<p class="sub" style="margin-top:28px">Belum ada mata kuliah di semester ini.</p>');
 document.title=s.n+' · Catatan Aktuaria'; setHash(id); scrollTo(0,0);
}

/* Halaman satu mata kuliah: daftar bab */
function showCourse(k){
 setMode('course'); const c=C[k], el=document.getElementById('content'), s=semOf(k);
 el.innerHTML=(s?'<a class="crs" href="#'+s.id+'">'+s.n+'</a>':standaloneOf(k)?'<a class="crs" href="#home">Kelas mandiri</a>':'<p class="crs">Mata kuliah</p>')+'<h1>'+c.t+'</h1>'+(c.desc?'<p class="sub">'+c.desc+'</p>':'')
  +(function(){ const n=doneIn(k), tot=c.ch.length; return '<div class="prog" role="progressbar" aria-label="Bab selesai" aria-valuemin="0" aria-valuemax="'+tot+'" aria-valuenow="'+n+'"><span style="width:'+(tot?Math.round(n/tot*100):0)+'%"></span></div><p class="prog-t">'+n+' dari '+tot+' bab selesai</p>'; })()
  +'<ol class="chlist">'+(function(){ const d=doneSet(); return c.ch.map((x,i)=>{ const ok=d.has(x.id); return '<li'+(ok?' class="done"':'')+'><a href="#'+x.id+'"><span class="no">'+(ok?'✓':x.t.startsWith('Lampiran')?'•':i+1)+'</span><span class="tt">'+x.t+'</span>'+((typeof P!=='undefined'&&P[x.id])?'<span class="bd">Latihan</span>':'')+(ok?'<span class="sr"> (selesai)</span>':'')+'</a></li>'; }).join(''); })()+'</ol>';
 document.title=c.t+' · Catatan Aktuaria'; setHash(k); scrollTo(0,0);
}

/* Halaman satu bab */
function showChapter(id){
 setMode('chapter');
 const ch=flat[id], k=ch.k;
 pick.value=k; chap.innerHTML=C[k].ch.map((x,i)=>'<option value="'+x.id+'">'+(x.t.startsWith('Lampiran')?'':'Bab '+(i+1)+': ')+x.t+'</option>').join(''); chap.value=ch.id;
 const el=document.getElementById('content');
 el.innerHTML='<p class="by">By ShiroAkari</p><a class="crs" href="#'+k+'">'+C[k].t+'</a><h1>'+ch.t+'</h1><div class="hint">'+hintText()+'</div>'+link(ch.h);
 /* Daftar isi: dari judul h2 di dalam bab (muncul jika ada 3 bagian atau lebih) */
 const heads=[...el.querySelectorAll('h2')];
 if(heads.length>=3){
  const toc=document.createElement('details'); toc.className='toc';
  toc.innerHTML='<summary>Di bab ini ('+heads.length+' bagian)</summary><ul>'+heads.map((h,i)=>'<li><button type="button" data-i="'+i+'">'+esc(h.textContent.replace(/&/g,'&amp;').replace(/</g,'&lt;'))+'</button></li>').join('')+'</ul>';
  toc.addEventListener('click',e=>{ const b=e.target.closest('button[data-i]'); if(!b) return;
   heads[+b.dataset.i].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'}); });
  el.querySelector('.hint').after(toc);
 }
 document.title=ch.t+' · Catatan Aktuaria'; setHash(ch.id); remember(ch.id); scrollTo(0,0);
 if(window.initWidgets) initWidgets(el);
 if(window.MathJax&&MathJax.typesetPromise) MathJax.typesetPromise([el]);
 /* Latihan soal (jika bab ini punya di data/latihan.js) */
 const L=(typeof P!=='undefined')&&P[ch.id];
 if(L){ el.insertAdjacentHTML('beforeend',
  '<button class="lat" id="latBtn" aria-expanded="false">Latihan soal ('+L.length+') ▾</button><div id="latBox" hidden>'+
  L.map((s,i)=>'<div class="lsoal"><p><b>Soal '+(i+1)+'.</b> '+link(s.q)+'</p><details><summary>Pembahasan</summary><div>'+link(s.a)+'</div></details></div>').join('')+'</div>');
 const bt=document.getElementById('latBtn'), bx=document.getElementById('latBox');
 bt.onclick=()=>{ bx.hidden=!bx.hidden; bt.setAttribute('aria-expanded',String(!bx.hidden)); bt.textContent='Latihan soal ('+L.length+') '+(bx.hidden?'▾':'▴'); };
 if(window.MathJax&&MathJax.typesetPromise) MathJax.typesetPromise([bx]);
 }
 /* Tandai selesai, bab sebelumnya dan berikutnya */
 const i=C[k].ch.findIndex(x=>x.id===ch.id), pv=C[k].ch[i-1], nx=C[k].ch[i+1];
 el.insertAdjacentHTML('beforeend','<nav class="pn" aria-label="Navigasi bab"><button class="done-btn" id="doneBtn" type="button" aria-pressed="false"></button><div class="pn-row">'
  +(pv?'<a class="pn-a prev" href="#'+pv.id+'"><small>← Sebelumnya</small>'+chLabel(k,i-1)+'</a>':'<span></span>')
  +(nx?'<a class="pn-a next" href="#'+nx.id+'"><small>Berikutnya →</small>'+chLabel(k,i+1)+'</a>':'<a class="pn-a next" href="#'+k+'"><small>Bab terakhir</small>Kembali ke daftar bab</a>')
  +'</div></nav>');
 const db=document.getElementById('doneBtn');
 const paintDone=()=>{ const on=doneSet().has(ch.id); db.setAttribute('aria-pressed',String(on)); db.textContent=on?'✓ Selesai dipelajari':'Tandai selesai'; };
 db.onclick=()=>{ toggleDone(ch.id); paintDone(); }; paintDone();
}

function show(id){
 closeFrom(0); if(sOpen) closeSearch(true);
 if(TREE.some(s=>s.id===id)) return showSemester(id);
 if(!id||id==='home'||(!C[id]&&!flat[id])) return showLobby();
 if(C[id]) return showCourse(id);
 return showChapter(id);
}

/* ===== Tema: otomatis, terang, gelap (disimpan di browser) ===== */
const btnTheme=document.getElementById('btnTheme'), metaTheme=document.getElementById('themeColor');
const SVG0='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const THEME_ICON={
 auto:SVG0+'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor"/></svg>',
 light:SVG0+'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>',
 dark:SVG0+'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>'
};
const THEME_NAME={auto:'otomatis (mengikuti perangkat)',light:'terang',dark:'gelap'};
function getTheme(){ try{ const t=localStorage.getItem('theme'); return t==='light'||t==='dark'?t:'auto'; }catch(e){ return 'auto'; } }
function paintTheme(){
 const t=getTheme(), r=document.documentElement;
 if(t==='auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme',t);
 btnTheme.innerHTML=THEME_ICON[t];
 const lb='Tema: '+THEME_NAME[t]+'. Ketuk untuk mengganti.'; btnTheme.title=lb; btnTheme.setAttribute('aria-label',lb);
 const bg=getComputedStyle(r).getPropertyValue('--bg').trim(); if(bg&&metaTheme) metaTheme.setAttribute('content',bg);
}
btnTheme.addEventListener('click',()=>{
 const n={auto:'light',light:'dark',dark:'auto'}[getTheme()];
 try{ if(n==='auto') localStorage.removeItem('theme'); else localStorage.setItem('theme',n); }catch(e){}
 paintTheme();
});
try{ const dm=matchMedia('(prefers-color-scheme:dark)'); dm.addEventListener?dm.addEventListener('change',paintTheme):dm.addListener(paintTheme); }catch(e){}
paintTheme();

/* ===== Pencarian bab dan istilah (tombol kaca pembesar, Ctrl K, atau tanda /) ===== */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const escH = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const plain = h => (h||'')
 .replace(/\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g,' ')
 .replace(/⟦(?:waktu|garis)\|[\s\S]*?⟧/g,' ')
 .replace(/⟦langkah\|[^|]*\|/g,' ').replace(/⟦\w+\|/g,' ').replace(/⟧/g,' ')
 .replace(/\[\[\w+\|([^\]]+)\]\]/g,'$1')
 .replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')
 .replace(/\|/g,' ').replace(/\s+/g,' ').trim();
function hl(txt,toks){
 if(!toks.length) return escH(txt);
 const re=new RegExp('('+toks.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi');
 return txt.split(re).map((x,i)=>i%2?'<mark>'+escH(x)+'</mark>':escH(x)).join('');
}
let sIndex=null, sOpen=false, sSel=0, sFocus=null, sTimer=null;
function isSearchOpen(){ return sOpen; }
function buildIndex(){
 const chs=[];
 Object.entries(C).forEach(([k,c])=>c.ch.forEach((x,i)=>{
  const L=(typeof P!=='undefined')&&P[x.id];
  const text=plain(x.h)+(L?' '+L.map(q=>plain(q.q)+' '+plain(q.a)).join(' '):'');
  chs.push({id:x.id,title:x.t,label:chLabel(k,i),course:c.t,tn:norm(x.t),cn:norm(c.t),text,tx:norm(text)});
 }));
 const terms=Object.entries(T).map(([id,t])=>{ const d=plain(t.d); return {id,t,d,nn:norm(t.n),dn:norm(d)}; });
 sIndex={chs,terms};
}
function runSearch(q){
 const toks=norm(q).split(/\s+/).filter(Boolean), all=a=>toks.every(t=>a.includes(t));
 const bab=[], ist=[];
 sIndex.chs.forEach(c=>{
  const sc = all(c.tn)?100+(c.tn.startsWith(toks[0])?5:0) : all(c.tn+' '+c.cn)?50 : all(c.tx)?10 : 0;
  if(sc) bab.push({c,sc});
 });
 sIndex.terms.forEach(t=>{
  const sc = all(t.nn)?100+(t.nn.startsWith(toks[0])?5:0) : all(t.dn)?10 : 0;
  if(sc) ist.push({t,sc});
 });
 const by=(a,b)=>b.sc-a.sc; bab.sort(by); ist.sort(by);
 return {toks,bab:bab.slice(0,20),ist:ist.slice(0,8)};
}
function snippet(text,tx,toks){
 const src=text.length===tx.length?text:tx; let i=-1;
 toks.forEach(t=>{ const j=tx.indexOf(t); if(j>=0&&(i<0||j<i)) i=j; });
 if(i<0) return '';
 const a=Math.max(0,i-45), b=Math.min(src.length,i+95);
 return (a?'…':'')+src.slice(a,b)+(b<src.length?'…':'');
}
function searchUI(){
 let box=document.getElementById('srch'); if(box) return box;
 document.body.insertAdjacentHTML('beforeend','<div class="srch" id="srch" role="dialog" aria-modal="true" aria-label="Cari" hidden><div class="srch-box">'
  +'<div class="srch-top"><input class="srch-in" id="srchIn" type="search" placeholder="Cari bab atau istilah" aria-label="Cari bab atau istilah" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="srch-x" id="srchX" type="button">Tutup</button></div>'
  +'<div class="srch-res" id="srchRes" role="listbox" aria-label="Hasil pencarian"></div>'
  +'<div class="srch-foot">↑ ↓ untuk memilih, Enter untuk membuka, Esc untuk menutup</div></div></div>');
 box=document.getElementById('srch');
 const inp=document.getElementById('srchIn'), res=document.getElementById('srchRes');
 box.addEventListener('mousedown',e=>{ if(e.target===box) closeSearch(); });
 document.getElementById('srchX').addEventListener('click',()=>closeSearch());
 inp.addEventListener('input',()=>{ clearTimeout(sTimer); sTimer=setTimeout(()=>renderSearch(inp.value),90); });
 inp.addEventListener('keydown',e=>{
  const rows=[...res.querySelectorAll('.srch-r')];
  if(e.key==='ArrowDown'){ e.preventDefault(); selRow(Math.min(sSel+1,rows.length-1),true); }
  else if(e.key==='ArrowUp'){ e.preventDefault(); selRow(Math.max(sSel-1,0),true); }
  else if(e.key==='Enter'){ e.preventDefault(); if(rows[sSel]) pickRow(rows[sSel]); }
 });
 box.addEventListener('keydown',e=>{
  if(e.key!=='Tab') return;
  const f=[inp,document.getElementById('srchX')], i=f.indexOf(document.activeElement);
  e.preventDefault(); f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();
 });
 res.addEventListener('click',e=>{ const r=e.target.closest('.srch-r'); if(!r) return; e.preventDefault(); pickRow(r); });
 res.addEventListener('mousemove',e=>{ const r=e.target.closest('.srch-r'); if(!r) return; const rows=[...res.querySelectorAll('.srch-r')], i=rows.indexOf(r); if(i!==sSel) selRow(i,false); });
 return box;
}
function selRow(i,scroll){
 const rows=[...document.querySelectorAll('#srchRes .srch-r')]; if(!rows.length) return;
 sSel=Math.max(0,Math.min(i,rows.length-1));
 rows.forEach((r,j)=>r.setAttribute('aria-selected',String(j===sSel)));
 if(scroll) rows[sSel].scrollIntoView({block:'nearest'});
}
function pickRow(r){
 if(r.dataset.go){ closeSearch(true); const id=r.dataset.go; if(location.hash.slice(1)===id) show(id); else location.hash=id; return; }
 /* istilah: buka atau tutup penjelasan di bawah barisnya */
 const nx=r.nextElementSibling;
 if(nx&&nx.classList.contains('srch-d')){ nx.remove(); return; }
 const t=T[r.dataset.term]; if(!t) return;
 r.insertAdjacentHTML('afterend','<div class="srch-d"><p>'+esc(t.d.replace(/\[\[\w+\|([^\]]+)\]\]/g,'$1'))+'</p><div class="f">\\['+t.f+'\\]</div>'+(t.e?'<div class="ex">'+t.e+'</div>':'')+'</div>');
 if(window.MathJax&&MathJax.typesetPromise) MathJax.typesetPromise([r.nextElementSibling]);
}
function renderSearch(q){
 const res=document.getElementById('srchRes'); sSel=0;
 if(norm(q).trim().length<2){ res.innerHTML='<div class="srch-empty">Ketik minimal 2 huruf, misalnya "anuitas" atau "peluang". Pencarian mencakup judul bab, isi bab, latihan soal, dan glosarium.</div>'; return; }
 const r=runSearch(q), toks=r.toks;
 const babH=r.bab.length?'<p class="srch-g">Bab ('+r.bab.length+')</p>'+r.bab.map(({c})=>{
  const sn=snippet(c.text,c.tx,toks);
  return '<a class="srch-r" role="option" tabindex="-1" aria-selected="false" href="#'+c.id+'" data-go="'+c.id+'"><span class="srch-t">'+hl(c.label,toks)+'</span><span class="srch-s">'+escH(c.course)+(sn?' · '+hl(sn,toks):'')+'</span></a>';
 }).join(''):'';
 const istH=r.ist.length?'<p class="srch-g">Istilah ('+r.ist.length+')</p>'+r.ist.map(({t})=>{
  return '<button class="srch-r" type="button" role="option" tabindex="-1" aria-selected="false" data-term="'+t.id+'"><span class="srch-t">'+hl(t.t.n,toks)+'</span><span class="srch-s">'+hl(t.d.length>110?t.d.slice(0,110)+'…':t.d,toks)+'</span></button>';
 }).join(''):'';
 const topIst=r.ist.length&&(!r.bab.length||r.ist[0].sc>r.bab[0].sc);
 res.innerHTML=(babH||istH)?(topIst?istH+babH:babH+istH):'<div class="srch-empty">Tidak ada hasil untuk "'+escH(q.trim())+'". Coba kata lain atau periksa ejaannya.</div>';
 selRow(0,false);
}
function openSearch(){
 const box=searchUI(); if(!sIndex) buildIndex();
 closeFrom(0); sFocus=document.activeElement; sOpen=true; box.hidden=false;
 document.documentElement.classList.add('noscroll');
 const inp=document.getElementById('srchIn'); inp.value=''; renderSearch(''); inp.focus();
}
function closeSearch(skipFocus){
 const box=document.getElementById('srch'); if(!box||!sOpen) return;
 box.hidden=true; sOpen=false; document.documentElement.classList.remove('noscroll');
 if(!skipFocus&&sFocus&&document.contains(sFocus)) sFocus.focus({preventScroll:true});
}
document.getElementById('btnSearch').addEventListener('click',openSearch);
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); sOpen?closeSearch():openSearch(); return; }
 if(e.key==='Escape'&&sOpen){ e.preventDefault(); closeSearch(); return; }
 const tg=e.target, typing=tg&&(/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable);
 if(e.key==='/'&&!sOpen&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey){ e.preventDefault(); openSearch(); }
});

pick.addEventListener('change',()=>show(C[pick.value].ch[0].id));
chap.addEventListener('change',()=>show(chap.value));
addEventListener('hashchange',()=>show(location.hash.slice(1)));
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && cards.length){ closeFrom(0); if(lastTerm && document.contains(lastTerm) && !isSearchOpen()) lastTerm.focus({preventScroll:true}); }
});
show(location.hash.slice(1));
