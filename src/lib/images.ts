import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/{profile,projects,hobbies,companies,schools,tech}/*.{png,jpg,jpeg,webp,avif,svg}', { eager: true });

/** Resolves a data `image`/`photo` value like 'projects/ms-uikit.png' to an Astro image (src/assets/…). */
export function assetImage(path: string): ImageMetadata {
  const hit = files[`../assets/${path}`];
  if (!hit) throw new Error(`Image not found in src/assets: ${path}`);
  return hit.default;
}
