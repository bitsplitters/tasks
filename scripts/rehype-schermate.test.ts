/*
 * Le immagini delle funzionalità (spec 2026-12-08-immagini-delle-funzionalita-design.md, §6, nel repo
 * team-tasks-manager): il plugin che completa i blocchi `data-schermata` nella pipeline Markdown vera di Astro, poi i
 * file del sito. Ogni schermata citata da una pagina ha le sue due immagini nella lingua della pagina, e ogni immagine
 * di public/screens è citata da una pagina della sua lingua. Si lancia dalla cartella tasks con
 * `node --test "scripts/*.test.ts"`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import rehypeSchermate, { misureDelPng, schermateDi } from '../src/lib/rehype-schermate.mjs';
import { LINGUE_PUBBLICATE } from '../src/i18n/lingue.ts';

/** L'inizio di un PNG di quelle misure: la firma e l'intestazione IHDR, che è tutto quello che il plugin legge. */
function testaDiPng(larghezza: number, altezza: number): Buffer {
  const b = Buffer.alloc(24);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b, 0);
  b.writeUInt32BE(13, 8);
  b.write('IHDR', 12, 'latin1');
  b.writeUInt32BE(larghezza, 16);
  b.writeUInt32BE(altezza, 20);
  return b;
}

// Una cartella delle immagini finta: prova in inglese, prova in italiano con altre misure, solo-desktop senza il file
// del telefono.
const schermi = mkdtempSync(join(tmpdir(), 'schermate-'));
mkdirSync(join(schermi, 'it'));
writeFileSync(join(schermi, 'prova-desktop.png'), testaDiPng(1738, 916));
writeFileSync(join(schermi, 'prova-mobile.png'), testaDiPng(908, 1179));
writeFileSync(join(schermi, 'it', 'prova-desktop.png'), testaDiPng(1844, 916));
writeFileSync(join(schermi, 'it', 'prova-mobile.png'), testaDiPng(932, 1178));
writeFileSync(join(schermi, 'solo-desktop-desktop.png'), testaDiPng(100, 100));

const processore = await createMarkdownProcessor({
  syntaxHighlight: false,
  rehypePlugins: [[rehypeSchermate, { cartella: schermi }]],
});

/** Una cartella content finta: docs/<nome>.md in inglese, traduzioni/it/<nome>.md in italiano. */
const contenuti = mkdtempSync(join(tmpdir(), 'schermate-md-'));
mkdirSync(join(contenuti, 'docs'));
mkdirSync(join(contenuti, 'traduzioni', 'it'), { recursive: true });
const rendi = (relativo: string, md: string) => {
  const percorso = join(contenuti, relativo);
  writeFileSync(percorso, md);
  return processore.render(md, { frontmatter: {}, fileURL: pathToFileURL(percorso) });
};

const blocco = (nome: string, alt: string) =>
  `## Sezione\n\n<picture class="screen-steps" data-schermata="${nome}">\n  <img alt="${alt}" />\n</picture>\n\nIl testo.\n`;

test('le misure di un PNG vengono dalla sua intestazione', () => {
  assert.deepEqual(misureDelPng(join(schermi, 'prova-desktop.png')), { larghezza: 1738, altezza: 916 });
});

test('una pagina inglese prende i file di public/screens, a metà dei loro pixel', async () => {
  const { code } = await rendi(join('docs', 'pagina.md'), blocco('prova', 'Il menu → la modale'));
  assert.match(code, /<picture class="screen-steps">\s*<source media="\(max-width: 640px\)" srcset="\/screens\/prova-mobile\.png" width="454" height="590">/);
  assert.match(code, /<img src="\/screens\/prova-desktop\.png" width="869" height="458" loading="lazy" decoding="async" alt="Il menu → la modale">/);
  assert.doesNotMatch(code, /data-schermata/);
  assert.match(code, /<p>Il testo\.<\/p>/);
});

test('una traduzione prende i file della sua lingua', async () => {
  const { code } = await rendi(join('traduzioni', 'it', 'pagina.md'), blocco('prova', 'Il menu'));
  assert.match(code, /srcset="\/screens\/it\/prova-mobile\.png" width="466" height="589"/);
  assert.match(code, /src="\/screens\/it\/prova-desktop\.png" width="922" height="458"/);
});

test('un file che manca ferma la build col suo nome', async () => {
  await assert.rejects(rendi(join('docs', 'manca.md'), blocco('solo-desktop', 'x')), /manca .*solo-desktop-mobile\.png/);
  await assert.rejects(rendi(join('traduzioni', 'it', 'manca.md'), blocco('solo-desktop', 'x')), /manca .*it.solo-desktop-mobile\.png/);
});

test('un data-schermata in un\'altra forma è un errore, non un\'immagine che sparisce', async () => {
  const storto = '<picture data-schermata="prova" class="screen-steps">\n  <img alt="x" />\n</picture>\n';
  await assert.rejects(rendi(join('docs', 'storto.md'), storto), /fuori dalla forma/);
});

// I file del sito.
const RADICE = join(import.meta.dirname, '..');
const SCHERMI = join(RADICE, 'public', 'screens');
/**
 * Le immagini della lista di Getting started (list-desktop.png, list-mobile.png) non passano dal plugin: sono a 1×,
 * nella cornice `.screen`, fatte da scripts/schermate-lista.cjs, e la home le usa come anteprima.
 */
const FUORI_DAL_PLUGIN = /^list-(desktop|mobile)\.png$/;

/** Le pagine Markdown di una lingua: la documentazione e i casi d'uso. */
function pagine(prefisso: string): string[] {
  const cartelle = prefisso
    ? [join(RADICE, 'src', 'content', 'traduzioni', prefisso), join(RADICE, 'src', 'content', 'traduzioni-casi', prefisso)]
    : [join(RADICE, 'src', 'content', 'docs'), join(RADICE, 'src', 'content', 'use-cases')];
  return cartelle.filter((c) => existsSync(c))
    .flatMap((c) => readdirSync(c).filter((f) => f.endsWith('.md')).map((f) => join(c, f)));
}

test('ogni schermata citata da una pagina ha le sue due immagini nella lingua della pagina', () => {
  const mancano: string[] = [];
  for (const { prefisso } of LINGUE_PUBBLICATE) {
    for (const pagina of pagine(prefisso)) {
      for (const nome of schermateDi(readFileSync(pagina, 'utf8'))) {
        for (const misura of ['desktop', 'mobile']) {
          const file = join(SCHERMI, prefisso, `${nome}-${misura}.png`);
          if (!existsSync(file)) mancano.push(`${pagina}: ${file}`);
        }
      }
    }
  }
  assert.deepEqual(mancano, []);
});

test('ogni immagine di public/screens è citata da una pagina della sua lingua', () => {
  const orfane: string[] = [];
  for (const { prefisso } of LINGUE_PUBBLICATE) {
    const cartella = join(SCHERMI, prefisso);
    if (!existsSync(cartella)) continue;
    const citate = new Set(pagine(prefisso).flatMap((p) => schermateDi(readFileSync(p, 'utf8'))));
    for (const f of readdirSync(cartella).filter((x) => x.endsWith('.png') && !FUORI_DAL_PLUGIN.test(x))) {
      const nome = f.replace(/-(desktop|mobile)\.png$/, '');
      if (!citate.has(nome)) orfane.push(join(cartella, f));
    }
  }
  assert.deepEqual(orfane, []);
});
