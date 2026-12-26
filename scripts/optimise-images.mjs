/**
 * Turns the masters in assets/originals/ into the responsive files the site serves.
 * Writes public/images/** and src/data/images.json. Usage: npm run images
 */
import {mkdir, readdir, rm, writeFile} from 'node:fs/promises';
import {basename, join} from 'node:path';
import sharp from 'sharp';

const SOURCE = 'assets/originals';
const TARGET = 'public/images';

// Horizontal focus (0 left, 1 right) for games that only have landscape artwork.
const PORTRAIT_FOCUS = {
  'call-of-duty-black-ops-6': 0.5,
  'forza-horizon-5': 0.55,
  'zelda-breath-of-the-wild': 1,
  'uncharted-legacy-of-thieves': 0.1,
  'spider-man-2': 0.5,
  'cyberpunk-2077': 0.5,
};

const portrait = (focus) => async (file) => {
  const {width, height} = await sharp(file).metadata();
  const crop = Math.round(height * 0.75);
  return sharp(file).extract({left: Math.round((width - crop) * focus), top: 0, width: crop, height});
};

/** Trims the empty border, then centres the product so every tile looks the same size. */
const onSquare = async (file) => {
  const {data, info} = await sharp(file)
    .flatten({background: '#fff'})
    .linear(1.07, 0) // lifts off-white studio backgrounds to pure white
    .trim({background: '#fff', threshold: 14})
    .resize(880, 880, {fit: 'inside'})
    .toBuffer({resolveWithObject: true});
  const x = 1000 - info.width;
  const y = 1000 - info.height;
  return sharp(data).extend({left: x >> 1, right: x - (x >> 1), top: y >> 1, bottom: y - (y >> 1), background: '#fff'});
};

const cover = async (file) => {
  const {width} = await sharp(file).metadata();
  const image = sharp(await sharp(file).resize(width < 420 ? 420 : 750, width < 420 ? 560 : 1000, {fit: 'cover', kernel: 'lanczos3'}).toBuffer());
  return width < 420 ? image.sharpen({sigma: 0.8, m1: 0.6, m2: 1.4}) : image;
};

const list = async (folder) => (await readdir(join(SOURCE, folder))).map((file) => join(SOURCE, folder, file));
const slug = (file) => basename(file, '.webp');
const manifest = {};

async function emit(key, pipeline, widths) {
  const {data, info} = await (await pipeline).png({compressionLevel: 1}).toBuffer({resolveWithObject: true});
  const sizes = [...new Set(widths.map((width) => Math.min(width, info.width)))];
  await mkdir(join(TARGET, key, '..'), {recursive: true});
  for (const width of sizes) {
    await sharp(data).resize(width).avif({quality: 56, effort: 3}).toFile(join(TARGET, `${key}-${width}.avif`));
  }
  // One WebP for the few browsers without AVIF.
  const fallback = sizes[Math.min(1, sizes.length - 1)];
  await sharp(data).resize(fallback).webp({quality: 78}).toFile(join(TARGET, `${key}-${fallback}.webp`));
  manifest[key] = {width: info.width, height: info.height, sizes, fallback};
}

await rm(TARGET, {recursive: true, force: true});

const jobs = [
  ...(await list('covers')).map((file) => () => emit(`covers/${slug(file)}`, cover(file), [210, 420, 750])),
  ...(await list('hardware')).map((file) => () =>
    emit(`hardware/${slug(file)}`, slug(file) === 'nintendo-switch' ? sharp(file).resize(750, 750, {position: 'centre'}) : onSquare(file), [260, 520, 1000])),
  ...(await list('art')).map((file) => () => emit(`art/${slug(file)}`, sharp(file), [640, 1200, 1920])),
  ...(await list('stores')).map((file) => () => emit(`stores/${slug(file)}`, sharp(file), [520, 1040, 1600])),
  ...Object.entries(PORTRAIT_FOCUS).map(([name, focus]) => async () =>
    emit(`portrait/${name}`, portrait(focus)(join(SOURCE, 'art', `${name}.webp`)), [260, 420, 810])),
];

const worker = async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) await job();
};
await Promise.all(Array.from({length: 3}, worker));

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile('src/data/images.json', `${JSON.stringify(sorted, null, 1)}\n`);
console.log(`${Object.keys(sorted).length} images written to ${TARGET}`);
