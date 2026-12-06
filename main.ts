const fs = require('fs');
const path = require('path');

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const srcPath = path.join(botDir, 'index.html');
const destPath = path.join(outDir, 'index.html');

fs.copyFileSync(srcPath, destPath);
fs.chmodSync(destPath, 0o644);