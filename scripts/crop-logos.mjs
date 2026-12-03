// Crops company logos for the 44px timeline badge. Run: node scripts/crop-logos.mjs
// PSS: the supplied logo (tzbportal.sk) includes text that is illegible at 44px → keep the symbol only.
import sharp from 'sharp';

await sharp(new URL('./logo-sources/pss.jpg', import.meta.url).pathname)
  .extract({ left: 80, top: 50, width: 255, height: 255 })
  .png()
  .toFile(new URL('../src/assets/companies/pss.png', import.meta.url).pathname);
console.log('wrote src/assets/companies/pss.png');

// Codex: OpenAI knot from 1000logos.net (URL supplied by Michal), black on white JPG.
// Crop the knot and turn darkness into alpha → black PNG with transparency, used as a CSS mask (theme-aware colour).
{
  const src = new URL('./logo-sources/codex.jpg', import.meta.url).pathname;
  const box = { left: 143, top: 30, width: 220, height: 220 };
  const alpha = await sharp(src).extract(box).greyscale().negate().raw().toBuffer();
  await sharp({ create: { width: box.width, height: box.height, channels: 3, background: '#000000' } })
    .joinChannel(alpha, { raw: { width: box.width, height: box.height, channels: 1 } })
    .png()
    .toFile(new URL('../src/assets/tech/codex.png', import.meta.url).pathname);
  console.log('wrote src/assets/tech/codex.png');
}
