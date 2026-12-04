// Generates public/og.png (1200×630) from an inline SVG. Run: node scripts/generate-og.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.7"><stop offset="0" stop-color="#6366f1" stop-opacity=".28"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0f1115"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <circle cx="140" cy="170" r="52" fill="url(#a)"/>
  <text x="140" y="188" text-anchor="middle" font-family="Inter, DejaVu Sans, sans-serif" font-size="50" font-weight="700" fill="#fff">M</text>
  <text x="88" y="330" font-family="Inter, DejaVu Sans, sans-serif" font-size="88" font-weight="700" fill="#f4f4f5">Michal Snopko</text>
  <text x="88" y="400" font-family="Inter, DejaVu Sans, sans-serif" font-size="40" fill="#d4d4d8">Senior Developer</text>
  <text x="88" y="460" font-family="Inter, DejaVu Sans, sans-serif" font-size="30" fill="#9aa0aa">Angular · TypeScript · Java · Spring Boot</text>
  <rect x="88" y="512" width="300" height="6" rx="3" fill="url(#a)"/>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(new URL('../public/og.png', import.meta.url), png);
console.log('wrote public/og.png', png.length, 'bytes');
