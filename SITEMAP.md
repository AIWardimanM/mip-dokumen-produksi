# Sitemap Dokumen Produksi

> Dibuat otomatis oleh `.github/scripts/buat-sitemap.js` setiap ada commit ke `main`. **Jangan diedit manual**, perubahan akan tertimpa. Daftar induk terakhir diperbarui: 2026-12-15.

## Halaman situs

| Halaman | Alamat | Tampil di menu | Berkas data | Folder terkait |
|---|---|---|---|---|
| Beranda | `#/beranda` | ya | `data/beranda.js`<br>`data/beranda-link-doc.js` | `hublink2026/` |
| Dokumen Produksi | `#/dokumen-prd` | ya | `data/daftar-dokumen-prd.js` | - |
| Dokumen Engineering | `#/dokumen-eng` | ya | `data/daftar-dokumen-eng.js` | - |
| Isi satu dokumen | `#/dokumen/[ID]` | ya | - | `dokumen-js/`<br>`dokumen/pdf/`<br>`dokumen/png/` |
| Agenda Tim | `#/agenda` | disembunyikan | `data/agenda-tim.js` | - |
| Roster Cuti | `#/cuti` | disembunyikan | `data/roster-cuti.js` | - |
| Daftar Tautan | `#/tautan` | ya | `data/tautan.js` | - |
| Struktur Organisasi | `#/struktur` | ya | `data/struktur-organisasi.js` | `dokumen/struktur-organisasi/` |
| Daftar Email | `#/email` | ya | `data/daftar-email.js` | - |

```mermaid
flowchart LR
  h0["Beranda<br/>#35;/beranda"]
  d0(["data/beranda.js"])
  h0 --> d0
  d1(["data/beranda-link-doc.js"])
  h0 --> d1
  f0[/"hublink2026/"/]
  h0 --> f0
  h1["Dokumen Produksi<br/>#35;/dokumen-prd<br/>29 dokumen"]
  d2(["data/daftar-dokumen-prd.js"])
  h1 --> d2
  h2["Dokumen Engineering<br/>#35;/dokumen-eng<br/>33 dokumen"]
  d3(["data/daftar-dokumen-eng.js"])
  h2 --> d3
  h3["Isi satu dokumen<br/>#35;/dokumen/[ID]"]
  f1[/"dokumen-js/"/]
  h3 --> f1
  f2[/"dokumen/pdf/"/]
  h3 --> f2
  f3[/"dokumen/png/"/]
  h3 --> f3
  h4["Agenda Tim<br/>#35;/agenda<br/>(disembunyikan)"]
  d4(["data/agenda-tim.js"])
  h4 --> d4
  h5["Roster Cuti<br/>#35;/cuti<br/>(disembunyikan)"]
  d5(["data/roster-cuti.js"])
  h5 --> d5
  h6["Daftar Tautan<br/>#35;/tautan"]
  d6(["data/tautan.js"])
  h6 --> d6
  h7["Struktur Organisasi<br/>#35;/struktur"]
  d7(["data/struktur-organisasi.js"])
  h7 --> d7
  f4[/"dokumen/struktur-organisasi/"/]
  h7 --> f4
  h8["Daftar Email<br/>#35;/email"]
  d8(["data/daftar-email.js"])
  h8 --> d8
  style h4 stroke-dasharray: 5 5
  style h5 stroke-dasharray: 5 5
```

## Dokumen

| Jenis | Jumlah | Isi lengkap | PDF |
|---|---|---|---|
| Standar Operasional Prosedur (SOP) | 27 | 26 | 26 |
| Instruksi Kerja (INK) | 8 | 7 | 7 |
| Standar Parameter (STD) | 10 | 10 | 10 |
| Formulir (FRM) | 17 | 0 | 0 |
| **Total** | **62** | **43** | **43** |

| Nomor | Judul | Rev | Berlaku | Kelompok | Isi | PDF | Alamat |
|---|---|---|---|---|---|---|---|
| MIP/SOP/ENG/001 | Pengoperasian Pesawat Drone Jenis Fixed Wings Model Wingtra V-Tol | 00 | 2022-12-06 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-001` |
| MIP/SOP/ENG/002 | Perencanaan Tambang Jangka Pendek | 02 | 2024-02-24 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-002` |
| MIP/SOP/ENG/003 | Pengukuran Jarak Angkut | 01 | 2024-03-27 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-003` |
| MIP/SOP/ENG/004 | Pengukuran Kemajuan Tambang dan Perhitungan Volume | 04 | 2024-03-27 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-004` |
| MIP/SOP/ENG/005 | Pengawasan Sekuen Penambangan | 01 | 2022-06-19 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-005` |
| MIP/SOP/ENG/006 | Perencanaan Reklamasi dan Biaya Reklamasi | 00 | 2023-08-28 | Reklamasi | ya | ya | `#/dokumen/MIP-SOP-ENG-006` |
| MIP/SOP/ENG/007 | Perencanaan Tambang Jangka Panjang | 00 | 2024-02-24 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-007` |
| MIP/SOP/ENG/008 | Optimisasi Penambangan | 00 | 2024-02-24 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-008` |
| MIP/SOP/ENG/009 | Perawatan Jalan Hauling | 00 | 2024-10-07 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-009` |
| MIP/SOP/ENG/010 | Pembuatan dan Perawatan Jalan Tambang | 00 | 2024-10-07 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-010` |
| MIP/SOP/ENG/011 | Pekerjaan Open Channel | 00 | 2025-01-11 | Penyaliran | ya | ya | `#/dokumen/MIP-SOP-ENG-011` |
| MIP/SOP/ENG/012 | Pembukaan Kembali Area Reklamasi | 00 | 2025-03-28 | Reklamasi | ya | ya | `#/dokumen/MIP-SOP-ENG-012` |
| MIP/SOP/ENG/013 | Sistem Penyaliran Tambang | 00 | 2025-06-20 | Penyaliran | ya | ya | `#/dokumen/MIP-SOP-ENG-013` |
| MIP/SOP/ENG/014 | Pengelolaan Lumpur Tambang | 00 | 2025-06-20 | Penyaliran | ya | ya | `#/dokumen/MIP-SOP-ENG-014` |
| MIP/SOP/ENG/015 | Pengukuran dan Perhitungan Volume Lumpur | 00 | 2025-06-27 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-015` |
| MIP/SOP/ENG/016 | Persimpangan Jalan Tambang | 00 | 2025-09-06 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-016` |
| MIP/SOP/ENG/017 | Perbaikan dan Perawatan Jalan Menggunakan Motor Grader | 00 | 2026-03-05 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-017` |
| MIP/SOP/ENG/018 | Pemetaan Menggunakan Teknologi UAV untuk Evaluasi Kegiatan Penambangan | 00 | 2026-05-17 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-018` |
| MIP/SOP/ENG/019 | Pembuatan Jalan Khusus Truck Batubara | 00 | 2026-06-30 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-019` |
| MIP/SOP/PRD/001 | Land Clearing | 03 | 2026-05-23 | Land Clearing dan Soil | ya | ya | `#/dokumen/MIP-SOP-PRD-001` |
| MIP/SOP/PRD/002 | Penggalian dan Pengangkutan Soil | 02 | 2026-05-14 | Land Clearing dan Soil | ya | ya | `#/dokumen/MIP-SOP-PRD-002` |
| MIP/SOP/PRD/003 | Penggalian, Pengangkutan dan Pembuangan Material Overburden | 04 | 2026-05-04 | Overburden dan Disposal | ya | ya | `#/dokumen/MIP-SOP-PRD-003` |
| MIP/SOP/PRD/004 | Coal Getting dan Hauling | 06 | 2026-05-29 | Batubara | ya | ya | `#/dokumen/MIP-SOP-PRD-004` |
| MIP/SOP/PRD/005 | Dewatering | 03 | 2026-05-04 | Dewatering dan Drainase | ya | ya | `#/dokumen/MIP-SOP-PRD-005` |
| MIP/SOP/PRD/006 | Penimbangan dan Input Data Truck Scale dengan Syscoal | 00 | 2025-09-22 | Batubara | ya | ya | `#/dokumen/MIP-SOP-PRD-006` |
| MIP/SOP/PRD/007 | Pembuatan dan Perawatan Jalan Tambang | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-SOP-PRD-007` |
| MIP/SOP/PRD/008 | Drainase Tambang | 00 | 2023-06-20 | Dewatering dan Drainase | ya | ya | `#/dokumen/MIP-SOP-PRD-008` |
| MIP/INK/ENG/001 | Instruksi Kerja Estimasi Cadangan Dengan Menggunakan MineScape Versi 2021 | 00 | 2024-03-20 | Perencanaan | - | - | `#/dokumen/MIP-INK-ENG-001` |
| MIP/INK/ENG/002 | Penggunaan Aplikasi Avenza Sebagai Metode Pengukuran Jarak Hauling | 00 | 2024-03-27 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-002` |
| MIP/INK/ENG/003 | Penyambungan Pipa HDPE | 00 | 2024-11-26 | Penyaliran | ya | ya | `#/dokumen/MIP-INK-ENG-003` |
| MIP/INK/ENG/004 | Pemasangan Gorong-gorong | 00 | 2025-09-25 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-INK-ENG-004` |
| MIP/INK/ENG/008 | Pengukuran Kemajuan Tambang dan CPP | 02 | 2022-12-06 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-008` |
| MIP/INK/ENG/009 | Pemetaan Kemajuan Tambang Dengan Teknologi Pesawat Drone | 00 | 2019-10-21 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-009` |
| MIP/INK/ENG/010 | Monitoring dan Perawatan Patok Tapal Batas | 01 | 2022-12-06 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-010` |
| MIP/INK/PRD/001 | Pemeriksaan dan Pemeliharaan Harian Timbangan | 02 | 2026-03-09 | Batubara | ya | ya | `#/dokumen/MIP-INK-PRD-001` |
| MIP/STD/ENG/001 | Rencana Desain Tambang | 01 | 2026-06-25 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-001` |
| MIP/STD/ENG/002 | Kriteria Kelengkapan Perencanaan dan Desain | 03 | 2026-06-25 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-002` |
| MIP/STD/ENG/003 | Petunjuk Teknis Pelaksanaan Aspek Konservasi Batubara | 02 | 2025-12-03 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-003` |
| MIP/STD/ENG/004 | Daftar Warna Pita Survey | 00 | 2023-10-01 | Pengukuran | ya | ya | `#/dokumen/MIP-STD-ENG-004` |
| MIP/STD/ENG/005 | Kriteria Pengajuan Perubahan Desain Tambang | 01 | 2026-06-25 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-005` |
| MIP/STD/ENG/006 | Berita Acara Finalisasi Penambangan Batubara | 00 | 2024-07-19 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-006` |
| MIP/STD/ENG/007 | Sump Operasional Bersama | 00 | 2025-11-08 | Penyaliran | ya | ya | `#/dokumen/MIP-STD-ENG-007` |
| MIP/STD/PRD/001 | Pembagian Unit Dump Truck Hauling Batubara | 00 | 2025-07-20 | Batubara | ya | ya | `#/dokumen/MIP-STD-PRD-001` |
| MIP/STD/PRD/002 | Dumping Material PAF dan NAF | 00 | 2022-06-18 | Overburden dan Disposal | ya | ya | `#/dokumen/MIP-STD-PRD-002` |
| MIP/STD/PRD/003 | Disposal Operasional Bersama | 00 | 2024-03-27 | Overburden dan Disposal | ya | ya | `#/dokumen/MIP-STD-PRD-003` |
| MIP/FRM/PRD/001 | Land Clearing | - | - | Land Clearing dan Soil | - | - | `#/dokumen/MIP-FRM-PRD-001` |
| MIP/FRM/PRD/002 | Pengelolaan Soil | - | - | Land Clearing dan Soil | - | - | `#/dokumen/MIP-FRM-PRD-002` |
| MIP/FRM/PRD/003 | Penggalian, Pengangkutan, dan Pembuangan Material OB | - | - | Overburden dan Disposal | - | - | `#/dokumen/MIP-FRM-PRD-003` |
| MIP/FRM/PRD/004 | Form Condition Monitoring Pompa | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-004` |
| MIP/FRM/PRD/005 | Form Condition Monitoring Pengelasan Pipa HDPE | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-005` |
| MIP/FRM/PRD/006 | (judul belum diisi) | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-006` |
| MIP/FRM/PRD/007 | Form Inventarisasi Pompa, HDPE dan Aksesorisnya | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-007` |
| MIP/FRM/PRD/008 | DOC - Produksi | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-008` |
| MIP/FRM/PRD/009 | DOC - Hauling | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-FRM-PRD-009` |
| MIP/FRM/PRD/010 | DOC - Mainroad & Pit Services | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-FRM-PRD-010` |
| MIP/FRM/PRD/011 | DOC - Dewatering | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-011` |
| MIP/FRM/PRD/012 | DOC - MAP | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-012` |
| MIP/FRM/PRD/013 | GMP - Disposal | - | - | Overburden dan Disposal | - | - | `#/dokumen/MIP-FRM-PRD-013` |
| MIP/FRM/PRD/014 | GMP - Dewatering | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-014` |
| MIP/FRM/PRD/015 | GMP - Front OB | - | - | Overburden dan Disposal | - | - | `#/dokumen/MIP-FRM-PRD-015` |
| MIP/FRM/PRD/016 | GMP - Front Batubara | - | - | Batubara | - | - | `#/dokumen/MIP-FRM-PRD-016` |
| MIP/FRM/PRD/017 | GMP - Haul Road | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-FRM-PRD-017` |

## Pohon berkas

```
repo/
├─ data/
│  ├─ agenda-tim.js
│  ├─ beranda-link-doc.js
│  ├─ beranda.js
│  ├─ daftar-dokumen-eng.js
│  ├─ daftar-dokumen-prd_v0.js
│  ├─ daftar-dokumen-prd.js
│  ├─ daftar-email.js
│  ├─ dokumen-daftar-induk.js
│  ├─ pengaturan.js
│  ├─ roster-cuti.js
│  ├─ struktur-organisasi.js
│  └─ tautan.js
├─ dokumen/
│  ├─ pdf/
│  │  ├─ ink-prd-001.pdf
│  │  ├─ mip-ink-eng-002.pdf
│  │  ├─ mip-ink-eng-003.pdf
│  │  ├─ mip-ink-eng-004.pdf
│  │  ├─ mip-ink-eng-008.pdf
│  │  ├─ mip-ink-eng-009.pdf
│  │  ├─ mip-ink-eng-010.pdf
│  │  ├─ mip-sop-eng-001.pdf
│  │  └─ … dan 40 berkas lagi
│  ├─ png/
│  │  ├─ ink-eng-002-diagram-alir.png
│  │  ├─ ink-eng-003-mesin-penyambung-pipa.png
│  │  ├─ sop-eng-002-diagram-alir.png
│  │  ├─ sop-eng-003-gambar-1.png
│  │  ├─ sop-eng-004-gambar-1.png
│  │  ├─ sop-eng-005-diagram-alir.png
│  │  ├─ sop-eng-006-gambar-1.png
│  │  ├─ sop-eng-007-diagram-alir.png
│  │  └─ … dan 52 berkas lagi
│  └─ struktur-organisasi/
│     └─ struktur-mip-site-dan-kantor-pusat.pdf
├─ dokumen-js/
│  ├─ ink-eng-002.js
│  ├─ ink-eng-003.js
│  ├─ ink-eng-004.js
│  ├─ ink-eng-008.js
│  ├─ ink-eng-009.js
│  ├─ ink-eng-010.js
│  ├─ ink-prd-001.js
│  ├─ sop-eng-001.js
│  └─ … dan 35 berkas lagi
├─ hublink2026/
│  ├─ kategori/
│  │  ├─ dewatering.webp
│  │  ├─ disposal.webp
│  │  ├─ front-staging-pit.webp
│  │  ├─ geotek.webp
│  │  ├─ overcut.webp
│  │  ├─ overstrip.webp
│  │  ├─ pit-service.webp
│  │  ├─ reklamasi.webp
│  │  └─ sop-std.webp
│  ├─ meeting/
│  │  ├─ google-meet.svg
│  │  └─ zoom.svg
│  ├─ perusahaan/
│  │  ├─ mha.webp
│  │  ├─ mip.webp
│  │  ├─ mkp.webp
│  │  └─ rml.webp
│  ├─ favicon.png
│  └─ logo.png
├─ Mockup/
│  └─ mockup_261211_1_beranda-full.png
├─ sistem/
│  ├─ mesin.js
│  └─ tampilan.css
├─ index_gabung.html
├─ index_pisah.html
├─ index.html
├─ PANDUAN-UPDATE.md
├─ prompt-konversi-dokumen-pdf-ke-js.md
├─ README.md
└─ vercel.json
```

## Pemeriksaan otomatis

Tidak ada masalah ditemukan: semua rujukan berkas dan gambar lengkap.
