/* Pengantar Ekonomi Makro (Semester 3): satu objek per bab. Bahan: makalah Kelompok 1 sampai 4, ditambah bab pemetaan.
   Dibuat dengan format yang sama seperti tsb.js. */
window.COURSES = window.COURSES || {};
COURSES.makro = {t:"Pengantar Ekonomi Makro", desc:"Pengangguran dan Hukum Okun, Kurva Phillips dan teori inflasi modern, permintaan agregat dengan efek multiplier, definisi dan akibat inflasi, serta peta konsep terpadu.", ch:[

{id:"makro-1", t:"Pengangguran dan Hukum Okun (Kelompok 1)", h:String.raw`<div class="mkhero"><div class="mkh-k">Bab 1 · Kelompok 1</div><p>Pengangguran bukan sekadar “tidak punya kerja”. Ia adalah <b>ukuran sehat-tidaknya perekonomian</b>: ketika permintaan agregat turun, output turun dan pengangguran naik. <b>Hukum Okun</b> memberi angka pada hubungan itu.</p>
<div class="chips"><span>Status penduduk</span><span>TPT</span><span>Jenis pengangguran</span><span>Output gap</span><span>Hukum Okun</span><span>Aplikasi aktuaria</span></div></div>

<div class="kpis"><div class="kpi"><b>4,65%</b><span>TPT Mei 2026 (BPS)</span></div><div class="kpi"><b>7,22 juta</b><span>penganggur, Mei 2026</span></div><div class="kpi"><b>2 : 1</b><span>aturan praktis Okun</span></div></div>

<h2>1. Peta bab</h2>
<div class="flow"><div class="flow-node">Pengangguran: definisi, status penduduk, cara mengukur (TPT)</div><div class="flow-arrow">↓</div><div class="flow-node">Jenis pengangguran dan dampaknya</div><div class="flow-arrow">↓</div><div class="flow-node">Output, output potensial, dan kesenjangan output</div><div class="flow-arrow">↓</div><div class="flow-node">Teori pertumbuhan dan penyerapan tenaga kerja</div><div class="flow-arrow">↓</div><div class="flow-node">Hukum Okun: tiga bentuk, koefisien, bukti, dan keterbatasan</div><div class="flow-arrow">↓</div><div class="flow-node">Aplikasi: contoh soal, aktuaria, dan analisis biaya</div></div>

<h2>2. Pengertian pengangguran</h2>
<p>[[mk_penganggur|Penganggur]] adalah penduduk usia kerja yang <b>tidak bekerja</b> tetapi <b>aktif mencari pekerjaan</b> dan <b>siap bekerja</b>. Ketiga syarat harus dipenuhi sekaligus (standar ILO; BPS menambahkan mereka yang putus asa, sedang menyiapkan usaha, atau sudah diterima tetapi belum mulai bekerja).</p>
<div class="proc"><div class="pr"><b>1</b>Tidak bekerja (kurang dari 1 jam pada seminggu terakhir)</div><div class="pr"><b>2</b>Aktif mencari kerja, atau menyiapkan usaha</div><div class="pr"><b>3</b>Siap bekerja bila ada kesempatan</div></div>
⟦catatan|Mahasiswa, ibu rumah tangga, atau orang yang sengaja tidak mau bekerja <b>bukan</b> penganggur: mereka termasuk bukan [[mk_ak|angkatan kerja]]. Karena itu “tidak punya pekerjaan” tidak sama dengan “penganggur”.⟧

<h3>Bagaimana BPS menentukan status seseorang?</h3>
<div class="flow"><div class="flow-node">Penduduk usia kerja (15 tahun ke atas)</div><div class="flow-arrow">↓</div><div class="flow-node"><b>Pertanyaan 1.</b> Bekerja minimal 1 jam pada seminggu terakhir?</div></div>
<div class="duo"><div><b>Ya</b> → <b>Bekerja</b><br><small>kurang dari 35 jam dan ingin menambah jam = setengah penganggur</small></div><div><b>Tidak</b> → lanjut ke pertanyaan 2</div></div>
<div class="flow"><div class="flow-node"><b>Pertanyaan 2.</b> Mencari kerja, menyiapkan usaha, putus asa, atau sudah diterima tetapi belum mulai?</div></div>
<div class="duo"><div><b>Ya</b> → <b>Pengangguran terbuka</b><br><small>masuk angkatan kerja, dihitung di TPT</small></div><div><b>Tidak</b> → <b>Bukan angkatan kerja</b><br><small>sekolah, mengurus rumah tangga, lainnya</small></div></div>
<h2>3. Mengukur pengangguran: TPT</h2>
<p>[[mk_tpt|Tingkat Pengangguran Terbuka (TPT)]] adalah persentase penganggur terhadap [[mk_ak|angkatan kerja]] (bekerja + penganggur).</p>
\[ \text{TPT}=\frac{\text{penganggur}}{\text{angkatan kerja}}\times100\% \]
<table><tr><th>Survei Sakernas</th><th>Penganggur</th><th>Angkatan kerja</th><th>TPT</th></tr>
<tr><td>Februari 2026</td><td>7,24 juta</td><td>154,91 juta</td><td>4,68%</td></tr>
<tr><td>Mei 2026</td><td>7,22 juta</td><td>155,41 juta</td><td>4,65%</td></tr></table>
<p class="src">Angka dari makalah Kelompok 1 dan rilis BPS (5 Agustus 2026). TPT Mei 2026 disebut terendah sejak 1994.</p>
⟦catatan|Dua ukuran yang sering tertukar: <b>jumlah</b> penganggur (mis. lulusan SMA paling banyak jumlahnya) dan <b>tingkat</b> pengangguran per kelompok (mis. lulusan SMK tertinggi tingkatnya). Jumlah dipengaruhi besar kelompoknya, tingkat tidak.⟧

⟦soal|<b>Contoh 1.</b> Februari 2026: penganggur 7,24 juta dan angkatan kerja 154,91 juta. Hitung TPT.⟧
⟦dik|Penganggur \(=7{,}24\) juta; angkatan kerja \(=154{,}91\) juta.⟧
⟦tanya|TPT.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Pakai rumus TPT|\(\text{TPT}=\dfrac{7{,}24}{154{,}91}\times100\%\)⟧
⟦langkah|2|Hitung|\(\dfrac{7{,}24}{154{,}91}=0{,}04674\) sehingga TPT \(=4{,}67\%\)⟧
⟦int|Sekitar 4,7 dari setiap 100 orang angkatan kerja menganggur. BPS melaporkan 4,68% karena memakai angka penganggur yang tidak dibulatkan.⟧

<h2>4. Jenis pengangguran</h2>
<h3>Menurut penyebab</h3>
<table><tr><th>Jenis</th><th>Penyebab</th><th>Contoh</th><th>Obat</th></tr>
<tr><td>[[mk_friksional|Friksional]]</td><td>proses mencari dan pindah kerja</td><td>lulusan baru mencari pekerjaan</td><td>informasi lowongan, bursa kerja</td></tr>
<tr><td>[[mk_struktural|Struktural]]</td><td>keahlian tidak cocok dengan kebutuhan</td><td>pekerja pabrik tergantikan otomasi</td><td>pelatihan ulang, vokasi</td></tr>
<tr><td>[[mk_siklis|Siklis]]</td><td>permintaan agregat turun (resesi)</td><td>PHK saat ekonomi melemah</td><td>kebijakan fiskal dan moneter</td></tr>
<tr><td>Musiman</td><td>pola musim</td><td>buruh tani di luar musim tanam</td><td>diversifikasi kerja</td></tr></table>
<p>Pengangguran friksional dan struktural membentuk [[mk_alamiah|pengangguran alamiah]] \(u_n\); sisanya adalah pengangguran siklis.</p>
\[ u = u_n + u_{\text{siklis}},\qquad u_n=u_{\text{friksional}}+u_{\text{struktural}} \]
<h3>Menurut wujudnya</h3>
<div class="duo"><div><b>Terbuka</b><br>tidak bekerja dan aktif mencari kerja. <i>Inilah yang dihitung TPT.</i></div><div><b>Setengah penganggur</b><br>bekerja tetapi jam kerja kurang dari 35 jam seminggu dan masih mau menambah jam. Tercatat <i>bekerja</i>, jadi tidak masuk TPT (Mei 2026: sekitar 7,28% pekerja menurut BPS).</div></div>
<div class="duo"><div><b>Tersembunyi (disguised)</b><br>banyak orang mengerjakan pekerjaan yang sebenarnya cukup oleh sedikit orang, umum di pertanian dan sektor informal.</div><div><b>Putus asa (discouraged)</b><br>berhenti mencari karena merasa tidak ada lowongan; oleh BPS tetap dihitung penganggur.</div></div>

<h2>5. Dampak pengangguran: lingkaran yang memburuk</h2>
<div class="proc"><div class="pr"><b>1</b>Pendapatan rumah tangga turun</div><div class="pr"><b>2</b>Konsumsi melemah</div><div class="pr"><b>3</b>Penjualan perusahaan turun</div><div class="pr"><b>4</b>Produksi dan perekrutan dikurangi</div><div class="pr"><b>5</b>Pengangguran naik lagi</div></div>
<p>Selain itu, penerimaan pajak negara berkurang sementara belanja bantuan sosial naik, dan keterampilan penganggur jangka panjang menurun (<i>hysteresis</i>).</p>

<h2>6. Output nasional dan kesenjangan output</h2>
<p>[[mk_pdbriil|PDB riil]] mengukur volume produksi tanpa pengaruh inflasi. Output aktual \(Y\) hampir tidak pernah sama dengan [[mk_potensial|output potensial]] \(Y^*\), yaitu kapasitas maksimum tanpa memicu inflasi. Selisihnya disebut [[mk_gap|kesenjangan output]]:</p>
\[ x_t=\frac{Y_t-Y_t^*}{Y_t^*}\times100\% \]
<table><tr><th>Nilai \(x_t\)</th><th>Artinya</th><th>Pengangguran</th><th>Tekanan harga</th></tr>
<tr><td>negatif</td><td>output di bawah potensial</td><td>di atas alamiah</td><td>melemah</td></tr>
<tr><td>nol</td><td>output sama dengan potensial</td><td>sama dengan alamiah</td><td>stabil</td></tr>
<tr><td>positif</td><td>output di atas potensial</td><td>di bawah alamiah</td><td>menguat (risiko inflasi)</td></tr></table>
<p>Output ditentukan oleh [[mk_ad|permintaan agregat]] \(Y=C+I+G+(X-M)\): permintaanlah yang menentukan berapa tenaga kerja yang dibutuhkan produsen. Fluktuasi jangka pendek inilah yang membentuk [[mk_siklusbisnis|siklus bisnis]].</p>

<h3>Apa yang menumbuhkan output? Tiga teori</h3>
<table><tr><th>Teori</th><th>Gagasan</th><th>Rumus inti</th></tr>
<tr><td>[[mk_hd|Harrod–Domar]] (1939, 1946)</td><td>investasi menambah permintaan sekaligus kapasitas</td><td>\(g=\dfrac{s}{v}\)</td></tr>
<tr><td>[[mk_solow|Solow]] (1956)</td><td>modal, tenaga kerja, teknologi; ada hasil yang makin berkurang</td><td>\(Y=A K^{\alpha}L^{1-\alpha}\)</td></tr>
<tr><td>Endogen (Romer, Lucas)</td><td>teknologi dan modal manusia lahir dari keputusan ekonomi (riset, pendidikan)</td><td>penentu \(g\) jangka panjang</td></tr></table>
<p class="src">Pada Harrod–Domar, \(s\) = rasio tabungan dan \(v\) = rasio modal–output. Makin kecil \(v\) (modal makin produktif), makin cepat \(g\).</p>

<h2>7. Dari pertumbuhan ke lapangan kerja</h2>
<p>Permintaan tenaga kerja adalah [[mk_derived|permintaan turunan]]: perusahaan merekrut selama nilai tambahan produksi pekerja baru minimal sebesar upah riil ([[mk_mpl|produk marjinal tenaga kerja]] makin kecil). Pertumbuhan pekerja hanyalah “sisa” pertumbuhan output setelah diserap kenaikan produktivitas:</p>
\[ g_L\approx g_Y-g_A \]
<p>[[mk_elastis|Elastisitas penyerapan tenaga kerja]] menunjukkan berapa persen pekerja bertambah untuk setiap 1% pertumbuhan ekonomi:</p>
\[ \varepsilon=\frac{\Delta L/L}{\Delta Y/Y} \]
⟦soal|<b>Contoh 2.</b> Menurut makalah, pada awal 2026 ekonomi tumbuh 5,61% sedangkan jumlah pekerja tumbuh 1,30%. (a) Hitung elastisitas penyerapan. (b) Berapa pertumbuhan ekonomi yang dibutuhkan agar pekerja tumbuh 1,22%, bila elastisitas tetap?⟧
⟦dik|\(\Delta Y/Y=5{,}61\%\); \(\Delta L/L=1{,}30\%\); sasaran \(\Delta L/L=1{,}22\%\).⟧
⟦tanya|(a) \(\varepsilon\); (b) pertumbuhan ekonomi yang dibutuhkan.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Elastisitas|\(\varepsilon=\dfrac{1{,}30}{5{,}61}=0{,}2317\)⟧
⟦langkah|2|Balik rumusnya|\(g_Y=\dfrac{\Delta L/L}{\varepsilon}=\dfrac{1{,}22}{0{,}2317}=5{,}26\%\)⟧
⟦int|Setiap 1% pertumbuhan hanya menyerap sekitar 0,23% tambahan pekerja, jadi ekonomi harus tumbuh sekitar 5,3% hanya untuk menyerap pertambahan angkatan kerja (makalah menuliskan 5,2%, selisih pembulatan). Elastisitas kecil menandakan pertumbuhan padat modal dan banyak pekerja di sektor informal.⟧

<h2>8. Hukum Okun</h2>
<p>[[mk_okun|Hukum Okun]] adalah hubungan empiris <b>negatif</b> antara pertumbuhan (atau kesenjangan) output dan perubahan (atau kesenjangan) pengangguran. Output tumbuh di atas potensial, pengangguran turun; output tumbuh di bawah potensial, pengangguran naik.</p>
<div class="vt"><div class="vt-i"><div class="vt-w">Awal 1960-an</div><div class="vt-t">Arthur Okun mengamati data AS</div><div class="vt-d">Output sekitar 3% di atas potensial berkaitan dengan pengangguran sekitar 1 poin lebih rendah.</div></div><div class="vt-i"><div class="vt-w">2007</div><div class="vt-t">Knotek</div><div class="vt-d">Versi selisih (<i>difference</i>) untuk AS: perubahan pengangguran dikaitkan dengan pertumbuhan PDB riil.</div></div><div class="vt-i"><div class="vt-w">2013</div><div class="vt-t">Ball, Leigh dan Loungani</div><div class="vt-d">Menguji 20 negara maju: hubungan stabil, tetapi koefisien berbeda antarnegara.</div></div><div class="vt-i"><div class="vt-w">2019 dan 2021</div><div class="vt-t">Astari et al.; Melindawati et al.</div><div class="vt-d">Menguji Indonesia dan menemukan hasil yang berbeda (lihat bagian 9).</div></div></div>
<h3>Bagaimana pertumbuhan memengaruhi pengangguran?</h3>
<table><tr><th>Pertumbuhan output</th><th>Pengangguran</th></tr>
<tr><td>di atas pertumbuhan potensial</td><td>menurun</td></tr>
<tr><td>sama dengan pertumbuhan potensial</td><td>relatif tetap</td></tr>
<tr><td>di bawah pertumbuhan potensial</td><td>meningkat</td></tr>
<tr><td>negatif (resesi)</td><td>meningkat tajam</td></tr></table>
<p>Pertumbuhan potensial kira-kira sama dengan pertumbuhan angkatan kerja ditambah pertumbuhan produktivitas. Agar pengangguran <i>tidak naik</i>, output harus tumbuh minimal sebesar itu.</p>

<h3>Tiga bentuk penulisan</h3>
<div class="duo"><div><b>Versi selisih</b> (Knotek, 2007)<br>\(\Delta u_t=a+b\,g_t\), dengan \(b<0\).<br>Ball et al.: \(\Delta U_t=\alpha+\beta\Delta Y_t+\omega_t\), \(\alpha=-\beta\Delta Y^*\).<br><small>Tidak perlu menaksir output potensial.</small></div>
<div><b>Versi kesenjangan</b><br>\(U-U^*=\beta\,(Y-Y^*)\).<br>Kesenjangan pengangguran dihubungkan dengan kesenjangan output (biasanya memakai filter HP).<br><small>Perlu menaksir \(U^*\) dan \(Y^*\).</small></div></div>
<div class="duo"><div><b>Aturan praktis</b><br>\(\%\Delta Y=3\%-2\,\Delta u\).<br>Setara \(\Delta u=-0{,}5(g-3\%)\): \(\beta=0{,}5\) dan \(g^*=3\%\).</div>
<div><b>Bentuk yang dipakai di soal</b><br>\(\Delta U=-\beta\,(g-g^*)\), dengan \(\beta=|b|\) ditulis positif. Tanda minus sudah mewakili hubungan negatif.</div></div>
⟦catatan|Hukum Okun adalah hubungan <b>statistik</b>, bukan hukum struktural. Koefisiennya harus diestimasi untuk tiap negara dan periode, dan bisa berubah bila struktur pasar kerja berubah.⟧
<figure class="fig"><svg viewBox="0 0 640 320" role="img" aria-label="Sebar titik hukum Okun"><line class="pl-ax" x1="70.0" y1="150.0" x2="610.0" y2="150.0"/><line class="pl-ax" x1="340.0" y1="30.0" x2="340.0" y2="270.0"/><line class="pl-ax" x1="108.6" y1="146.0" x2="108.6" y2="154.0"/><text class="pl-m" x="108.6" y="168.0" text-anchor="middle">−6</text><line class="pl-ax" x1="185.7" y1="146.0" x2="185.7" y2="154.0"/><text class="pl-m" x="185.7" y="168.0" text-anchor="middle">−4</text><line class="pl-ax" x1="262.9" y1="146.0" x2="262.9" y2="154.0"/><text class="pl-m" x="262.9" y="168.0" text-anchor="middle">−2</text><line class="pl-ax" x1="417.1" y1="146.0" x2="417.1" y2="154.0"/><text class="pl-m" x="417.1" y="168.0" text-anchor="middle">2</text><line class="pl-ax" x1="494.3" y1="146.0" x2="494.3" y2="154.0"/><text class="pl-m" x="494.3" y="168.0" text-anchor="middle">4</text><line class="pl-ax" x1="571.4" y1="146.0" x2="571.4" y2="154.0"/><text class="pl-m" x="571.4" y="168.0" text-anchor="middle">6</text><line class="pl-ax" x1="336.0" y1="240.0" x2="344.0" y2="240.0"/><text class="pl-m" x="330.0" y="245.0" text-anchor="end">−3</text><line class="pl-ax" x1="336.0" y1="210.0" x2="344.0" y2="210.0"/><text class="pl-m" x="330.0" y="215.0" text-anchor="end">−2</text><line class="pl-ax" x1="336.0" y1="180.0" x2="344.0" y2="180.0"/><text class="pl-m" x="330.0" y="185.0" text-anchor="end">−1</text><line class="pl-ax" x1="336.0" y1="120.0" x2="344.0" y2="120.0"/><text class="pl-m" x="330.0" y="125.0" text-anchor="end">1</text><line class="pl-ax" x1="336.0" y1="90.0" x2="344.0" y2="90.0"/><text class="pl-m" x="330.0" y="95.0" text-anchor="end">2</text><line class="pl-ax" x1="336.0" y1="60.0" x2="344.0" y2="60.0"/><text class="pl-m" x="330.0" y="65.0" text-anchor="end">3</text><polyline class="pl-c2" points="89.3,72.0 590.7,228.0"/><circle class="pl-dot" cx="147.1" cy="81.0" r="5"/><circle class="pl-dot" cx="185.7" cy="108.0" r="5"/><circle class="pl-dot" cx="224.3" cy="105.0" r="5"/><circle class="pl-dot" cx="262.9" cy="132.0" r="5"/><circle class="pl-dot" cx="301.4" cy="132.0" r="5"/><circle class="pl-dot" cx="359.3" cy="153.0" r="5"/><circle class="pl-dot" cx="397.9" cy="174.0" r="5"/><circle class="pl-dot" cx="436.4" cy="177.0" r="5"/><circle class="pl-dot" cx="475.0" cy="198.0" r="5"/><circle class="pl-dot" cx="513.6" cy="201.0" r="5"/><circle class="pl-dot" cx="552.1" cy="219.0" r="5"/><circle class="pl-dot" cx="108.6" cy="66.0" r="5"/><circle class="pl-dot" cx="340.0" cy="141.0" r="5"/><text class="pl-m" x="610.0" y="142.0" text-anchor="end">kesenjangan output (%)</text><text class="pl-m" x="348.0" y="36.0" text-anchor="start">kesenjangan pengangguran (poin)</text><text class="pl-m" x="162.6" y="48.0" text-anchor="middle">resesi: output di bawah potensial</text><text class="pl-m" x="509.7" y="252.0" text-anchor="middle">ekspansi: output di atas potensial</text><text class="pl-t" x="378.6" y="102.0" text-anchor="start">garis Okun (β = −0,4)</text></svg><figcaption>Ilustrasi (data rekaan): titik-titik menurun dari kiri atas ke kanan bawah; garis merah adalah garis regresi dengan kemiringan negatif.</figcaption></figure>

⟦soal|<b>Contoh 3 (dari makalah).</b> Pertumbuhan aktual 5%, pertumbuhan potensial 3%, koefisien Okun 0,4, pengangguran periode sebelumnya 6%. Hitung perubahan dan tingkat pengangguran periode berikutnya.⟧
⟦dik|\(g=5\%\); \(g^*=3\%\); \(\beta=0{,}4\); \(U_{t-1}=6\%\).⟧
⟦tanya|(1) \(\Delta U\); (2) \(U_t\).⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Selisih pertumbuhan|\(g-g^*=5\%-3\%=2\) poin⟧
⟦langkah|2|Perubahan pengangguran|\(\Delta U=-0{,}4\times2=-0{,}8\) poin⟧
⟦langkah|3|Tingkat baru|\(U_t=U_{t-1}+\Delta U=6\%-0{,}8\%=5{,}2\%\)⟧
⟦int|Karena ekonomi tumbuh 2 poin lebih cepat daripada kemampuan potensialnya, kapasitas yang menganggur terserap dan pengangguran turun 0,8 poin menjadi 5,2%.⟧
<div class="mkw" data-w="okun"></div>

<h3>Koefisien Okun berbeda antarnegara</h3>
<figure class="fig"><svg viewBox="0 0 640 330" role="img" aria-label="Besaran koefisien Okun beberapa negara"><line class="pl-ax" x1="110.0" y1="20.0" x2="110.0" y2="300.0"/><text class="pl-t" x="102.0" y="45.0" text-anchor="end">Spanyol</text><rect class="pl-bar2" x="110.0" y="28.0" width="463.9" height="22.0" rx="3"/><text class="pl-m" x="579.9" y="45.0" text-anchor="start">0,852</text><text class="pl-t" x="102.0" y="75.0" text-anchor="end">Australia</text><rect class="pl-bar" x="110.0" y="58.0" width="291.8" height="22.0" rx="3"/><text class="pl-m" x="407.8" y="75.0" text-anchor="start">0,536</text><text class="pl-t" x="102.0" y="105.0" text-anchor="end">AS</text><rect class="pl-bar" x="110.0" y="88.0" width="247.2" height="22.0" rx="3"/><text class="pl-m" x="363.2" y="105.0" text-anchor="start">0,454</text><text class="pl-t" x="102.0" y="135.0" text-anchor="end">Kanada</text><rect class="pl-bar" x="110.0" y="118.0" width="235.2" height="22.0" rx="3"/><text class="pl-m" x="351.2" y="135.0" text-anchor="start">0,432</text><text class="pl-t" x="102.0" y="165.0" text-anchor="end">Prancis</text><rect class="pl-bar" x="110.0" y="148.0" width="199.8" height="22.0" rx="3"/><text class="pl-m" x="315.8" y="165.0" text-anchor="start">0,367</text><text class="pl-t" x="102.0" y="195.0" text-anchor="end">Portugal</text><rect class="pl-bar" x="110.0" y="178.0" width="145.9" height="22.0" rx="3"/><text class="pl-m" x="261.9" y="195.0" text-anchor="start">0,268</text><text class="pl-t" x="102.0" y="225.0" text-anchor="end">Swiss</text><rect class="pl-bar" x="110.0" y="208.0" width="127.4" height="22.0" rx="3"/><text class="pl-m" x="243.4" y="225.0" text-anchor="start">0,234</text><text class="pl-t" x="102.0" y="255.0" text-anchor="end">Jepang</text><rect class="pl-f3" x="110.0" y="238.0" width="82.8" height="22.0" rx="3"/><text class="pl-m" x="198.8" y="255.0" text-anchor="start">0,152</text><text class="pl-t" x="102.0" y="285.0" text-anchor="end">Austria</text><rect class="pl-bar" x="110.0" y="268.0" width="74.0" height="22.0" rx="3"/><text class="pl-m" x="190.0" y="285.0" text-anchor="start">0,136</text><line class="pl-ax" x1="110.0" y1="300.0" x2="600.0" y2="300.0"/></svg><figcaption>Besaran |β| versi kesenjangan, 1980–2011 (Ball, Leigh &amp; Loungani, 2013, seperti dikutip makalah Kelompok 1). Spanyol terbesar (kontrak sementara tinggi), Jepang dan Austria kecil.</figcaption></figure>
<ul><li>Rata-rata 20 negara maju: sekitar −0,40 (kesenjangan) dan −0,33 (selisih); AS 1948–2011: sekitar −0,41.</li>
<li><b>Spanyol besar</b>: banyak kontrak sementara, perusahaan cepat memberhentikan pekerja saat resesi.</li>
<li><b>Jepang kecil</b>: budaya kerja seumur hidup membuat pekerja ditahan walau output turun.</li></ul>

<h2>9. Bukti di Indonesia dan keterbatasan</h2>
<table><tr><th>Studi</th><th>Metode</th><th>Temuan</th></tr>
<tr><td>Astari et al. (2019)</td><td>ARDL, 1992–2016</td><td>pertumbuhan PDB berpengaruh negatif signifikan pada pengangguran: Okun berlaku</td></tr>
<tr><td>Melindawati et al. (2021)</td><td>OLS versi selisih, 2002–2020 (19 data)</td><td>koefisien +0,033, tidak signifikan (p = 0,771; R² = 0,005): Okun tidak terbukti</td></tr></table>
<p>Hasil berbeda karena periode, metode, dan ukuran sampel berbeda. Dengan hanya 19 data tahunan, uji menjadi lemah. Faktor lain yang melemahkan hubungan:</p>
<div class="duo"><div><b>Sektor informal</b><br>sekitar 59% pekerja informal, sehingga pengangguran terbuka tidak banyak bereaksi pada siklus.</div><div><b>Penimbunan tenaga kerja</b> ([[mk_hoarding|labor hoarding]])<br>perusahaan menahan pekerja saat output turun sementara.</div></div>
<div class="duo"><div><b>Produktivitas dan jam kerja</b><br>output bisa naik dari jam lembur atau produktivitas, bukan dari perekrutan.</div><div><b>Pertumbuhan padat modal</b><br>pertumbuhan tinggi tetapi elastisitas penyerapan kecil.</div></div>

<h2>10. Penerapan dan kaitannya dengan aktuaria</h2>
<p>Pemerintah bisa memakai Okun untuk memperkirakan berapa pertumbuhan yang perlu dicapai demi menurunkan pengangguran, lalu memilih stimulus fiskal, kebijakan moneter, atau pelatihan kerja. Bagi aktuaris, pengangguran adalah variabel risiko:</p>
<table><tr><th>Bidang</th><th>Mengapa pengangguran penting</th></tr>
<tr><td>Jaminan Kehilangan Pekerjaan (JKP)</td><td>pengangguran naik, klaim manfaat naik; iuran dan cadangan perlu dinilai</td></tr>
<tr><td>Asuransi kredit</td><td>penganggur sulit membayar cicilan, risiko gagal bayar naik</td></tr>
<tr><td>Dana pensiun dan asuransi jiwa</td><td>pengangguran menurunkan iuran, memperbesar penebusan polis</td></tr>
<tr><td>Skenario ekonomi</td><td>Okun menghubungkan skenario pertumbuhan dengan skenario pengangguran</td></tr></table>
⟦soal|<b>Contoh 4.</b> Dengan angkatan kerja 155,41 juta orang, kira-kira berapa tambahan penganggur bila TPT naik 1 poin persentase? Mengapa angka ini berguna untuk menilai klaim JKP?⟧
⟦dik|Angkatan kerja \(=155{,}41\) juta; kenaikan TPT \(=1\) poin \(=0{,}01\).⟧
⟦tanya|Tambahan penganggur.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Kalikan|\(0{,}01\times155{,}41\text{ juta}=1{,}55\text{ juta orang}\)⟧
⟦int|Kenaikan TPT yang tampak kecil sama dengan sekitar 1,55 juta orang tambahan yang berpotensi mengajukan klaim. Aktuaris memakai angka seperti ini (digabung dengan Okun) untuk menyusun skenario klaim dan cadangan.⟧

<h3>Lampiran: analisis biaya perusahaan asuransi (dari makalah)</h3>
<table><tr><th>Pos biaya</th><th>Anggaran</th><th>Realisasi</th><th>Selisih</th><th>Status</th></tr>
<tr><td>Administrasi</td><td>500</td><td>520</td><td>+20</td><td>melebihi</td></tr>
<tr><td>Pemasaran</td><td>300</td><td>270</td><td>−30</td><td>hemat</td></tr>
<tr><td>Klaim</td><td>400</td><td>430</td><td>+30</td><td>melebihi</td></tr>
<tr><td><b>Total</b></td><td><b>1.200</b></td><td><b>1.220</b></td><td><b>+20</b></td><td>melebihi</td></tr></table>
<p>Selisih total \(=+20\) (\(20/1.200=1{,}67\%\) di atas anggaran). Hemat di pemasaran (−30) tidak cukup menutup kelebihan administrasi (+20) dan klaim (+30). Pada kondisi pengangguran tinggi, pos klaim cenderung melampaui anggaran.</p>

<div class="pbox kes"><span class="tag">Ringkasan bab</span> Pengangguran diukur dengan TPT dan terbagi menjadi friksional, struktural, dan siklis. Output yang menyimpang dari potensial (output gap) menggerakkan pengangguran siklis. Hukum Okun, \(\Delta U=-\beta(g-g^*)\), menaksir besarnya, tetapi koefisiennya berbeda antarnegara dan tidak selalu terbukti di Indonesia.</div>
<div class="pdfbox"><div class="pdft">Baca makalah aslinya (PDF)</div><a href="https://drive.google.com/drive/folders/1TTyu7qxw7Q0TmbqZjYBTyBsJ_7JDu5Q_?hl=ID" target="_blank" rel="noopener">Makalah Kelompok 1 · Pengangguran dan Hukum Okun</a><a href="https://drive.google.com/drive/folders/1HTagp6ChFQbv99zN9xnUEgdtvyFVHNCI?hl=ID" target="_blank" rel="noopener">Semua makalah (folder induk)</a></div>
`},

{id:"makro-2", t:"Teori Inflasi Modern: Kurva Phillips (Kelompok 2)", h:String.raw`<div class="mkhero"><div class="mkh-k">Bab 2 · Kelompok 2</div><p>Dulu orang mengira negara bisa “memilih” antara inflasi dan pengangguran. Kurva Phillips menggambarkan pilihan itu, lalu <b>ekspektasi inflasi</b> menunjukkan bahwa pilihan tersebut hanya berlaku sementara. Teori modern menambahkan kekakuan harga dan peran bank sentral.</p>
<div class="chips"><span>Kurva Phillips</span><span>SRPC dan LRPC</span><span>Stagflasi</span><span>Ekspektasi</span><span>Friedman–Phelps</span><span>NKPC</span><span>BI-Rate</span></div></div>
<div class="kpis"><div class="kpi"><b>5,75%</b><span>BI-Rate (ditahan Okt 2026)</span></div><div class="kpi"><b>3,23%</b><span>inflasi tahunan Okt 2026</span></div><div class="kpi"><b>2,5% ± 1%</b><span>sasaran inflasi 2026–2027</span></div></div>

<h2>1. Peta bab</h2>
<div class="flow"><div class="flow-node">Inflasi dan teori inflasi modern (jenis, penyebab, perkembangan teori)</div><div class="flow-arrow">↓</div><div class="flow-node">Kurva Phillips awal dan jangka pendek (SRPC)</div><div class="flow-arrow">↓</div><div class="flow-node">LRPC, pengangguran alamiah, dan stagflasi</div><div class="flow-arrow">↓</div><div class="flow-node">Ekspektasi inflasi, kritik Lucas, dan persamaan Friedman–Phelps</div><div class="flow-arrow">↓</div><div class="flow-node">Kurva Phillips Keynesian Baru (NKPC)</div><div class="flow-arrow">↓</div><div class="flow-node">Kebijakan moneter dan stabilitas inflasi</div><div class="flow-arrow">↓</div><div class="flow-node">Penerapan di Indonesia dan evaluasi modern</div></div>

<h2>2. Inflasi: jenis, penyebab, dan perkembangan teori</h2>
<p>[[mk_inflasi|Inflasi]] adalah kenaikan harga barang dan jasa secara umum dan terus-menerus; akibatnya nilai uang turun dan [[mk_dayabeli|daya beli]] melemah.</p>
<table><tr><th>Tingkat keparahan</th><th>Laju per tahun</th><th>Dampak</th></tr>
<tr><td>Ringan</td><td>&lt; 10%</td><td>mudah dikendalikan, daya beli terjaga</td></tr>
<tr><td>Sedang</td><td>10–30%</td><td>menekan daya beli, terutama berpenghasilan tetap</td></tr>
<tr><td>Berat</td><td>30–100%</td><td>harga naik cepat, kepercayaan pada uang hilang</td></tr>
<tr><td>[[mk_hiperinflasi|Hiperinflasi]]</td><td>&gt; 100%</td><td>tak terkendali, nilai uang jatuh drastis</td></tr></table>
<h3>Tiga penyebab utama</h3>
<div class="treewrap"><div class="tree"><div class="tr-node root">Harga naik terus-menerus</div><div class="tr-kids"><div class="tr-kid"><div class="tr-node ok"><b>[[mk_demandpull|Demand-pull]]</b><br><span style="font-weight:400">permintaan agregat melebihi output potensial; produksi tak mengejar, harga terdorong naik</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>[[mk_costpush|Cost-push]]</b><br><span style="font-weight:400">biaya produksi naik: rupiah melemah, BBM dan upah naik, guncangan pasokan</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>Ekspektasi inflasi</b><br><span style="font-weight:400">orang menduga harga naik, sehingga upah dan harga dinaikkan lebih dulu</span></div></div></div></div></div>
<h3>Perkembangan teori inflasi</h3>
<div class="vt"><div class="vt-i"><div class="vt-w">Teori kuantitas uang</div><div class="vt-t">Uang beredar dan harga</div><div class="vt-d">Jumlah uang beredar berhubungan dengan tingkat harga.</div></div><div class="vt-i"><div class="vt-w">Keynesian</div><div class="vt-t">Peran permintaan</div><div class="vt-d">Permintaan agregat menentukan output dan tekanan harga.</div></div><div class="vt-i"><div class="vt-w">1958</div><div class="vt-t">Kurva Phillips</div><div class="vt-d">A. W. Phillips: upah naik cepat saat pengangguran rendah (data Inggris 1861–1957).</div></div><div class="vt-i"><div class="vt-w">1960</div><div class="vt-t">Samuelson dan Solow</div><div class="vt-d">Mengubahnya menjadi hubungan inflasi harga dan pengangguran, seolah bisa “dipilih”.</div></div><div class="vt-i"><div class="vt-w">1967–1968</div><div class="vt-t">Phelps dan Friedman</div><div class="vt-d">Mengkritik: ekspektasi inflasi diabaikan, trade-off hanya jangka pendek.</div></div><div class="vt-i"><div class="vt-w">1970-an</div><div class="vt-t">Stagflasi</div><div class="vt-d">Guncangan minyak 1973 dan 1979 membuat inflasi dan pengangguran naik bersamaan.</div></div><div class="vt-i"><div class="vt-w">1976</div><div class="vt-t">Kritik Lucas</div><div class="vt-d">Hubungan masa lalu bisa berubah saat kebijakan berubah.</div></div><div class="vt-i"><div class="vt-w">1980-an ke atas</div><div class="vt-t">Keynesian Baru dan target inflasi</div><div class="vt-d">NKPC dengan kekakuan harga (Taylor 1980, Calvo 1983) dan kerangka penargetan inflasi.</div></div></div>

<h2>3. Kurva Phillips awal dan jangka pendek (SRPC)</h2>
<p>[[mk_phillips|Kurva Phillips]] adalah hubungan negatif inflasi dan pengangguran. Versi jangka pendeknya, [[mk_srpc|SRPC]], menunjukkan hubungan <b>negatif</b> inflasi dan pengangguran dalam jangka pendek, dengan ekspektasi inflasi dan faktor penawaran dianggap tetap. Titik A (pengangguran rendah, inflasi tinggi) dan titik B (pengangguran tinggi, inflasi rendah) berada pada kurva yang sama. Perubahan permintaan agregat <b>menggerakkan</b> ekonomi sepanjang kurva, tidak menggesernya.</p>
<h3>Logika ekonominya</h3>
<div class="proc"><div class="pr"><b>1</b>Ekonomi tumbuh, permintaan naik</div><div class="pr"><b>2</b>Pengangguran turun, tenaga kerja langka</div><div class="pr"><b>3</b>Posisi tawar pekerja menguat, upah naik</div><div class="pr"><b>4</b>Biaya produksi naik</div><div class="pr"><b>5</b>Perusahaan menaikkan harga, inflasi naik</div></div>
⟦catatan|Versi awal ini belum memasukkan ekspektasi inflasi, sehingga trade-off-nya <b>tidak permanen</b>.⟧

<h2>4. LRPC dan pengangguran alamiah</h2>
<p>Dalam jangka panjang tidak ada hubungan permanen antara inflasi dan pengangguran. [[mk_lrpc|Kurva Phillips jangka panjang (LRPC)]] adalah garis <b>vertikal</b> pada [[mk_alamiah|tingkat pengangguran alamiah]] \(u_n\), yaitu pengangguran yang tetap ada saat ekonomi normal akibat perpindahan kerja dan ketidakcocokan di pasar tenaga kerja. Menurut Friedman, \(u_n\) ditentukan oleh struktur pasar produk dan pasar tenaga kerja, dan sulit diamati langsung.</p>
<div class="duo"><div><b>SRPC</b><br>miring ke bawah: ada trade-off sementara.</div><div><b>LRPC</b><br>vertikal di \(u_n\): tidak ada trade-off permanen.</div></div>
<h3>Dampak kebijakan ekspansif (A → B → C)</h3>
<figure class="fig"><svg viewBox="0 0 640 330" role="img" aria-label="Kurva Phillips jangka pendek dan jangka panjang"><line class="pl-ax" x1="70.0" y1="270.0" x2="600.0" y2="270.0"/><line class="pl-ax" x1="70.0" y1="30.0" x2="70.0" y2="270.0"/><text class="pl-m" x="600.0" y="300.0" text-anchor="end">pengangguran (u)</text><text class="pl-m" x="74.0" y="24.0" text-anchor="start">inflasi (π)</text><polyline class="pl-c4" points="115.4,115.8 123.0,122.1 130.6,127.5 138.1,132.3 145.7,136.5 153.3,140.2 160.9,143.5 168.4,146.4 176.0,149.1 183.6,151.6 191.1,153.8 198.7,155.8 206.3,157.7 213.9,159.4 221.4,161.0 229.0,162.4 236.6,163.8 244.1,165.1 251.7,166.2 259.3,167.3 266.9,168.4 274.4,169.4 282.0,170.3 289.6,171.1 297.1,171.9 304.7,172.7 312.3,173.4 319.9,174.1 327.4,174.8 335.0,175.4 342.6,176.0 350.1,176.5 357.7,177.1 365.3,177.6 372.9,178.1 380.4,178.5 388.0,179.0 395.6,179.4 403.1,179.8 410.7,180.2 418.3,180.6 425.9,181.0 433.4,181.3 441.0,181.6 448.6,182.0 456.1,182.3 463.7,182.6 471.3,182.9 478.9,183.2 486.4,183.4 494.0,183.7 501.6,183.9 509.1,184.2 516.7,184.4 524.3,184.7 531.9,184.9 539.4,185.1 547.0,185.3 554.6,185.5 562.1,185.7 569.7,185.9 577.3,186.1 584.9,186.3"/><polyline class="pl-c1" points="115.4,167.8 123.0,174.1 130.6,179.5 138.1,184.3 145.7,188.5 153.3,192.2 160.9,195.5 168.4,198.4 176.0,201.1 183.6,203.6 191.1,205.8 198.7,207.8 206.3,209.7 213.9,211.4 221.4,213.0 229.0,214.4 236.6,215.8 244.1,217.1 251.7,218.2 259.3,219.3 266.9,220.4 274.4,221.4 282.0,222.3 289.6,223.1 297.1,223.9 304.7,224.7 312.3,225.4 319.9,226.1 327.4,226.8 335.0,227.4 342.6,228.0 350.1,228.5 357.7,229.1 365.3,229.6 372.9,230.1 380.4,230.5 388.0,231.0 395.6,231.4 403.1,231.8 410.7,232.2 418.3,232.6 425.9,233.0 433.4,233.3 441.0,233.6 448.6,234.0 456.1,234.3 463.7,234.6 471.3,234.9 478.9,235.2 486.4,235.4 494.0,235.7 501.6,235.9 509.1,236.2 516.7,236.4 524.3,236.7 531.9,236.9 539.4,237.1 547.0,237.3 554.6,237.5 562.1,237.7 569.7,237.9 577.3,238.1 584.9,238.3"/><line class="pl-vl" x1="335.0" y1="270.0" x2="335.0" y2="34.0"/><text class="pl-t" x="335.0" y="24.0" text-anchor="middle">LRPC (vertikal di uₙ)</text><text class="pl-t" x="335.0" y="288.0" text-anchor="middle">uₙ</text><line class="pl-arr" x1="327.0" y1="224.4" x2="231.4" y2="216.3"/><polygon class="pl-ah" points="227.4,216.0 235.8,212.8 235.2,220.6"/><line class="pl-arr2" x1="224.4" y1="205.0" x2="323.1" y2="178.4"/><polygon class="pl-ah" points="327.0,177.4 320.2,183.3 318.2,175.7"/><circle class="pl-dot" cx="335.0" cy="227.4" r="7"/><circle class="pl-dot" cx="221.4" cy="213.0" r="7"/><circle class="pl-dot2" cx="335.0" cy="175.4" r="7"/><text class="pl-t" x="351.0" y="249.4" text-anchor="middle">A</text><text class="pl-t" x="207.4" y="205.0" text-anchor="middle">B</text><text class="pl-t" x="351.0" y="171.4" text-anchor="middle">C</text><text class="pl-t" x="580.0" y="225.9" text-anchor="end">SRPC₁</text><text class="pl-t" x="580.0" y="173.9" text-anchor="end">SRPC₂</text></svg><figcaption>A → B: stimulus permintaan menekan pengangguran di bawah uₙ (inflasi naik sepanjang SRPC₁). B → C: ekspektasi inflasi naik, SRPC bergeser ke atas, pengangguran kembali ke uₙ tetapi inflasi tetap lebih tinggi.</figcaption></figure>
<div class="proc"><div class="pr"><b>1</b>Stimulus: permintaan naik, pengangguran turun di bawah \(u_n\); ekonomi bergerak A ke B pada SRPC₁</div><div class="pr"><b>2</b>Upah dan biaya produksi naik, perusahaan menaikkan harga, inflasi meningkat</div><div class="pr"><b>3</b>Masyarakat menyadari inflasi lebih tinggi, menuntut upah lebih tinggi; SRPC bergeser ke atas</div><div class="pr"><b>4</b>Pengangguran kembali ke \(u_n\) (titik C), inflasi tetap lebih tinggi daripada semula</div></div>
<p><b>Jika stimulus diulang?</b> Stimulus yang berulang tidak menjamin pengangguran lebih rendah dalam jangka panjang, tetapi menambah tekanan inflasi. Menahan pengangguran di bawah \(u_n\) memicu inflasi yang terus dipercepat (Gordon, 2018).</p>

<h2>5. Stagflasi: bukti trade-off tidak permanen</h2>
<p>[[mk_stagflasi|Stagflasi]] adalah inflasi tinggi disertai pertumbuhan lemah dan pengangguran tinggi. Pada 1970-an, guncangan harga minyak (1973 dan 1979) menaikkan biaya produksi, menekan kegiatan ekonomi, dan menaikkan pengangguran. Kurva Phillips sederhana tidak bisa menjelaskannya, sehingga ekonom memasukkan ekspektasi inflasi dan [[mk_guncangan|guncangan penawaran]].</p>
<div class="flow"><div class="flow-node">Harga minyak naik</div><div class="flow-arrow">↓</div><div class="flow-node">Biaya produksi naik, inflasi naik</div><div class="flow-arrow">↓</div><div class="flow-node">Ekonomi tertekan, pengangguran naik</div></div>
<figure class="fig"><svg viewBox="0 0 640 330" role="img" aria-label="Kurva Phillips jangka pendek dan jangka panjang"><line class="pl-ax" x1="70.0" y1="270.0" x2="600.0" y2="270.0"/><line class="pl-ax" x1="70.0" y1="30.0" x2="70.0" y2="270.0"/><text class="pl-m" x="600.0" y="300.0" text-anchor="end">pengangguran (u)</text><text class="pl-m" x="74.0" y="24.0" text-anchor="start">inflasi (π)</text><polyline class="pl-c4" points="115.4,107.8 123.0,114.1 130.6,119.5 138.1,124.3 145.7,128.5 153.3,132.2 160.9,135.5 168.4,138.4 176.0,141.1 183.6,143.6 191.1,145.8 198.7,147.8 206.3,149.7 213.9,151.4 221.4,153.0 229.0,154.4 236.6,155.8 244.1,157.1 251.7,158.2 259.3,159.3 266.9,160.4 274.4,161.4 282.0,162.3 289.6,163.1 297.1,163.9 304.7,164.7 312.3,165.4 319.9,166.1 327.4,166.8 335.0,167.4 342.6,168.0 350.1,168.5 357.7,169.1 365.3,169.6 372.9,170.1 380.4,170.5 388.0,171.0 395.6,171.4 403.1,171.8 410.7,172.2 418.3,172.6 425.9,173.0 433.4,173.3 441.0,173.6 448.6,174.0 456.1,174.3 463.7,174.6 471.3,174.9 478.9,175.2 486.4,175.4 494.0,175.7 501.6,175.9 509.1,176.2 516.7,176.4 524.3,176.7 531.9,176.9 539.4,177.1 547.0,177.3 554.6,177.5 562.1,177.7 569.7,177.9 577.3,178.1 584.9,178.3"/><polyline class="pl-c1" points="115.4,167.8 123.0,174.1 130.6,179.5 138.1,184.3 145.7,188.5 153.3,192.2 160.9,195.5 168.4,198.4 176.0,201.1 183.6,203.6 191.1,205.8 198.7,207.8 206.3,209.7 213.9,211.4 221.4,213.0 229.0,214.4 236.6,215.8 244.1,217.1 251.7,218.2 259.3,219.3 266.9,220.4 274.4,221.4 282.0,222.3 289.6,223.1 297.1,223.9 304.7,224.7 312.3,225.4 319.9,226.1 327.4,226.8 335.0,227.4 342.6,228.0 350.1,228.5 357.7,229.1 365.3,229.6 372.9,230.1 380.4,230.5 388.0,231.0 395.6,231.4 403.1,231.8 410.7,232.2 418.3,232.6 425.9,233.0 433.4,233.3 441.0,233.6 448.6,234.0 456.1,234.3 463.7,234.6 471.3,234.9 478.9,235.2 486.4,235.4 494.0,235.7 501.6,235.9 509.1,236.2 516.7,236.4 524.3,236.7 531.9,236.9 539.4,237.1 547.0,237.3 554.6,237.5 562.1,237.7 569.7,237.9 577.3,238.1 584.9,238.3"/><line class="pl-arr" x1="272.9" y1="214.4" x2="406.4" y2="181.6"/><polygon class="pl-ah" points="410.3,180.6 403.4,186.3 401.5,178.7"/><circle class="pl-dot" cx="266.9" cy="220.4" r="7"/><circle class="pl-dot2" cx="418.3" cy="172.6" r="7"/><text class="pl-t" x="252.9" y="214.4" text-anchor="middle">A</text><text class="pl-t" x="434.3" y="168.6" text-anchor="middle">B</text><line class="pl-vl2" x1="266.9" y1="220.4" x2="266.9" y2="270.0"/><line class="pl-vl2" x1="418.3" y1="172.6" x2="418.3" y2="270.0"/><line class="pl-vl2" x1="70.0" y1="220.4" x2="266.9" y2="220.4"/><line class="pl-vl2" x1="70.0" y1="172.6" x2="418.3" y2="172.6"/><text class="pl-t" x="266.9" y="288.0" text-anchor="middle">u₁</text><text class="pl-t" x="418.3" y="288.0" text-anchor="middle">u₂</text><text class="pl-t" x="64.0" y="225.4" text-anchor="end">π₁</text><text class="pl-t" x="64.0" y="177.6" text-anchor="end">π₂</text><text class="pl-t" x="580.0" y="225.9" text-anchor="end">SRPC₁</text><text class="pl-t" x="580.0" y="165.9" text-anchor="end">SRPC₂</text></svg><figcaption>Guncangan penawaran (mis. harga minyak) menggeser SRPC ke atas, sehingga inflasi dan pengangguran naik bersamaan (stagflasi).</figcaption></figure>
<p class="src">Penyebab stagflasi masih diperdebatkan; kebijakan moneter juga berperan (Barsky dan Kilian, 2001; Blanchard dan Galí, 2010).</p>

<h2>6. Ekspektasi inflasi dan kurva Phillips yang diperluas</h2>
<p>Ekspektasi inflasi adalah perkiraan masyarakat tentang kenaikan harga di masa depan. Perkiraan ini memengaruhi tuntutan upah pekerja dan penetapan harga perusahaan.</p>
<div class="duo"><div><b>[[mk_ekspadaptif|Ekspektasi adaptif]]</b><br>berdasarkan pengalaman inflasi masa lalu.<br><small>Kelemahan: penyesuaian lambat, perkiraan tertinggal, terjadi inersia inflasi.</small></div><div><b>[[mk_eksprasional|Ekspektasi rasional]]</b><br>memakai semua informasi yang tersedia: kebijakan pemerintah, pengumuman bank sentral, kondisi ekonomi, data terbaru.</div></div>
\[ \pi_t=\pi_t^{e}-\alpha\,(u_t-u_n) \]
<table><tr><th>Simbol</th><th>Arti</th></tr><tr><td>\(\pi_t\)</td><td>inflasi aktual</td></tr><tr><td>\(\pi_t^e\)</td><td>ekspektasi inflasi</td></tr><tr><td>\(\alpha\)</td><td>pengaruh pengangguran terhadap inflasi</td></tr><tr><td>\(u_t,\ u_n\)</td><td>pengangguran aktual dan alamiah</td></tr></table>
<p>Bila ekspektasi inflasi naik 1 poin persentase, <b>seluruh SRPC bergeser naik 1 poin</b> pada setiap tingkat pengangguran.</p>
<table><tr><th>Aspek</th><th>Gerak sepanjang kurva</th><th>Pergeseran kurva</th></tr>
<tr><td>Penyebab</td><td>perubahan permintaan agregat</td><td>perubahan ekspektasi inflasi (atau guncangan penawaran)</td></tr>
<tr><td>Posisi SRPC</td><td>tetap</td><td>berpindah</td></tr>
<tr><td>Contoh</td><td>A ke B</td><td>SRPC₁ ke SRPC₂</td></tr></table>
<h3>Kritik Lucas (1976)</h3>
<p>Robert Lucas menjelaskan bahwa hubungan ekonomi dari data masa lalu belum tentu berlaku ketika pemerintah atau bank sentral mengubah kebijakan, karena masyarakat <b>menyesuaikan perkiraan dan perilakunya</b>. Akibatnya, kebijakan tidak boleh dirancang hanya dari korelasi masa lalu.</p>
<h3>Pekerja menilai upah riil, bukan nominal</h3>
⟦soal|<b>Contoh 1.</b> Seorang buruh bergaji Rp3.000.000. Upah nominalnya naik 5% saat inflasi 5%. Berapa perubahan upah riilnya?⟧
⟦dik|Upah awal Rp3.000.000; kenaikan nominal 5%; inflasi 5%.⟧
⟦tanya|Perubahan upah riil.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Upah nominal baru|\(3.000.000\times1{,}05=3.150.000\)⟧
⟦langkah|2|Ubah ke daya beli awal|\(\dfrac{3.150.000}{1{,}05}=3.000.000\)⟧
⟦int|Upah riil naik sekitar 0%: daya beli tidak berubah, hanya angkanya yang tampak naik. Begitu pekerja menyadarinya, mereka menuntut upah nominal lebih tinggi sehingga SRPC bergeser ke atas dan pengangguran kembali ke \(u_n\).⟧

<h2>7. Monetarisme: Friedman dan Phelps</h2>
<div class="duo"><div><b>Milton Friedman</b><br><i>The Role of Monetary Policy</i> (1968). Inflasi persisten berakar dari pertumbuhan uang beredar; kebijakan moneter tidak dapat menetapkan pengangguran secara permanen. Nobel Ekonomi 1976.</div><div><b>Edmund Phelps</b><br>Karya 1967 tentang ekspektasi inflasi, penetapan upah, dan pencarian kerja; tiba pada kesimpulan serupa secara terpisah. Nobel Ekonomi 2006.</div></div>
<p>Kritik utama: kurva Phillips awal mengabaikan ekspektasi, sehingga trade-off terlihat seperti “menu pilihan” yang tetap.</p>
<p>Bentuk Friedman–Phelps dengan guncangan penawaran \(v_t\):</p>
\[ \pi_t=\pi_t^{e}-\alpha\,(u_t-u_n)+v_t \]
<ul><li>\(u_t=u_n\) dan \(v_t=0\): inflasi sama dengan ekspektasi.</li><li>\(u_t<u_n\): inflasi di atas ekspektasi.</li><li>\(v_t\) naik: inflasi naik tanpa pengangguran turun (stagflasi).</li><li>Koefisien \(\pi_t^e=1\): ekspektasi diteruskan penuh, dasar LRPC yang vertikal.</li></ul>
⟦catatan|Pada salah satu slide makalah, persamaan ditulis dengan \(y_t-y_n\) (kesenjangan output) dan \(+\gamma\), sedangkan keterangannya memakai pengangguran \(u\). Kedua bentuk setara asalkan tandanya konsisten: dengan pengangguran, koefisiennya <b>negatif</b> \((-\alpha)\); dengan kesenjangan output, <b>positif</b> \((+\gamma)\).⟧
⟦soal|<b>Contoh 2 (inflasi dipercepat).</b> Misalkan \(u_n=5\%\), \(\alpha=0{,}5\), ekspektasi adaptif (\(\pi^e_t=\pi_{t-1}\)), dan pengangguran ditahan 4% selama tiga tahun. Inflasi awal ekspektasi 3%. Hitung inflasi tiap tahun.⟧
⟦dik|\(u_n=5\%\); \(\alpha=0{,}5\); \(u_t=4\%\); \(\pi^e_1=3{,}0\%\); \(\pi^e_t=\pi_{t-1}\).⟧
⟦tanya|\(\pi_1,\pi_2,\pi_3\).⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Tekanan tiap tahun|\(-\alpha(u-u_n)=-0{,}5(4-5)=+0{,}5\) poin⟧
⟦langkah|2|Hitung|\(\pi_1=3{,}0+0{,}5=3{,}5\%\); \(\pi_2=3{,}5+0{,}5=4{,}0\%\); \(\pi_3=4{,}0+0{,}5=4{,}5\%\)⟧
<table><tr><th>Tahun</th><th>\(u_t\)</th><th>\(\pi^e_t\)</th><th>\(\pi_t\)</th></tr><tr><td>1</td><td>4%</td><td>3,0%</td><td>3,5%</td></tr><tr><td>2</td><td>4%</td><td>3,5%</td><td>4,0%</td></tr><tr><td>3</td><td>4%</td><td>4,0%</td><td>4,5%</td></tr></table>
⟦int|Inflasi naik 0,5 poin tiap tahun karena ekspektasi “menyusul” inflasi aktual. Menahan pengangguran di bawah \(u_n\) memicu inflasi yang terus dipercepat; trade-off hanya berlaku jangka pendek.⟧
<div class="mkw" data-w="phillips"></div>

<h2>8. Kurva Phillips Keynesian Baru (NKPC)</h2>
<p>[[mk_nkpc|NKPC]] adalah pengembangan modern yang diturunkan dari perilaku perusahaan, bukan sekadar hubungan statistik. Intinya: inflasi dipengaruhi <b>ekspektasi inflasi masa depan</b> dan <b>tekanan aktivitas ekonomi</b>. Penyebabnya adalah [[mk_rigiditas|kekakuan harga]]: perusahaan tidak bisa mengubah harga setiap saat karena kontrak, biaya perubahan harga, dan pertimbangan bisnis (model klasik: Taylor 1980, [[mk_calvo|Calvo 1983]]).</p>
<div class="flow"><div class="flow-node">Ekonomi di atas kapasitas potensial</div><div class="flow-arrow">↓</div><div class="flow-node">Tekanan biaya produksi meningkat</div><div class="flow-arrow">↓</div><div class="flow-node">Perusahaan yang bisa menyesuaikan menaikkan harga</div><div class="flow-arrow">↓</div><div class="flow-node">Inflasi meningkat</div></div>
\[ \pi_t=\beta\,E_t[\pi_{t+1}]+\kappa\,x_t \]
<ul><li>\(\pi_t\): inflasi saat ini; \(E_t\pi_{t+1}\): ekspektasi inflasi masa depan.</li><li>\(\beta\): faktor diskonto (bobot inflasi masa depan).</li><li>\(x_t\): kesenjangan output (output aktual dikurangi output potensial); pada turunan aslinya yang muncul adalah biaya marjinal riil, yang sebanding dengan kesenjangan output.</li><li>\(\kappa\): kekuatan hubungan kesenjangan output dan inflasi; <b>makin kaku harga, makin kecil \(\kappa\)</b>.</li></ul>
<div class="duo"><div><b>NKPC</b><br>memakai ekspektasi masa depan (<i>forward-looking</i>) dan kesenjangan output.</div><div><b>Friedman–Phelps</b><br>memakai ekspektasi dari masa lalu (adaptif) dan pengangguran.</div></div>
⟦soal|<b>Contoh 3.</b> Dalam NKPC: \(\beta=0{,}99\), ekspektasi inflasi periode depan 3%, \(\kappa=0{,}1\), dan kesenjangan output +2%. Hitung inflasi saat ini. Bagaimana bila kesenjangan output −2%?⟧
⟦dik|\(\beta=0{,}99\); \(E_t\pi_{t+1}=3\%\); \(\kappa=0{,}1\); \(x=+2\%\) atau \(-2\%\).⟧
⟦tanya|\(\pi_t\) pada kedua kasus.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Bagian ekspektasi|\(\beta E_t\pi_{t+1}=0{,}99\times3=2{,}97\)⟧
⟦langkah|2|Kasus \(x=+2\%\)|\(\pi_t=2{,}97+0{,}1\times2=3{,}17\%\)⟧
⟦langkah|3|Kasus \(x=-2\%\)|\(\pi_t=2{,}97+0{,}1\times(-2)=2{,}77\%\)⟧
⟦int|Output di atas potensial menaikkan inflasi di atas ekspektasi (3,17%), sedangkan output di bawah potensial menurunkannya (2,77%). Karena \(\kappa\) kecil, kesenjangan 2 poin hanya menggeser inflasi sekitar 0,2 poin: harga kaku membuat inflasi tidak terlalu peka.⟧

<h2>9. Kebijakan moneter dan stabilitas inflasi</h2>
<div class="duo"><div><b>[[mk_kontraktif|Kontraktif]]</b> (pengetatan)<br>tujuan: mengendalikan inflasi, meredam permintaan agregat.<br>Bank sentral naikkan suku bunga → bunga kredit naik → biaya pinjaman mahal → konsumsi dan investasi melambat → AD turun → tekanan inflasi turun.</div><div><b>[[mk_ekspansif|Ekspansif]]</b> (pelonggaran)<br>tujuan: mendorong aktivitas saat ekonomi melambat.<br>Bank sentral turunkan suku bunga → biaya pinjaman murah → konsumsi dan investasi naik → AD naik → produksi dan lapangan kerja naik.</div></div>
<ul><li><b>[[mk_timelag|Jeda waktu]]</b>: dampak tidak langsung terasa, berlaku untuk kedua arah.</li><li><b>Jalur nilai tukar</b>: perubahan suku bunga memengaruhi arus modal dan kurs rupiah.</li><li><b>Hati-hati</b>: bila permintaan tumbuh lebih cepat daripada kemampuan produksi, tekanan inflasi meningkat.</li></ul>
<h3>Target inflasi dan ekspektasi</h3>
<p>Target inflasi yang diumumkan terbuka menjadi pedoman kebijakan, membantu membentuk ekspektasi yang stabil ([[mk_terjangkar|terjangkar]]), menambah transparansi, dan mengurangi ketidakpastian. Kuncinya adalah <b>kredibilitas dan konsistensi</b>: ekspektasi menentukan posisi SRPC (Friedman, 1968).</p>
<h3>Biaya disinflasi</h3>
<table><tr><th>Aspek</th><th>Dampak jangka pendek pengetatan</th></tr><tr><td>Inflasi</td><td>turun</td></tr><tr><td>Pertumbuhan</td><td>melambat</td></tr><tr><td>Lapangan kerja</td><td>pengangguran naik</td></tr><tr><td>Daya beli</td><td>terlindungi (jangka panjang)</td></tr></table>
<p>[[mk_sacrifice|Sacrifice ratio]] adalah kehilangan output kumulatif untuk menurunkan inflasi 1 poin persentase. Bila ekspektasi terjangkar, biayanya lebih kecil; bila ekspektasi tinggi, penurunan inflasi lebih mahal. Pengetatan menggerakkan ekonomi dari A ke B sepanjang SRPC.</p>
⟦soal|<b>Contoh 4.</b> Bank sentral menurunkan inflasi dari 8% ke 4%, dan perekonomian kehilangan output kumulatif 12% dari PDB selama proses itu. Hitung sacrifice ratio.⟧
⟦dik|Penurunan inflasi \(=8\%-4\%=4\) poin; kehilangan output kumulatif \(=12\%\) PDB.⟧
⟦tanya|Sacrifice ratio.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Bagi|\(\text{SR}=\dfrac{12\%}{4\text{ poin}}=3\)⟧
⟦int|Setiap 1 poin penurunan inflasi “memakan” 3% PDB (kumulatif). Bila bank sentral kredibel dan ekspektasi terjangkar, angka ini bisa lebih kecil. Karena itu kredibilitas adalah modal kebijakan. (Angka soal hipotetis.)⟧
<h3>Respons bank sentral terhadap inflasi global 2021–2022</h3>
<div class="kpis"><div class="kpi"><b>4,7% → 8,8%</b><span>inflasi global 2021 → 2022 (proyeksi IMF)</span></div></div>
⟦waktu|16 Mar 2022,15 Jun 2022,27 Jul 2022||0:0,25–0,50%;1:1,50–1,75%;2:2,25–2,50%|0:Fed mulai menaikkan bunga;2:Batas atas target 2,50%⟧
<p>Penyebab: gangguan pasokan, krisis energi dan harga pangan setelah invasi Rusia ke Ukraina, serta pasar kerja ketat di negara maju. <b>Tujuan</b>: meredam permintaan, mencegah ekspektasi mengakar, menjaga kredibilitas. <b>Biaya</b>: risiko perlambatan atau resesi, dan dolar AS menguat tajam. <b>Batas</b>: gangguan pasokan tidak langsung teratasi oleh suku bunga, sehingga perlu reformasi struktural.</p>
<h3>Kerangka penargetan inflasi di Indonesia</h3>
<ul><li>[[mk_itf|Inflation Targeting Framework]] diterapkan sejak 1 Juli 2005 (kini Flexible ITF); target ditetapkan pemerintah bersama BI.</li><li>Sasaran 2026–2027: 2,5% ± 1% (1,5%–3,5%).</li><li>Instrumen BI: [[mk_birate|BI-Rate]], pengelolaan likuiditas dan operasi moneter, stabilisasi rupiah, koordinasi dengan pemerintah lewat [[mk_tpid|TPIP dan TPID]].</li></ul>
⟦waktu|Awal 2026,20 Mei,9 Jun,18 Jun,Jul–Okt||0:4,75%;1:5,25%;2:5,50%;3:5,75%;4:5,75%|0:BI-Rate sebelum pengetatan;3:+100 bps dalam sekitar sebulan;4:Ditahan (RDG Okt 2026)⟧
<p>Kenaikan suku bunga 2026 dilakukan untuk memperkuat stabilitas rupiah dan menjaga inflasi dalam sasaran, dengan mempertimbangkan jeda waktu kebijakan. Pada RDG Oktober 2026 BI menahan BI-Rate di 5,75%.</p>
<figure class="fig"><svg viewBox="0 0 640 320" role="img" aria-label="Inflasi tahunan Indonesia 2026"><line class="pl-ax" x1="70.0" y1="260.0" x2="610.0" y2="260.0"/><line class="pl-ax" x1="70.0" y1="34.0" x2="70.0" y2="260.0"/><line class="pl-grid" x1="70.0" y1="260.0" x2="610.0" y2="260.0"/><text class="pl-m" x="62.0" y="265.0" text-anchor="end">1</text><line class="pl-grid" x1="70.0" y1="184.7" x2="610.0" y2="184.7"/><text class="pl-m" x="62.0" y="189.7" text-anchor="end">2</text><line class="pl-grid" x1="70.0" y1="109.3" x2="610.0" y2="109.3"/><text class="pl-m" x="62.0" y="114.3" text-anchor="end">3</text><line class="pl-grid" x1="70.0" y1="34.0" x2="610.0" y2="34.0"/><text class="pl-m" x="62.0" y="39.0" text-anchor="end">4</text><rect class="pl-f3" x="70.0" y="71.7" width="540.0" height="150.7"/><text class="pl-m" x="604.0" y="66.7" text-anchor="end">sasaran 1,5%–3,5%</text><text class="pl-m" x="100.0" y="280.0" text-anchor="middle">Mar</text><text class="pl-m" x="168.6" y="280.0" text-anchor="middle">Apr</text><text class="pl-m" x="237.1" y="280.0" text-anchor="middle">Mei</text><text class="pl-m" x="305.7" y="280.0" text-anchor="middle">Jun</text><text class="pl-m" x="374.3" y="280.0" text-anchor="middle">Jul</text><text class="pl-m" x="442.9" y="280.0" text-anchor="middle">Agu</text><text class="pl-m" x="511.4" y="280.0" text-anchor="middle">Sep</text><text class="pl-m" x="580.0" y="280.0" text-anchor="middle">Okt</text><polyline class="pl-c1" points="100.0,73.2 168.6,153.0 237.1,103.3 305.7,83.7 374.3,118.4 442.9,95.0 511.4,88.2 580.0,92.0"/><circle class="pl-dot" cx="100.0" cy="73.2" r="4"/><text class="pl-m" x="100.0" y="63.2" text-anchor="middle">3,48</text><circle class="pl-dot" cx="168.6" cy="153.0" r="4"/><text class="pl-m" x="168.6" y="143.0" text-anchor="middle">2,42</text><circle class="pl-dot" cx="237.1" cy="103.3" r="4"/><text class="pl-m" x="237.1" y="93.3" text-anchor="middle">3,08</text><circle class="pl-dot" cx="305.7" cy="83.7" r="4"/><text class="pl-m" x="305.7" y="73.7" text-anchor="middle">3,34</text><circle class="pl-dot" cx="374.3" cy="118.4" r="4"/><text class="pl-m" x="374.3" y="108.4" text-anchor="middle">2,88</text><circle class="pl-dot" cx="442.9" cy="95.0" r="4"/><text class="pl-m" x="442.9" y="85.0" text-anchor="middle">3,19</text><circle class="pl-dot" cx="511.4" cy="88.2" r="4"/><text class="pl-m" x="511.4" y="78.2" text-anchor="middle">3,28</text><circle class="pl-dot" cx="580.0" cy="92.0" r="4"/><text class="pl-m" x="580.0" y="82.0" text-anchor="middle">3,23</text><line class="pl-c1" x1="90.0" y1="302.0" x2="114.0" y2="302.0"/><text class="pl-t" x="122.0" y="307.0" text-anchor="start">Inflasi tahunan (yoy, %) 2026</text><text class="pl-m" x="74.0" y="22.0" text-anchor="start">persen</text></svg><figcaption>Inflasi tahunan IHK Maret–Oktober 2026 (BPS). Pita hijau = sasaran inflasi 2,5% ± 1% (1,5%–3,5%).</figcaption></figure>

<h2>10. Penerapan Kurva Phillips di Indonesia</h2>
<p>Permintaan naik → produksi dan kebutuhan tenaga kerja naik → pengangguran turun, upah dan harga berpotensi naik. Namun inflasi Indonesia tidak hanya berasal dari permintaan domestik, sehingga kurva Phillips harus dibaca bersama faktor lain:</p>
<table><tr><th>Faktor</th><th>Cara memengaruhi inflasi</th></tr>
<tr><td>Permintaan domestik</td><td>konsumsi, investasi, belanja pemerintah melampaui kapasitas</td></tr>
<tr><td>Nilai tukar rupiah</td><td>pelemahan menaikkan harga barang impor dan bahan baku</td></tr>
<tr><td>Harga pangan</td><td>musim, cuaca, distribusi, keseimbangan pasokan</td></tr>
<tr><td>Energi dan biaya produksi</td><td>kenaikan biaya energi dan transportasi diteruskan ke harga jual</td></tr>
<tr><td>Ekspektasi inflasi</td><td>harga diperkirakan naik → upah dan harga disesuaikan lebih awal</td></tr></table>
<figure class="fig"><svg viewBox="0 0 640 330" role="img" aria-label="Inflasi dan TPT Indonesia 2021–2025"><line class="pl-ax" x1="70.0" y1="270.0" x2="610.0" y2="270.0"/><line class="pl-ax" x1="70.0" y1="34.0" x2="70.0" y2="270.0"/><line class="pl-grid" x1="70.0" y1="270.0" x2="610.0" y2="270.0"/><text class="pl-m" x="62.0" y="275.0" text-anchor="end">0</text><line class="pl-grid" x1="70.0" y1="236.3" x2="610.0" y2="236.3"/><text class="pl-m" x="62.0" y="241.3" text-anchor="end">1</text><line class="pl-grid" x1="70.0" y1="202.6" x2="610.0" y2="202.6"/><text class="pl-m" x="62.0" y="207.6" text-anchor="end">2</text><line class="pl-grid" x1="70.0" y1="168.9" x2="610.0" y2="168.9"/><text class="pl-m" x="62.0" y="173.9" text-anchor="end">3</text><line class="pl-grid" x1="70.0" y1="135.1" x2="610.0" y2="135.1"/><text class="pl-m" x="62.0" y="140.1" text-anchor="end">4</text><line class="pl-grid" x1="70.0" y1="101.4" x2="610.0" y2="101.4"/><text class="pl-m" x="62.0" y="106.4" text-anchor="end">5</text><line class="pl-grid" x1="70.0" y1="67.7" x2="610.0" y2="67.7"/><text class="pl-m" x="62.0" y="72.7" text-anchor="end">6</text><line class="pl-grid" x1="70.0" y1="34.0" x2="610.0" y2="34.0"/><text class="pl-m" x="62.0" y="39.0" text-anchor="end">7</text><text class="pl-m" x="100.0" y="290.0" text-anchor="middle">2021</text><text class="pl-m" x="220.0" y="290.0" text-anchor="middle">2022</text><text class="pl-m" x="340.0" y="290.0" text-anchor="middle">2023</text><text class="pl-m" x="460.0" y="290.0" text-anchor="middle">2024</text><text class="pl-m" x="580.0" y="290.0" text-anchor="middle">2025</text><polyline class="pl-c1" points="100.0,207.0 220.0,84.2 340.0,182.0 460.0,217.1 580.0,171.6"/><circle class="pl-dot" cx="100.0" cy="207.0" r="4"/><text class="pl-m" x="100.0" y="197.0" text-anchor="middle">1,87</text><circle class="pl-dot" cx="220.0" cy="84.2" r="4"/><text class="pl-m" x="220.0" y="74.2" text-anchor="middle">5,51</text><circle class="pl-dot" cx="340.0" cy="182.0" r="4"/><text class="pl-m" x="340.0" y="172.0" text-anchor="middle">2,61</text><circle class="pl-dot" cx="460.0" cy="217.1" r="4"/><text class="pl-m" x="460.0" y="207.1" text-anchor="middle">1,57</text><circle class="pl-dot" cx="580.0" cy="171.6" r="4"/><text class="pl-m" x="580.0" y="161.6" text-anchor="middle">2,92</text><line class="pl-c1" x1="90.0" y1="312.0" x2="114.0" y2="312.0"/><text class="pl-t" x="122.0" y="317.0" text-anchor="start">Inflasi tahunan Des (%)</text><polyline class="pl-c2" points="100.0,51.2 220.0,72.4 340.0,90.6 460.0,104.5 580.0,106.5"/><circle class="pl-dot2" cx="100.0" cy="51.2" r="4"/><text class="pl-m" x="100.0" y="71.2" text-anchor="middle">6,49</text><circle class="pl-dot2" cx="220.0" cy="72.4" r="4"/><text class="pl-m" x="220.0" y="92.4" text-anchor="middle">5,86</text><circle class="pl-dot2" cx="340.0" cy="90.6" r="4"/><text class="pl-m" x="340.0" y="110.6" text-anchor="middle">5,32</text><circle class="pl-dot2" cx="460.0" cy="104.5" r="4"/><text class="pl-m" x="460.0" y="124.5" text-anchor="middle">4,91</text><circle class="pl-dot2" cx="580.0" cy="106.5" r="4"/><text class="pl-m" x="580.0" y="126.5" text-anchor="middle">4,85</text><line class="pl-c2" x1="300.0" y1="312.0" x2="324.0" y2="312.0"/><text class="pl-t" x="332.0" y="317.0" text-anchor="start">TPT Agustus (%)</text><text class="pl-m" x="74.0" y="22.0" text-anchor="start">persen</text></svg><figcaption>Data dari makalah Kelompok 2 (BPS). Hubungan inflasi dan TPT tidak selalu berlawanan arah setiap tahun.</figcaption></figure>
<table><tr><th>Perubahan</th><th>Inflasi</th><th>TPT</th><th>Sesuai trade-off Phillips?</th></tr>
<tr><td>2021 → 2022</td><td>1,87 → 5,51 (naik)</td><td>6,49 → 5,86 (turun)</td><td>ya</td></tr>
<tr><td>2022 → 2023</td><td>5,51 → 2,61 (turun)</td><td>5,86 → 5,32 (turun)</td><td>tidak</td></tr>
<tr><td>2023 → 2024</td><td>2,61 → 1,57 (turun)</td><td>5,32 → 4,91 (turun)</td><td>tidak</td></tr>
<tr><td>2024 → 2025</td><td>1,57 → 2,92 (naik)</td><td>4,91 → 4,85 (turun)</td><td>ya</td></tr></table>
⟦catatan|Slide makalah menulis label “2022 dan 2025” untuk kedua kelompok; berdasarkan datanya, pasangan yang sesuai trade-off adalah 2021→2022 dan 2024→2025, sedangkan yang tidak adalah 2022→2023 dan 2023→2024. Analisisnya deskriptif (5 observasi), bukan uji ekonometrika.⟧
<h3>Evaluasi modern</h3>
<div class="duo"><div><b>Kurva makin datar</b><br>Sejak 1990-an, perubahan pengangguran tidak selalu diikuti perubahan inflasi yang besar. Salah satu penjelasan: ekspektasi inflasi semakin terjangkar karena masyarakat percaya inflasi dijaga rendah dan stabil.</div><div><b>Mengapa tidak selalu berlaku</b><br>guncangan penawaran (energi, pangan, bahan baku); kurs memengaruhi harga impor; kredibilitas bank sentral; struktur pasar kerja dan produktivitas berbeda.</div></div>
<p><b>Implikasi bagi Indonesia</b>: kurva Phillips tetap berguna untuk memahami tekanan inflasi dari permintaan dan pasar kerja, tetapi perlu dilengkapi indikator lain (kurs, harga pangan dan energi, biaya distribusi, ekspektasi inflasi) dan dipadukan dengan kebijakan pemerintah untuk menjaga pasokan dan distribusi.</p>

<div class="pbox kes"><span class="tag">Ringkasan bab</span> SRPC miring ke bawah (trade-off sementara), LRPC vertikal di \(u_n\). Ekspektasi inflasi menggeser SRPC: \(\pi=\pi^e-\alpha(u-u_n)\). Guncangan penawaran menimbulkan stagflasi. NKPC menambahkan ekspektasi masa depan dan kekakuan harga. Bank sentral menjaga inflasi lewat suku bunga dan kredibilitas, dengan biaya jangka pendek berupa pertumbuhan yang melambat.</div>
<div class="pdfbox"><div class="pdft">Baca makalah aslinya (PDF)</div><a href="https://drive.google.com/drive/folders/1XMEw58gKRMlrolUhixI-lKj-e3gHB3qi?hl=ID" target="_blank" rel="noopener">Makalah Kelompok 2 · Teori Inflasi Modern (Kurva Phillips)</a><a href="https://drive.google.com/drive/folders/1HTagp6ChFQbv99zN9xnUEgdtvyFVHNCI?hl=ID" target="_blank" rel="noopener">Semua makalah (folder induk)</a></div>
`},

{id:"makro-3", t:"Konsep Permintaan Agregat: Efek Multiplier dan Lereng Negatif (Kelompok 3)", h:String.raw`<div class="mkhero"><div class="mkh-k">Bab 3 · Kelompok 3</div><p>Mengapa kurva permintaan agregat miring ke bawah? Mengapa Rp1 belanja pemerintah bisa menambah pendapatan nasional lebih dari Rp1? Bab ini menjawab dua pertanyaan itu: <b>lereng negatif kurva AD</b> dan <b>efek multiplier</b>.</p>
<div class="chips"><span>AD = C + I + G + (X − M)</span><span>Efek kekayaan</span><span>Efek suku bunga</span><span>Efek nilai tukar</span><span>Gerak vs geser</span><span>Multiplier</span><span>Kebocoran</span></div></div>
<div class="kpis"><div class="kpi"><b>k = 1/(1 − MPC)</b><span>angka pengganda dasar</span></div><div class="kpi"><b>5</b><span>k untuk MPC = 0,8</span></div><div class="kpi"><b>2</b><span>k bila ada kebocoran 0,5</span></div></div>

<h2>1. Peta bab</h2>
<div class="flow"><div class="flow-node">Konsep dasar permintaan agregat dan komponennya</div><div class="flow-arrow">↓</div><div class="flow-node">Kurva AD berlereng negatif: tiga mekanisme</div><div class="flow-arrow">↓</div><div class="flow-node">Gerak sepanjang kurva dan pergeseran kurva</div><div class="flow-arrow">↓</div><div class="flow-node">Efek multiplier: konsep, rumus, contoh</div><div class="flow-arrow">↓</div><div class="flow-node">Kebocoran dan faktor yang memengaruhi multiplier</div><div class="flow-arrow">↓</div><div class="flow-node">Penerapan di Indonesia dan kaitan multiplier dengan pergeseran AD</div></div>

<h2>2. Konsep dasar permintaan agregat</h2>
<p>[[mk_ad|Permintaan agregat (AD)]] adalah total permintaan terhadap seluruh barang dan jasa akhir dalam suatu perekonomian pada tingkat harga tertentu. AD terdiri dari empat komponen:</p>
\[ AD=C+I+G+(X-M) \]
<table><tr><th>Komponen</th><th>Nama</th><th>Isi</th><th>Contoh</th></tr>
<tr><td>\(C\)</td><td>Konsumsi rumah tangga</td><td>belanja barang dan jasa kebutuhan sehari-hari</td><td>makanan, transportasi, pendidikan, kesehatan</td></tr>
<tr><td>\(I\)</td><td>Investasi</td><td>pengeluaran untuk menambah kapasitas produksi</td><td>mesin, pabrik, gedung, perumahan</td></tr>
<tr><td>\(G\)</td><td>Pengeluaran pemerintah</td><td>belanja negara untuk barang, jasa, layanan publik</td><td>gaji PNS, infrastruktur</td></tr>
<tr><td>\(X-M\)</td><td>[[mk_eksporneto|Ekspor neto]]</td><td>nilai ekspor dikurangi impor</td><td>ekspor minyak sawit, impor mesin</td></tr></table>
⟦soal|<b>Contoh 1.</b> Konsumsi Rp600 triliun, investasi Rp200 triliun, belanja pemerintah Rp150 triliun, ekspor Rp100 triliun, impor Rp50 triliun. Hitung AD.⟧
⟦dik|\(C=600\); \(I=200\); \(G=150\); \(X=100\); \(M=50\) (triliun rupiah).⟧
⟦tanya|\(AD\).⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Ekspor neto|\(X-M=100-50=50\)⟧
⟦langkah|2|Jumlahkan|\(AD=600+200+150+50=1.000\)⟧
⟦int|Permintaan agregat Rp1.000 triliun. Bila salah satu komponen naik, AD cenderung naik dan mendorong pertumbuhan; bila turun, pertumbuhan dapat melambat.⟧

<h2>3. Kurva AD dan lereng negatifnya</h2>
<p>Kurva AD menunjukkan hubungan antara tingkat harga umum \(P\) dan jumlah output riil \(Y\) yang diminta. Hubungannya berlawanan arah: <b>harga naik → output yang diminta turun</b>; <b>harga turun → output yang diminta naik</b>.</p>
⟦catatan|Lereng negatif kurva AD <b>bukan</b> efek substitusi mikroekonomi (orang pindah ke barang lain yang lebih murah). Di sini <i>semua</i> harga berubah bersama. Lerengnya digerakkan oleh variabel makro: kekayaan, pasar uang, dan daya saing valuta asing.⟧
<div class="treewrap"><div class="tree"><div class="tr-node root">Tingkat harga umum turun</div><div class="tr-kids"><div class="tr-kid"><div class="tr-node ok"><b>[[mk_pigou|Efek kekayaan (Pigou)]]</b><br><span style="font-weight:400">nilai riil uang dan tabungan naik, konsumsi \(C\) naik</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>[[mk_keynesrate|Efek suku bunga (Keynes)]]</b><br><span style="font-weight:400">kebutuhan uang transaksi turun, bunga turun, investasi \(I\) dan kredit naik</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>[[mk_exrate|Efek nilai tukar]]</b><br><span style="font-weight:400">produk lokal lebih kompetitif, ekspor neto \((X-M)\) naik</span></div></div></div></div></div>
<p>Ketiganya menjelaskan <b>pergerakan sepanjang</b> kurva AD, bukan pergeserannya.</p>

<h3>3a. Efek kekayaan (Pigou)</h3>
<p>[[mk_pigou|Efek kekayaan]] adalah kecenderungan perubahan tingkat harga untuk mengubah <b>kekayaan riil</b> masyarakat, lalu mengubah konsumsi. A. C. Pigou (1940-an) menyatakan deflasi menaikkan nilai riil saldo kas dan aset likuid; Don Patinkin menamainya <i>efek saldo riil</i>.</p>
\[ \text{kekayaan riil}=\frac{W}{P} \]
<p>\(W\) = kekayaan nominal, \(P\) = tingkat harga. Harga naik → \(W/P\) turun; harga turun → \(W/P\) naik. Perubahan harga tidak mengubah jumlah nominal, tetapi mengubah daya belinya.</p>
<table><tr><th>Kondisi</th><th>\(P\)</th><th>\(W\) (nominal)</th><th>\(W/P\) (riil)</th></tr>
<tr><td>Awal</td><td>100</td><td>Rp100 juta</td><td>Rp100 juta</td></tr>
<tr><td>Harga naik 25%</td><td>125</td><td>Rp100 juta</td><td>Rp80 juta</td></tr>
<tr><td>Harga turun 20%</td><td>80</td><td>Rp100 juta</td><td>Rp125 juta</td></tr></table>
\[ C=a+b\,Y_d+c\,\frac{W}{P} \]
<p>\(a\) = konsumsi otonom; \(b\) dan \(c\) = kecenderungan mengonsumsi marjinal dari pendapatan disposabel \(Y_d\) dan dari kekayaan riil.</p>
⟦soal|<b>Contoh 2.</b> Dengan \(c=0{,}05\), kekayaan riil naik Rp25 juta lalu turun Rp20 juta pada kasus lain. Berapa perubahan konsumsi?⟧
⟦dik|\(c=0{,}05\); \(\Delta(W/P)=+25\) juta dan \(-20\) juta.⟧
⟦tanya|\(\Delta C\) pada kedua kasus.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Kasus naik|\(\Delta C=0{,}05\times25=+1{,}25\) juta⟧
⟦langkah|2|Kasus turun|\(\Delta C=0{,}05\times(-20)=-1\) juta⟧
⟦int|Konsumsi bergerak searah dengan kekayaan riil, tetapi kecil karena \(c\) kecil. Itulah salah satu alasan efek kekayaan terbatas.⟧
<div class="duo"><div><b>Mengapa efeknya terbatas</b><br>(1) Hanya sebagian kecil kekayaan berupa aset bernilai nominal tetap. (2) Harga turun membebani debitur, mengimbangi untung kreditur. (3) Ekspektasi harga mendatang memengaruhi besar perubahan belanja.</div><div><b>Contoh sehari-hari</b><br>Inflasi: tabungan Rp50 juta hanya cukup membeli lebih sedikit, orang menunda beli perabot. Pensiunan berpendapatan tetap mengurangi hiburan dan bepergian. Deflasi: uang yang sama membeli lebih banyak, konsumsi naik.</div></div>
<p class="src">Kenaikan harga saham atau rumah (harga aset tertentu) juga menambah belanja pemiliknya, tetapi itu perubahan harga aset tertentu, bukan tingkat harga umum seperti pada kurva AD.</p>

<h3>3b. Efek suku bunga (Keynes)</h3>
<p>Bila tingkat harga berubah, permintaan uang berubah, suku bunga bergerak, dan keputusan belanja rumah tangga serta perusahaan ikut terpengaruh.</p>
<div class="proc"><div class="pr"><b>1</b>Tingkat harga umum naik</div><div class="pr"><b>2</b>Butuh uang transaksi lebih banyak: permintaan uang naik</div><div class="pr"><b>3</b>Uang beredar tetap: suku bunga naik</div><div class="pr"><b>4</b>Kredit mahal: konsumsi dan investasi turun</div><div class="pr"><b>5</b>Output yang diminta menurun</div></div>
<figure class="fig"><svg viewBox="0 0 640 310" role="img" aria-label="Dari pasar uang ke kurva AD"><line class="pl-ax" x1="50.0" y1="260.0" x2="300.0" y2="260.0"/><line class="pl-ax" x1="50.0" y1="40.0" x2="50.0" y2="260.0"/><text class="pl-m" x="300.0" y="284.0" text-anchor="end">jumlah uang</text><text class="pl-m" x="54.0" y="32.0" text-anchor="start">suku bunga (i)</text><text class="pl-t" x="175.0" y="16.0" text-anchor="middle">Pasar uang</text><line class="pl-c0" x1="150.0" y1="60.0" x2="150.0" y2="260.0"/><text class="pl-t" x="150.0" y="56.0" text-anchor="middle">Ms</text><polyline class="pl-c1" points="80.0,90.0 270.0,215.0"/><text class="pl-t" x="276.0" y="222.0" text-anchor="start">Md₁</text><polyline class="pl-c2" points="80.0,60.0 270.0,175.0"/><text class="pl-t" x="276.0" y="170.0" text-anchor="start">Md₂</text><circle class="pl-dot" cx="150.0" cy="136.0" r="6"/><circle class="pl-dot2" cx="150.0" cy="102.0" r="6"/><line class="pl-vl2" x1="50.0" y1="136.0" x2="150.0" y2="136.0"/><line class="pl-vl2" x1="50.0" y1="102.0" x2="150.0" y2="102.0"/><text class="pl-m" x="44.0" y="141.0" text-anchor="end">i₁</text><text class="pl-m" x="44.0" y="107.0" text-anchor="end">i₂</text><line class="pl-arr" x1="210.0" y1="190.0" x2="210.0" y2="154.0"/><polygon class="pl-ah" points="210.0,150.0 213.9,158.1 206.1,158.1"/><line class="pl-ax" x1="370.0" y1="260.0" x2="620.0" y2="260.0"/><line class="pl-ax" x1="370.0" y1="40.0" x2="370.0" y2="260.0"/><text class="pl-m" x="620.0" y="284.0" text-anchor="end">output riil (Y)</text><text class="pl-m" x="374.0" y="32.0" text-anchor="start">tingkat harga (P)</text><text class="pl-t" x="495.0" y="16.0" text-anchor="middle">Kurva AD</text><polyline class="pl-c1" points="395.0,70.0 600.0,235.0"/><text class="pl-t" x="606.0" y="242.0" text-anchor="start">AD</text><line class="pl-vl2" x1="440.0" y1="106.0" x2="440.0" y2="260.0"/><line class="pl-vl2" x1="530.0" y1="178.0" x2="530.0" y2="260.0"/><line class="pl-vl2" x1="370.0" y1="106.0" x2="440.0" y2="106.0"/><line class="pl-vl2" x1="370.0" y1="178.0" x2="530.0" y2="178.0"/><circle class="pl-dot2" cx="440.0" cy="106.0" r="7"/><circle class="pl-dot" cx="530.0" cy="178.0" r="7"/><text class="pl-t" x="428.0" y="98.0" text-anchor="middle">A</text><text class="pl-t" x="544.0" y="170.0" text-anchor="middle">B</text><text class="pl-m" x="364.0" y="111.0" text-anchor="end">P₂</text><text class="pl-m" x="364.0" y="183.0" text-anchor="end">P₁</text><text class="pl-m" x="440.0" y="276.0" text-anchor="middle">Y₂</text><text class="pl-m" x="530.0" y="276.0" text-anchor="middle">Y₁</text><line class="pl-arr" x1="524.0" y1="172.0" x2="451.2" y2="116.4"/><polygon class="pl-ah" points="448.0,114.0 456.8,115.8 452.1,122.0"/></svg><figcaption>Harga naik (P₁ → P₂) menggeser permintaan uang (Md₁ → Md₂). Karena Ms tetap, suku bunga naik (i₁ → i₂), belanja turun, dan output yang diminta turun dari Y₁ ke Y₂ (titik B ke A).</figcaption></figure>
<table><tr><th></th><th>Suku bunga naik</th><th>Suku bunga turun</th></tr>
<tr><td>Konsumsi</td><td>cicilan KPR, kredit motor, kartu kredit lebih berat; menabung lebih menggoda</td><td>kredit lebih murah; orang berani beli rumah, kendaraan, elektronik</td></tr>
<tr><td>Investasi</td><td>biaya pinjaman naik; proyek tipis untungnya tidak layak; ekspansi ditunda</td><td>biaya modal turun; lebih banyak proyek layak jalan</td></tr>
<tr><td>Dampak ke AD</td><td>\(C\) dan \(I\) turun → AD turun</td><td>\(C\) dan \(I\) naik → AD naik</td></tr></table>
⟦soal|<b>Contoh 3 (KPR).</b> Pinjaman Rp500 juta, tenor 15 tahun. Bunga KPR naik dari 9% ke 10% per tahun. Hitung selisih cicilan bulanan (anuitas, bunga dibayar bulanan).⟧
⟦dik|\(P=500\) juta; \(n=15\times12=180\) bulan; \(i_{9\%}=0{,}09/12=0{,}0075\); \(i_{10\%}=0{,}10/12=0{,}008333\).⟧
⟦tanya|Cicilan pada 9%, cicilan pada 10%, dan selisihnya.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Rumus anuitas|\(\text{cicilan}=\dfrac{P\,i}{1-(1+i)^{-n}}\)⟧
⟦langkah|2|Pada 9%|\(\dfrac{500\text{ juta}\times0{,}0075}{1-1{,}0075^{-180}}\approx\) Rp5,07 juta⟧
⟦langkah|3|Pada 10%|\(\dfrac{500\text{ juta}\times0{,}008333}{1-1{,}008333^{-180}}\approx\) Rp5,37 juta⟧
⟦int|Kenaikan bunga 1 poin menambah cicilan sekitar Rp300 ribu per bulan. Banyak calon pembeli menunda beli rumah: konsumsi turun, yang menjelaskan lereng negatif AD lewat jalur suku bunga. (Angka ilustrasi, bukan data bank tertentu.)⟧
<p><b>Konteks Indonesia.</b> BI memangkas BI-Rate bertahap sepanjang 2025 sampai 4,75% (Januari 2026) untuk mendorong kredit, lalu menaikkannya menjadi 5,75% pada Mei–Juni 2026 demi menjaga rupiah dan menahannya sampai RDG Oktober 2026. Alasannya kurs, tetapi efeknya ke ekonomi lewat jalur yang sama: bunga naik, biaya kredit naik. Suku bunga KPR di lapangan tidak bergerak persis sama dengan BI-Rate.</p>

<h3>3c. Efek nilai tukar</h3>
<p>[[mk_exrate|Efek nilai tukar]] adalah pengaruh perubahan kurs terhadap perekonomian melalui harga barang ekspor dan impor. Bila harga barang dalam negeri naik relatif terhadap harga luar negeri, produk domestik lebih mahal dan daya saing ekspor menurun; sebaliknya bila harga domestik turun.</p>
<table><tr><th></th><th>[[mk_depresiasi|Depresiasi]] (mata uang melemah)</th><th>[[mk_apresiasi|Apresiasi]] (mata uang menguat)</th></tr>
<tr><td>Barang domestik bagi luar negeri</td><td>lebih murah</td><td>lebih mahal</td></tr>
<tr><td>Ekspor</td><td>cenderung naik</td><td>cenderung turun</td></tr>
<tr><td>Impor</td><td>cenderung turun</td><td>cenderung naik</td></tr>
<tr><td>Ekspor neto</td><td>naik</td><td>turun</td></tr>
<tr><td>Kurva AD</td><td>bergeser ke kanan</td><td>bergeser ke kiri</td></tr></table>

<h2>4. Gerak sepanjang kurva dan pergeseran kurva</h2>
<figure class="fig"><svg viewBox="0 0 640 300" role="img" aria-label="Gerak sepanjang kurva dan pergeseran kurva AD"><line class="pl-ax" x1="40.0" y1="250.0" x2="310.0" y2="250.0"/><line class="pl-ax" x1="40.0" y1="40.0" x2="40.0" y2="250.0"/><text class="pl-m" x="310.0" y="274.0" text-anchor="end">output riil (Y)</text><text class="pl-m" x="44.0" y="32.0" text-anchor="start">tingkat harga (P)</text><text class="pl-t" x="175.0" y="16.0" text-anchor="middle">Gerak sepanjang kurva</text><polyline class="pl-c1" points="60.0,70.0 290.0,230.0"/><text class="pl-t" x="296.0" y="238.0" text-anchor="start">AD</text><circle class="pl-dot2" cx="110.0" cy="105.0" r="7"/><circle class="pl-dot" cx="230.0" cy="189.0" r="7"/><text class="pl-t" x="100.0" y="92.0" text-anchor="middle">A</text><text class="pl-t" x="244.0" y="184.0" text-anchor="start">B</text><line class="pl-arr" x1="118.0" y1="110.0" x2="218.7" y2="181.7"/><polygon class="pl-ah" points="222.0,184.0 213.1,182.5 217.7,176.1"/><line class="pl-vl2" x1="110.0" y1="105.0" x2="110.0" y2="250.0"/><line class="pl-vl2" x1="230.0" y1="189.0" x2="230.0" y2="250.0"/><text class="pl-m" x="110.0" y="266.0" text-anchor="middle">Y₁</text><text class="pl-m" x="230.0" y="266.0" text-anchor="middle">Y₂</text><text class="pl-m" x="170.0" y="150.0" text-anchor="middle">P turun</text><line class="pl-ax" x1="350.0" y1="250.0" x2="620.0" y2="250.0"/><line class="pl-ax" x1="350.0" y1="40.0" x2="350.0" y2="250.0"/><text class="pl-m" x="620.0" y="274.0" text-anchor="end">output riil (Y)</text><text class="pl-m" x="354.0" y="32.0" text-anchor="start">tingkat harga (P)</text><text class="pl-t" x="485.0" y="16.0" text-anchor="middle">Pergeseran kurva</text><polyline class="pl-c1" points="370.0,70.0 580.0,230.0"/><text class="pl-t" x="586.0" y="240.0" text-anchor="start">AD₁</text><polyline class="pl-c2" points="410.0,60.0 600.0,196.0"/><text class="pl-t" x="606.0" y="194.0" text-anchor="start">AD₂</text><line class="pl-arr" x1="500.0" y1="141.0" x2="536.0" y2="141.0"/><polygon class="pl-ah" points="540.0,141.0 531.9,144.9 531.9,137.1"/><text class="pl-m" x="520.0" y="128.0" text-anchor="middle">G↑, C↑, I↑, NX↑</text></svg><figcaption>Kiri: perubahan tingkat harga umum menggerakkan ekonomi dari A ke B pada kurva yang sama. Kanan: perubahan faktor non-harga menggeser seluruh kurva ke kanan (AD₁ → AD₂).</figcaption></figure>
<div class="duo"><div><b>[[mk_gerak|Gerak sepanjang kurva]]</b><br>terjadi <i>semata-mata</i> karena perubahan tingkat harga umum \(P\) (ceteris paribus). Berpindah dari satu titik ke titik lain pada kurva yang sama.</div><div><b>[[mk_geser|Pergeseran kurva]]</b><br>terjadi akibat perubahan faktor <i>non-harga</i> pada tingkat harga yang tetap. Seluruh kurva bergeser ke kanan (AD naik) atau ke kiri (AD turun).</div></div>
<table><tr><th>Komponen</th><th>Menggeser AD ke kanan</th><th>Menggeser AD ke kiri</th></tr>
<tr><td>\(C\)</td><td>optimisme konsumen, pajak penghasilan turun, nilai aset naik, kredit mudah</td><td>pesimisme, pajak naik, nilai aset jatuh</td></tr>
<tr><td>\(I\)</td><td>ekspektasi laba cerah, insentif pajak investasi, teknologi baru, pelonggaran moneter</td><td>prospek buruk, bunga pinjaman naik</td></tr>
<tr><td>\(G\)</td><td>kebijakan fiskal ekspansif, proyek infrastruktur besar</td><td>pemangkasan belanja</td></tr>
<tr><td>\(X-M\)</td><td>pertumbuhan pesat mitra dagang, depresiasi kurs domestik</td><td>resesi mitra dagang, apresiasi kurs</td></tr></table>
<p>Besarnya pergeseran AD akibat perubahan pengeluaran otonom ditentukan oleh multiplier: pergeseran horizontal \(=k\times\Delta E\) (bagian berikut).</p>

<h2>5. Efek multiplier</h2>
<p>[[mk_multiplier|Efek multiplier]] terjadi ketika perubahan pengeluaran otonom (investasi, belanja pemerintah, ekspor) mengubah pendapatan nasional <b>berlipat ganda</b>. Pengeluaran satu pihak menjadi pendapatan pihak lain, lalu dibelanjakan lagi dengan nilai makin kecil hingga mendekati nol. Efeknya dua arah: pengeluaran naik → pendapatan naik berlipat; pengeluaran turun → pendapatan turun berlipat.</p>
\[ \Delta Y=k\times\Delta E,\qquad k=\frac{1}{1-MPC}=\frac{1}{MPS},\qquad MPC+MPS=1 \]
<p>\(\Delta Y\) = perubahan pendapatan nasional, \(k\) = angka pengganda, \(\Delta E\) = perubahan pengeluaran (agregat). [[mk_mpc|MPC]] adalah bagian tambahan pendapatan yang dikonsumsi; [[mk_mps|MPS]] bagian yang ditabung.</p>
<h3>Asumsi model sederhana</h3>
<ul><li>Ekonomi sederhana (tanpa pajak dan impor).</li><li>Ada kapasitas menganggur, harga tetap.</li><li>MPC konstan di setiap putaran.</li><li>Pengeluaran awal bersifat otonom.</li></ul>
<h3>Dari mana rumusnya?</h3>
<p>Pengeluaran awal \(\Delta E\) menjadi pendapatan; sebesar MPC dibelanjakan lagi, dan seterusnya. Jumlah semua putaran adalah deret geometri:</p>
\[ \Delta Y=\Delta E\,(1+MPC+MPC^2+MPC^3+\cdots)=\frac{\Delta E}{1-MPC} \]
<figure class="fig"><svg viewBox="0 0 640 320" role="img" aria-label="Putaran efek multiplier"><line class="pl-ax" x1="60.0" y1="260.0" x2="620.0" y2="260.0"/><line class="pl-ax" x1="60.0" y1="40.0" x2="60.0" y2="260.0"/><rect class="pl-bar" x="74.0" y="70.0" width="48.0" height="190.0" rx="3"/><text class="pl-m" x="98.0" y="64.0" text-anchor="middle">100</text><text class="pl-m" x="98.0" y="278.0" text-anchor="middle">1</text><text class="pl-m" x="98.0" y="296.0" text-anchor="middle">Σ 100</text><rect class="pl-bar" x="144.0" y="108.0" width="48.0" height="152.0" rx="3"/><text class="pl-m" x="168.0" y="102.0" text-anchor="middle">80</text><text class="pl-m" x="168.0" y="278.0" text-anchor="middle">2</text><text class="pl-m" x="168.0" y="296.0" text-anchor="middle">Σ 180</text><rect class="pl-bar" x="214.0" y="138.4" width="48.0" height="121.6" rx="3"/><text class="pl-m" x="238.0" y="132.4" text-anchor="middle">64</text><text class="pl-m" x="238.0" y="278.0" text-anchor="middle">3</text><text class="pl-m" x="238.0" y="296.0" text-anchor="middle">Σ 244</text><rect class="pl-bar" x="284.0" y="162.7" width="48.0" height="97.3" rx="3"/><text class="pl-m" x="308.0" y="156.7" text-anchor="middle">51,2</text><text class="pl-m" x="308.0" y="278.0" text-anchor="middle">4</text><text class="pl-m" x="308.0" y="296.0" text-anchor="middle">Σ 295,2</text><rect class="pl-bar" x="354.0" y="182.1" width="48.0" height="77.9" rx="3"/><text class="pl-m" x="378.0" y="176.1" text-anchor="middle">41</text><text class="pl-m" x="378.0" y="278.0" text-anchor="middle">5</text><text class="pl-m" x="378.0" y="296.0" text-anchor="middle">Σ 336,2</text><rect class="pl-bar" x="424.0" y="197.7" width="48.0" height="62.3" rx="3"/><text class="pl-m" x="448.0" y="191.7" text-anchor="middle">32,8</text><text class="pl-m" x="448.0" y="278.0" text-anchor="middle">6</text><text class="pl-m" x="448.0" y="296.0" text-anchor="middle">Σ 368,9</text><rect class="pl-bar" x="494.0" y="210.2" width="48.0" height="49.8" rx="3"/><text class="pl-m" x="518.0" y="204.2" text-anchor="middle">26,2</text><text class="pl-m" x="518.0" y="278.0" text-anchor="middle">7</text><text class="pl-m" x="518.0" y="296.0" text-anchor="middle">Σ 395,1</text><rect class="pl-bar" x="564.0" y="220.1" width="48.0" height="39.9" rx="3"/><text class="pl-m" x="588.0" y="214.1" text-anchor="middle">21</text><text class="pl-m" x="588.0" y="278.0" text-anchor="middle">8</text><text class="pl-m" x="588.0" y="296.0" text-anchor="middle">Σ 416,1</text><text class="pl-m" x="620.0" y="314.0" text-anchor="end">putaran ke-</text><text class="pl-m" x="66.0" y="34.0" text-anchor="start">tambahan pendapatan tiap putaran (Rp miliar), MPC = 0,8</text></svg><figcaption>Tiap putaran 80% dibelanjakan lagi (MPC = 0,8). Jumlah kumulatif (Σ) mendekati batas Rp500 miliar = 100 × 5.</figcaption></figure>
<table><tr><th>Putaran</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>…</th><th>total</th></tr>
<tr><td>Tambahan (Rp miliar)</td><td>100</td><td>80</td><td>64</td><td>51,2</td><td>41,0</td><td>32,8</td><td>26,2</td><td>21,0</td><td>…</td><td>500</td></tr>
<tr><td>Kumulatif</td><td>100</td><td>180</td><td>244</td><td>295,2</td><td>336,2</td><td>368,9</td><td>395,1</td><td>416,1</td><td>…</td><td>500</td></tr></table>
<table><tr><th>MPC</th><th>0,5</th><th>0,6</th><th>0,75</th><th>0,8</th><th>0,9</th></tr><tr><td>MPS</td><td>0,5</td><td>0,4</td><td>0,25</td><td>0,2</td><td>0,1</td></tr><tr><td>\(k\)</td><td>2</td><td>2,5</td><td>4</td><td>5</td><td>10</td></tr></table>
<p><b>Makin besar MPC, makin besar multiplier.</b> MPC tinggi berarti putaran konsumsi lebih panjang; MPC = 0 memberi \(k=1\) (tidak ada putaran lanjutan); MPC mendekati 1 membuat \(k\) sangat besar.</p>
⟦soal|<b>Contoh 4 (dari makalah).</b> MPC suatu negara 0,8. Investasi meningkat Rp300 juta. Hitung angka multiplier dan perubahan pendapatan nasional.⟧
⟦dik|\(MPC=0{,}8\); \(\Delta E=\)Rp300 juta.⟧
⟦tanya|(1) \(k\); (2) \(\Delta Y\).⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Angka multiplier|\(k=\dfrac{1}{1-0{,}8}=\dfrac{1}{0{,}2}=5\)⟧
⟦langkah|2|Perubahan pendapatan|\(\Delta Y=5\times300=\text{Rp}1.500\text{ juta}\)⟧
⟦int|Setiap tambahan pengeluaran Rp1 meningkatkan pendapatan nasional Rp5; Rp300 juta menjadi Rp1,5 miliar. Nilai riilnya lebih kecil karena kebocoran (tabungan, pajak, impor).⟧
<div class="mkw" data-w="multiplier"></div>
<p><b>Implikasi kebijakan</b>: dasar kebijakan fiskal ekspansif (belanja infrastruktur, bantuan sosial, proyek padat karya). Penerima ber-MPC tinggi menghasilkan efek lebih besar, sehingga bantuan kepada rumah tangga berpendapatan rendah cenderung punya multiplier lebih tinggi.</p>
<p class="src">Tambahan di luar makalah: bila ada pajak dan impor, rumus yang tepat bergantung pada definisi parameternya; model dasar \(1/(1-MPC)\) hanya berlaku pada ekonomi sederhana.</p>

<h2>6. Kebocoran dan faktor yang memengaruhi multiplier</h2>
<p>Besarnya efek multiplier ditentukan oleh seberapa besar pendapatan yang dibelanjakan kembali di dalam perekonomian. [[mk_bocor|Kebocoran (leakages)]] adalah bagian pendapatan yang tidak kembali menjadi pengeluaran untuk barang dan jasa domestik.</p>
<div class="treewrap"><div class="tree"><div class="tr-node root">Kebocoran</div><div class="tr-kids"><div class="tr-kid"><div class="tr-node no"><b>Tabungan</b><br><span style="font-weight:400">pendapatan disimpan, tidak dikonsumsi</span></div></div><div class="tr-kid"><div class="tr-node no"><b>Pajak</b><br><span style="font-weight:400">pembayaran ke pemerintah mengurangi pendapatan yang dibelanjakan</span></div></div><div class="tr-kid"><div class="tr-node no"><b>Impor</b><br><span style="font-weight:400">belanja barang luar negeri: pengeluaran mengalir ke negara lain</span></div></div></div></div></div>
<p><b>Semakin besar kebocoran, semakin kecil efek multiplier.</b> Sebaliknya, makin kecil kebocoran, makin besar efek pengganda.</p>
\[ k=\frac{1}{MPS+MPT+MPM} \]
<p>[[mk_mpt|MPT]] = <i>marginal propensity to tax</i>; [[mk_mpm|MPM]] = <i>marginal propensity to import</i>. Ketiganya di sini dipahami sebagai bagian dari tambahan pendapatan yang bocor.</p>
⟦soal|<b>Contoh 5.</b> MPS = 0,20; MPT = 0,10; MPM = 0,20. Hitung multiplier. Bila belanja pemerintah naik Rp100 miliar, berapa tambahan pendapatan nasional? Bandingkan dengan model tanpa pajak dan impor.⟧
⟦dik|\(MPS=0{,}20\); \(MPT=0{,}10\); \(MPM=0{,}20\); \(\Delta G=100\) miliar.⟧
⟦tanya|\(k\), \(\Delta Y\), dan perbandingan dengan \(k=1/MPS\).⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Jumlah kebocoran|\(MPS+MPT+MPM=0{,}20+0{,}10+0{,}20=0{,}50\)⟧
⟦langkah|2|Multiplier|\(k=\dfrac{1}{0{,}50}=2\)⟧
⟦langkah|3|Tambahan pendapatan|\(\Delta Y=2\times100=\text{Rp}200\text{ miliar}\)⟧
⟦langkah|4|Tanpa pajak dan impor|\(k=\dfrac{1}{0{,}20}=5\), \(\Delta Y=\text{Rp}500\text{ miliar}\)⟧
⟦int|Setiap tambahan pengeluaran awal Rp1 berpotensi meningkatkan pendapatan nasional Rp2 (bukan Rp5). Kebocoran pajak dan impor memangkas dampak dari Rp500 miliar menjadi Rp200 miliar.⟧
<h3>Hubungan multiplier dengan output dan pendapatan nasional</h3>
<div class="proc"><div class="pr"><b>1</b>Terjadi peningkatan pengeluaran awal</div><div class="pr"><b>2</b>Permintaan barang dan jasa meningkat</div><div class="pr"><b>3</b>Produsen meningkatkan output</div><div class="pr"><b>4</b>Pekerja dan pelaku usaha memperoleh pendapatan</div><div class="pr"><b>5</b>Pendapatan dibelanjakan kembali, putaran berlanjut</div></div>
<h3>Contoh penerapan di Indonesia: hilirisasi nikel di Sulawesi</h3>
<p>Pembangunan industri pengolahan nikel, khususnya di kawasan industri Morowali, mendorong investasi, membuka lapangan kerja, dan meningkatkan aktivitas ekonomi masyarakat sekitar.</p>
<div class="flow"><div class="flow-node">Investasi industri nikel (pengeluaran otonom naik)</div><div class="flow-arrow">↓</div><div class="flow-node">Pekerja memperoleh upah</div><div class="flow-arrow">↓</div><div class="flow-node">Pedagang dan pelaku usaha sekitar mendapat tambahan pendapatan</div><div class="flow-arrow">↓</div><div class="flow-node">Pendapatan dibelanjakan kembali, aktivitas ekonomi lain terdorong</div><div class="flow-arrow">↓</div><div class="flow-node">Sebagian bocor: ditabung atau dipakai membeli mesin dan peralatan impor</div></div>
<p>Kesimpulan: investasi industri dapat menciptakan efek pengganda bagi perekonomian, tetapi besarnya dampak <i>domestik</i> juga dipengaruhi kebocoran.</p>

<div class="pbox kes"><span class="tag">Ringkasan bab</span> AD \(=C+I+G+(X-M)\) berlereng negatif karena efek kekayaan, suku bunga, dan nilai tukar (gerak sepanjang kurva). Faktor non-harga menggeser kurva. Perubahan pengeluaran otonom \(\Delta E\) mengubah pendapatan sebesar \(\Delta Y=k\Delta E\), dengan \(k=1/(1-MPC)\); kebocoran tabungan, pajak, dan impor memperkecil \(k\).</div>
<div class="pdfbox"><div class="pdft">Baca makalah aslinya (PDF)</div><a href="https://drive.google.com/drive/folders/1XMEw58gKRMlrolUhixI-lKj-e3gHB3qi?hl=ID" target="_blank" rel="noopener">Makalah Kelompok 3 · Permintaan Agregat, Multiplier, Lereng Negatif</a><a href="https://drive.google.com/drive/folders/1HTagp6ChFQbv99zN9xnUEgdtvyFVHNCI?hl=ID" target="_blank" rel="noopener">Semua makalah (folder induk)</a></div>
`},

{id:"makro-4", t:"Definisi dan Konsep Akibat Inflasi (Kelompok 4)", h:String.raw`<div class="mkhero"><div class="mkh-k">Bab 4 · Kelompok 4</div><p>Harga cabai naik belum tentu berarti inflasi. Bab ini membahas <b>apa itu inflasi</b>, <b>bagaimana diukur</b> (IHK), <b>apa jenis dan akibatnya</b>, serta <b>bagaimana dikendalikan</b>.</p>
<div class="chips"><span>Definisi</span><span>IHK dan laju inflasi</span><span>yoy, mtm, ytd</span><span>Demand-pull, cost-push</span><span>Akibat</span><span>Pengendalian</span></div></div>
<div class="kpis"><div class="kpi"><b>3,23%</b><span>inflasi tahunan Okt 2026 (BPS)</span></div><div class="kpi"><b>112,56</b><span>IHK Oktober 2026</span></div><div class="kpi"><b>2,5% ± 1%</b><span>sasaran inflasi</span></div></div>

<h2>1. Peta bab</h2>
<div class="flow"><div class="flow-node">Definisi dan karakteristik inflasi</div><div class="flow-arrow">↓</div><div class="flow-node">Mengukur inflasi: keranjang, bobot, IHK, laju inflasi</div><div class="flow-arrow">↓</div><div class="flow-node">Jenis-jenis inflasi (penyebab dan tingkat keparahan)</div><div class="flow-arrow">↓</div><div class="flow-node">Akibat inflasi bagi rumah tangga, bisnis, dan perekonomian</div><div class="flow-arrow">↓</div><div class="flow-node">Kebijakan pengendalian dan trade-off</div></div>

<h2>2. Definisi inflasi</h2>
<p>[[mk_inflasi|Inflasi]] adalah kenaikan harga barang dan jasa <b>secara umum</b> dan <b>terus-menerus</b> dalam periode tertentu. Inflasi tidak berarti seluruh harga naik bersamaan atau dengan persentase yang sama; ia adalah kondisi ketika <b>tingkat harga secara keseluruhan</b> naik berkelanjutan sehingga memengaruhi kemampuan uang membeli barang dan jasa.</p>
⟦catatan|<b>Inflasi ≠ kenaikan harga satu barang.</b> Harga cabai bisa naik karena gagal panen, cuaca buruk, atau distribusi terganggu. Bila hanya cabai yang naik sementara harga lain relatif stabil, kondisi itu belum tentu inflasi secara umum.⟧
<div class="duo"><div><b>1. Harga naik secara umum</b><br>dilihat dari perkembangan banyak barang dan jasa, bukan satu komoditas.</div><div><b>2. Berlangsung terus-menerus</b><br>kenaikan sesaat belum tentu inflasi yang berkelanjutan.</div></div>
<div class="duo"><div><b>3. Daya beli uang menurun</b><br>[[mk_dayabeli|daya beli]] uang lebih rendah ketika harga naik.</div><div><b>4. Kenaikan tiap barang tidak harus sama</b><br>sebagian barang naik lebih cepat daripada yang lain.</div></div>
<h3>Hubungan inflasi dengan biaya hidup</h3>
<table><tr><th>Kebutuhan</th><th>Sebelum inflasi</th><th>Setelah inflasi</th><th>Kenaikan</th></tr>
<tr><td>Makanan</td><td>Rp500.000</td><td>Rp600.000</td><td>20%</td></tr>
<tr><td>Transportasi</td><td>Rp200.000</td><td>Rp250.000</td><td>25%</td></tr>
<tr><td>Kebutuhan lain</td><td>Rp300.000</td><td>Rp350.000</td><td>16,7%</td></tr>
<tr><td><b>Total</b></td><td><b>Rp1.000.000</b></td><td><b>Rp1.200.000</b></td><td><b>20%</b></td></tr></table>
<p>Semakin besar kenaikan biaya dibandingkan pertumbuhan pendapatan, semakin besar tekanan pada daya beli.</p>

<h2>3. Mengukur inflasi</h2>
<p>Harga ribuan barang dan jasa berubah setiap hari. BPS merangkumnya menjadi satu angka, [[mk_ihk|Indeks Harga Konsumen (IHK)]].</p>
<div class="flow"><div class="flow-node">Survei Biaya Hidup (SBH): apa yang dibeli rumah tangga dan berapa porsinya</div><div class="flow-arrow">↓</div><div class="flow-node">Tetapkan keranjang barang dan jasa serta bobotnya</div><div class="flow-arrow">↓</div><div class="flow-node">Catat harga di kota-kota survei secara berkala</div><div class="flow-arrow">↓</div><div class="flow-node">Hitung IHK: biaya keranjang sekarang dibanding tahun dasar</div><div class="flow-arrow">↓</div><div class="flow-node">Hitung laju inflasi: perubahan IHK antarperiode</div></div>
<div class="duo"><div><b>Isi keranjang</b><br>Menurut makalah: 847 barang dan jasa, 11 kelompok pengeluaran, 150 kabupaten/kota, diambil dari [[mk_sbh|Survei Biaya Hidup]] BPS.</div><div><b>Bobot = porsi belanja</b><br>porsi belanja besar → pengaruhnya ke IHK besar. [[mk_bobot|Bobot]] menentukan siapa yang “berbicara lebih keras”.</div></div>
⟦soal|<b>Contoh 1 (bobot).</b> Harga cabai naik 50% dengan bobot 0,5% dalam IHK, sedangkan harga beras naik 5% dengan bobot 10%. Mana yang lebih besar menyumbang kenaikan IHK?⟧
⟦dik|Cabai: kenaikan 50%, bobot 0,5%. Beras: kenaikan 5%, bobot 10%.⟧
⟦tanya|Sumbangan masing-masing terhadap IHK (poin).⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Cabai|\(50\%\times0{,}5\%=0{,}25\) poin⟧
⟦langkah|2|Beras|\(5\%\times10\%=0{,}50\) poin⟧
⟦int|Walau harga cabai naik 10 kali lebih besar persentasenya, beras menyumbang dua kali lebih besar karena porsi belanjanya jauh lebih besar. Bobot membuat IHK mencerminkan beban hidup rumah tangga.⟧

<h3>Cara menghitung IHK</h3>
\[ \text{IHK}=\frac{\text{biaya keranjang tahun berjalan}}{\text{biaya keranjang tahun dasar}}\times100 \]
<table><tr><th>Barang</th><th>Tahun dasar</th><th>Tahun berjalan</th></tr>
<tr><td>Beras</td><td>240.000</td><td>280.000</td></tr><tr><td>Telur</td><td>50.000</td><td>60.000</td></tr><tr><td>Minyak</td><td>30.000</td><td>35.000</td></tr>
<tr><td>Listrik</td><td>200.000</td><td>220.000</td></tr><tr><td>Bensin</td><td>200.000</td><td>200.000</td></tr><tr><td>Internet</td><td>80.000</td><td>85.000</td></tr>
<tr><td><b>Total</b></td><td><b>800.000</b></td><td><b>880.000</b></td></tr></table>
⟦soal|<b>Contoh 2.</b> Dari tabel di atas, hitung IHK tahun berjalan dan tafsirkan.⟧
⟦dik|Biaya keranjang tahun dasar \(=800.000\); tahun berjalan \(=880.000\).⟧
⟦tanya|IHK tahun berjalan.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Pakai rumus|\(\text{IHK}=\dfrac{880.000}{800.000}\times100\)⟧
⟦langkah|2|Hitung|\(1{,}10\times100=110\)⟧
⟦int|IHK 110 berarti keranjang yang sama kini 10% lebih mahal daripada tahun dasar (IHK dasar = 100). Angka ini ilustrasi; BPS memakai bobot per komoditas dalam perhitungan sebenarnya.⟧

<h3>Laju inflasi</h3>
\[ \text{Laju inflasi}=\frac{\text{IHK sekarang}-\text{IHK pembanding}}{\text{IHK pembanding}}\times100\% \]
⟦soal|<b>Contoh 3.</b> IHK naik dari 110 menjadi 112,2. Berapa laju inflasinya?⟧
⟦dik|IHK pembanding \(=110\); IHK sekarang \(=112{,}2\).⟧
⟦tanya|Laju inflasi.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Hitung|\(\dfrac{112{,}2-110}{110}\times100\%=\dfrac{2{,}2}{110}\times100\%=2\%\)⟧
⟦int|Inflasinya <b>2%</b>, bukan 2,2%. Angka 2,2 adalah selisih poin IHK, bukan persen.⟧

<h3>Satu IHK, tiga cara membaca: yoy, ytd, mtm</h3>
<p>IHK yang sama bisa menghasilkan angka inflasi berbeda tergantung pembandingnya. [[mk_yoy|Year-on-year (yoy)]] membandingkan dengan bulan yang sama tahun lalu, [[mk_ytd|year-to-date (ytd)]] dengan Desember tahun lalu, dan [[mk_mtm|month-to-month (mtm)]] dengan bulan sebelumnya.</p>
⟦waktu|Sep 2025,Des 2025,Agu 2026,Sep 2026,Okt 2026||0:IHK 108,74;1:IHK 109,92;2:IHK 111,97;3:IHK 112,31;4:IHK 112,56|0:Pembanding yoy September;1:Pembanding ytd;3:Data makalah;4:Rilis BPS 2 Nov 2026⟧
<table><tr><th>Bulan data</th><th>yoy</th><th>ytd</th><th>mtm</th></tr>
<tr><td>September 2026 (makalah)</td><td>\(\frac{112{,}31}{108{,}74}-1=3{,}28\%\)</td><td>\(\frac{112{,}31}{109{,}92}-1=2{,}17\%\)</td><td>\(\frac{112{,}31}{111{,}97}-1=0{,}30\%\)</td></tr>
<tr><td>Oktober 2026 (BPS, rilis 2 Nov)</td><td>\(\frac{112{,}56}{109{,}04}-1=3{,}23\%\)</td><td>\(\frac{112{,}56}{109{,}92}-1=2{,}40\%\)</td><td>\(\frac{112{,}56}{112{,}31}-1=0{,}22\%\)</td></tr></table>
<p class="src">IHK September 2026 dari makalah Kelompok 4; angka Oktober 2026 dari rilis BPS. Selain IHK, ada <b>deflator PDB</b> (harga semua barang dan jasa yang diproduksi di dalam negeri) dan [[mk_ihpb|IHPB]] (harga tingkat grosir, sinyal awal kenaikan IHK).</p>
<figure class="fig"><svg viewBox="0 0 640 320" role="img" aria-label="Inflasi tahunan Indonesia 2026"><line class="pl-ax" x1="70.0" y1="260.0" x2="610.0" y2="260.0"/><line class="pl-ax" x1="70.0" y1="34.0" x2="70.0" y2="260.0"/><line class="pl-grid" x1="70.0" y1="260.0" x2="610.0" y2="260.0"/><text class="pl-m" x="62.0" y="265.0" text-anchor="end">1</text><line class="pl-grid" x1="70.0" y1="184.7" x2="610.0" y2="184.7"/><text class="pl-m" x="62.0" y="189.7" text-anchor="end">2</text><line class="pl-grid" x1="70.0" y1="109.3" x2="610.0" y2="109.3"/><text class="pl-m" x="62.0" y="114.3" text-anchor="end">3</text><line class="pl-grid" x1="70.0" y1="34.0" x2="610.0" y2="34.0"/><text class="pl-m" x="62.0" y="39.0" text-anchor="end">4</text><rect class="pl-f3" x="70.0" y="71.7" width="540.0" height="150.7"/><text class="pl-m" x="604.0" y="66.7" text-anchor="end">sasaran 1,5%–3,5%</text><text class="pl-m" x="100.0" y="280.0" text-anchor="middle">Mar</text><text class="pl-m" x="168.6" y="280.0" text-anchor="middle">Apr</text><text class="pl-m" x="237.1" y="280.0" text-anchor="middle">Mei</text><text class="pl-m" x="305.7" y="280.0" text-anchor="middle">Jun</text><text class="pl-m" x="374.3" y="280.0" text-anchor="middle">Jul</text><text class="pl-m" x="442.9" y="280.0" text-anchor="middle">Agu</text><text class="pl-m" x="511.4" y="280.0" text-anchor="middle">Sep</text><text class="pl-m" x="580.0" y="280.0" text-anchor="middle">Okt</text><polyline class="pl-c1" points="100.0,73.2 168.6,153.0 237.1,103.3 305.7,83.7 374.3,118.4 442.9,95.0 511.4,88.2 580.0,92.0"/><circle class="pl-dot" cx="100.0" cy="73.2" r="4"/><text class="pl-m" x="100.0" y="63.2" text-anchor="middle">3,48</text><circle class="pl-dot" cx="168.6" cy="153.0" r="4"/><text class="pl-m" x="168.6" y="143.0" text-anchor="middle">2,42</text><circle class="pl-dot" cx="237.1" cy="103.3" r="4"/><text class="pl-m" x="237.1" y="93.3" text-anchor="middle">3,08</text><circle class="pl-dot" cx="305.7" cy="83.7" r="4"/><text class="pl-m" x="305.7" y="73.7" text-anchor="middle">3,34</text><circle class="pl-dot" cx="374.3" cy="118.4" r="4"/><text class="pl-m" x="374.3" y="108.4" text-anchor="middle">2,88</text><circle class="pl-dot" cx="442.9" cy="95.0" r="4"/><text class="pl-m" x="442.9" y="85.0" text-anchor="middle">3,19</text><circle class="pl-dot" cx="511.4" cy="88.2" r="4"/><text class="pl-m" x="511.4" y="78.2" text-anchor="middle">3,28</text><circle class="pl-dot" cx="580.0" cy="92.0" r="4"/><text class="pl-m" x="580.0" y="82.0" text-anchor="middle">3,23</text><line class="pl-c1" x1="90.0" y1="302.0" x2="114.0" y2="302.0"/><text class="pl-t" x="122.0" y="307.0" text-anchor="start">Inflasi tahunan (yoy, %) 2026</text><text class="pl-m" x="74.0" y="22.0" text-anchor="start">persen</text></svg><figcaption>Inflasi tahunan IHK Maret–Oktober 2026 (BPS). Pita hijau = sasaran inflasi 2,5% ± 1% (1,5%–3,5%).</figcaption></figure>

<h2>4. Jenis-jenis inflasi</h2>
<div class="treewrap"><div class="tree"><div class="tr-node root">Jenis inflasi menurut penyebab</div><div class="tr-kids"><div class="tr-kid"><div class="tr-node ok"><b>[[mk_demandpull|Demand-pull]]</b><br><span style="font-weight:400">permintaan naik lebih cepat dari produksi: konsumsi naik, uang beredar naik, bunga rendah</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>[[mk_costpush|Cost-push]]</b><br><span style="font-weight:400">biaya produksi naik, harga jual ikut naik: energi, upah, rupiah melemah</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>[[mk_inflasibawaan|Bawaan / ekspektasi]]</b><br><span style="font-weight:400">masyarakat memperkirakan harga terus naik: spiral upah dan harga</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>[[mk_inflasiimpor|Impor]]</b><br><span style="font-weight:400">harga luar negeri naik atau kurs melemah: langsung (barang konsumsi) dan tidak langsung (bahan baku)</span></div></div></div></div></div>
<table><tr><th></th><th>Demand-pull</th><th>Cost-push</th></tr>
<tr><td>Penyebab</td><td>permintaan agregat naik lebih cepat dari produksi</td><td>biaya produksi naik</td></tr>
<tr><td>Output</td><td>naik</td><td>turun</td></tr>
<tr><td>Pengangguran</td><td>turun</td><td>naik</td></tr>
<tr><td>Kurva</td><td>AD bergeser ke kanan (Bab 3)</td><td>penawaran bergeser ke kiri; bisa menjadi stagflasi (Bab 2)</td></tr>
<tr><td>Contoh</td><td>harga pangan naik saat lebaran</td><td>kenaikan harga BBM (September 2022)</td></tr></table>
<h3>Lingkaran inflasi ekspektasi</h3>
<div class="proc"><div class="pr"><b>1</b>Ekspektasi harga naik</div><div class="pr"><b>2</b>Pelaku usaha menaikkan harga, pekerja menuntut upah</div><div class="pr"><b>3</b>Biaya produksi naik</div><div class="pr"><b>4</b>Harga naik lagi, ekspektasi makin kuat</div></div>
<h3>Menurut tingkat keparahan</h3>
<table><tr><th>Tingkat</th><th>Laju per tahun</th></tr><tr><td>Ringan</td><td>&lt; 10%</td></tr><tr><td>Sedang</td><td>10–30%</td></tr><tr><td>Berat</td><td>30–100%</td></tr><tr><td>[[mk_hiperinflasi|Hiperinflasi]]</td><td>&gt; 100%</td></tr></table>
<p><b>Contoh kejadian: hiperinflasi Jerman 1923.</b> Pemerintah Jerman mencetak uang Mark secara tidak terkendali untuk membayar utang dan reparasi Perang Dunia I; nilai uang merosot drastis hingga warga membawa uang tunai dengan gerobak hanya untuk membeli sepotong roti.</p>
⟦catatan|Klasifikasi di atas memakai laju <i>tahunan</i> seperti pada makalah. Dalam literatur, hiperinflasi sering didefinisikan lebih ketat (Cagan: lebih dari 50% per <i>bulan</i>).⟧

<h2>5. Akibat inflasi</h2>
<h3>Bagi rumah tangga</h3>
<div class="duo"><div><b>Biaya hidup meningkat</b><br>harga makanan, perumahan (listrik, bahan bakar), transportasi, dan lainnya naik terus-menerus.</div><div><b>Daya beli menurun</b><br>dengan uang yang sama barang yang terbeli lebih sedikit; rumah tangga mengurangi belanja, memilih barang lebih murah, atau menunda pembelian.</div></div>
⟦soal|<b>Contoh 4.</b> Anggaran bulanan Rp3.000.000. Harga naik 10%. Berapa nilai barang (dalam harga lama) yang masih bisa dibeli, dan berapa yang tidak terbeli?⟧
⟦dik|Anggaran Rp3.000.000; kenaikan harga 10%.⟧
⟦tanya|Daya beli riil dan nilai yang tidak terbeli.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Daya beli riil|\(\dfrac{3.000.000}{1{,}10}\approx\text{Rp}2.727.000\)⟧
⟦langkah|2|Yang tidak terbeli|\(3.000.000-2.727.000\approx\text{Rp}273.000\)⟧
⟦int|Anggaran yang sama hanya cukup untuk barang senilai Rp2,727 juta menurut harga lama: sekitar Rp273 ribu kebutuhan “hilang”.⟧
<h3>Nilai tabungan tergerus</h3>
<p>Bila inflasi lebih tinggi dari bunga tabungan, nilai riil tabungan turun. Dengan bunga nominal \(r\) dan inflasi \(\pi\):</p>
\[ r_{\text{riil}}=\frac{1+r}{1+\pi}-1\approx r-\pi \]
⟦soal|<b>Contoh 5.</b> Tabungan Rp10.000.000 berbunga 3% setahun, inflasi 5%. Berapa saldo akhir, nilai riilnya, dan tingkat bunga riil?⟧
⟦dik|Tabungan Rp10.000.000; \(r=3\%\); \(\pi=5\%\).⟧
⟦tanya|Saldo nominal, nilai riil, dan \(r_{\text{riil}}\).⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Saldo nominal|\(10.000.000\times1{,}03=\text{Rp}10.300.000\)⟧
⟦langkah|2|Nilai riil|\(\dfrac{10.300.000}{1{,}05}\approx\text{Rp}9.809.524\)⟧
⟦langkah|3|Bunga riil|\(\dfrac{1{,}03}{1{,}05}-1\approx-1{,}9\%\approx-2\%\)⟧
⟦int|Nominal naik menjadi Rp10,3 juta, tetapi daya belinya turun sekitar 2%: uang bertambah, kemampuan membeli berkurang.⟧
<div class="duo"><div><b>Potensi ketimpangan</b><br>Dampak tidak sama bagi semua rumah tangga: yang berpendapatan rendah menghabiskan porsi besar untuk kebutuhan pokok sehingga kenaikan harga lebih terasa; yang pendapatannya tidak naik kehilangan daya beli lebih besar.</div><div><b>Rangkaian dampak</b><br>harga naik → biaya hidup meningkat → daya beli dan nilai tabungan turun → rumah tangga menunda pembelian.</div></div>
<h3>Bagi bisnis</h3>
<table><tr><th>Dampak</th><th>Penjelasan</th></tr>
<tr><td>Rencana susah dibuat</td><td>harga bahan baku dan upah sulit diprediksi; keputusan jangka panjang ditunda</td></tr>
<tr><td>Untung makin tipis</td><td>biaya naik lebih cepat dari harga jual; usaha kecil paling terdampak</td></tr>
<tr><td>Biaya produksi naik</td><td>bahan baku, upah, energi naik; mengubah harga terus-menerus juga butuh biaya ([[mk_menucost|menu cost]])</td></tr>
<tr><td>Ekspansi ditunda</td><td>bunga naik, pinjaman mahal; investasi dan rekrutmen ditahan</td></tr></table>
<h3>Bagi perekonomian</h3>
<table><tr><th>Dampak</th><th>Penjelasan</th></tr>
<tr><td>Daya beli dan tabungan turun</td><td>nilai uang tergerus, dana pindah ke tanah atau emas</td></tr>
<tr><td>Kekayaan bergeser</td><td>yang berutang untung; pemberi pinjaman dan berpenghasilan tetap rugi</td></tr>
<tr><td>Harga jadi membingungkan</td><td>sulit dibedakan: harga naik karena barang langka atau karena inflasi</td></tr>
<tr><td>Daya saing ekspor turun</td><td>barang jadi lebih mahal dibanding negara mitra dagang</td></tr>
<tr><td>Kepercayaan goyah</td><td>inflasi tinggi yang lama memicu gejolak sosial; paling ekstrem hiperinflasi</td></tr></table>
<h3>Efek domino inflasi</h3>
<div class="proc"><div class="pr"><b>1</b>Harga naik</div><div class="pr"><b>2</b>Biaya hidup naik</div><div class="pr"><b>3</b>Daya beli dan tabungan turun</div><div class="pr"><b>4</b>Penjualan usaha turun</div><div class="pr"><b>5</b>Investasi terhambat</div></div>

<h2>6. Mengendalikan inflasi</h2>
<p>Pengendalian dimulai dengan <b>diagnosis sumber</b>: inflasi karena permintaan atau karena penawaran, sebab obatnya berbeda.</p>
<div class="flow"><div class="flow-node">Deteksi: inflasi meningkat</div><div class="flow-arrow">↓</div><div class="flow-node">Analisis sumber: permintaan atau penawaran</div><div class="flow-arrow">↓</div><div class="flow-node">Respons kebijakan: moneter dan/atau fiskal</div><div class="flow-arrow">↓</div><div class="flow-node">Pantau dan sesuaikan sampai inflasi terkendali</div></div>
<div class="duo"><div><b>[[mk_moneter|Kebijakan moneter]]</b><br>naikkan suku bunga acuan; operasi pasar terbuka; naikkan giro wajib minimum; jangkar ekspektasi inflasi.</div><div><b>[[mk_fiskal|Kebijakan fiskal]]</b><br>perbaiki keseimbangan anggaran; kurangi belanja tidak prioritas; efisiensi subsidi dan kepatuhan pajak; perkuat sisi penawaran dan cadangan.</div></div>
<div class="duo"><div><b>Menjaga sisi penawaran: kapasitas produksi</b><br>investasi mesin, teknologi, dan infrastruktur supaya barang yang tersedia bisa mengejar permintaan.</div><div><b>Menjaga sisi penawaran: pasokan</b><br>stok barang pokok aman dan distribusi lancar, sehingga harga tidak melonjak hanya karena barang langka.</div></div>
<h3>Kasus cost-push</h3>
<div class="flow"><div class="flow-node">Gangguan pasokan (energi, rantai pasok)</div><div class="flow-arrow">↓</div><div class="flow-node">Biaya produksi naik, penawaran agregat turun</div><div class="flow-arrow">↓</div><div class="flow-node">Cost-push inflation: harga naik</div><div class="flow-arrow">↓</div><div class="flow-node">Permintaan agregat turun, pengangguran naik, pertumbuhan melambat</div></div>
<p>Pada cost-push, pengetatan moneter saja bisa memperburuk pertumbuhan, jadi sisi penawaran perlu ditangani langsung.</p>
<h3>Trade-off pengetatan</h3>
<p>Inflasi turun, tetapi permintaan melemah, pertumbuhan melambat, dan pengangguran dapat naik. Terlalu agresif berisiko resesi; terlalu longgar membuat inflasi bertahan. Ini sama dengan trade-off jangka pendek kurva Phillips (Bab 2).</p>
<h3>Kasus The Fed 2022–2024</h3>
⟦waktu|Jun 2022,Jul 2023,Jun 2024||0:Inflasi 9,1%;1:Bunga 5,25–5,50%;2:Inflasi 3,0%|0:Puncak inflasi AS;1:Puncak pengetatan;2:Mendekati soft landing⟧
<p>Inflasi AS turun dari <b>9,1%</b> (Juni 2022) ke <b>3,0%</b> (Juni 2024) setelah suku bunga dinaikkan agresif dari mendekati nol ke sekitar 5,25%–5,5%. Kredit melambat dan sektor properti tertekan, tetapi ekonomi mendekati <i>soft landing</i>, dibantu pulihnya rantai pasok.</p>
<h3>Kesimpulan dan saran</h3>
<p>Inflasi dikendalikan lewat kombinasi kebijakan moneter dan fiskal serta penguatan sisi penawaran; setiap pengetatan punya trade-off antara stabilitas harga dan pertumbuhan.</p>
<div class="proc"><div class="pr"><b>1</b>Koordinasi bank sentral dan pemerintah</div><div class="pr"><b>2</b>Pengetatan bertahap dan komunikatif</div><div class="pr"><b>3</b>Analisis sumber inflasi</div><div class="pr"><b>4</b>Perkuat produksi dan ketahanan pasokan</div><div class="pr"><b>5</b>Lindungi kelompok rentan</div></div>
<div class="mkw" data-w="inflasi"></div>
<div class="pbox kes"><span class="tag">Ringkasan bab</span> Inflasi adalah kenaikan harga umum dan terus-menerus, diukur dengan IHK: \(\pi=\frac{\text{IHK}_t-\text{IHK}_{t-1}}{\text{IHK}_{t-1}}\times100\%\). Jenisnya: demand-pull, cost-push, ekspektasi, impor. Akibatnya menekan daya beli, tabungan, bisnis, dan daya saing. Pengendaliannya memadukan moneter, fiskal, dan sisi penawaran, dengan trade-off pertumbuhan.</div>
<div class="pdfbox"><div class="pdft">Baca makalah aslinya (PDF)</div><a href="https://drive.google.com/drive/folders/1TuXx0x5RxBW-BOfs1imv4E6GN6GLlP3R?hl=ID" target="_blank" rel="noopener">Makalah Kelompok 4 · Definisi dan Konsep Akibat Inflasi</a><a href="https://drive.google.com/drive/folders/1HTagp6ChFQbv99zN9xnUEgdtvyFVHNCI?hl=ID" target="_blank" rel="noopener">Semua makalah (folder induk)</a></div>
`},

{id:"makro-5", t:"Pemetaan: Peta Konsep, Rumus, dan Soal Terpadu", h:String.raw`<div class="mkhero"><div class="mkh-k">Bab 5 · Pemetaan</div><p>Empat makalah ini sebenarnya satu cerita: <b>pengeluaran → permintaan agregat → output → pengangguran dan harga → kebijakan</b>. Bab ini adalah peta untuk melihat seluruh hubungannya, memilih rumus yang tepat, dan berlatih dengan soal terpadu.</p>
<div class="chips"><span>Peta besar</span><span>Urutan belajar</span><span>Pohon keputusan rumus</span><span>Tabel rumus</span><span>Salah kaprah</span><span>Soal terpadu</span></div></div>

<h2>1. Peta besar: satu rantai sebab-akibat</h2>
<p>Baca dari atas ke bawah. Setiap kotak adalah konsep dari satu bab.</p>
<div class="flow"><div class="flow-node"><b>Bab 3</b> · Perubahan pengeluaran otonom \(\Delta E\) (C, I, G, X−M)</div><div class="flow-arrow">↓</div><div class="flow-node"><b>Bab 3</b> · Efek multiplier: \(\Delta Y=k\,\Delta E\), dikurangi kebocoran → kurva AD bergeser</div><div class="flow-arrow">↓</div><div class="flow-node"><b>Bab 1</b> · Output aktual menyimpang dari potensial: kesenjangan output \(x_t\)</div><div class="flow-arrow">↓</div><div class="flow-node"><b>Bab 1</b> · Hukum Okun: \(\Delta U=-\beta(g-g^*)\) → pengangguran siklis berubah</div><div class="flow-arrow">↓</div><div class="flow-node"><b>Bab 4</b> · Output di atas potensial memicu inflasi demand-pull; biaya naik memicu cost-push; diukur dengan IHK</div><div class="flow-arrow">↓</div><div class="flow-node"><b>Bab 2</b> · Kurva Phillips: \(\pi=\pi^e-\alpha(u-u_n)\); ekspektasi menggeser SRPC; guncangan penawaran → stagflasi</div><div class="flow-arrow">↓</div><div class="flow-node"><b>Bab 2 dan 4</b> · Bank sentral dan pemerintah merespons: BI-Rate, fiskal, sisi penawaran → kembali memengaruhi AD</div></div>
<figure class="fig"><svg viewBox="0 0 640 380" role="img" aria-label="Peta konsep Bab 1 sampai 4"><rect class="pl-box" x="10" y="20" width="190" height="56" rx="10"/><text class="pl-t" x="105.0" y="47.0" text-anchor="middle">Pengeluaran otonom</text><text class="pl-m" x="105.0" y="64.0" text-anchor="middle">C, I, G, X−M (Bab 3)</text><rect class="pl-box" x="225" y="20" width="190" height="56" rx="10"/><text class="pl-t" x="320.0" y="47.0" text-anchor="middle">Multiplier</text><text class="pl-m" x="320.0" y="64.0" text-anchor="middle">ΔY = k·ΔE (Bab 3)</text><rect class="pl-box" x="440" y="20" width="190" height="56" rx="10"/><text class="pl-t" x="535.0" y="47.0" text-anchor="middle">Kurva AD bergeser</text><text class="pl-m" x="535.0" y="64.0" text-anchor="middle">gerak vs geser (Bab 3)</text><rect class="pl-box" x="225" y="130" width="190" height="56" rx="10"/><text class="pl-t" x="320.0" y="157.0" text-anchor="middle">Output vs potensial</text><text class="pl-m" x="320.0" y="174.0" text-anchor="middle">output gap (Bab 1)</text><rect class="pl-box" x="10" y="240" width="190" height="56" rx="10"/><text class="pl-t" x="105.0" y="267.0" text-anchor="middle">Pengangguran</text><text class="pl-m" x="105.0" y="284.0" text-anchor="middle">Hukum Okun (Bab 1)</text><rect class="pl-box" x="225" y="240" width="190" height="56" rx="10"/><text class="pl-t" x="320.0" y="267.0" text-anchor="middle">Kurva Phillips</text><text class="pl-m" x="320.0" y="284.0" text-anchor="middle">inflasi vs u (Bab 2)</text><rect class="pl-box" x="440" y="240" width="190" height="56" rx="10"/><text class="pl-t" x="535.0" y="267.0" text-anchor="middle">Inflasi</text><text class="pl-m" x="535.0" y="284.0" text-anchor="middle">IHK, jenis, akibat (Bab 4)</text><rect class="pl-box" x="225" y="322" width="190" height="48" rx="10"/><text class="pl-t" x="320.0" y="345.0" text-anchor="middle">Kebijakan</text><text class="pl-m" x="320.0" y="362.0" text-anchor="middle">BI-Rate, fiskal (Bab 2, 4)</text><line class="pl-arr" x1="200.0" y1="48.0" x2="219.0" y2="48.0"/><polygon class="pl-ah" points="223.0,48.0 214.9,51.9 214.9,44.1"/><line class="pl-arr" x1="415.0" y1="48.0" x2="434.0" y2="48.0"/><polygon class="pl-ah" points="438.0,48.0 429.9,51.9 429.9,44.1"/><line class="pl-arr" x1="535.0" y1="78.0" x2="418.7" y2="128.4"/><polygon class="pl-ah" points="415.0,130.0 420.9,123.2 424.0,130.4"/><line class="pl-arr" x1="260.0" y1="188.0" x2="113.8" y2="236.7"/><polygon class="pl-ah" points="110.0,238.0 116.5,231.7 118.9,239.2"/><line class="pl-arr" x1="380.0" y1="188.0" x2="531.2" y2="236.8"/><polygon class="pl-ah" points="535.0,238.0 526.1,239.2 528.5,231.8"/><line class="pl-arr2" x1="200.0" y1="268.0" x2="219.0" y2="268.0"/><polygon class="pl-ah" points="223.0,268.0 214.9,271.9 214.9,264.1"/><line class="pl-arr2" x1="440.0" y1="268.0" x2="421.0" y2="268.0"/><polygon class="pl-ah" points="417.0,268.0 425.1,264.1 425.1,271.9"/><line class="pl-arr" x1="320.0" y1="298.0" x2="320.0" y2="316.0"/><polygon class="pl-ah" points="320.0,320.0 316.1,311.9 323.9,311.9"/><line class="pl-arr2" x1="415.0" y1="346.0" x2="621.0" y2="346.0"/><polygon class="pl-ah" points="625.0,346.0 616.9,349.9 616.9,342.1"/><line class="pl-arr2" x1="625.0" y1="346.0" x2="625.0" y2="84.0"/><polygon class="pl-ah" points="625.0,80.0 628.9,88.1 621.1,88.1"/></svg><figcaption>Rantai sebab-akibat dari pengeluaran sampai kebijakan. Garis panjang di sisi kanan menunjukkan umpan balik: respons kebijakan kembali memengaruhi kurva AD.</figcaption></figure>
⟦catatan|Rantai ini adalah <b>penyederhanaan</b>. Dalam kenyataan banyak umpan balik: ekspektasi, kurs, harga pangan, dan kebijakan juga memengaruhi tiap mata rantai. Peta ini membantu menyusun logika, bukan memprediksi angka.⟧

<h2>2. Urutan belajar yang disarankan</h2>
<p>Nomor bab mengikuti urutan kelompok, tetapi dari sisi ketergantungan konsep, urutan berikut paling mudah:</p>
<div class="vt"><div class="vt-i"><div class="vt-w">Mulai di sini</div><div class="vt-t">Bab 3 (bagian 1–4): AD dan komponennya</div><div class="vt-d">Pahami AD = C + I + G + (X − M), mengapa kurvanya miring, dan beda gerak dengan geser.</div></div><div class="vt-i"><div class="vt-w">Langkah 2</div><div class="vt-t">Bab 3 (bagian 5–6): multiplier dan kebocoran</div><div class="vt-d">Pelajari bagaimana pengeluaran awal berlipat ganda menjadi pendapatan.</div></div><div class="vt-i"><div class="vt-w">Langkah 3</div><div class="vt-t">Bab 1: pengangguran, output gap, Okun</div><div class="vt-d">Hubungkan output dengan pengangguran: dari kesenjangan output ke perubahan TPT.</div></div><div class="vt-i"><div class="vt-w">Langkah 4</div><div class="vt-t">Bab 4: inflasi</div><div class="vt-d">Definisi, IHK, jenis, akibat, pengendalian.</div></div><div class="vt-i"><div class="vt-w">Langkah 5</div><div class="vt-t">Bab 2: Kurva Phillips</div><div class="vt-d">Menyatukan inflasi dan pengangguran, lalu ekspektasi, stagflasi, dan kebijakan moneter.</div></div><div class="vt-i"><div class="vt-w">Penutup</div><div class="vt-t">Bab 5: soal terpadu</div><div class="vt-d">Kerjakan skenario yang memakai semua rumus sekaligus.</div></div></div>

<h2>3. Pohon keputusan: soal ini pakai rumus apa?</h2>
<div class="treewrap"><div class="tree"><div class="tr-node cond">Pengangguran</div><div class="tr-kids"><div class="tr-kid"><div class="tr-node ok"><b>TPT</b><br><span style="font-weight:400">penganggur dan angkatan kerja diketahui: TPT = penganggur ÷ AK × 100%</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>Okun</b><br><span style="font-weight:400">ada pertumbuhan aktual dan potensial: ΔU = −β(g − g*)</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>Elastisitas</b><br><span style="font-weight:400">pertumbuhan pekerja vs output: ε = (ΔL/L) ÷ (ΔY/Y)</span></div></div></div></div></div><div class="treewrap"><div class="tree"><div class="tr-node cond">Output / pendapatan nasional</div><div class="tr-kids"><div class="tr-kid"><div class="tr-node ok"><b>AD</b><br><span style="font-weight:400">total belanja komponen: AD = C + I + G + (X − M)</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>Multiplier</b><br><span style="font-weight:400">perubahan pengeluaran dan MPC/MPS: ΔY = kΔE, k = 1/(1 − MPC)</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>Multiplier + kebocoran</b><br><span style="font-weight:400">ada tabungan, pajak, impor: k = 1/(MPS + MPT + MPM)</span></div></div></div></div></div><div class="treewrap"><div class="tree"><div class="tr-node cond">Harga / inflasi</div><div class="tr-kids"><div class="tr-kid"><div class="tr-node ok"><b>Laju inflasi</b><br><span style="font-weight:400">dua nilai IHK diketahui: (IHK₁ − IHK₀) ÷ IHK₀ × 100%</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>Phillips</b><br><span style="font-weight:400">ada ekspektasi dan pengangguran alamiah: π = πᵉ − α(u − uₙ)</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>NKPC</b><br><span style="font-weight:400">ada ekspektasi masa depan dan output gap: π = βE[π′] + κx</span></div></div><div class="tr-kid"><div class="tr-node ok"><b>Nilai riil</b><br><span style="font-weight:400">nilai uang atau tabungan: W/P atau r riil = (1 + r)/(1 + π) − 1</span></div></div></div></div></div>
<h2>4. Tabel rumus ringkas</h2>
<table><tr><th>Bab</th><th>Rumus</th><th>Kegunaan</th><th>Catatan</th></tr>
<tr><td>1</td><td>\(\text{TPT}=\frac{\text{penganggur}}{\text{AK}}\times100\%\)</td><td>mengukur pengangguran</td><td>AK = bekerja + penganggur</td></tr>
<tr><td>1</td><td>\(x=\frac{Y-Y^*}{Y^*}\times100\%\)</td><td>kesenjangan output</td><td>negatif = resesi</td></tr>
<tr><td>1</td><td>\(\Delta U=-\beta(g-g^*)\)</td><td>Hukum Okun</td><td>\(\beta\) ditulis positif</td></tr>
<tr><td>1</td><td>\(\varepsilon=\frac{\Delta L/L}{\Delta Y/Y}\)</td><td>elastisitas penyerapan</td><td>kecil = padat modal</td></tr>
<tr><td>2</td><td>\(\pi=\pi^e-\alpha(u-u_n)\)</td><td>Phillips dengan ekspektasi</td><td>\(+v\) bila ada guncangan</td></tr>
<tr><td>2</td><td>\(\pi_t=\beta E_t\pi_{t+1}+\kappa x_t\)</td><td>NKPC</td><td>\(\kappa\) kecil = harga kaku</td></tr>
<tr><td>3</td><td>\(AD=C+I+G+(X-M)\)</td><td>permintaan agregat</td><td></td></tr>
<tr><td>3</td><td>\(W/P\)</td><td>kekayaan riil (Pigou)</td><td>P naik → W/P turun</td></tr>
<tr><td>3</td><td>\(k=\frac{1}{1-MPC}=\frac{1}{MPS}\)</td><td>multiplier dasar</td><td>tanpa pajak dan impor</td></tr>
<tr><td>3</td><td>\(k=\frac{1}{MPS+MPT+MPM}\)</td><td>multiplier dengan kebocoran</td><td>kebocoran besar → k kecil</td></tr>
<tr><td>4</td><td>\(\text{IHK}=\frac{\text{biaya sekarang}}{\text{biaya dasar}}\times100\)</td><td>indeks harga</td><td>dasar = 100</td></tr>
<tr><td>4</td><td>\(\pi=\frac{\text{IHK}_1-\text{IHK}_0}{\text{IHK}_0}\times100\%\)</td><td>laju inflasi</td><td>yoy, ytd, mtm: beda \(\text{IHK}_0\)</td></tr>
<tr><td>4</td><td>\(r_{\text{riil}}=\frac{1+r}{1+\pi}-1\)</td><td>bunga riil</td><td>\(\approx r-\pi\)</td></tr></table>

<h2>5. Pasangan istilah yang sering tertukar</h2>
<table><tr><th>Istilah A</th><th>Istilah B</th><th>Pembeda utama</th></tr>
<tr><td>[[mk_gerak|Gerak sepanjang kurva]]</td><td>[[mk_geser|Pergeseran kurva]]</td><td>P berubah vs faktor non-harga berubah</td></tr>
<tr><td>[[mk_srpc|SRPC]]</td><td>[[mk_lrpc|LRPC]]</td><td>miring (trade-off sementara) vs vertikal di \(u_n\)</td></tr>
<tr><td>[[mk_demandpull|Demand-pull]]</td><td>[[mk_costpush|Cost-push]]</td><td>permintaan terlalu tinggi vs biaya naik</td></tr>
<tr><td>Nominal</td><td>Riil</td><td>angka rupiah vs daya beli (dibagi harga)</td></tr>
<tr><td>[[mk_yoy|yoy]]</td><td>[[mk_mtm|mtm]], [[mk_ytd|ytd]]</td><td>pembanding: tahun lalu vs bulan lalu vs Desember lalu</td></tr>
<tr><td>[[mk_mpc|MPC]]</td><td>[[mk_mps|MPS]], [[mk_mpt|MPT]], [[mk_mpm|MPM]]</td><td>yang dibelanjakan vs yang bocor</td></tr>
<tr><td>[[mk_friksional|Friksional]]</td><td>[[mk_struktural|Struktural]], [[mk_siklis|siklis]]</td><td>mencari kerja vs keahlian tak cocok vs resesi</td></tr>
<tr><td>Penganggur terbuka</td><td>Setengah penganggur</td><td>tidak bekerja (masuk TPT) vs bekerja kurang jam (tidak masuk TPT)</td></tr>
<tr><td>[[mk_ekspadaptif|Ekspektasi adaptif]]</td><td>[[mk_eksprasional|Ekspektasi rasional]]</td><td>dari masa lalu vs dari semua informasi</td></tr></table>

<h2>6. Skenario terpadu: dari belanja pemerintah sampai inflasi</h2>
<p>Semua alat bab 1–4 dipakai dalam satu rantai. Angka bersifat hipotetis.</p>
⟦soal|Pemerintah menambah belanja infrastruktur <b>Rp100 triliun</b>. Kebocoran: MPS 0,20; MPT 0,10; MPM 0,20. PDB awal Rp10.000 triliun dan ekonomi tadinya tumbuh sesuai potensial 5%. Koefisien Okun 0,4; pengangguran awal 5% sama dengan alamiah (\(u_n=5\%\)); \(\alpha=0{,}5\); ekspektasi inflasi 3%. Hitung (a) tambahan PDB, (b) pertumbuhan baru, (c) pengangguran baru, (d) inflasi baru, dan (e) tafsirkan.⟧
⟦dik|\(\Delta G=100\); \(MPS+MPT+MPM=0{,}50\); \(Y_0=10.000\); \(g^*=5\%\) dan \(g\) awal \(=5\%\); \(\beta=0{,}4\); \(U_0=u_n=5\%\); \(\alpha=0{,}5\); \(\pi^e=3\%\).⟧
⟦tanya|(a) \(\Delta Y\); (b) \(g\) baru; (c) \(U\) baru; (d) \(\pi\) baru; (e) tafsiran.⟧
<p><b>Pembahasan</b></p>
⟦langkah|1|Multiplier (Bab 3)|\(k=\dfrac{1}{0{,}50}=2\) sehingga \(\Delta Y=2\times100=\text{Rp}200\) triliun⟧
⟦langkah|2|Ubah ke pertumbuhan|\(\dfrac{200}{10.000}=2\%\) tambahan, sehingga \(g=5\%+2\%=7\%\)⟧
⟦langkah|3|Hukum Okun (Bab 1)|\(\Delta U=-0{,}4\,(7-5)=-0{,}8\) poin sehingga \(U=5\%-0{,}8\%=4{,}2\%\)⟧
⟦langkah|4|Phillips (Bab 2)|\(u-u_n=4{,}2-5=-0{,}8\) sehingga \(\pi=3\%-0{,}5\times(-0{,}8)=3{,}4\%\)⟧
⟦langkah|5|Bandingkan dengan sasaran (Bab 4)|3,4% masih di dalam pita 1,5%–3,5%, tetapi hanya 0,1 poin dari batas atas⟧
⟦int|Stimulus Rp100 triliun menjadi tambahan output Rp200 triliun (multiplier 2), menurunkan pengangguran 0,8 poin, tetapi menaikkan inflasi 0,4 poin dan mendekatkan ke batas atas sasaran. Bila stimulus berulang sementara pengangguran tetap di bawah \(u_n\), ekspektasi akan naik dan SRPC bergeser (Bab 2); bank sentral kemungkinan menaikkan BI-Rate, yang menekan AD kembali (Bab 3: efek suku bunga). Catatan: rantai ini menyederhanakan (multiplier adalah efek <i>tingkat</i> yang dianggap terjadi dalam satu tahun, dan hubungan Okun serta Phillips berupa pendekatan).⟧

<h2>7. Salah kaprah dan jebakan hitung</h2>
<table><tr><th>Jebakan</th><th>Yang benar</th></tr>
<tr><td>“Selisih IHK 2,2 berarti inflasi 2,2%”</td><td>inflasi = selisih ÷ IHK pembanding × 100%</td></tr>
<tr><td>“Harga cabai naik berarti inflasi”</td><td>inflasi = kenaikan harga umum dan berkelanjutan</td></tr>
<tr><td>“Kurva AD miring karena substitusi barang”</td><td>karena efek kekayaan, suku bunga, nilai tukar (makro)</td></tr>
<tr><td>“Perubahan harga menggeser kurva AD”</td><td>perubahan harga <i>menggerakkan</i> titik; faktor non-harga yang menggeser</td></tr>
<tr><td>“MPC 0,8 berarti k = 0,8”</td><td>\(k=1/(1-0{,}8)=5\)</td></tr>
<tr><td>“Bunga tabungan 3% berarti untung 3%”</td><td>bunga riil \(\approx r-\pi\); bila inflasi 5%, riil negatif</td></tr>
<tr><td>“Okun selalu berlaku sama di semua negara”</td><td>koefisien berbeda antarnegara dan periode</td></tr>
<tr><td>“Trade-off Phillips permanen”</td><td>hanya jangka pendek; LRPC vertikal di \(u_n\)</td></tr>
<tr><td>“Tanda β Okun positif di rumus soal”</td><td>\(\beta\) ditulis positif karena sudah ada tanda minus: \(\Delta U=-\beta(g-g^*)\)</td></tr></table>

<h2>8. Daftar makalah sumber</h2>
<p>Seluruh isi bab 1–4 bersumber dari makalah kelompok berikut. Buka PDF-nya di folder Google Drive masing-masing:</p>
<div class="pdfbox"><div class="pdft">Makalah sumber</div>
<a href="https://drive.google.com/drive/folders/1HTagp6ChFQbv99zN9xnUEgdtvyFVHNCI?hl=ID" target="_blank" rel="noopener">Semua makalah (folder induk)</a>
<a href="https://drive.google.com/drive/folders/1TTyu7qxw7Q0TmbqZjYBTyBsJ_7JDu5Q_?hl=ID" target="_blank" rel="noopener">Kelompok 1 · Pengangguran dan Hukum Okun</a>
<a href="https://drive.google.com/drive/folders/1XMEw58gKRMlrolUhixI-lKj-e3gHB3qi?hl=ID" target="_blank" rel="noopener">Kelompok 2 · Teori Inflasi Modern (Kurva Phillips)</a>
<a href="https://drive.google.com/drive/folders/1XMEw58gKRMlrolUhixI-lKj-e3gHB3qi?hl=ID" target="_blank" rel="noopener">Kelompok 3 · Permintaan Agregat, Multiplier, Lereng Negatif</a>
<a href="https://drive.google.com/drive/folders/1TuXx0x5RxBW-BOfs1imv4E6GN6GLlP3R?hl=ID" target="_blank" rel="noopener">Kelompok 4 · Definisi dan Konsep Akibat Inflasi</a></div>
`}
]};
