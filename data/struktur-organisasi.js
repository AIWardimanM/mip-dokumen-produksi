/* Isi halaman "Struktur Organisasi" (#/struktur).
   data.tabs: daftar tab bagan. Tiap unit: {t:"Judul", p:["Nama",...], c:[unit anak]}
     "Vacant"  -> tampil sebagai "Posisi kosong"
     "Nama **" -> tampil dengan label "Plan promosi"
   pdf: PDF asli bagan, simpan di folder dokumen/struktur-organisasi/.
   Untuk menambah bagan Departemen Produksi, salin satu blok {id:..., ...} lalu ubah isinya. */
(window.MIP_PAGES=window.MIP_PAGES||{}).struktur={
    judul:"Struktur Organisasi MIP",
    deskripsi:"Struktur MIP Site dan Kantor Pusat. Bagan Departemen Produksi menyusul.",
    data:{tabs:[
      {id:"site",label:"MIP Site dan Kantor Pusat",judul:"Struktur Organisasi MIP Site dan Kantor Pusat",berlaku:"Disahkan 1 Juli 2025",pdf:"dokumen/struktur-organisasi/struktur-mip-site-dan-kantor-pusat.pdf",
       catatan:"*act. = pelaksana tugas. Tanggal disahkan diambil dari tanda tangan pada bagan.",
       top:{t:"GM Support / Kepala Teknik Tambang",p:["M. Robert Boro"]},
       groups:[
         {title:"Operasional Site",sub:"Operational Manager: Krishna",nodes:[
           {t:"Engineering Superintendent",p:["Ardi Nashri"],c:[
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
             {t:"Washing Plant Supervisor",p:["Rusidi"]}]}
         ]},
         {title:"Support",sub:"Support Manager: Rochmad Mujiono",nodes:[
           {t:"GA & WHS Superintendent",p:["Marthen Petrus"],c:[
             {t:"M / E Supervisor",p:["Wilhelmus Y Nikky"]},
             {t:"Construction Supervisor",p:["Christian Samara P"]},
             {t:"General Services Supervisor",p:["Hairil Syahputra"]},
             {t:"Warehouse Supervisor",p:["Budiman"]}]},
           {t:"IT Supervisor",p:["Herdadi Purwalaksana"]},
           {t:"HRD Supervisor",p:["Johanes Suwandi W"]},
           {t:"Community Dev. Supervisor",p:["Aris Setiawan"]}
         ]},
         {title:"K3",sub:"*act. HSE Superintendent: M Hasim Dwi P",nodes:[
           {t:"Safety Supervisor",p:["Didik Setiawan"]},
           {t:"Environment Supervisor",p:["Gilang Prima K"]},
           {t:"Head of Clinic",p:["Qotrunnada Alwi Zubaidah"]}
         ]},
         {title:"Staff KTT",nodes:[
           {t:"Staf Kepala Teknik Tambang",p:["Rochmad Mujiono","Ardi Nashri","Agustini Pardosi","M Hasim Dwi P","Gilang Prima K","Christian Samara P","Heru Rizka","Ersha Amanah"]}
         ]},
         {title:"Kantor Pusat",sub:"Di bawah Board of Director",chips:["Internal Auditor","GM Operasional","Finance","HRD - GA","ITE","Legal","Accounting","Technical & SHE","Marketing","Procurement","EXIM"]}
       ]}
    ]}
  };
