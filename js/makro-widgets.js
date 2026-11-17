/* Kalkulator interaktif untuk bab Pengantar Ekonomi Makro. Dipanggil app.js setelah bab ditampilkan. */
(function(){
 var nf=function(v,d){return (isFinite(v)?v:0).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});};
 function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild;}
 function build(root,title,hint,fields,calc){
  var id='w'+Math.random().toString(36).slice(2,7);
  var h='<div class="mkw-t">'+title+'</div><div class="mkw-h">'+hint+'</div><div class="mkw-in">';
  fields.forEach(function(f){h+='<label>'+f.l+'<input type="number" inputmode="decimal" step="'+(f.s||'any')+'" value="'+f.v+'" data-k="'+f.k+'"></label>';});
  h+='</div><div class="mkw-out" aria-live="polite"></div>';
  root.innerHTML=h;
  var out=root.querySelector('.mkw-out');
  function run(){var v={};root.querySelectorAll('input').forEach(function(i){v[i.getAttribute('data-k')]=parseFloat(String(i.value).replace(',','.'));});
   for(var k in v){if(!isFinite(v[k])){out.innerHTML='<span class="mkw-w">Isi semua kolom dengan angka.</span>';return;}}
   out.innerHTML=calc(v);}
  root.addEventListener('input',run);run();
 }
 var W={
  okun:function(r){build(r,'Kalkulator Hukum Okun','Ubah angka, hasil berubah langsung. β ditulis positif: ΔU = −β(g − g*).',
   [{k:'g',l:'Pertumbuhan aktual g (%)',v:5,s:0.1},{k:'gs',l:'Pertumbuhan potensial g* (%)',v:3,s:0.1},{k:'b',l:'Koefisien Okun β',v:0.4,s:0.05},{k:'u0',l:'Pengangguran awal U (%)',v:6,s:0.1}],
   function(v){var d=-v.b*(v.g-v.gs),u1=v.u0+d;
    var t=d<0?'turun':(d>0?'naik':'tetap');
    return '<div class="mkw-r"><b>ΔU</b> = −'+nf(v.b,2)+' × ('+nf(v.g,1)+' − '+nf(v.gs,1)+') = <b>'+nf(d,2)+' poin</b></div><div class="mkw-r"><b>U baru</b> = '+nf(v.u0,2)+' '+(d<0?'−':'+')+' '+nf(Math.abs(d),2)+' = <b>'+nf(u1,2)+'%</b></div><div class="mkw-i">Pertumbuhan '+(v.g>v.gs?'di atas':(v.g<v.gs?'di bawah':'sama dengan'))+' potensial, jadi pengangguran '+t+(u1<0?' (hasil negatif: di luar batas model)':'')+'.</div>';});},
  phillips:function(r){build(r,'Simulator inflasi dipercepat','Ekspektasi adaptif: π<sub>t</sub> = π<sub>t−1</sub> − α(u − u<sub>n</sub>). Tahan pengangguran di bawah alamiah dan lihat inflasi terus naik.',
   [{k:'pe',l:'Ekspektasi awal πᵉ (%)',v:3,s:0.1},{k:'un',l:'Pengangguran alamiah uₙ (%)',v:5,s:0.1},{k:'u',l:'Pengangguran u (%)',v:4,s:0.1},{k:'a',l:'α',v:0.5,s:0.05},{k:'n',l:'Jumlah tahun (1–10)',v:6,s:1}],
   function(v){var n=Math.max(1,Math.min(10,Math.round(v.n))),pe=v.pe,rows='';
    for(var t=1;t<=n;t++){var p=pe-v.a*(v.u-v.un);rows+='<tr><td>'+t+'</td><td>'+nf(pe,2)+'%</td><td>'+nf(p,2)+'%</td></tr>';pe=p;}
    var step=-v.a*(v.u-v.un);
    return '<table><tr><th>Tahun</th><th>πᵉ</th><th>π</th></tr>'+rows+'</table><div class="mkw-i">'+(step>0?'Inflasi naik ':(step<0?'Inflasi turun ':'Inflasi tetap '))+nf(Math.abs(step),2)+' poin per tahun. '+(v.u===v.un?'u = uₙ: tidak ada tekanan.':(v.u<v.un?'Di bawah uₙ: inflasi dipercepat.':'Di atas uₙ: disinflasi.'))+'</div>';});},
  multiplier:function(r){build(r,'Kalkulator multiplier','Isi MPC, pajak, dan impor. Kebocoran total = (1 − MPC) + MPT + MPM.',
   [{k:'c',l:'MPC',v:0.8,s:0.05},{k:'t',l:'MPT (pajak)',v:0,s:0.05},{k:'m',l:'MPM (impor)',v:0,s:0.05},{k:'e',l:'Perubahan pengeluaran ΔE',v:100,s:1}],
   function(v){if(v.c<0||v.c>=1)return '<span class="mkw-w">MPC harus antara 0 dan kurang dari 1.</span>';
    var leak=(1-v.c)+v.t+v.m,k=1/leak,kb=1/(1-v.c),h='',x=v.e,cum=0;
    for(var i=1;i<=8;i++){cum+=x;h+='<span class="mkw-b" style="height:'+Math.max(4,Math.round(Math.abs(x)/Math.abs(v.e||1)*56))+'px" title="putaran '+i+': '+nf(x,1)+'"></span>';x*=v.c;}
    return '<div class="mkw-r">Kebocoran total = <b>'+nf(leak,2)+'</b></div><div class="mkw-r">k = 1 ÷ '+nf(leak,2)+' = <b>'+nf(k,2)+'</b>'+(v.t+v.m>0?' (tanpa pajak dan impor: '+nf(kb,2)+')':'')+'</div><div class="mkw-r">ΔY = '+nf(k,2)+' × '+nf(v.e,1)+' = <b>'+nf(k*v.e,1)+'</b></div><div class="mkw-bars">'+h+'</div><div class="mkw-i">Batang: tambahan pendapatan tiap putaran (8 putaran pertama, model dasar). Naikkan MPT atau MPM dan lihat k mengecil.</div>';});},
  inflasi:function(r){build(r,'Kalkulator inflasi dan daya beli','Masukkan dua nilai IHK dan sejumlah uang untuk melihat laju inflasi dan nilai riil uang itu.',
   [{k:'i0',l:'IHK pembanding',v:109.04,s:0.01},{k:'i1',l:'IHK sekarang',v:112.56,s:0.01},{k:'x',l:'Uang (Rp)',v:5000000,s:1000},{k:'r',l:'Bunga tabungan (%/tahun)',v:3,s:0.1}],
   function(v){if(v.i0<=0)return '<span class="mkw-w">IHK pembanding harus lebih dari 0.</span>';
    var p=(v.i1-v.i0)/v.i0*100,real=v.x/(1+p/100),rr=((1+v.r/100)/(1+p/100)-1)*100;
    return '<div class="mkw-r">Laju inflasi = ('+nf(v.i1,2)+' − '+nf(v.i0,2)+') ÷ '+nf(v.i0,2)+' = <b>'+nf(p,2)+'%</b></div><div class="mkw-r">Rp'+nf(v.x,0)+' kini setara daya beli <b>Rp'+nf(real,0)+'</b> (hilang Rp'+nf(v.x-real,0)+')</div><div class="mkw-r">Bunga riil tabungan = <b>'+nf(rr,2)+'%</b></div><div class="mkw-i">'+(rr<0?'Bunga lebih kecil dari inflasi: nilai riil tabungan turun.':'Bunga mengalahkan inflasi: nilai riil tabungan naik.')+'</div>';});}
 };
 window.initWidgets=function(root){(root||document).querySelectorAll('.mkw[data-w]').forEach(function(n){var f=W[n.getAttribute('data-w')];if(f&&!n.getAttribute('data-ok')){n.setAttribute('data-ok','1');f(n);}});};
})();
