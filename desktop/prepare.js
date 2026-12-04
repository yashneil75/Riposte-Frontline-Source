// Copies the built game (../dist) into ./game so it ships inside the app. Run `python3 build.py` at the repo root first.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'dist'), dst = path.join(__dirname, 'game');
if (!fs.existsSync(path.join(src, 'index.html'))) { console.error('dist/index.html missing: run "python3 build.py" first'); process.exit(1); }
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true, filter: (p) => !/[\\/](deck|serveur)([\\/]|$)/.test(p) });
console.log('game copied to', dst);
