// Crops company logos for the 44px timeline badge. Run: node scripts/crop-logos.mjs
// PSS: the supplied logo (tzbportal.sk) includes text that is illegible at 44px → keep the symbol only.
import sharp from 'sharp';

await sharp(new URL('./logo-sources/pss.jpg', import.meta.url).pathname)
  .extract({ left: 80, top: 50, width: 255, height: 255 })
  .png()
  .toFile(new URL('../src/assets/companies/pss.png', import.meta.url).pathname);
console.log('wrote src/assets/companies/pss.png');
