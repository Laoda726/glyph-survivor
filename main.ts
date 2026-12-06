const fs = require('fs');
const path = require('path');

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// 1. 复制游戏主文件
const srcPath = path.join(botDir, 'index.html');
const destPath = path.join(outDir, 'index.html');
if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    fs.chmodSync(destPath, 0o644);
}

// 2. 自动生成裁判机需要的 dossier.json
const dossierPath = path.join(outDir, 'dossier.json');
const dossierData = {
    title: "Glyph Survivor",
    type: "word-game"
};
fs.writeFileSync(dossierPath, JSON.stringify(dossierData));
fs.chmodSync(dossierPath, 0o644);
