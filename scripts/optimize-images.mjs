// Generates responsive AVIF/WebP/JPEG variants of the foundation photographs.
// Usage: node scripts/optimize-images.mjs   (requires the `sharp` dev dependency)
import sharp from 'sharp';
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const SRC = 'public/images';
const OUT = 'public/images/opt';
const PHOTOS = [
  'edu-20', 'edu-21', 'edu-4', 'edu-5', 'sport-13', 'youth-empo-1', 'youth-empo-2',
  'Edu-1', 'edu-2', 'edu-9', 'civic-1', 'civic-2', 'sport-1', 'youth-acq-1', 'youth-emp-4',
];
const WIDTHS = [480, 960, 1440];

mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const name of PHOTOS) {
  const file = path.join(SRC, `${name}.jpg`);
  if (!existsSync(file)) continue;
  const meta = await sharp(file).metadata();
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, meta.width)))].filter((w, i, a) => i === a.length - 1 || a[a.length - 1] / w > 1.15);
  manifest[name.toLowerCase()] = { widths, width: meta.width, height: meta.height };
  for (const w of widths) {
    const width = w;
    const base = sharp(file).rotate().resize({ width, withoutEnlargement: true });
    const slug = name.toLowerCase();
    await base.clone().avif({ quality: 52, effort: 4 }).toFile(`${OUT}/${slug}-${w}.avif`);
    await base.clone().webp({ quality: 72 }).toFile(`${OUT}/${slug}-${w}.webp`);
    await base.clone().jpeg({ quality: 76, mozjpeg: true }).toFile(`${OUT}/${slug}-${w}.jpg`);
  }
  console.log('optimised', name, meta.width + 'x' + meta.height);
}

writeFileSync('src/data/imageManifest.json', JSON.stringify(manifest, null, 2) + '\n');
