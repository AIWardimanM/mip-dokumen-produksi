# Dokumen Produksi MIP

Situs internal Departemen Produksi PT Mandiri Intiperkasa. Isinya daftar induk dan isi dokumen SOP, INK, Standar Parameter, dan Formulir, ditambah tautan kerja, struktur organisasi, dan daftar email.

- Repository: https://github.com/AIWardimanM/mip-dokumen-produksi
- Web Vercel: Dokumen Engineering: https://dokumen-eng-mip.vercel.app/ ; Dokumen Produksi: https://dokumen-prd-mip.vercel.app/ ; Hublink MIP: https://linkmip2026.vercel.app/
- Cara memperbarui isi: lihat [PANDUAN-UPDATE.md](PANDUAN-UPDATE.md)
- Daftar halaman, dokumen, struktur berkas, dan temuan pemeriksaan: lihat [SITEMAP.md](SITEMAP.md) (dibuat otomatis, jangan diedit manual)

> **Penting.** Salinan dokumen di situs ini hanya untuk referensi. Dokumen yang diakses, disimpan, atau diarsipkan di luar bitrix.mandiricoal.co.id berstatus *Dokumen Tidak Terkendali*. Rujuk Bitrix untuk versi terkendali.

## Peta situs

Satu menu = satu alamat = satu berkas data. Nama berkas di `data/` sama dengan nama menunya.

| Menu | Alamat | Berkas yang diubah |
|---|---|---|
| (semua halaman) | | `data/pengaturan.js`: nama situs, menu tampil/sembunyi, Zoom, jenis, kelompok |
| Beranda | `#/beranda` | `data/beranda.js` (pengumuman, poster, galeri) dan `data/beranda-link-doc.js` (Hub Link DOC) |
| Dokumen PRD MIP | `#/dokumen-prd` | `data/daftar-dokumen-prd.js` |
| Dokumen ENG MIP | `#/dokumen-eng` | `data/daftar-dokumen-eng.js` |
| Dokumen MIP Lainnya | `#/dokumen-lain` | `data/daftar-dokumen-lain.js` |
| ↳ Isi satu dokumen | `#/dokumen/<ID>` | `dokumen-js/<berkas>.js`, `dokumen/pdf/mip-<berkas>.pdf`, `dokumen/png/<berkas>-<slug>.png` |
| Agenda Tim *(nonaktif)* | `#/agenda` | `data/agenda-tim.js` → Google Sheets |
| Roster Cuti *(nonaktif)* | `#/cuti` | `data/roster-cuti.js` → Google Sheets |
| Daftar Tautan | `#/tautan` | `data/tautan.js` |
| Struktur Organisasi MIP (tab per jenis SO, baris versi di bawahnya) | `#/struktur`, `#/struktur/<jenis>/<tahun-bulan>` | `data/struktur-organisasi.js`, `data/struktur/*.js` + PDF di `dokumen/struktur-organisasi/` |
| Daftar Email MIP | `#/email` | `data/daftar-email.js` |

Alamat lama tetap berfungsi: `#/dokumen` diarahkan ke tab Dokumen PRD, `#/d/<ID>` diarahkan ke `#/dokumen/<ID>`, dan `#/kontak` diarahkan ke `#/email`. Menu yang dimatikan di `data/pengaturan.js` diarahkan ke Beranda.

## Struktur berkas

```
index.html                     Kerangka halaman (jarang diubah)
vercel.json                    Header keamanan dan noindex
SITEMAP.md                     Peta situs dan pemeriksaan berkas. OTOMATIS, jangan diedit manual
PANDUAN-UPDATE.md              Cara memperbarui isi situs tanpa bantuan Claude
prompt-konversi-dokumen-pdf-ke-js.md  Prompt untuk mengubah PDF dokumen menjadi berkas isi .js
.github/
  workflows/sitemap.yml        Membuat ulang SITEMAP.md setiap ada commit ke main
  scripts/buat-sitemap.js      Skrip pembuat SITEMAP.md (bisa dijalankan manual: node .github/scripts/buat-sitemap.js)
data/                          ISI SITUS: satu berkas per menu, ini yang rutin diubah
  pengaturan.js                Pengaturan umum situs
  beranda.js                   Pengumuman, poster, galeri
  beranda-link-doc.js          Hub Link DOC di Beranda: link meeting, materi, data DOC
  daftar-dokumen-prd.js        Daftar induk dokumen Produksi (tab Dokumen PRD MIP)
  daftar-dokumen-eng.js        Daftar induk dokumen Engineering (tab Dokumen ENG MIP)
  daftar-dokumen-prd_v0.js     (arsip) versi lama daftar Produksi, tidak dimuat index.html
  dokumen-daftar-induk.js      (arsip) daftar induk gabungan lama, tidak dimuat index.html
  agenda-tim.js                Sumber data Agenda Tim
  roster-cuti.js               Sumber data Roster Cuti
  tautan.js                    Daftar tautan
  struktur-organisasi.js       Judul halaman struktur organisasi dan panduan format bagan
  struktur/                    Satu berkas per bagan (versi SO); cara menambah: PANDUAN-UPDATE.md, Tugas 8
  daftar-email.js              Daftar email
dokumen/                       BERKAS DOKUMEN: dinamai <jenis>-<dept>-<nnn>, mis. sop-prd-001
  pdf/                         PDF asli, dinamai mip-<jenis>-<dept>-<nnn>.pdf (.pdf huruf kecil)
  png/                         Gambar/diagram di dalam isi dokumen (.png), dinamai <berkas>-<slug>.png
  struktur-organisasi/         PDF asli bagan organisasi, dinamai so-<jenis>-<tahun>-<bulan>.pdf (mis. so-site-2026-08.pdf)
dokumen-js/                    Isi lengkap dokumen (.js), satu berkas per dokumen
hublink2026/                   GAMBAR SITUS
  logo.png  favicon.png        Logo Mandiri Coal dan ikon tab
  perusahaan/                  Logo MIP, MKP, RML, MHA (Hub Link DOC)
  kategori/  meeting/          Ikon kartu Hub Link DOC
  beranda/                     Poster dan foto galeri Beranda
sistem/                        MESIN SITUS: dipakai bersama oleh semua departemen
  mesin.js                     Seluruh logika halaman
  tampilan.css                 Seluruh tampilan
index_gabung.html              (arsip) kerangka lama dengan satu tab Dokumen gabungan, tidak dipakai Vercel
index_pisah.html               (arsip) salinan index.html, tidak dipakai Vercel
Mockup/                        Gambar mockup tampilan, tidak dipakai situs
```

**Aturan nama**
- Berkas data diberi nama sesuai menunya, dengan huruf kecil dan garis hubung.
- Berkas dokumen diberi nama `<jenis>-<dept>-<nnn>` dengan huruf kecil. Bagian ini diambil dari nomor dokumen, dan `nnn` adalah 3 digit nomor urut:

  | Nomor dokumen | Berkas isi | PDF asli (awalan `mip-`) |
  |---|---|---|
  | MIP/SOP/PRD/001 (Produksi MIP) | `dokumen-js/sop-prd-001.js` | `dokumen/pdf/mip-sop-prd-001.pdf` |
  | MIP/FRM/PRD/004 (Produksi MIP) | `dokumen-js/frm-prd-004.js` | `dokumen/pdf/mip-frm-prd-004.pdf` |
  | MIP/SOP/ENG/001 (Engineering MIP) | `dokumen-js/sop-eng-001.js` | `dokumen/pdf/mip-sop-eng-001.pdf` |
  | Belum bernomor, judul "Prosedur Tanggap Darurat Banjir" | `dokumen-js/sop-prd-ptd.js` | `dokumen/pdf/mip-sop-prd-ptd.pdf` |

  Untuk nomor yang tidak berpola baku:
  - Kode departemen diambil dari kolom `dept`, atau dari kode situs bila `dept` kosong.
  - Nomor urut diganti 3 huruf singkatan judul. Kata sambung (dan, di, ke, dari, untuk, yang, …) dilewati.

  Nama berkas tertulis di kolom `berkas` pada daftar induk dan juga ditampilkan di halaman dokumen yang isinya belum diunggah.
- Nama unduhan PDF di situs sama dengan nama berkas PDF-nya (mis. `mip-sop-prd-001.pdf`). Situs juga masih mengenali nama tanpa awalan `mip-` dan nama lama huruf besar sebagai cadangan; ekstensi `.PDF` huruf besar hanya dikenali sebagai cadangan terakhir, sebaiknya selalu `.pdf`. Satu dokumen cukup satu PDF: bila ada dua nama untuk dokumen yang sama (mis. `sop-prd-001.pdf` dan `mip-sop-prd-001.pdf`), simpan yang berawalan `mip-` dan hapus yang lain.
- Kunci internal dokumen tetap ID-nya (`MIP-SOP-PRD-001`). ID inilah yang dipakai di alamat `#/dokumen/<ID>`, peta kelompok di `data/pengaturan.js`, dan baris pembuka berkas isi: `(window.MIP_CONTENT=window.MIP_CONTENT||{})["MIP-SOP-PRD-001"]=`.
- Gambar di dalam isi dokumen: `dokumen/png/<berkas>-<slug>.png`, dengan `<slug>` berupa kata kunci isi gambar, misalnya `sop-prd-001-diagram-alir.png`, `sop-prd-004-diagram-alir-2.png`, atau `sop-prd-008-gambar-1-profil-saluran-persegi.png`. Jalur di blok gambar pada berkas isi ditulis relatif terhadap akar situs: `dokumen/png/<nama>.png`.

**Beberapa departemen dalam satu situs:** setiap departemen punya satu berkas `data/daftar-dokumen-<dept>.js` (didaftarkan ke `window.MIP_DAFTAR.<DEPT>`) dan satu tab. Nama tab, alamat, teks halaman, dan pemakaian filter kelompok diatur di `data/pengaturan.js` pada bagian `daftar`. Menambah departemen baru: buat berkas daftarnya, tambah satu `<script>` dan satu tab di `index.html`, lalu isi `daftar` dan `menu` di `pengaturan.js`.

## Pemeriksaan otomatis (SITEMAP.md)

Setiap commit ke `main` memicu GitHub Actions **Perbarui SITEMAP** yang membuat ulang [SITEMAP.md](SITEMAP.md): daftar halaman, jumlah dokumen per tab dan jenis, status isi dan PDF tiap dokumen, pohon berkas, dan bagian **Pemeriksaan otomatis**. Bagian terakhir itu menandai gambar yang jalurnya salah, berkas isi atau PDF yang tidak punya baris di daftar induk, ekstensi `.PDF` huruf besar, dan berkas `data/` yang tidak dimuat `index.html`. Setelah mengunggah dokumen baru, tunggu sekitar 1 menit lalu buka SITEMAP.md untuk memastikan tidak ada temuan baru.

## Menjalankan di komputer sendiri

```
python -m http.server 8000
```

Buka http://localhost:8000/. Jangan membuka `index.html` dengan klik ganda, karena sebagian fitur diblokir peramban.

## Data pribadi dan keamanan

Situs ini memakai `noindex`, sehingga tidak muncul di mesin pencari, **tetapi tidak dilindungi kata sandi**. Siapa pun yang tahu alamatnya dapat membukanya. Daftar email dan roster memuat data pribadi. Mematikan menu hanya menyembunyikan tampilan, sedangkan berkas datanya tetap bisa diambil. Jangan menyimpan kata sandi, token, atau tautan yang memberi akses ubah di repository ini.

## Teknologi

HTML, CSS, dan JavaScript biasa, tanpa framework, dependensi, maupun proses build. Dihosting di Vercel: setiap *push* ke `main` langsung terbit.
