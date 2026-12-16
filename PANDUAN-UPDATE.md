# Panduan memperbarui website dokumen (tanpa bantuan Claude)

Alur kerjanya: **GitHub (tempat berkas) → Vercel (otomatis deploy)**. Setiap kali kamu menyimpan perubahan
(*Commit*) di GitHub, Vercel membangun ulang website dalam ±1 menit. Tidak ada yang perlu dipasang di komputer.

## Peta berkas: "mau ubah apa, buka berkas mana"

| Yang ingin diubah | Buka berkas / folder |
|---|---|
| Nama situs, menu tampil/sembunyi, link Zoom, kelompok dokumen | `data/pengaturan.js` |
| Pengumuman, poster, galeri Beranda | `data/beranda.js` (gambar ke `hublink2026/beranda/`) |
| Link meeting, materi, dan data DOC (Hub Link DOC di Beranda) | `data/beranda-link-doc.js` (ikon di `hublink2026/kategori/`, logo perusahaan di `hublink2026/perusahaan/`) |
| Judul, revisi, tanggal dokumen; menambah/menghapus dokumen | `data/daftar-dokumen-prd.js` (Produksi) atau `data/daftar-dokumen-eng.js` (Engineering) |
| PDF asli dokumen | `dokumen/pdf/mip-<berkas>.pdf`, mis. `mip-sop-prd-001.pdf` (ekstensi `.pdf` huruf kecil) |
| Isi lengkap dokumen (bisa dibaca dan dicari di web) | `dokumen-js/<berkas>.js`, mis. `sop-prd-001.js` (+ gambar ke `dokumen/png/<berkas>-<slug>.png`) |
| Agenda Tim | `data/agenda-tim.js` |
| Roster Cuti | `data/roster-cuti.js` |
| Daftar tautan | `data/tautan.js` |
| Bagan struktur organisasi (tiap bagan = satu tab) | `data/struktur-organisasi.js` (PDF ke `dokumen/struktur-organisasi/`); cara menambah tab: Tugas 8 |
| Daftar email | `data/daftar-email.js` |
| Logo dan ikon tab | `hublink2026/logo.png`, `hublink2026/favicon.png` |
| Tampilan dan perilaku situs (jarang) | `sistem/tampilan.css`, `sistem/mesin.js` |
| Melihat status semua dokumen dan temuan berkas yang salah | `SITEMAP.md` (hanya dibaca; dibuat otomatis, jangan diedit) |

**ID dokumen** = nomor dokumen dengan garis hubung: `MIP/SOP/PRD/001` → `MIP-SOP-PRD-001`. ID dipakai sebagai kunci di dalam situs.
**Nama berkas** = `<jenis>-<dept>-<nnn>` dengan huruf kecil: `MIP/SOP/PRD/001` → `sop-prd-001`, `MIP/SOP/ENG/001` → `sop-eng-001`.
Nama berkas tiap dokumen tertulis di kolom `berkas` pada berkas daftar departemennya. **Nama PDF = `mip-` + nama berkas + `.pdf`**, dan nama itu juga menjadi nama unduhan di situs.

## Tugas 1. Mengubah data dokumen (judul, revisi, tanggal)

1. Di GitHub, buka berkas daftar departemen dokumen itu (`data/daftar-dokumen-prd.js` atau `data/daftar-dokumen-eng.js`), klik ikon **pensil** (Edit this file).
2. Tekan Ctrl+F, cari nomor dokumen (mis. `MIP/SOP/PRD/001`).
3. Ubah nilainya, **jangan menghapus tanda kutip `"`, koma `,`, atau kurung `{ }`**.
4. Klik **Commit changes** (kanan atas) → **Commit changes**. Tunggu ±1 menit, lalu buka website (tekan Ctrl+F5).

Arti kolom pada satu baris:

| Kolom        | Contoh                          | Keterangan                                              |
|--------------|---------------------------------|---------------------------------------------------------|
| `no`         | `"MIP/SOP/PRD/001"`             | Nomor dokumen                                           |
| `jenis`      | `"SOP"`                         | `SOP`, `INK`, `STD`, `FRM`, atau `JSA`                         |
| `judul`      | `"Pembuatan dan Perawatan ..."` | Judul                                                   |
| `seksi`      | `""`                            | Kode seksi (boleh dikosongkan)                          |
| `kelompok`   | `"air"`                         | (opsional) kelompok kegiatan: lahan, ob, coal, jalan, air |
| `efektif`    | `"2024-10-07"`                  | Tanggal berlaku, format TAHUN-BULAN-TANGGAL             |
| `rev`        | `"00"`                          | Nomor revisi                                            |
| `tglDok`     | `"2024-10-07"`                  | (opsional) tanggal pada header dokumen                  |
| `id`         | `"MIP-SOP-PRD-001"`             | Jangan diubah                                           |
| `berkas`     | `"sop-prd-001"`                 | Nama berkas isi dan PDF. Boleh kosong: dibuat otomatis dari `no` |
| `dept`       | `"PRD"`                         | Kode departemen (ENG, PRD, ...). Boleh kosong: diambil dari `no` |
| `hasContent` | `true`                          | `true` jika berkas isi `dokumen-js/<berkas>.js` sudah diunggah          |
| `pages`      | `7`                             | (opsional) jumlah halaman                               |
| `link`       | `"https://..."` atau `null`     | (opsional) tautan sumber (Drive/Bitrix)                 |

## Tugas 2. Mengganti PDF asli dengan revisi baru

1. Beri nama file PDF baru **persis** `mip-` + kolom `berkas` dokumen itu, mis. `mip-sop-prd-001.pdf`, dengan ekstensi `.pdf` huruf kecil.
2. Di GitHub buka folder `dokumen/pdf`, klik **Add file → Upload files**, seret file itu, **Commit changes**.
   Nama yang sama otomatis menimpa file lama.
3. Ubah `rev` dan `efektif` di berkas daftar departemennya (Tugas 1).

> Isi teks di halaman web tidak ikut berubah dari PDF. Untuk memperbarui teksnya, lihat Tugas 4.

## Tugas 3. Menambah dokumen baru (hanya data + PDF)

Cek dulu apakah nomor dokumennya sudah punya baris di daftar (Ctrl+F). Banyak baris sudah ada sebagai kerangka dengan `"efektif": null` dan `"rev": null`. Bila sudah ada, **ubah baris itu** (isi `efektif`, `rev`, judul bila perlu), jangan membuat baris kedua dengan nomor yang sama.

1. Bila belum ada, di berkas daftar departemennya **salin satu baris dokumen yang sudah ada** (dari `{` sampai `},`), tempel di bawahnya, lalu ubah
   isinya. Pastikan `"hasContent"` dihapus atau diubah menjadi `false` (belum ada berkas isi).
2. Unggah PDF-nya ke folder `dokumen/pdf/` dengan nama `mip-<berkas>.pdf` (lihat kolom `berkas`).
3. Commit. Dokumen muncul di daftar dengan tombol **Unduh PDF asli**.

## Tugas 4. Menambah / memperbarui isi dokumen lengkap (bisa dicari dan dibaca di web)

Isi dokumen disimpan sebagai berkas `dokumen-js/sop-prd-001.js` (format khusus; nama mengikuti kolom `berkas`). Cara paling mudah:

1. Kirim PDF-nya ke Claude di chat dan minta: *"tambahkan dokumen ini ke website"* (atau *"perbarui isi SOP-PRD-001 dengan revisi baru"*).
2. Claude memberi berkas hasil. Unggah ke GitHub: berkas isi ke folder `dokumen-js`, gambar ke `dokumen/png`,
   PDF ke `dokumen/pdf` (namanya `mip-<berkas>.pdf`), lalu Commit.
3. Ganti baris dokumen itu di berkas daftar departemennya dengan baris dari Claude (berisi `"hasContent": true`, `pages`, `tglDok`, `efektif`, dan `rev`). Bila dokumennya belum punya kelompok, tambahkan satu baris di `kelompok.peta` pada `data/pengaturan.js` (lihat Tugas 5). Commit lagi.
4. Tunggu ±1 menit, buka `SITEMAP.md` dan pastikan bagian **Pemeriksaan otomatis** tidak memuat temuan baru untuk dokumen itu (lihat Tugas 7).

Memuat berkas isi **tidak** butuh mengubah `index.html`: website membacanya otomatis dari berkas daftar departemen.

## Tugas 5. Menyalakan/mematikan menu atau mengganti kelompok

Buka `data/pengaturan.js`. Di bagian `menu`, ubah `true`/`false`. Di bagian `kelompok.peta`, pasangkan ID dokumen dengan kunci kelompok (`lahan`, `ob`, `coal`, `jalan`, `air`).
Agenda Tim dan Roster Cuti baru boleh dinyalakan setelah `data/agenda-tim.js` dan `data/roster-cuti.js` diarahkan ke spreadsheet tim Produksi.

## Tugas 6. Menghapus dokumen

Hapus barisnya di berkas daftar departemennya (dari `{` sampai `},`), lalu Commit. Berkas lain boleh dibiarkan.

## Tugas 7. Membaca SITEMAP.md dan pemeriksaan otomatis

`SITEMAP.md` dibuat ulang oleh GitHub Actions **Perbarui SITEMAP** setiap ada commit ke `main` (±1 menit). Jangan diedit; perubahan manual akan tertimpa. Isinya: daftar halaman, jumlah dokumen per tab dan jenis, status **Isi** dan **PDF** tiap dokumen, pohon berkas, dan **Pemeriksaan otomatis**. Arti temuan yang sering muncul:

| Temuan | Artinya | Perbaikan |
|---|---|---|
| Gambar `...` dipakai `<berkas>.js` tetapi tidak ditemukan | Jalur gambar di berkas isi salah atau PNG belum diunggah | Unggah PNG ke `dokumen/png/` dengan nama persis, atau perbaiki jalur di berkas isi (`["img","dokumen/png/<nama>.png",...]`) |
| Berkas isi / PDF / Gambar `...` tidak punya baris di daftar induk | Berkasnya ada, tetapi nomornya belum terdaftar | Tambahkan atau ubah baris di `data/daftar-dokumen-<dept>.js` (Tugas 3) |
| `...` ditandai `hasContent` tetapi berkas isi tidak ada | `hasContent` bernilai `true` padahal berkasnya belum diunggah | Unggah `dokumen-js/<berkas>.js` atau ubah menjadi `false` |
| PDF memakai ekstensi huruf besar | Vercel membedakan `.PDF` dan `.pdf` | Ganti nama menjadi `.pdf` huruf kecil |
| Berkas `data/...` tidak dimuat oleh `index.html` | Sisa versi lama | Aman diarsipkan atau dihapus |

Bisa juga dijalankan sendiri di komputer: `node .github/scripts/buat-sitemap.js` dari akar repo. Di GitHub: tab **Actions → Perbarui SITEMAP → Run workflow**.

## Tugas 8. Menambah, mengubah, atau menghapus bagan struktur organisasi

Setiap bagan adalah satu tab di halaman `#/struktur`. Semuanya ada di `data/struktur-organisasi.js`, di dalam daftar `tabs`. Tab pertama tampil lebih dulu. Penjelasan semua kolom ada di komentar bagian atas berkas itu.

**Menambah bagan baru**
1. Buka `data/struktur-organisasi.js` di GitHub, klik ikon pensil.
2. Salin satu blok tab utuh, dari `{id:"site-2026",` sampai kurung kurawal penutup `}` tab itu, lalu tempel sebagai blok baru. Blok-blok dipisahkan **koma**.
3. Ubah `id` (unik, huruf kecil, tanpa spasi), `label` (teks tombol tab), `judul`, dan `berlaku`.
4. Susun isi `bagan` dengan pola yang sama. Satu jabatan ditulis `{t:"Nama jabatan", p:["Nama pejabat"], lv:"V", c:[ ...bawahan... ]}`. Jabatan kosong: `p:["Vacant"]`. Bawahan yang ingin berjajar sebagai kolom bercabang: beri `kolom:true` pada atasannya. Pengelompokan kolom: beri `g:"Nama kelompok"` pada bawahannya. Kartu di samping atasan (mis. staf atau auditor): `samping:[{t:"..."}]`. Garis koordinasi: `kor:"teks"` pada jabatan yang bersangkutan.
5. Bagan yang sederhana tidak perlu `kolom`, `g`, atau `samping`: cukup `t`, `p`, `c`.
6. Klik **Commit changes**, tunggu deploy Vercel, lalu buka `#/struktur` dan periksa tab barunya di HP dan di komputer.

**PDF bagan:** simpan di `dokumen/struktur-organisasi/`, lalu tambahkan baris `pdf:"dokumen/struktur-organisasi/nama-berkas.pdf",` pada tab itu. Tombol "Buka PDF asli" muncul otomatis.

**Mengubah nama atau jabatan:** cari nama itu di `data/struktur-organisasi.js` (Ctrl+F), ubah teksnya, commit. Teks di berkas ini dibatasi tanda kutip ganda, jadi jangan menulis kutip ganda di dalam teks; pakai tanda petik tunggal (') bila perlu.

**Menghapus bagan lama:** hapus seluruh blok tab-nya (dari `{id:` sampai `}` penutupnya) beserta koma pemisahnya. Jangan sampai ada koma ganda atau koma yang tertinggal di ujung daftar.

**Tampilan:** di layar komputer yang lebar (mulai 1200 px) bagan tampil sebagai pohon dengan garis cabang; di HP dan tablet tampil sebagai daftar bertingkat yang bisa dibuka dan ditutup per Superintendent, dengan tombol "Buka semua". Posisi kosong otomatis berwarna merah.

## Memeriksa hasil dan mengembalikan bila salah

- **Cek deploy:** buka vercel.com → proyekmu → **Deployments**. Status **Ready** = sukses; **Error** = gagal.
- **Halaman putih / daftar kosong:** hampir pasti ada tanda kutip, koma, atau kurung yang terhapus di berkas `data/daftar-dokumen-*.js`.
  Perbaiki, atau batalkan perubahan: di GitHub buka **Commits**, pilih commit terakhir, klik **Revert**.
- **Kembali ke versi sebelumnya segera:** di Vercel → Deployments → pilih deployment lama yang baik →
  titik tiga → **Promote to Production** (atau **Instant Rollback**).
- **Perubahan belum tampak:** tekan Ctrl+F5 untuk memuat ulang tanpa cache.
- **Gambar di halaman dokumen tidak muncul:** buka `SITEMAP.md` → **Pemeriksaan otomatis**. Hampir selalu jalur gambar di berkas isi tidak cocok dengan nama berkas di `dokumen/png/`.

## Catatan

- Selalu edit lewat GitHub (web); jangan mengunggah ulang seluruh paket kecuali untuk pertama kali.
- Setelah commit, Actions akan menambah satu commit otomatis untuk `SITEMAP.md`. Bila mengedit lewat komputer (bukan web), jalankan `git pull` dulu agar tidak bentrok.
- Unggahan lewat browser GitHub dibatasi ±100 berkas sekali jalan. Unggah folder `dokumen-js`, `dokumen/png`, dan `dokumen/pdf` terpisah.
- PDF asli menyatakan bahwa salinan di luar bitrix.mandiricoal.co.id berstatus Dokumen Tidak Terkendali.
  Bila kebijakan perusahaan tidak mengizinkan, kosongkan folder `dokumen/pdf` (tombol Unduh PDF lalu memakai cetak ke PDF).
