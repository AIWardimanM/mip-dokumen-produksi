/* DAFTAR INDUK DOKUMEN PRODUKSI (PRD): tab "Dokumen PRD MIP", alamat #/dokumen-prd
   Satu baris {...} = satu dokumen. Arti kolom ada di PANDUAN-UPDATE.md.

   no        : nomor dokumen, mis. "MIP/SOP/PRD/001"
   id        : nomor dengan garis hubung, "MIP-SOP-PRD-001". Dipakai sebagai kunci (tautan #/dokumen/<id>,
               peta kelompok di pengaturan.js, field parent di berkas isi). Boleh dikosongkan: dibuat otomatis dari "no".
   berkas    : nama berkas dokumen, "<jenis>-<dept>-<nnn>" huruf kecil:
                 MIP/SOP/ENG/001 -> sop-eng-001  (Dokumen Engineering MIP)
                 MIP/SOP/PRD/001 -> sop-prd-001  (Dokumen Produksi MIP)
               Isi lengkap = dokumen-js/<berkas>.js, PDF asli = dokumen/pdf/mip-<berkas>.pdf
               (contoh: mip-sop-prd-001.pdf; nama unduhan di situs sama dengan nama berkas ini).
               Boleh dikosongkan: dibuat otomatis dari "no". Untuk nomor yang tidak berpola baku,
               nomor urut diganti 3 huruf singkatan judul (mis. "Prosedur Tanggap Darurat" -> sop-prd-ptd).
   jenis     : SOP, INK, STD, FRM (atau JSA)
   dept      : kode departemen (ENG, PRD, ...). Nama lengkapnya diatur di pengaturan.js -> departemen.
   seksi     : kode seksi (boleh "")
   efektif   : tanggal berlaku "TAHUN-BULAN-TANGGAL" atau null
   rev       : nomor revisi, mis. "00", atau null
   link      : tautan sumber (Bitrix/Drive) atau null
   kelompok  : (opsional) kelompok alur kegiatan; bila kosong diambil dari pengaturan.js
   hasContent: true bila berkas isi dokumen-js/<berkas>.js sudah diunggah */
(window.MIP_DAFTAR=window.MIP_DAFTAR||{}).PRD={"updated":"2026-12-11","folder":null,"docs":[
{"no":"MIP/SOP/PRD/001","id":"MIP-SOP-PRD-001","berkas":"sop-prd-001","jenis":"SOP","dept":"PRD","judul":"Land Clearing","seksi":"","efektif":"2026-05-23","rev":"03","link":null,"hasContent":true,"pages":8,"tglDok":"2026-05-16"},
{"no":"MIP/SOP/PRD/002","id":"MIP-SOP-PRD-002","berkas":"sop-prd-002","jenis":"SOP","dept":"PRD","judul":"Penggalian dan Pengangkutan Soil","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/SOP/PRD/003","id":"MIP-SOP-PRD-003","berkas":"sop-prd-003","jenis":"SOP","dept":"PRD","judul":"Penggalian, Pengangkutan, dan Pembuangan Material Overburden","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/SOP/PRD/004","id":"MIP-SOP-PRD-004","berkas":"sop-prd-004","jenis":"SOP","dept":"PRD","judul":"Coal Getting dan Hauling","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/SOP/PRD/005","id":"MIP-SOP-PRD-005","berkas":"sop-prd-005","jenis":"SOP","dept":"PRD","judul":"Dewatering","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/SOP/PRD/006","id":"MIP-SOP-PRD-006","berkas":"sop-prd-006","jenis":"SOP","dept":"PRD","judul":"Maintenance Hauling Road","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/SOP/PRD/007","id":"MIP-SOP-PRD-007","berkas":"sop-prd-007","jenis":"SOP","dept":"PRD","judul":"Pembuatan dan Perawatan Jalan Tambang","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/SOP/PRD/008","id":"MIP-SOP-PRD-008","berkas":"sop-prd-008","jenis":"SOP","dept":"PRD","judul":"Drainase Tambang","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/INK/PRD/001","id":"MIP-INK-PRD-001","berkas":"ink-prd-001","jenis":"INK","dept":"PRD","judul":"Pengoperasian Timbangan","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/STD/PRD/001","id":"MIP-STD-PRD-001","berkas":"std-prd-001","jenis":"STD","dept":"PRD","judul":"(judul belum diisi)","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/STD/PRD/002","id":"MIP-STD-PRD-002","berkas":"std-prd-002","jenis":"STD","dept":"PRD","judul":"Dumping Material PAF dan NAF","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/STD/PRD/003","id":"MIP-STD-PRD-003","berkas":"std-prd-003","jenis":"STD","dept":"PRD","judul":"(judul belum diisi)","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/001","id":"MIP-FRM-PRD-001","berkas":"frm-prd-001","jenis":"FRM","dept":"PRD","judul":"Land Clearing","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/002","id":"MIP-FRM-PRD-002","berkas":"frm-prd-002","jenis":"FRM","dept":"PRD","judul":"Pengelolaan Soil","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/003","id":"MIP-FRM-PRD-003","berkas":"frm-prd-003","jenis":"FRM","dept":"PRD","judul":"Penggalian, Pengangkutan, dan Pembuangan Material OB","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/004","id":"MIP-FRM-PRD-004","berkas":"frm-prd-004","jenis":"FRM","dept":"PRD","judul":"Form Condition Monitoring Pompa","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/005","id":"MIP-FRM-PRD-005","berkas":"frm-prd-005","jenis":"FRM","dept":"PRD","judul":"Form Condition Monitoring Pengelasan Pipa HDPE","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/006","id":"MIP-FRM-PRD-006","berkas":"frm-prd-006","jenis":"FRM","dept":"PRD","judul":"(judul belum diisi)","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/007","id":"MIP-FRM-PRD-007","berkas":"frm-prd-007","jenis":"FRM","dept":"PRD","judul":"Form Inventarisasi Pompa, HDPE dan Aksesorisnya","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/008","id":"MIP-FRM-PRD-008","berkas":"frm-prd-008","jenis":"FRM","dept":"PRD","judul":"DOC - Produksi","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/009","id":"MIP-FRM-PRD-009","berkas":"frm-prd-009","jenis":"FRM","dept":"PRD","judul":"DOC - Hauling","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/010","id":"MIP-FRM-PRD-010","berkas":"frm-prd-010","jenis":"FRM","dept":"PRD","judul":"DOC - Mainroad & Pit Services","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/011","id":"MIP-FRM-PRD-011","berkas":"frm-prd-011","jenis":"FRM","dept":"PRD","judul":"DOC - Dewatering","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/012","id":"MIP-FRM-PRD-012","berkas":"frm-prd-012","jenis":"FRM","dept":"PRD","judul":"DOC - MAP","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/013","id":"MIP-FRM-PRD-013","berkas":"frm-prd-013","jenis":"FRM","dept":"PRD","judul":"GMP - Disposal","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/014","id":"MIP-FRM-PRD-014","berkas":"frm-prd-014","jenis":"FRM","dept":"PRD","judul":"GMP - Dewatering","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/015","id":"MIP-FRM-PRD-015","berkas":"frm-prd-015","jenis":"FRM","dept":"PRD","judul":"GMP - Front OB","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/016","id":"MIP-FRM-PRD-016","berkas":"frm-prd-016","jenis":"FRM","dept":"PRD","judul":"GMP - Front Batubara","seksi":"","efektif":null,"rev":null,"link":null},
{"no":"MIP/FRM/PRD/017","id":"MIP-FRM-PRD-017","berkas":"frm-prd-017","jenis":"FRM","dept":"PRD","judul":"GMP - Haul Road","seksi":"","efektif":null,"rev":null,"link":null}
]};
