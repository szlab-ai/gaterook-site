// Downsample nothing. Keep the UI at its captured 2x size for HiDPI viewing.
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const source = process.argv[2];
if (!source) throw new Error('Pass the directory containing the exported macOS locale folders');
await mkdir('public/screens', {recursive: true});
for (const [folder, language] of [['en-US', 'en'], ['zh-Hans', 'zh']]) {
  const shot = sharp(join(source, folder, 'GateRook-window.png'));
  const { width, height } = await shot.metadata();
  if (width !== 2560 || height !== 1600) throw new Error('Unexpected workspace capture size');
  await shot.webp({quality:94, alphaQuality:100, effort:6, smartSubsample:true})
    .toFile('public/screens/gaterook-' + language + '.webp');
}
