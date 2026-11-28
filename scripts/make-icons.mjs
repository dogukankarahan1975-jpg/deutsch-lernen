// Erzeugt die App-Icons (PNG) aus einer SVG-Vorlage mit Playwright/Chromium.
// Aufruf: npm run icons   (Ergebnis liegt in public/icons/)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';

// Playwright ist in der Entwicklungsumgebung global installiert (require findet es über NODE_PATH).
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const OUT = new URL('../public/icons/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const PETROL = '#0E5E63';
const CREAM = '#FBF8F3';
const AMBER = '#E0A43A';

// Großes „Ä" aus Linien (unabhängig von Schriftarten) + kleiner Balken als Akzent.
function glyph(scale = 1) {
  const s = (v) => 256 + (v - 256) * scale;
  const w = 54 * scale;
  return `
    <g fill="none" stroke="${CREAM}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="${s(150)},${s(388)} ${s(256)},${s(150)} ${s(362)},${s(388)}" />
      <line x1="${s(192)}" y1="${s(302)}" x2="${s(320)}" y2="${s(302)}" />
    </g>
    <circle cx="${s(206)}" cy="${s(92)}" r="${30 * scale}" fill="${CREAM}" />
    <circle cx="${s(306)}" cy="${s(92)}" r="${30 * scale}" fill="${CREAM}" />
    <rect x="${s(176)}" y="${s(430)}" width="${160 * scale}" height="${26 * scale}" rx="${13 * scale}" fill="${AMBER}" />`;
}

const svgRounded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="${PETROL}"/>${glyph(0.92)}</svg>`;
const svgFull = (scale) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${PETROL}"/>${glyph(scale)}</svg>`;

writeFileSync(new URL('favicon.svg', OUT), svgRounded);

const targets = [
  { file: 'icon-192.png', size: 192, svg: svgRounded, transparent: true },
  { file: 'icon-512.png', size: 512, svg: svgRounded, transparent: true },
  { file: 'maskable-512.png', size: 512, svg: svgFull(0.7), transparent: false },
  { file: 'apple-touch-icon.png', size: 180, svg: svgFull(0.86), transparent: false },
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const t of targets) {
  await page.setViewportSize({ width: t.size, height: t.size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${t.svg.replace('<svg ', `<svg width="${t.size}" height="${t.size}" `)}</body></html>`,
  );
  await page.screenshot({ path: new URL(t.file, OUT).pathname, omitBackground: t.transparent });
  console.log('✓', t.file);
}
await browser.close();
