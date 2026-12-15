/*
 * IndexNow (scripts/indexnow.mjs): la lettura della sitemap, gli URL da segnalare, il corpo della richiesta e il file
 * della chiave in public/. Si lancia dalla cartella tasks con `node --test "scripts/*.test.ts"`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CHIAVE, HOST, corpo, daSegnalare, vociDellaSitemap } from './indexnow.mjs';

const SITEMAP = (voci: [string, string?][]) =>
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  voci.map(([loc, lastmod]) =>
    `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<xhtml:link rel="alternate" hreflang="it" href="${loc}"/></url>`,
  ).join('') + '</urlset>';

const B = 'https://tasks.bitsplitters.app';

test('la sitemap: ogni URL col suo lastmod, vuoto se manca', () => {
  const voci = vociDellaSitemap(SITEMAP([[`${B}/`], [`${B}/docs/reminders/`, '2026-12-15T06:42:16.000Z']]));
  assert.deepEqual([...voci], [[`${B}/`, ''], [`${B}/docs/reminders/`, '2026-12-15T06:42:16.000Z']]);
});

test('si segnalano gli URL nuovi, quelli col lastmod cambiato e quelli senza lastmod', () => {
  const pubblicata = vociDellaSitemap(SITEMAP([
    [`${B}/`], [`${B}/docs/reminders/`, '2026-12-01T10:00:00.000Z'], [`${B}/docs/tips/`, '2026-12-06T19:30:02.000Z'],
    [`${B}/docs/vecchia/`, '2026-11-01T10:00:00.000Z'],
  ]));
  const nuova = vociDellaSitemap(SITEMAP([
    [`${B}/`], [`${B}/docs/reminders/`, '2026-12-15T06:42:16.000Z'], [`${B}/docs/tips/`, '2026-12-06T19:30:02.000Z'],
    [`${B}/docs/nuova/`, '2026-12-14T10:00:00.000Z'],
  ]));
  assert.deepEqual(daSegnalare(pubblicata, nuova), [`${B}/`, `${B}/docs/reminders/`, `${B}/docs/nuova/`]);
  assert.equal(daSegnalare(new Map(), nuova).length, 4);
});

test('il corpo porta solo URL di questo host, con la chiave e dove trovarla', () => {
  const dati = corpo([`${B}/docs/`, 'https://bitsplitters.app/']);
  assert.deepEqual(dati, {
    host: HOST, key: CHIAVE, keyLocation: `https://${HOST}/${CHIAVE}.txt`, urlList: [`${B}/docs/`],
  });
});

test('il file della chiave è pubblicato e contiene solo la chiave', async () => {
  assert.match(CHIAVE, /^[0-9a-f]{32}$/);
  const testo = await readFile(new URL(`../public/${CHIAVE}.txt`, import.meta.url), 'utf8');
  assert.equal(testo, CHIAVE);
});
