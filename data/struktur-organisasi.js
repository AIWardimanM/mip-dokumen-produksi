/* Isi halaman "Struktur Organisasi" (#/struktur). Satu bagan = satu tab = satu blok {id:..., ...} di dalam data.tabs.
   Tab pertama yang tampil lebih dulu. Untuk menambah bagan baru: salin satu blok tab, tempel di atas atau bawah
   blok lain (pisahkan dengan koma), lalu ubah isinya. Dua bentuk bagan dikenali:

   A. BAGAN POHON (garis atasan-bawahan; dipakai tab "MIP Site 2026")
      Kolom tab : id (unik, huruf kecil), label (teks tombol tab), judul, berlaku (mis. "Disahkan 1 Agustus 2026"),
                  pdf (opsional, PDF asli di dokumen/struktur-organisasi/), catatan (opsional),
                  golongan (opsional) {VI:"Manager",...} untuk keterangan golongan di legenda, legenda:false (opsional) untuk
                  menyembunyikan legenda, tanda (opsional) kotak pengesahan [{peran,nama,jabatan,tgl}].
      bagan     : daftar bagian dari atas ke bawah. Tiap bagian berupa
                    {judul:"Kantor Pusat", pohon:<jabatan>}    satu pohon dengan judul (judul boleh dihilangkan)
                    {pemisah:"MIP Site"}                       garis putus-putus pemisah antarbagian
      <jabatan> : {t:"Nama jabatan", p:["Nama pejabat",...], lv:"V", c:[<jabatan>,...], ...}
                    t      judul jabatan                         p   nama orang; "Vacant" = posisi kosong (kotak merah)
                    p     "Nama **" = ditulis dengan label "Plan promosi"
                    lv     golongan, mis. "VI", "V", "IV"        c   bawahan langsung (garis solid atasan ke bawahan)
                    kolom  true = bawahan c tampil berjajar sebagai kolom bercabang (layar lebar); tanpa ini bawahan
                           tampil sebagai daftar bertingkat di bawah atasannya. Kolom boleh bertingkat (manajer yang
                           berkolom:true di dalam kolom atasannya); lebar tiap kolom otomatis mengikuti jumlah kolom isinya
                    g      (diisi pada bawahan) nama kelompok kolom; kolom berurutan dengan g sama digabung di bawah satu label
                    samping [<jabatan>] kartu di samping atasan dengan garis (mis. Staff KTT; gaya:"independen" = garis putus-putus)
                    gaya   "utama" (kartu biru tua) atau "independen" (garis putus-putus)
                    kor    teks garis koordinasi: jabatan dan bawahannya dibingkai titik-titik dengan teks ini di bawahnya
                    buka   true = cabang ini terbuka saat pertama tampil di HP (di layar lebar semua cabang selalu terbuka)

   B. KARTU BERKELOMPOK (bentuk lama; tidak dipakai lagi oleh tab yang ada, tetap dikenali bila ada tab yang memakainya)
      Kolom tab : id, label, judul, berlaku, pdf, catatan, top:{t,p}, groups:[{title,sub,nodes:[{t,p,c}]} atau {title,sub,chips:[...]}]

   Cara menambah bagan Departemen Produksi (contoh paling sederhana, bentuk A):
     {id:"produksi",label:"Departemen Produksi",judul:"Struktur Organisasi Departemen Produksi",berlaku:"Disahkan ...",
      bagan:[{pohon:{t:"Production Superintendent",p:["Nama"],lv:"V",c:[
        {t:"Production Section A Supervisor",p:["Nama"]},{t:"Production Section B Supervisor",p:["Nama"]}]}}]}
*/
(window.MIP_PAGES=window.MIP_PAGES||{}).struktur={
  judul:"Struktur Organisasi MIP",
  deskripsi:"Bagan struktur organisasi PT Mandiri Intiperkasa. Pilih tab untuk melihat bagan lainnya.",
  data:{tabs:[
    {id:"site-2026",label:"MIP Site 2026",judul:"Struktur Organisasi MIP Site dan Kantor Pusat (2026)",berlaku:"Disahkan 1 Agustus 2026",
     /* pdf:"dokumen/struktur-organisasi/struktur-mip-site-2026.pdf", */
     catatan:"*Staff koordinator khusus Support Office Tarakan.",
     golongan:{VI:"Manager",V:"Superintendent",IV:"Supervisor",III:"Staff"},
     tanda:[{peran:"Prepared by",nama:"Abdul Muid B.R",jabatan:"HR Div. Head",tgl:"01 Agustus 2026"},
            {peran:"Approved by",nama:"Handy Glivirgo",jabatan:"President Director",tgl:"01 Agustus 2026"}],
     bagan:[
       {judul:"Kantor Pusat",pohon:{t:"Board of Director",gaya:"utama",samping:[{t:"Internal Auditor",gaya:"independen"}],kolom:true,c:[
         {t:"EXIM",lv:"VI"},{t:"Procurement",lv:"VI"},{t:"Marketing",lv:"VI"},{t:"Technical & SHE",lv:"VI"},{t:"Accounting",lv:"VI"},
         {t:"GM Operasional",lv:"VI"},{t:"Finance",lv:"VI"},{t:"HRD - GA",lv:"VI"},{t:"ITE",lv:"VI"},{t:"Legal",lv:"VI"}]}},
       {pemisah:"MIP Site"},
       {pohon:{t:"Site Manager / Kepala Teknik Tambang",p:["Krishna"],lv:"VI",gaya:"utama",buka:true,
         samping:[{t:"Staff KTT",p:["Agustini Pardosi","Ersha Amanah"]}],kolom:true,c:[
         {t:"Deputy Site Manager",p:["Rochmad Mujiono"],lv:"VI",buka:true,kolom:true,c:[
           {g:"Pengawas operasional",t:"Engineering Superintendent",p:["Ardi Nashri"],lv:"V",buka:true,c:[
             {t:"Mine Plan Supervisor",p:["Khairani Ritonga"]},
             {t:"Survey Supervisor",p:["Hasanudin"]},
             {t:"Mine Development Supervisor",p:["Finaldy Hari Mulia"]},
             {t:"Mine Service & Project Supervisor",p:["Luther Tuntunan"]}]},
           {g:"Pengawas operasional",t:"Geology & QC Superintendent",p:["Freddy Leonardo"],lv:"V",c:[
             {t:"Geotechnic & Geohydrology",p:["Effraim Alexander"]},
             {t:"Geology Supervisor",p:["Satwika Abhimantra"]},
             {t:"Quality Control Supervisor",p:["Fachriyadin U.T"]},
             {t:"Drilling Supervisor",p:["Ariel Habel W"]}]},
           {g:"Pengawas operasional",t:"Production Superintendent",p:["Vacant"],lv:"V",c:[
             {t:"Production Section A Supervisor",p:["Michael Karel T"]},
             {t:"Production Section B Supervisor",p:["Tony Franky H"]}]},
           {g:"Pengawas operasional",t:"CPP Superintendent",p:["Iwan Harijadi"],lv:"V",c:[
             {t:"CPP Krassi Supervisor",p:["Andhi Triyono Darjat Gotama"]},
             {t:"CPP Sesayap Supervisor",p:["M Jafar"]},
             {t:"Washing Plant Supervisor",p:["Rusidi"]}]},
           {g:"Pengawas teknis",t:"GA & WHS Superintendent",p:["Marthen Petrus"],lv:"V",c:[
             {t:"M / E Supervisor",p:["Wilhelmus Y Nikky"]},
             {t:"Construction Supervisor",p:["Christian Samara P"]},
             {t:"General Services Supervisor",p:["Hairil Syahputra"]},
             {t:"Warehouse Supervisor",p:["Budiman"]}]},
           {g:"Pengawas teknis",t:"IT Supervisor",p:["Herdadi Purwalaksana"],lv:"IV"},
           {g:"Langsung ke Deputy",t:"HRD Supervisor",p:["Johanes Suwandi W"],lv:"IV"},
           {g:"Langsung ke Deputy",t:"Community Dev. Supervisor",p:["Aris Setiawan"],lv:"IV"},
           {g:"K3",t:"HSE Superintendent",p:["M Hasin Dwi P"],lv:"V",c:[
             {t:"Safety Supervisor",p:["Didik Setiawan"]},
             {t:"Environment Supervisor",p:["Gilang Prima K"]},
             {t:"Head of Clinic",p:["Qotrunnada Alwi Zubaidah"]}]},
           {g:"Tarakan",t:"Kepala Kantor",p:["Dody Achmad H. S"],lv:"V",kor:"Support Office Tarakan. Koordinasi dengan Operasional Site",c:[
             {t:"Shipping Supervisor",p:["Edy Ba'an"]},
             {t:"Logistic Staff Koordinator",p:["Slamet Sutrisno"]},
             {t:"Finance Staff Koordinator",p:["Resa Oktavianie"]}]}
         ]}]}}
     ]},
    {id:"site-2025",label:"MIP Site 2025",judul:"Struktur Organisasi MIP Site dan Kantor Pusat (2025)",berlaku:"Disahkan 1 Juli 2025",pdf:"dokumen/struktur-organisasi/struktur-mip-site-dan-kantor-pusat.pdf",
     catatan:"*act. = pelaksana tugas. Tanggal disahkan diambil dari tanda tangan pada bagan.",
     bagan:[
       {judul:"Kantor Pusat",pohon:{t:"Board of Director",gaya:"utama",samping:[{t:"Internal Auditor",gaya:"independen"}],kolom:true,c:[
         {t:"EXIM"},{t:"Procurement"},{t:"Marketing"},{t:"Technical & SHE"},{t:"Accounting"},
         {t:"GM Operasional"},{t:"Finance"},{t:"HRD - GA"},{t:"ITE"},{t:"Legal"}]}},
       {pemisah:"MIP Site"},
       {pohon:{t:"GM Support / Kepala Teknik Tambang",p:["M. Robert Boro"],gaya:"utama",buka:true,
         samping:[{t:"Staf Kepala Teknik Tambang",p:["Rochmad Mujiono","Ardi Nashri","Agustini Pardosi","M Hasim Dwi P","Gilang Prima K","Christian Samara P","Heru Rizka","Ersha Amanah"]}],kolom:true,c:[
         {g:"Operasional Site",t:"Operational Manager",p:["Krishna"],buka:true,kolom:true,c:[
           {t:"Engineering Superintendent",p:["Ardi Nashri"],buka:true,c:[
             {t:"Mine Plan Supervisor",p:["Khairani Ritonga"]},
             {t:"Survey Supervisor",p:["Hasanudin"]},
             {t:"Mine Development Supervisor",p:["Finaldy Hari Mulia"]},
             {t:"Mine Service & Project Supervisor",p:["Luther Tuntunan"]}]},
           {t:"Geology & QC Superintendent",p:["Freddy Leonardo"],c:[
             {t:"Geotechnic & Geohydrology Supervisor",p:["Efraim Alexander"]},
             {t:"Geology Supervisor",p:["Satwika Abhimantra"]},
             {t:"Quality Control Supervisor",p:["Fachriyadin U.T"]}]},
           {t:"Production Superintendent",p:["Vacant"],c:[
             {t:"Production Section A Supervisor",p:["Michael Karel T"]},
             {t:"Production Section B Supervisor",p:["Tony Franky H"]}]},
           {t:"CPP Superintendent",p:["Iwan Harijadi"],c:[
             {t:"CPP Krassi Supervisor",p:["Andhi Triyono","Darjat Gotama"]},
             {t:"CPP Sesayap Supervisor",p:["M Jafar"]},
             {t:"Washing Plant Supervisor",p:["Rusidi"]}]}]},
         {g:"Support",t:"Support Manager",p:["Rochmad Mujiono"],kolom:true,c:[
           {t:"GA & WHS Superintendent",p:["Marthen Petrus"],c:[
             {t:"M / E Supervisor",p:["Wilhelmus Y Nikky"]},
             {t:"Construction Supervisor",p:["Christian Samara P"]},
             {t:"General Services Supervisor",p:["Hairil Syahputra"]},
             {t:"Warehouse Supervisor",p:["Budiman"]}]},
           {t:"IT Supervisor",p:["Herdadi Purwalaksana"]},
           {t:"HRD Supervisor",p:["Johanes Suwandi W"]},
           {t:"Community Dev. Supervisor",p:["Aris Setiawan"]}]},
         {g:"K3",t:"HSE Superintendent",p:["M Hasim Dwi P *act."],c:[
           {t:"Safety Supervisor",p:["Didik Setiawan"]},
           {t:"Environment Supervisor",p:["Gilang Prima K"]},
           {t:"Head of Clinic",p:["Qotrunnada Alwi Zubaidah"]}]}
       ]}}
     ]}
  ]}
};
