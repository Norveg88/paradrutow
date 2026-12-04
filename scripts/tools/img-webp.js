// Okładka -> WebP dla strony książek (420x630) i półki na głównej (300x450)
// Użycie: node scripts/tools/img-webp.js <plik.jpg> <nazwa, np. book17>
// Jednorazowo: cd scripts/tools && npm.cmd install
const sharp = require('sharp'), path = require('path');
const root = path.join(__dirname, '..', '..');
const [src, name] = process.argv.slice(2);
if (!src || !name) { console.error('Użycie: node scripts/tools/img-webp.js <plik.jpg> <nazwa>'); process.exit(1); }
(async () => {
  for (const [dir, w, h] of [['covers', 420, 630], ['home', 300, 450]]) {
    const out = path.join(root, 'assets/img', dir, name + '.webp');
    const info = await sharp(path.resolve(src)).resize(w, h, { fit: 'cover' }).webp({ quality: 82, effort: 6 }).toFile(out);
    console.log(`${dir}/${name}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  }
})().catch(e => { console.error(e); process.exit(1); });
