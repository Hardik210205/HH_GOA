import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Automatically copy generated high-res OG banner image to public/og-banner.png
try {
  const ogSrc = `C:\\Users\\HARDIK\\.gemini\\antigravity-ide\\brain\\d6b0af10-e161-4be5-b596-9c8c86ad9f0d\\og_banner_1786644877683.png`;
  const publicDir = path.resolve(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  const ogDest = path.join(publicDir, 'og-banner.png');
  if (fs.existsSync(ogSrc)) {
    fs.copyFileSync(ogSrc, ogDest);
    console.log('Successfully synced og-banner.png to public/ directory!');
  }
} catch (err) {
  console.warn('OG Banner sync notice:', err);
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  }
});
