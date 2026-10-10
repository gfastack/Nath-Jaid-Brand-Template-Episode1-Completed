// Derives web-ready logo files from the approved SVGs in brand/logo.
// The brand files stay the source of truth: this script only tightens the
// viewBox (and drops the small subline for the header lockup). It never
// recolors or redraws the artwork.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const SRC = new URL('../brand/logo/', import.meta.url);
const OUT = new URL('../public/brand/', import.meta.url);

const variants = [
  {
    // Header: Concept 1 wordmark letters only (subline is unreadable at header size).
    from: 'concept1-serif-wordmark-transparent.svg',
    to: 'wordmark.svg',
    viewBox: '124 208 950 148',
    keepPaths: [0, 1, 2],
    dropLines: true,
  },
  {
    // Footer: full Concept 1 lockup in Cream for the Evergreen background.
    from: 'concept1-serif-wordmark-on-evergreen-transparent.svg',
    to: 'wordmark-lockup-cream.svg',
    viewBox: '124 208 950 216',
  },
  {
    // Favicon / small spaces: Concept 2 monogram seal, cropped to the circle.
    from: 'concept2-monogram-seal.svg',
    to: 'seal.svg',
    viewBox: '216 96 468 468',
    keepBackground: true,
  },
];

await mkdir(OUT, { recursive: true });

for (const v of variants) {
  let svg = await readFile(new URL(v.from, SRC), 'utf8');
  const [w, h] = v.viewBox.split(' ').slice(2);
  svg = svg.replace(/<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v.viewBox}" width="${w}" height="${h}">`);
  if (v.keepPaths) {
    let i = 0;
    svg = svg.replace(/<path [^>]*\/>/g, (m) => (v.keepPaths.includes(i++) ? m : ''));
  }
  if (v.dropLines) svg = svg.replace(/<line [^>]*\/>/g, '');
  if (v.keepBackground) {
    // Rounded cream tile so the favicon reads on dark browser chrome.
    const [x, y] = v.viewBox.split(' ');
    svg = svg.replace(/<rect [^>]*\/>/, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="96" fill="#F7F2E8"/>`);
  }
  await writeFile(new URL(v.to, OUT), svg);
  console.log(`logo: ${v.from} -> public/brand/${v.to}`);
}
