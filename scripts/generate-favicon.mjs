// Generates public/favicon.svg and public/favicon.ico (gradient "M"). Run: node scripts/generate-favicon.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
  <rect width="64" height="64" rx="16" fill="url(#g)"/>
  <path d="M17 46V19h5.5L32 33.5 41.5 19H47v27h-6V30.5L33.6 41.6h-3.2L23 30.5V46z" fill="#fff"/>
</svg>
`;
writeFileSync(new URL('../public/favicon.svg', import.meta.url), svg);

// ICO container with a single 32×32 PNG image (supported by every current browser).
const png = await sharp(Buffer.from(svg)).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18); // image data offset
writeFileSync(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([header, png]));
console.log('wrote public/favicon.svg and public/favicon.ico');
