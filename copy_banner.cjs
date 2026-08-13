const fs = require('fs');
const path = require('path');

const src = `C:\\Users\\HARDIK\\.gemini\\antigravity-ide\\brain\\d6b0af10-e161-4be5-b596-9c8c86ad9f0d\\og_banner_1786644877683.png`;
const destDir = `d:\\FFINGOA\\public`;
const dest = path.join(destDir, 'og-banner.png');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

fs.copyFileSync(src, dest);
console.log('Successfully copied og-banner.png to public/ directory!');
