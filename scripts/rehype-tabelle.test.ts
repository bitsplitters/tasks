import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tabellaASchede } from '../src/lib/rehype-tabelle.mjs';

const el = (tagName: string, children: any[] = []) => ({ type: 'element', tagName, properties: {} as Record<string, any>, children });
const cella = (tag: string, v: string) => el(tag, v ? [v.startsWith('<') ? { type: 'raw', value: v } : { type: 'text', value: v }] : []);
const tabella = (testa: string[], ...righe: string[][]) =>
  el('table', [
    el('thead', [el('tr', testa.map((v) => cella('th', v)))]),
    el('tbody', righe.map((r) => el('tr', r.map((v) => cella('td', v))))),
  ]);
const riga = (t: any, n: number) => t.children[1].children[n].children.map((c: any) => c.properties);

test('una tabella a due colonne resta com\'è', () => {
  const t = tabella(['You want', 'You write'], ['A task', '- Ship it']);
  assert.equal(tabellaASchede(t), false);
  assert.deepEqual(t.properties, {});
});

test('icona, nome e una descrizione: il titolo è il nome, la descrizione non ripete la colonna', () => {
  const t = tabella(['', 'Button', 'What it does'], ['<img src="/icons/edit.png">', 'Edit', 'Edits it']);
  assert.equal(tabellaASchede(t), true);
  const [icona, nome, testo] = riga(t, 0);
  assert.deepEqual(icona.className, ['sc-icona']);
  assert.deepEqual(nome.className, ['sc-titolo']);
  assert.equal(testo.dataCol, undefined);
  assert.equal(testo.role, 'cell');
});

test('con più colonne ogni cella porta il nome della sua, le vuote spariscono', () => {
  const t = tabella(['Limit', 'Value', 'Why'], ['Tasks', '50', 'Discord'], ['Lists', '3', '']);
  tabellaASchede(t);
  assert.equal(riga(t, 0)[1].dataCol, 'Value');
  assert.equal(riga(t, 0)[2].dataCol, 'Why');
  assert.deepEqual(riga(t, 1)[2].className, ['sc-vuota']);
});
