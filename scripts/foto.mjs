// Membuat versi kecil (WebP) dari tiap foto .jpeg di public/assets, supaya HP tidak mengunduh foto besar.
// Jalankan `npm run foto` setelah menambah atau mengganti foto. Foto yang belum diproses tetap tampil dengan berkas aslinya.
import sharp from 'sharp';
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs';

const SRC = 'public/assets', OUT = SRC + '/kecil';
mkdirSync(OUT, { recursive: true });
const daftar = {};
for (const file of readdirSync(SRC).filter((f) => /\.jpe?g$/.test(f)).sort()) {
  const { width } = await sharp(`${SRC}/${file}`).metadata();
  const lebar = [...new Set([640, 1080, 1600].map((w) => Math.min(w, width)))];
  const nama = file.replace(/\..*$/, '');
  for (const w of lebar) await sharp(`${SRC}/${file}`).rotate().resize(w).webp({ quality: 74 }).toFile(`${OUT}/${nama}-${w}.webp`);
  daftar[`/assets/${file}`] = lebar.map((w) => `/assets/kecil/${nama}-${w}.webp ${w}w`).join(', ');
}
writeFileSync('src/data/foto.json', JSON.stringify(daftar, null, 2) + '\n');
console.log(Object.keys(daftar).length + ' foto selesai');
