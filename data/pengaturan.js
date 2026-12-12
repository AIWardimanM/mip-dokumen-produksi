/* PENGATURAN SITUS (data/pengaturan.js) — semua teks dan pilihan khas departemen diatur di sini.
   sistem/mesin.js dan sistem/tampilan.css dipakai bersama oleh semua departemen.

   dept        : nama departemen, dipakai di judul halaman dan teks.
   kode        : kode departemen pada nomor dokumen (MIP/SOP/PRD/001 -> "PRD").
   menu        : true = halaman tampil di menu, false = disembunyikan (alamatnya diarahkan ke Beranda).
                 Tab daftar dokumen tiap departemen memakai kunci "dokumen-prd", "dokumen-eng", dst.
                 Catatan: menyembunyikan hanya mengubah tampilan, berkas datanya tetap bisa dibuka.
   daftar      : satu tab Dokumen per departemen. Urutan tab, nama tab, alamat (#/dokumen-prd), teks halaman,
                 dan apakah filter "kelompok alur kegiatan" dipakai. Datanya ada di data/daftar-dokumen-<dept>.js.
   zoom        : tautan rapat di kanan atas. Kosongkan [] bila tidak perlu.
   jenis       : jenis dokumen, urutan tampil, dan warnanya.
   kelompok    : pengelompokan dokumen menurut alur kegiatan (filter berwarna di atas daftar dokumen).
                 Dokumen dimasukkan ke kelompok lewat "peta" di bawah, atau dengan mengisi field
                 "kelompok" langsung pada baris dokumen di data/daftar-dokumen-prd.js.
                 Filter kelompok hanya tampil di tab yang mengaktifkannya (daftar -> kelompok:true).
                 Ikon: isi SVG 24x24 (garis), boleh dibiarkan seperti contoh. */
window.MIP_SITUS={
  dept:"Produksi",
  kode:"PRD",
  perusahaan:"PT Mandiri Intiperkasa",
  namaSitus:"Dokumen Produksi",

  /* nama departemen menurut kode pada nomor dokumen (MIP/SOP/<KODE>/001).
     Kode ini juga menjadi bagian nama berkas: sop-eng-001.js, sop-prd-001.js. */
  departemen:{
    ENG:"Engineering MIP",
    PRD:"Produksi MIP"
  },

    menu:{
    beranda:true,
    "dokumen-prd":true,
    "dokumen-eng":true,
    agenda:false,     /* aktifkan setelah data/agenda-tim.js diarahkan ke spreadsheet tim Produksi */
    cuti:false,       /* aktifkan setelah data/roster-cuti.js diarahkan ke roster tim Produksi */
    tautan:true,
    struktur:true,
    email:true
  },

  zoom:[
    {nama:"DOC Selasa sd. Minggu", url:"https://us06web.zoom.us/j/89572906444?pwd=Zjkq8L7PfS8JYvo5nIai6w0vfDfZYm.1"},
    {nama:"DOC Senin",             url:"https://us06web.zoom.us/j/84530605800?pwd=yeJNLfxbYQubx1ZbHEtObcrgI8qA8n.1"},
    {nama:"Meeting BOD",           url:"https://us02web.zoom.us/j/89564881040?pwd=N3aMroX1dLE4VjIcaaud54eYCGxEb8.1"}
  ],

  jenis:{
    urutan:["SOP","INK","STD","FRM"],
    SOP:{nama:"Standar Operasional Prosedur", warna:"#27348B", aksen:"#E8A317", latar:"#EEF0FA"},
    INK:{nama:"Instruksi Kerja",              warna:"#5F6778", aksen:"#C8702A", latar:"#F1F2F5"},
    STD:{nama:"Standar Parameter",            warna:"#0E7C66", aksen:"#4FB98A", latar:"#E8F5F0"},
    FRM:{nama:"Formulir",                     warna:"#7A3E9D", aksen:"#C08AE0", latar:"#F4EEF8"},
    JSA:{nama:"Job Safety Analysis",          warna:"#B45309", aksen:"#E30613", latar:"#FDF1E6"}
  },

  kelompok:{
    judul:"Alur kegiatan produksi",
    petunjuk:"Pilih satu kelompok untuk menyaring dokumen",
    daftar:[
      {k:"lahan", n:"Land Clearing dan Soil", s:"Pembukaan lahan",     c:"#2E8B3E", i:'<path d="M12 21v-8M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5zM12 15c0-3.2 2.4-5.5 6.5-5.5 0 3.5-2.6 5.5-6.5 5.5z"/>'},
      {k:"ob",    n:"Overburden dan Disposal",s:"Gali, angkut, buang",c:"#B45309", i:'<path d="M3 19h18M5 19l5-9 3 4 2-3 4 8"/>'},
      {k:"coal",  n:"Batubara",               s:"Coal getting, timbangan",c:"#1B2566", i:'<path d="M5 15l3-6h8l3 6zM4 15h16v4H4z"/>'},
      {k:"jalan", n:"Jalan dan Hauling",      s:"Jalan tambang",       c:"#D98200", i:'<path d="M8 21L10.5 3M16 21L13.5 3M12 5.5v2.5M12 11v3M12 17v3"/>'},
      {k:"air",   n:"Dewatering dan Drainase",s:"Air tambang",         c:"#2B7BD6", i:'<path d="M12 3C9 7.5 5.5 11 5.5 15a6.5 6.5 0 0013 0C18.5 11 15 7.5 12 3z"/>'}
    ],
    peta:{
      "MIP-SOP-PRD-001":"lahan","MIP-SOP-PRD-002":"lahan","MIP-FRM-PRD-001":"lahan","MIP-FRM-PRD-002":"lahan",
      "MIP-SOP-PRD-003":"ob","MIP-STD-PRD-002":"ob","MIP-FRM-PRD-003":"ob","MIP-FRM-PRD-013":"ob","MIP-FRM-PRD-015":"ob",
      "MIP-SOP-PRD-004":"coal","MIP-INK-PRD-001":"coal","MIP-FRM-PRD-016":"coal",
      "MIP-SOP-PRD-006":"jalan","MIP-SOP-PRD-007":"jalan","MIP-FRM-PRD-009":"jalan","MIP-FRM-PRD-010":"jalan","MIP-FRM-PRD-017":"jalan",
      "MIP-SOP-PRD-005":"air","MIP-SOP-PRD-008":"air","MIP-FRM-PRD-004":"air","MIP-FRM-PRD-005":"air","MIP-FRM-PRD-007":"air",
      "MIP-FRM-PRD-011":"air","MIP-FRM-PRD-014":"air"
    }
  },

  beranda:{
    judul:"Dokumen dan informasi Produksi",
    deskripsi:"Pusat dokumen SOP, instruksi kerja, standar, formulir, tautan kerja, dan kontak Departemen Produksi PT Mandiri Intiperkasa."
  },
  daftar:{
    urutan:["PRD","ENG"],
    PRD:{
      tab:"Dokumen PRD MIP", alamat:"dokumen-prd", kelompok:true,
      eyebrow:"Kaidah Pertambangan yang Baik",
      judul:"SOP, INK, standar, dan formulir Produksi",
      deskripsi:"Daftar induk dokumen Departemen Produksi. Dokumen yang isinya sudah dimuat bisa dibaca langsung di sini, dicari per kata, dan diunduh sebagai PDF."
    },
    ENG:{
      tab:"Dokumen ENG MIP", alamat:"dokumen-eng", kelompok:false,
      eyebrow:"Kaidah Pertambangan yang Baik",
      judul:"SOP, INK, dan standar Engineering",
      deskripsi:"Daftar induk dokumen Departemen Engineering. Dokumen yang isinya sudah dimuat bisa dibaca langsung di sini, dicari per kata, dan diunduh sebagai PDF."
    }
  }
};
