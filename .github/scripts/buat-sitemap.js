#!/usr/bin/env node
/* Membuat SITEMAP.md otomatis dari isi repo.
   Dijalankan oleh .github/workflows/sitemap.yml setiap ada commit ke main (tanpa pustaka tambahan).
   Bisa juga dijalankan manual dari akar repo:  node .github/scripts/buat-sitemap.js
   Berkas ini hanya membaca repo dan menulis SITEMAP.md. Tidak ada data yang diubah. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
const ABAIKAN = new Set(['.git', '.github', '.vercel', 'node_modules', 'SITEMAP.md', '.DS_Store', 'Thumbs.db']);
const ada = r => fs.existsSync(path.join(ROOT, r));
const baca = r => fs.readFileSync(path.join(ROOT, r), 'utf8');

/* data/*.js hanya mengisi window.*, jadi cukup dijalankan pada objek window palsu */
function muat(rel) {
  const win = {};
  try { vm.runInNewContext(baca(rel), { window: win }, { timeout: 3000 }); }
  catch (e) { console.warn('Peringatan: gagal membaca ' + rel + ' (' + e.message + ')'); }
  return win;
}
const SITUS = muat('data/pengaturan.js').MIP_SITUS || {};
/* daftar dokumen: satu berkas per departemen, data/daftar-dokumen-<dept>.js */
const berkasDaftar = fs.readdirSync(path.join(ROOT, 'data')).filter(n => /^daftar-dokumen-[a-z]+\.js$/.test(n)).sort().map(n => 'data/' + n);
const REG = { updated: '', docs: [] };
berkasDaftar.forEach(r => Object.values(muat(r).MIP_DAFTAR || {}).forEach(x => {
  REG.docs.push(...x.docs.map(d => Object.assign({ tab: r.slice(20, -3).toUpperCase() }, d))); if (x.updated > REG.updated) REG.updated = x.updated;
}));
const menu = SITUS.menu || {};
const urutanJenis = (SITUS.jenis && SITUS.jenis.urutan) || ['SOP', 'INK', 'STD', 'FRM'];
const namaJenis = j => (SITUS.jenis && SITUS.jenis[j] && SITUS.jenis[j].nama) || j;
const peta = {}, namaKelompok = {};
Object.values(SITUS.kelompok || {}).forEach(g => {
  Object.assign(peta, g.peta || {}); (g.daftar || []).forEach(k => namaKelompok[k.k] = k.n);
});
const sel = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');

/* ---------- daftar dokumen ---------- */
function turunan(no) { const p = String(no || '').split('/'); return p.length === 4 ? p.slice(1).join('-') : ''; }
const docs = (REG.docs || []).map(d => {
  const id = d.id || turunan(d.no).toUpperCase();
  const berkas = d.berkas || turunan(d.no).toLowerCase();
  return Object.assign({}, d, {
    id, berkas,
    isi: ada('dokumen-js/' + berkas + '.js'),
    pdf: ada('dokumen/pdf/mip-' + berkas + '.pdf') || ada('dokumen/pdf/' + berkas + '.pdf'),
    kel: d.kelompok || peta[id] || ''
  });
});
docs.sort((a, b) => {
  const ja = urutanJenis.indexOf(a.jenis), jb = urutanJenis.indexOf(b.jenis);
  return (ja < 0 ? 99 : ja) - (jb < 0 ? 99 : jb) || String(a.no).localeCompare(String(b.no));
});

/* ---------- halaman situs ---------- */
const HALAMAN = [
  { kunci: 'beranda', nama: 'Beranda', alamat: '#/beranda', data: ['data/beranda.js', 'data/beranda-link-doc.js'], folder: ['hublink2026/'] },
  ...((SITUS.daftar && SITUS.daftar.urutan) || []).map(k => ({ kunci: SITUS.daftar[k].alamat, nama: SITUS.daftar[k].tab, alamat: '#/' + SITUS.daftar[k].alamat,
    data: ['data/daftar-dokumen-' + k.toLowerCase() + '.js'], folder: [], jumlah: REG.docs.filter(d => d.tab === k).length })),
  { kunci: 'dokumen', nama: 'Isi satu dokumen', alamat: '#/dokumen/[ID]', data: [], folder: ['dokumen-js/', 'dokumen/pdf/', 'dokumen/png/'] },
  { kunci: 'agenda', nama: 'Agenda Tim', alamat: '#/agenda', data: ['data/agenda-tim.js'], folder: [] },
  { kunci: 'cuti', nama: 'Roster Cuti', alamat: '#/cuti', data: ['data/roster-cuti.js'], folder: [] },
  { kunci: 'tautan', nama: 'Daftar Tautan', alamat: '#/tautan', data: ['data/tautan.js'], folder: [] },
  { kunci: 'struktur', nama: 'Struktur Organisasi', alamat: '#/struktur', data: ['data/struktur-organisasi.js'], folder: ['dokumen/struktur-organisasi/'] },
  { kunci: 'email', nama: 'Daftar Email', alamat: '#/email', data: ['data/daftar-email.js'], folder: [] }
];
const tampil = h => menu[h.kunci] !== false;

/* ---------- pohon berkas ---------- */
const BATAS = 12, TAMPIL = 8;
function pohon(dir, awalan, baris) {
  let isi = fs.readdirSync(path.join(ROOT, dir)).filter(n => !ABAIKAN.has(n));
  const folder = isi.filter(n => fs.statSync(path.join(ROOT, dir, n)).isDirectory()).sort((a, b) => a.localeCompare(b));
  let berkas = isi.filter(n => !folder.includes(n)).sort((a, b) => a.localeCompare(b));
  let sisa = 0;
  if (berkas.length > BATAS) { sisa = berkas.length - TAMPIL; berkas = berkas.slice(0, TAMPIL); }
  const item = folder.map(n => ({ n, d: true })).concat(berkas.map(n => ({ n, d: false })));
  if (sisa) item.push({ n: '… dan ' + sisa + ' berkas lagi', d: false, ket: true });
  item.forEach((it, i) => {
    const akhir = i === item.length - 1;
    baris.push(awalan + (akhir ? '└─ ' : '├─ ') + it.n + (it.d ? '/' : ''));
    if (it.d) pohon(path.posix.join(dir, it.n), awalan + (akhir ? '   ' : '│  '), baris);
  });
}
const barisPohon = [path.basename(ROOT) + '/'];
pohon('.', '', barisPohon);

/* ---------- pemeriksaan otomatis ---------- */
const masalah = [];
docs.forEach(d => {
  if (d.hasContent && !d.isi) masalah.push('`' + d.no + '` ditandai `hasContent` tetapi `dokumen-js/' + d.berkas + '.js` tidak ada.');
  if (!d.hasContent && d.isi) masalah.push('`dokumen-js/' + d.berkas + '.js` ada, tetapi baris `' + d.no + '` belum memakai `"hasContent":true`.');
  if (d.isi && !d.pdf) masalah.push('`' + d.no + '` punya isi, tetapi PDF `dokumen/pdf/mip-' + d.berkas + '.pdf` tidak ada.');
  if (d.isi) {
    const src = baca('dokumen-js/' + d.berkas + '.js');
    (src.match(/\["img","[^"]+"/g) || []).forEach(m => {
      const p = m.slice(8, -1); if (!ada(p)) masalah.push('Gambar `' + p + '` dipakai `' + d.berkas + '.js` tetapi tidak ditemukan.');
    });
  }
});
const dikenal = new Set(docs.map(d => d.berkas));
const lepas = (dir, ext, label) => { if (!ada(dir)) return;
  fs.readdirSync(path.join(ROOT, dir)).filter(n => n.endsWith(ext)).forEach(n => {
    const b = n.slice(0, -ext.length).replace(/^mip-/, ''); if (![...dikenal].some(k => b === k || b.startsWith(k + '-'))) masalah.push(label + ' `' + dir + '/' + n + '` tidak punya baris di daftar induk.');
  }); };
lepas('dokumen-js', '.js', 'Berkas isi'); lepas('dokumen/pdf', '.pdf', 'PDF'); lepas('dokumen/png', '.png', 'Gambar');
HALAMAN.forEach(h => h.data.concat(h.folder).forEach(r => { if (!ada(r.replace(/\/$/, ''))) masalah.push('`' + r + '` dirujuk halaman "' + h.nama + '" tetapi tidak ditemukan.'); }));

/* ---------- tulis SITEMAP.md ---------- */
const o = [];
o.push('# Sitemap ' + (SITUS.namaSitus || path.basename(ROOT)));
o.push('');
o.push('> Dibuat otomatis oleh `.github/scripts/buat-sitemap.js` setiap ada commit ke `main`. **Jangan diedit manual**, perubahan akan tertimpa.' +
  (REG.updated ? ' Daftar induk terakhir diperbarui: ' + REG.updated + '.' : ''));
o.push('');
o.push('## Halaman situs');
o.push('');
o.push('| Halaman | Alamat | Tampil di menu | Berkas data | Folder terkait |');
o.push('|---|---|---|---|---|');
HALAMAN.forEach(h => o.push('| ' + sel(h.nama) + ' | `' + h.alamat + '` | ' + (tampil(h) ? 'ya' : 'disembunyikan') + ' | ' +
  (h.data.map(x => '`' + x + '`').join('<br>') || '-') + ' | ' + (h.folder.map(x => '`' + x + '`').join('<br>') || '-') + ' |'));
o.push('');
o.push('```mermaid');
o.push('flowchart LR');
const id = (p, i) => p + i;
const idData = {}, idFolder = {};
HALAMAN.forEach((h, i) => {
  const al = h.alamat.replace('#', '#35;');
  const ekstra = h.jumlah ? '<br/>' + h.jumlah + ' dokumen' : '';
  o.push('  ' + id('h', i) + '["' + h.nama + '<br/>' + al + ekstra + (tampil(h) ? '' : '<br/>(disembunyikan)') + '"]');
  h.data.forEach(x => { if (!idData[x]) { idData[x] = id('d', Object.keys(idData).length); o.push('  ' + idData[x] + '(["' + x + '"])'); } o.push('  ' + id('h', i) + ' --> ' + idData[x]); });
  h.folder.forEach(x => { if (!idFolder[x]) { idFolder[x] = id('f', Object.keys(idFolder).length); o.push('  ' + idFolder[x] + '[/"' + x + '"/]'); } o.push('  ' + id('h', i) + ' --> ' + idFolder[x]); });
});
HALAMAN.forEach((h, i) => { if (!tampil(h)) o.push('  style ' + id('h', i) + ' stroke-dasharray: 5 5'); });
o.push('```');
o.push('');
o.push('## Dokumen');
o.push('');
o.push('| Jenis | Jumlah | Isi lengkap | PDF |');
o.push('|---|---|---|---|');
urutanJenis.concat([...new Set(docs.map(d => d.jenis))].filter(j => !urutanJenis.includes(j))).forEach(j => {
  const x = docs.filter(d => d.jenis === j); if (!x.length) return;
  o.push('| ' + sel(namaJenis(j)) + ' (' + j + ') | ' + x.length + ' | ' + x.filter(d => d.isi).length + ' | ' + x.filter(d => d.pdf).length + ' |');
});
o.push('| **Total** | **' + docs.length + '** | **' + docs.filter(d => d.isi).length + '** | **' + docs.filter(d => d.pdf).length + '** |');
o.push('');
o.push('| Nomor | Judul | Rev | Berlaku | Kelompok | Isi | PDF | Alamat |');
o.push('|---|---|---|---|---|---|---|---|');
docs.forEach(d => o.push('| ' + sel(d.no) + ' | ' + sel(d.judul) + ' | ' + sel(d.rev || '-') + ' | ' + sel(d.efektif || '-') + ' | ' +
  sel(namaKelompok[d.kel] || (d.kel || '-')) + ' | ' + (d.isi ? 'ya' : '-') + ' | ' + (d.pdf ? 'ya' : '-') + ' | `#/dokumen/' + d.id + '` |'));
o.push('');
o.push('## Pohon berkas');
o.push('');
o.push('```');
barisPohon.forEach(l => o.push(l));
o.push('```');
o.push('');
o.push('## Pemeriksaan otomatis');
o.push('');
if (masalah.length) masalah.forEach(m => o.push('- ' + m)); else o.push('Tidak ada masalah ditemukan: semua rujukan berkas dan gambar lengkap.');
o.push('');
const hasil = o.join('\n');
const tujuan = path.join(ROOT, 'SITEMAP.md');
if (!fs.existsSync(tujuan) || fs.readFileSync(tujuan, 'utf8') !== hasil) { fs.writeFileSync(tujuan, hasil); console.log('SITEMAP.md diperbarui (' + docs.length + ' dokumen, ' + masalah.length + ' temuan).'); }
else console.log('SITEMAP.md sudah mutakhir.');
