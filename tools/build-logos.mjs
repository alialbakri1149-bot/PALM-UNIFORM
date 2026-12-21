// Builds every PALM UNIFORM logo file in ../brand/ and the inline <symbol>s
// used by the HTML pages. Text is turned into outlines, so the SVGs look the
// same everywhere, with or without the font installed.
//   cd tools && npm install && npm run logos
import opentype from 'opentype.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'brand');
mkdirSync(out, { recursive: true });

const fontFile = (s, w) => join(here, 'node_modules/@fontsource/readex-pro/files', `readex-pro-${s}-${w}-normal.woff`);
const load = (s, w) => { const b = readFileSync(fontFile(s, w)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const latin700 = load('latin', 700);
const latin400 = load('latin', 400);
const arabic600 = load('arabic', 600);

export const C = { green: '#0E3B2E', leaf: '#1F6B4F', sand: '#EFE6D3', gold: '#D4A537', white: '#FFFFFF', ink: '#0A1F18' };

const r = n => Math.round(n * 100) / 100;

// ---------- Emblem: palm tree = shirt placket (trunk + buttons) + collar + fronds
// a leaf from the crown c to tip t: upper edge bends through u, lower edge through l
const leaf = (c, t, u, l) => `M${c[0]} ${c[1]}Q${u[0]} ${u[1]} ${t[0]} ${t[1]}Q${l[0]} ${l[1]} ${c[0]} ${c[1]}Z`;
const mirror = ([x, y]) => [120 - x, y];

function emblemParts() {
  const c = [60, 40];
  const left = [
    [[6, 62], [18, 18], [30, 44]],   // long low frond
    [[14, 30], [30, 6], [36, 34]],   // middle frond
    [[42, 10], [40, 28], [54, 18]],  // short top frond
  ];
  const fronds = [];
  for (const [t, u, l] of left) {
    fronds.push(leaf(c, t, u, l));
    fronds.push(leaf(c, mirror(t), mirror(u), mirror(l)));
  }
  // trunk: gently tapering column
  const trunk = 'M52 114C53.5 94 54.5 74 55 50L65 50C65.5 74 66.5 94 68 114Z';
  // collar: two pointed flaps opening under the crown
  const collar = 'M60 62L42 46L53 41.5L60 53L67 41.5L78 46Z';
  const buttons = [72, 86, 100].map(y => ({ x: 60, y, r: 2.8 }));
  return { fronds, trunk, collar, buttons };
}

function emblemSVG({ fg = C.green, leaf = fg, accent = C.gold, collarFill = accent, bg = null, ring = null }) {
  const p = emblemParts();
  let s = '';
  if (bg) s += `<circle cx="60" cy="60" r="58" fill="${bg}"/>`;
  if (ring) s += `<circle cx="60" cy="60" r="53" fill="none" stroke="${ring}" stroke-width="1.6"/>`;
  s += `<g fill="${leaf}">${p.fronds.map(d => `<path d="${d}"/>`).join('')}</g>`;
  s += `<path d="${p.trunk}" fill="${fg}"/>`;
  s += `<path d="${p.collar}" fill="${collarFill}"/>`;
  s += p.buttons.map(b => `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${accent}"/>`).join('');
  return s;
}

// ---------- Wordmark
function textPath(font, text, size, x, y, spacing = 0) {
  let cur = x, d = '';
  const glyphs = font.stringToGlyphs(text);
  glyphs.forEach((g, i) => {
    d += g.getPath(cur, y, size).toPathData(2);
    cur += g.advanceWidth * size / font.unitsPerEm + spacing;
    if (i < glyphs.length - 1) cur += font.getKerningValue(g, glyphs[i + 1]) * size / font.unitsPerEm;
  });
  return { d, width: cur - x - spacing };
}
function bbox(d) {
  const p = new opentype.Path(); // parse via quick regex
  const nums = d.match(/-?\d+(\.\d+)?/g).map(Number);
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i + 1 < nums.length; i += 2) { minX = Math.min(minX, nums[i]); maxX = Math.max(maxX, nums[i]); minY = Math.min(minY, nums[i + 1]); maxY = Math.max(maxY, nums[i + 1]); }
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
}

// "PALM" heavy, "UNIFORM" light and spaced to the same width
const palm = textPath(latin700, 'PALM', 100, 0, 100, 2);
const uniRaw = textPath(latin400, 'UNIFORM', 30, 0, 0, 0);
const uniSpacing = (palm.width - uniRaw.width) / 6;
const uni = textPath(latin400, 'UNIFORM', 30, 0, 146, uniSpacing);
const palmBox = bbox(palm.d), uniBox = bbox(uni.d);

// one-line wordmark for small uses
const oneLine1 = textPath(latin700, 'PALM', 60, 0, 60, 1);
const oneLine2 = textPath(latin400, 'UNIFORM', 60, oneLine1.width + 22, 60, 1);

// Arabic name (opentype.js applies Arabic joining forms)
const arText = 'بالم يونيفورم';
const arOpts = { features: { liga: true, rlig: true, init: true, medi: true, fina: true } };
const [arW1, arW2] = arText.split(' ');             // right word, left word
const arLeft = arabic600.getPath(arW2, 0, 80, 64, arOpts);
const arLeftW = arabic600.getAdvanceWidth(arW2, 64, arOpts);
const arRight = arabic600.getPath(arW1, arLeftW + 20, 80, 64, arOpts);
const ar = { d: arLeft.toPathData(2) + arRight.toPathData(2) };
const arBox = bbox(ar.d);

// ---------- Compose files
const svg = (vb, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

function stacked({ word = C.green, sub = C.green, emb = {} }) {
  // emblem 120 wide on the left, text block on the right
  const tx = 136, s = 0.62;
  const textH = (uniBox.maxY - palmBox.minY) * s;
  const ty = 60 - textH / 2 - palmBox.minY * s;
  return {
    vb: `0 0 ${r(tx + palm.width * s + 4)} 120`,
    body: `<g>${emblemSVG(emb)}</g><g transform="translate(${tx} ${r(ty)}) scale(${s})"><path d="${palm.d}" fill="${word}"/><path d="${uni.d}" fill="${sub}"/></g>`,
  };
}
function vertical({ word = C.green, sub = C.green, emb = {} }) {
  const s = 0.9, w = palm.width * s;
  const W = Math.max(w, 120) + 20;
  const ex = (W - 120) / 2;
  const tx = (W - w) / 2;
  return {
    vb: `0 0 ${r(W)} ${r(140 + 146 * s)}`,
    body: `<g transform="translate(${r(ex)} 0)">${emblemSVG(emb)}</g><g transform="translate(${r(tx)} ${r(130 - palmBox.minY * s)}) scale(${s})"><path d="${palm.d}" fill="${word}"/><path d="${uni.d}" fill="${sub}"/></g>`,
  };
}

const files = {
  'logo-horizontal.svg': stacked({ emb: {} }),
  'logo-horizontal-reversed.svg': stacked({ word: C.white, sub: C.sand, emb: { fg: C.white, leaf: C.sand, accent: C.gold } }),
  'logo-horizontal-black.svg': stacked({ word: '#000', sub: '#000', emb: { fg: '#000', accent: '#000', collarFill: '#000' } }),
  'logo-vertical.svg': vertical({ emb: {} }),
  'logo-vertical-reversed.svg': vertical({ word: C.white, sub: C.sand, emb: { fg: C.white, leaf: C.sand, accent: C.gold } }),
};
for (const [name, f] of Object.entries(files)) writeFileSync(join(out, name), svg(f.vb, f.body, 'PALM UNIFORM'));

writeFileSync(join(out, 'emblem.svg'), svg('0 0 120 120', emblemSVG({}), 'PALM UNIFORM emblem'));
writeFileSync(join(out, 'emblem-badge.svg'), svg('0 0 120 120', emblemSVG({ fg: C.white, leaf: C.sand, accent: C.gold, bg: C.green, ring: C.gold }), 'PALM UNIFORM badge'));
writeFileSync(join(out, 'emblem-gold.svg'), svg('0 0 120 120', emblemSVG({ fg: C.green, leaf: C.green, accent: C.white, collarFill: C.white, bg: C.gold }), 'PALM UNIFORM gold badge'));
writeFileSync(join(out, 'favicon.svg'), svg('0 0 120 120', `<rect width="120" height="120" rx="26" fill="${C.green}"/><g transform="translate(6 2) scale(0.9)">${emblemSVG({ fg: C.white, leaf: C.sand, accent: C.gold })}</g>`, 'PALM UNIFORM'));

const olW = oneLine2.width + oneLine1.width + 22;
writeFileSync(join(out, 'wordmark.svg'), svg(`0 ${r(bbox(oneLine1.d).minY - 2)} ${r(olW + 2)} ${r(bbox(oneLine1.d).h + 4)}`, `<g fill="${C.green}"><path d="${oneLine1.d}"/><path d="${oneLine2.d}"/></g>`, 'PALM UNIFORM'));
writeFileSync(join(out, 'wordmark-arabic.svg'), svg(`${r(arBox.minX - 2)} ${r(arBox.minY - 4)} ${r(arBox.w + 4)} ${r(arBox.h + 8)}`, `<path d="${ar.d}" fill="${C.green}"/>`, 'بالم يونيفورم'));

// ---------- Symbols for the HTML pages (colours follow CSS custom properties)
const P = emblemParts();
const sym = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="emblem" viewBox="0 0 120 120"><g fill="var(--e-leaf,var(--e-fg,#0E3B2E))">${P.fronds.map(d => `<path d="${d}"/>`).join('')}</g><path d="${P.trunk}" fill="var(--e-fg,#0E3B2E)"/><path d="${P.collar}" fill="var(--e-collar,var(--e-acc,#D4A537))"/>${P.buttons.map(b => `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="var(--e-acc,#D4A537)"/>`).join('')}</symbol>
<symbol id="wordmark" viewBox="${r(palmBox.minX - 2)} ${r(palmBox.minY - 2)} ${r(palm.width + 4)} ${r(uniBox.maxY - palmBox.minY + 4)}"><path d="${palm.d}" fill="var(--w-fg,currentColor)"/><path d="${uni.d}" fill="var(--w-sub,var(--w-fg,currentColor))"/></symbol>
<symbol id="wordmark-line" viewBox="0 ${r(bbox(oneLine1.d).minY - 2)} ${r(olW + 2)} ${r(bbox(oneLine1.d).h + 4)}"><path d="${oneLine1.d}" fill="var(--w-fg,currentColor)"/><path d="${oneLine2.d}" fill="var(--w-sub,var(--w-fg,currentColor))"/></symbol>
<symbol id="wordmark-ar" viewBox="${r(arBox.minX - 2)} ${r(arBox.minY - 4)} ${r(arBox.w + 4)} ${r(arBox.h + 8)}"><path d="${ar.d}" fill="currentColor"/></symbol>
</svg>`;
writeFileSync(join(here, 'symbols.html'), sym + '\n');

// Paste the symbols into each page between the markers.
for (const page of ['index.html', 'brand.html']) {
  const fp = join(here, '..', page);
  let html;
  try { html = readFileSync(fp, 'utf8'); } catch { continue; }
  html = html.replace(/<!--symbols-->[\s\S]*?<!--\/symbols-->/, `<!--symbols-->${sym}<!--/symbols-->`);
  writeFileSync(fp, html);
}
console.log('logos written to', out);
