// Przebudowa wersji językowych. Użycie: node scripts/tools/build.js
const path = require('path');
process.chdir(path.join(__dirname, '..', '..'));
require('../build-pages').build();
