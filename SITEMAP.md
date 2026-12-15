# Sitemap Dokumen Produksi

> Dibuat otomatis oleh `.github/scripts/buat-sitemap.js` setiap ada commit ke `main`. **Jangan diedit manual**, perubahan akan tertimpa. Daftar induk terakhir diperbarui: 2026-12-11.

## Halaman situs

| Halaman | Alamat | Tampil di menu | Berkas data | Folder terkait |
|---|---|---|---|---|
| Beranda | `#/beranda` | ya | `data/beranda.js`<br>`data/beranda-link-doc.js` | `hublink2026/` |
| Dokumen | `#/dokumen` | ya | `data/dokumen-daftar-induk.js` | - |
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
  h1["Dokumen<br/>#35;/dokumen<br/>29 dokumen"]
  d2(["data/dokumen-daftar-induk.js"])
  h1 --> d2
  h2["Isi satu dokumen<br/>#35;/dokumen/[ID]"]
  f1[/"dokumen-js/"/]
  h2 --> f1
  f2[/"dokumen/pdf/"/]
  h2 --> f2
  f3[/"dokumen/png/"/]
  h2 --> f3
  h3["Agenda Tim<br/>#35;/agenda<br/>(disembunyikan)"]
  d3(["data/agenda-tim.js"])
  h3 --> d3
  h4["Roster Cuti<br/>#35;/cuti<br/>(disembunyikan)"]
  d4(["data/roster-cuti.js"])
  h4 --> d4
  h5["Daftar Tautan<br/>#35;/tautan"]
  d5(["data/tautan.js"])
  h5 --> d5
  h6["Struktur Organisasi<br/>#35;/struktur"]
  d6(["data/struktur-organisasi.js"])
  h6 --> d6
  f4[/"dokumen/struktur-organisasi/"/]
  h6 --> f4
  h7["Daftar Email<br/>#35;/email"]
  d7(["data/daftar-email.js"])
  h7 --> d7
  style h3 stroke-dasharray: 5 5
  style h4 stroke-dasharray: 5 5
```

## Dokumen

| Jenis | Jumlah | Isi lengkap | PDF |
|---|---|---|---|
| Standar Operasional Prosedur (SOP) | 8 | 7 | 4 |
| Instruksi Kerja (INK) | 1 | 1 | 1 |
| Standar Parameter (STD) | 3 | 3 | 3 |
| Formulir (FRM) | 17 | 0 | 0 |
| **Total** | **29** | **11** | **8** |

| Nomor | Judul | Rev | Berlaku | Kelompok | Isi | PDF | Alamat |
|---|---|---|---|---|---|---|---|
| MIP/SOP/PRD/001 | Land Clearing | 03 | 2026-05-23 | - | ya | ya | `#/dokumen/MIP-SOP-PRD-001` |
| MIP/SOP/PRD/002 | Penggalian dan Pengangkutan Soil | 02 | 2026-05-14 | - | ya | ya | `#/dokumen/MIP-SOP-PRD-002` |
| MIP/SOP/PRD/003 | Penggalian, Pengangkutan dan Pembuangan Material Overburden | 04 | 2026-05-04 | - | ya | ya | `#/dokumen/MIP-SOP-PRD-003` |
| MIP/SOP/PRD/004 | Coal Getting dan Hauling | 06 | 2026-05-29 | - | ya | ya | `#/dokumen/MIP-SOP-PRD-004` |
| MIP/SOP/PRD/005 | Dewatering | - | - | - | ya | - | `#/dokumen/MIP-SOP-PRD-005` |
| MIP/SOP/PRD/006 | Maintenance Hauling Road | - | - | - | ya | - | `#/dokumen/MIP-SOP-PRD-006` |
| MIP/SOP/PRD/007 | Pembuatan dan Perawatan Jalan Tambang | - | - | - | - | - | `#/dokumen/MIP-SOP-PRD-007` |
| MIP/SOP/PRD/008 | Drainase Tambang | - | - | - | ya | - | `#/dokumen/MIP-SOP-PRD-008` |
| MIP/INK/PRD/001 | Pengoperasian Timbangan | - | - | - | ya | ya | `#/dokumen/MIP-INK-PRD-001` |
| MIP/STD/PRD/001 | (judul belum diisi) | - | - | - | ya | ya | `#/dokumen/MIP-STD-PRD-001` |
| MIP/STD/PRD/002 | Dumping Material PAF dan NAF | - | - | - | ya | ya | `#/dokumen/MIP-STD-PRD-002` |
| MIP/STD/PRD/003 | (judul belum diisi) | - | - | - | ya | ya | `#/dokumen/MIP-STD-PRD-003` |
| MIP/FRM/PRD/001 | Land Clearing | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-001` |
| MIP/FRM/PRD/002 | Pengelolaan Soil | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-002` |
| MIP/FRM/PRD/003 | Penggalian, Pengangkutan, dan Pembuangan Material OB | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-003` |
| MIP/FRM/PRD/004 | Form Condition Monitoring Pompa | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-004` |
| MIP/FRM/PRD/005 | Form Condition Monitoring Pengelasan Pipa HDPE | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-005` |
| MIP/FRM/PRD/006 | (judul belum diisi) | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-006` |
| MIP/FRM/PRD/007 | Form Inventarisasi Pompa, HDPE dan Aksesorisnya | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-007` |
| MIP/FRM/PRD/008 | DOC - Produksi | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-008` |
| MIP/FRM/PRD/009 | DOC - Hauling | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-009` |
| MIP/FRM/PRD/010 | DOC - Mainroad & Pit Services | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-010` |
| MIP/FRM/PRD/011 | DOC - Dewatering | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-011` |
| MIP/FRM/PRD/012 | DOC - MAP | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-012` |
| MIP/FRM/PRD/013 | GMP - Disposal | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-013` |
| MIP/FRM/PRD/014 | GMP - Dewatering | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-014` |
| MIP/FRM/PRD/015 | GMP - Front OB | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-015` |
| MIP/FRM/PRD/016 | GMP - Front Batubara | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-016` |
| MIP/FRM/PRD/017 | GMP - Haul Road | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-017` |

## Pohon berkas

```
mip-dokumen-produksi/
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

- `dokumen-js/sop-prd-005.js` ada, tetapi baris `MIP/SOP/PRD/005` belum memakai `"hasContent":true`.
- `MIP/SOP/PRD/005` punya isi, tetapi PDF `dokumen/pdf/sop-prd-005.pdf` tidak ada.
- `dokumen-js/sop-prd-006.js` ada, tetapi baris `MIP/SOP/PRD/006` belum memakai `"hasContent":true`.
- `MIP/SOP/PRD/006` punya isi, tetapi PDF `dokumen/pdf/sop-prd-006.pdf` tidak ada.
- `dokumen-js/sop-prd-008.js` ada, tetapi baris `MIP/SOP/PRD/008` belum memakai `"hasContent":true`.
- `MIP/SOP/PRD/008` punya isi, tetapi PDF `dokumen/pdf/sop-prd-008.pdf` tidak ada.
- `dokumen-js/ink-prd-001.js` ada, tetapi baris `MIP/INK/PRD/001` belum memakai `"hasContent":true`.
- `dokumen-js/std-prd-001.js` ada, tetapi baris `MIP/STD/PRD/001` belum memakai `"hasContent":true`.
- `dokumen-js/std-prd-002.js` ada, tetapi baris `MIP/STD/PRD/002` belum memakai `"hasContent":true`.
- `dokumen-js/std-prd-003.js` ada, tetapi baris `MIP/STD/PRD/003` belum memakai `"hasContent":true`.
- Berkas isi `dokumen-js/ink-eng-002.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/ink-eng-003.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/ink-eng-004.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/ink-eng-008.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/ink-eng-009.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/ink-eng-010.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-001.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-002.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-003.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-004.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-005.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-006.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-007.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-008.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-009.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-010.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-011.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-012.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-013.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-014.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-015.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-016.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-017.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-018.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/sop-eng-019.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/std-eng-001.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/std-eng-002.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/std-eng-003.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/std-eng-004.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/std-eng-005.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/std-eng-006.js` tidak punya baris di daftar induk.
- Berkas isi `dokumen-js/std-eng-007.js` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-ink-eng-002.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-ink-eng-003.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-ink-eng-004.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-ink-eng-008.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-ink-eng-009.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-ink-eng-010.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-001.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-002.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-003.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-004.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-005.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-006.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-007.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-008.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-009.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-010.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-011.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-012.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-013.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-014.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-015.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-016.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-017.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-018.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-eng-019.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-prd-001.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-prd-005.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-prd-006.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-sop-prd-008.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-std-eng-001.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-std-eng-002.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-std-eng-003.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-std-eng-004.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-std-eng-005.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-std-eng-006.pdf` tidak punya baris di daftar induk.
- PDF `dokumen/pdf/mip-std-eng-007.pdf` tidak punya baris di daftar induk.
- Gambar `dokumen/png/ink-eng-002-diagram-alir.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/ink-eng-003-mesin-penyambung-pipa.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-002-diagram-alir.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-003-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-004-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-005-diagram-alir.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-006-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-007-diagram-alir.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-008-diagram-alir.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-009-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-009-gambar-2.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-010-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-010-gambar-2.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-011-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-012-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-2.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-3.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-4.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-5.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-6.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-7.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-8.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-013-gambar-9.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-014-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-015-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-016-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-016-gambar-2.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-016-gambar-3.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-016-gambar-4.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-016-gambar-5.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-016-gambar-6.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-017-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-018-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-018-gambar-2.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-018-gambar-3.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-018-gambar-4.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/sop-eng-019-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/std-eng-003-gambar-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/std-eng-003-gambar-2.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/std-eng-004-daftar-pita.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/std-eng-006-foto-1.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/std-eng-006-foto-2.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/std-eng-006-foto-3.png` tidak punya baris di daftar induk.
- Gambar `dokumen/png/std-eng-007-bagan-alir.png` tidak punya baris di daftar induk.
