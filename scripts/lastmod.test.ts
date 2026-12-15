/*
 * Il `lastmod` della sitemap (src/lib/lastmod.mjs): le date dal log di git, i file di ogni pagina, la data più recente.
 * Si lancia dalla cartella tasks con `node --test "scripts/*.test.ts"`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dateDalLog, dateDaGit, fileDellaPagina, lastmodDi } from '../src/lib/lastmod.mjs';

const PREFISSI = ['it', 'de', 'fr', 'es', 'es-419', 'pt-br'];
const RADICE = fileURLToPath(new URL('..', import.meta.url));

test('dal log vince il commit più recente di ogni file', () => {
  const log = '\x002026-12-15T07:41:04+01:00\n\nsrc/a.md\nsrc/b.md\n\x002026-12-01T10:00:00+01:00\n\nsrc/a.md\nsrc/c.md\n';
  const date = dateDalLog(log);
  assert.equal(date.get('src/a.md'), '2026-12-15T07:41:04+01:00');
  assert.equal(date.get('src/b.md'), '2026-12-15T07:41:04+01:00');
  assert.equal(date.get('src/c.md'), '2026-12-01T10:00:00+01:00');
  assert.equal(date.size, 3);
});

test('i file delle pagine: documentazione, casi d\'uso, pagine legali, in ogni lingua', () => {
  assert.deepEqual(fileDellaPagina('/docs/reminders/', PREFISSI), ['src/content/docs/reminders.md']);
  assert.deepEqual(fileDellaPagina('/es-419/docs/reminders/', PREFISSI), [
    'src/content/traduzioni/es-419/reminders.md',
    'src/content/docs/reminders.md',
  ]);
  assert.deepEqual(fileDellaPagina('/use-cases/staff-team/', PREFISSI), ['src/content/use-cases/staff-team.md']);
  assert.deepEqual(fileDellaPagina('/pt-br/use-cases/staff-team/', PREFISSI), [
    'src/content/traduzioni-casi/pt-br/staff-team.md',
    'src/content/use-cases/staff-team.md',
  ]);
  assert.deepEqual(fileDellaPagina('/privacy/', PREFISSI), ['src/pages/privacy.md']);
  assert.deepEqual(fileDellaPagina('/fr/terms/', PREFISSI), ['src/pages/fr/terms.md']);
  assert.deepEqual(fileDellaPagina('/compare/discord-to-do-list-bots/', PREFISSI), [
    'src/pages/compare/discord-to-do-list-bots.md',
  ]);
  assert.deepEqual(fileDellaPagina('/es-419/guides/to-do-list-in-discord/', PREFISSI), [
    'src/pages/es-419/guides/to-do-list-in-discord.md',
  ]);
});

test('le pagine fatte di componenti non hanno un file', () => {
  for (const p of ['/', '/it/', '/docs/', '/de/docs/', '/use-cases/', '/premium/', '/fr/beta/']) {
    assert.deepEqual(fileDellaPagina(p, PREFISSI), [], p);
  }
});

test('la data è la più recente fra traduzione e inglese, in UTC', () => {
  const date = new Map([
    ['src/content/traduzioni/it/reminders.md', '2026-12-01T10:00:00+01:00'],
    ['src/content/docs/reminders.md', '2026-12-15T07:41:04+01:00'],
  ]);
  assert.equal(lastmodDi('/it/docs/reminders/', PREFISSI, date, RADICE), '2026-12-15T06:41:04.000Z');
  assert.equal(lastmodDi('/it/docs/inesistente/', PREFISSI, date, RADICE), undefined);
  assert.equal(lastmodDi('/it/', PREFISSI, date, RADICE), undefined);
});

test('dal repo vero: ogni pagina della documentazione inglese ha una data', () => {
  const date = dateDaGit(RADICE);
  if (date === null) return; // clone superficiale o senza git: la sitemap esce senza lastmod
  assert.match(lastmodDi('/docs/reminders/', PREFISSI, date, RADICE) ?? '', /^\d{4}-\d{2}-\d{2}T/);
  assert.match(lastmodDi('/privacy/', PREFISSI, date, RADICE) ?? '', /^\d{4}-\d{2}-\d{2}T/);
});
