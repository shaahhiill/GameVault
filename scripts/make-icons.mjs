/** Draws the favicon, app icons and link-preview picture from the logo's shield. Usage: npm run icons */
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import sharp from 'sharp';

const [, shape] = (await readFile('src/components/ui/BrandMark.tsx', 'utf8')).match(/ d="([^"]+)"/);
const [, outline] = (await readFile('public/shield.svg', 'utf8')).match(/ d="([^"]+)"/);

/** The mark on a dark square. `fill` is the share of the square's height the shield takes. */
const icon = (fill, radius) => {
  const height = 100 * fill;
  const scale = height / 786;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${radius}" fill="#121316"/><path transform="translate(${50 - 296 * scale} ${(100 - height) / 2}) scale(${scale})" fill="#FF9800" fill-rule="evenodd" d="${shape}"/></svg>`;
};
const png = (svg, size) => sharp(Buffer.from(svg), {density: 400}).resize(size, size).png().toBuffer();

await mkdir('public/icons', {recursive: true});
await writeFile('src/app/icon.svg', icon(0.8, 20));
await writeFile('src/app/apple-icon.png', await png(icon(0.68, 0), 180));
await writeFile('public/icons/icon-192.png', await png(icon(0.8, 20), 192));
await writeFile('public/icons/icon-512.png', await png(icon(0.8, 20), 512));
await writeFile('public/icons/icon-maskable-512.png', await png(icon(0.6, 0), 512));

// An .ico file is a 22-byte header followed by a PNG.
const small = await png(icon(0.88, 20), 48);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(48, 6);
header.writeUInt8(48, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(small.length, 14);
header.writeUInt32LE(22, 18);
await writeFile('src/app/favicon.ico', Buffer.concat([header, small]));

// The link preview: three games in the shield, like the home page.
const shield = async (name, height) => {
  const width = Math.round(height * 0.753);
  const draw = (inset, fill) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width - inset * 2}" height="${height - inset * 2}" viewBox="0 0 592 786" preserveAspectRatio="none"><path fill="${fill}" d="${outline}"/></svg>`;
  const inset = Math.round(height * 0.036);
  const art = await sharp(`public/images/portrait/${name}-420.webp`)
    .resize(width - inset * 2, height - inset * 2)
    .composite([{input: Buffer.from(draw(inset, '#fff')), blend: 'dest-in'}])
    .png()
    .toBuffer();
  const gap = Math.round(inset * 0.6);
  return sharp(Buffer.from(draw(0, '#F1F2F4')))
    .composite([{input: Buffer.from(draw(gap, '#121316')), left: gap, top: gap}, {input: art, left: inset, top: inset}])
    .png()
    .toBuffer();
};
const [left, centre, right] = await Promise.all([shield('cyberpunk-2077', 410), shield('spider-man-2', 550), shield('forza-horizon-5', 410)]);
await sharp({create: {width: 1200, height: 630, channels: 3, background: '#121316'}})
  .composite([{input: left, left: 120, top: 110}, {input: right, left: 771, top: 110}, {input: centre, left: 393, top: 40}])
  .jpeg({quality: 84})
  .toFile('public/share.jpg');
