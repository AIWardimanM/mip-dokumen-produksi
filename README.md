# Dokumen Produksi MIP

Situs internal Departemen Produksi PT Mandiri Intiperkasa. Isinya daftar induk dan isi dokumen SOP, INK, Standar Parameter, dan Formulir, ditambah tautan kerja, struktur organisasi, dan daftar email.

- Repository: https://github.com/AIWardimanM/mip-dokumen-produksi
- Situs saudara: Dokumen Engineering, https://dokumen-eng-mip.vercel.app/
- Cara memperbarui isi: lihat [PANDUAN-UPDATE.md](PANDUAN-UPDATE.md)

> **Penting.** Salinan dokumen di situs ini hanya untuk referensi. Dokumen yang diakses, disimpan, atau diarsipkan di luar bitrix.mandiricoal.co.id berstatus *Dokumen Tidak Terkendali*. Rujuk Bitrix untuk versi terkendali.

## Peta situs

Satu menu = satu alamat = satu berkas data. Nama berkas di `data/` sama dengan nama menunya.

| Menu | Alamat | Berkas yang diubah |
|---|---|---|
| (semua halaman) | | `data/pengaturan.js`: nama situs, menu tampil/sembunyi, Zoom, jenis, kelompok |
| Beranda | `#/beranda` | `data/beranda.js` (pengumuman, poster, galeri) dan `data/beranda-link-doc.js` (Hub Link DOC) |
| Dokumen PRD MIP | `#/dokumen` | `data/dokumen-daftar-induk.js` |
| ↳ Isi satu dokumen | `#/dokumen/<ID>` | `dokumen/isi/<ID>.js`, `dokumen/pdf/<ID>.pdf`, `dokumen/gambar/` |
| Agenda Tim *(nonaktif)* | `#/agenda` | `data/agenda-tim.js` → Google Sheets |
| Roster Cuti *(nonaktif)* | `#/cuti` | `data/roster-cuti.js` → Google Sheets |
| Daftar Tautan | `#/tautan` | `data/tautan.js` |
| Struktur Organisasi MIP | `#/struktur` | `data/struktur-organisasi.js` + PDF di `dokumen/struktur-organisasi/` |
| Daftar Email MIP | `#/email` | `data/daftar-email.js` |

Alamat lama tetap berfungsi: `#/d/<ID>` diarahkan ke `#/dokumen/<ID>`, dan `#/kontak` diarahkan ke `#/email`. Menu yang dimatikan di `data/pengaturan.js` diarahkan ke Beranda.

## Struktur berkas

```
index.html                     Kerangka halaman (jarang diubah)
vercel.json                    Header keamanan dan noindex
data/                          ISI SITUS: satu berkas per menu, ini yang rutin diubah
  pengaturan.js                Pengaturan umum situs
  beranda.js                   Pengumuman, poster, galeri
  beranda-link-doc.js          Hub Link DOC di Beranda: link meeting, materi, data DOC
  dokumen-daftar-induk.js      Daftar induk dokumen
  agenda-tim.js                Sumber data Agenda Tim
  roster-cuti.js               Sumber data Roster Cuti
  tautan.js                    Daftar tautan
  struktur-organisasi.js       Bagan struktur organisasi
  daftar-email.js              Daftar email
dokumen/                       BERKAS DOKUMEN: dinamai sesuai ID, mis. MIP-SOP-PRD-001
  isi/                         Isi lengkap dokumen (.js)
  pdf/                         PDF asli (.pdf huruf kecil)
  gambar/                      Gambar/diagram di dalam isi dokumen
  struktur-organisasi/         PDF asli bagan organisasi
gambar/                        GAMBAR SITUS
  logo.png  favicon.png        Logo Mandiri Coal dan ikon tab
  perusahaan/                  Logo MIP, MKP, RML, MHA (Hub Link DOC)
  kategori/  meeting/          Ikon kartu Hub Link DOC
  beranda/                     Poster dan foto galeri Beranda
sistem/                        MESIN SITUS: sama persis di repo Engineering dan Produksi
  mesin.js                     Seluruh logika halaman
  tampilan.css                 Seluruh tampilan
```

**Aturan nama**
- Berkas data diberi nama sesuai menunya, dengan huruf kecil dan garis hubung.
- Berkas dokumen diberi nama sesuai ID dokumen, yaitu nomor dengan garis hubung (`MIP/SOP/PRD/001` → `MIP-SOP-PRD-001`). Situs mencarinya otomatis dengan nama itu.
- Gambar di dalam isi dokumen: `dokumen/gambar/<ID>-<nomor>.png`, misalnya `MIP-SOP-PRD-001-01.png`.

**Menyamakan dengan situs Engineering:** isi folder `sistem/` tidak memuat teks khas departemen. Perbaikan tampilan cukup disalin antar-repo. Yang berbeda hanya `data/`, `dokumen/`, dan `gambar/`.

## Menjalankan di komputer sendiri

```
python -m http.server 8000
```

Buka http://localhost:8000/. Jangan membuka `index.html` dengan klik ganda, karena sebagian fitur diblokir peramban.

## Data pribadi dan keamanan

Situs ini memakai `noindex`, sehingga tidak muncul di mesin pencari, **tetapi tidak dilindungi kata sandi**. Siapa pun yang tahu alamatnya dapat membukanya. Daftar email dan roster memuat data pribadi. Mematikan menu hanya menyembunyikan tampilan, sedangkan berkas datanya tetap bisa diambil. Jangan menyimpan kata sandi, token, atau tautan yang memberi akses ubah di repository ini.

## Teknologi

HTML, CSS, dan JavaScript biasa, tanpa framework, dependensi, maupun proses build. Dihosting di Vercel: setiap *push* ke `main` langsung terbit.
