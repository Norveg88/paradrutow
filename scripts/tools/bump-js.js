// <plik>.js?v=N -> N+1 na stronach głównych, potem przebudowa
// Użycie: node scripts/tools/bump-js.js newsletter
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..'), name = process.argv[2];
if (!name) { console.error('Podaj nazwę pliku js, np. newsletter'); process.exit(1); }
const re = new RegExp(name.replace('.', '\\.') + '\\.js\\?v=(\\d+)');
for (const n of fs.readdirSync(root).filter(n => n.endsWith('.html'))) {
  const p = path.join(root, n), s = fs.readFileSync(p, 'utf8'), m = s.match(re);
  if (m) fs.writeFileSync(p, s.split(m[0]).join(m[0].replace(/\d+$/, String(+m[1] + 1))), 'utf8');
}
require(path.join(root, 'scripts/build-pages')).build();
