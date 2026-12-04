// style.css?v=N -> N+1 na stronach głównych, potem przebudowa wersji językowych
// Użycie: node scripts/tools/bump-css.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
for (const n of fs.readdirSync(root).filter(n => n.endsWith('.html'))) {
  const p = path.join(root, n), s = fs.readFileSync(p, 'utf8');
  const m = s.match(/style\.css\?v=(\d+)/);
  if (m) fs.writeFileSync(p, s.split(m[0]).join(`style.css?v=${+m[1] + 1}`), 'utf8');
}
require(path.join(root, 'scripts/build-pages')).build();
