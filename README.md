# Catatan Aktuaria

Catatan belajar dengan istilah yang muncul saat kursor diarahkan atau saat diketuk di layar sentuh (definisi, rumus, contoh).

## Struktur
- `index.html`: kerangka halaman (jarang diubah)
- `css/style.css`: tampilan
- `js/app.js`: mesin kartu istilah, pencarian, tema, progres, pindah bab, latihan soal (jarang diubah)
- `data/glosarium.js`: semua istilah (`T`), dipakai bersama oleh semua matkul
- `data/matkeu.js`, `data/statmat.js`, `data/pma.js`: isi bab per matkul
- `data/latihan.js`: latihan soal per bab
- `data/struktur.js`: susunan Semester 1 sampai 5 (`TREE`) dan kelas mandiri (`STANDALONE`) yang tampil sejajar di beranda

## Menambah isi
- **Istilah baru**: tambah satu baris di `data/glosarium.js`.
- **Bab baru**: tambah satu blok `{id, t, h}` di daftar `ch` pada file matkulnya. `id` harus unik.
- **Tautan istilah di teks**: tulis `[[id|kata yang tampil]]`.
- **Latihan soal**: tambah entri di `data/latihan.js` dengan kunci id bab.
- **Rumus**: tulis TeX dalam `\( ... \)` (satu baris) atau `\[ ... \]` (tampil di tengah).

## Lobby dan navigasi
- Alamat kosong atau `#home` = lobby (kartu Semester 1 sampai 5, lalu kelas mandiri). `#s3` = kartu mata kuliah satu semester. `#kodematkul` = daftar bab satu matkul. `#kodematkul-1` = satu bab.
- Tombol "Lanjutkan belajar" di lobby mengingat bab terakhir yang dibuka (disimpan di browser).
- Teks deskripsi tiap matkul di lobby diambil dari `desc` di file `data/<matkul>.js`.

## Menambah mata kuliah baru
1. Salin `data/_template-matkul-baru.js` menjadi `data/namabaru.js` lalu isi.
2. Tambahkan `<script src="data/namabaru.js"></script>` di `index.html` (sebelum `js/app.js`) dan nama filenya di daftar `CORE` pada `sw.js`.
3. Di `data/struktur.js`, isi `k:"namabaru"` pada kartu matkul yang sesuai supaya muncul di semester yang benar. Untuk kelas mandiri, tambahkan `{n:"Nama Kelas", k:"namabaru"}` ke `window.STANDALONE` agar kartunya tampil sejajar dengan kartu semester di beranda.

## Menambah bab baru
Tambahkan satu blok `{id:"matkul-N", t:"Judul", h:String.raw\`...\`}` di daftar `ch` pada file matkulnya.

## Komponen tambahan (v2.6)
- `⟦int|teks⟧` kotak Interpretasi, `⟦bukti|teks⟧` kotak Bukti, `⟦def|teks⟧` kotak Definisi (di samping `soal`, `dik`, `tanya`, `teorema`).
- Gambar kurva (SVG) memakai kelas `.fig` dan `.pl-*` di `css/style.css`; garis waktu vertikal `.vt`; kartu dua kolom `.duo`.
- `data/statmat.js`: 9 bab (8 Sub-CPMK + peta materi terpadu); latihan tiap bab di `data/latihan.js` (kunci `statmat-1` sampai `statmat-9`); istilah baru berawalan `sm_` di `data/glosarium.js`.

## Fitur v2.7
- **Kartu istilah di HP**: ketuk kata bertitik-titik untuk membuka kartu, tombol × atau ketuk di luar kartu untuk menutup. Di komputer tetap lewat hover. Istilah juga bisa dibuka dengan keyboard (Tab ke istilah, lalu Enter; Esc menutup).
- **Pencarian**: tombol kaca pembesar di kanan atas, atau tekan `Ctrl K` (`⌘ K` di Mac) atau `/`. Mencari judul bab, isi bab, latihan soal, dan glosarium; beberapa kata dicari bersamaan (semua kata harus ada). Indeks dibuat otomatis dari `data/*.js`, jadi bab atau istilah baru langsung ikut ditelusuri.
- **Tema**: tombol di kanan atas bergantian antara otomatis (mengikuti perangkat), terang, dan gelap. Pilihan disimpan di browser.
- **Navigasi bab**: di akhir tiap bab ada tombol Bab sebelumnya/berikutnya. Bab yang punya tiga judul bagian atau lebih mendapat kotak "Di bab ini" untuk lompat ke bagian tertentu.
- **Progres**: tombol "Tandai selesai" di akhir bab. Daftar bab menampilkan tanda ✓ dan bar progres, kartu matkul menampilkan jumlah bab selesai. Disimpan di browser (kunci `doneChapters`), jadi tidak ikut pindah antar perangkat.
