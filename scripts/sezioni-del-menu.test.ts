/*
 * Le sezioni di una pagina nel menu della documentazione (src/lib/sezioni-del-menu.ts; spec
 * 2026-12-09-indice-delle-sezioni-design.md, §3, nel repo team-tasks-manager).
 * Si lancia dalla cartella tasks con `node --test "scripts/*.test.ts"`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sezioniDelMenu, type Titolo } from '../src/lib/sezioni-del-menu.ts';

const h = (depth: number, slug: string, text = slug): Titolo => ({ depth, slug, text });

test('solo i titoli principali, nel loro ordine, col testo e lo slug come sono', () => {
  const titoli = [h(2, 'ways-in', 'Ways in'), h(3, 'from-the-home'), h(2, 'edit-it', 'Edit it'), h(4, 'x')];
  assert.deepEqual(sezioniDelMenu(titoli, false), [
    { slug: 'ways-in', testo: 'Ways in' },
    { slug: 'edit-it', testo: 'Edit it' },
  ]);
});

test('con meno di due titoli principali niente', () => {
  assert.deepEqual(sezioniDelMenu([], false), []);
  assert.deepEqual(sezioniDelMenu([h(2, 'solo'), h(3, 'sotto'), h(3, 'altro')], false), []);
});

test('le note di rilascio: le prime cinque versioni, le più recenti', () => {
  const versioni = ['290', '280', '270', '261', '260', '250', '241'].map((v) => h(2, v));
  assert.deepEqual(sezioniDelMenu(versioni, true).map((s) => s.slug), ['290', '280', '270', '261', '260']);
});

test('le note di rilascio con poche versioni le mostrano tutte, e con una sola niente', () => {
  assert.deepEqual(sezioniDelMenu([h(2, '110'), h(2, '100')], true).map((s) => s.slug), ['110', '100']);
  assert.deepEqual(sezioniDelMenu([h(2, '100')], true), []);
});
