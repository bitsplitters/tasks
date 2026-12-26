/*
 * Il test del Trillo nella demo della home (2.8.0; spec 2026-11-27-trillo-design.md, nel repo team-tasks-manager): le
 * regole (Trillo.prepara), il messaggio nel canale (MessaggioDelTrillo), i colori del pulsante e le due sezioni di More
 * che non c'entrano col Trillo stanno in demo-messaggi.test.ts. Si lancia dalla cartella tasks con
 * `node --test "scripts/*.test.ts"`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dopoIlClic } from '../src/components/home/demo/condiviso.ts';
import { usaLingua } from '../src/components/home/demo/lingua.ts';
import { markdown } from '../src/components/home/demo/markdown.ts';
import { ADESSO, LEO, MIA, SAM, statoIniziale } from '../src/components/home/demo/modello.ts';
import type { Owner, Stato } from '../src/components/home/demo/modello.ts';
import { idoneo, pulsantiAccesi } from '../src/components/home/demo/regole.ts';
import { contestoDelCanale } from '../src/components/home/demo/righe.ts';
import { testo, testoDi } from '../src/components/home/demo/testi.ts';
import {
  TETTO_SECONDI, avvisoSenzaTask, cEUnTaskDaTrillare, htmlDeiTrilli, htmlDelTrillo, menzioneDi, trilla,
} from '../src/components/home/demo/trillo.ts';
import { frasi, prossimoColore, tasti, tastiDelPannello } from '../src/components/home/scene-data.ts';

const S0 = statoIniziale();
const MIO: Owner = { tipo: 'persona', id: MIA };

/** Lo stato col task `pos` fatto o col suo owner cambiato. */
function con(stato: Stato, pos: string, cambia: { owner?: Owner; fatto?: boolean }): Stato {
  return {
    ...stato,
    lista: {
      ...stato.lista,
      tasks: stato.lista.tasks.map((t) => (`${t.pos.main}${t.pos.sub ? `.${t.pos.sub}` : ''}` === pos ? { ...t, ...cambia } : t)),
    },
  };
}

test('idoneo: serve un owner e il task non completato; nella lista della demo solo il 3', () => {
  assert.deepEqual(S0.lista.tasks.filter(idoneo).map((t) => t.pos.main), [3]);
  assert.equal(cEUnTaskDaTrillare(S0), true);
  assert.equal(cEUnTaskDaTrillare(con(S0, '3', { fatto: true })), false);
});

test('il trillo parte: la lista non cambia, il trillo si aggiunge e il tetto è di 30 minuti', () => {
  const esito = trilla(S0, '3');
  assert.equal(esito.tipo, 'fatto');
  if (esito.tipo !== 'fatto') return;
  assert.deepEqual(esito.stato.lista, S0.lista);
  assert.deepEqual(esito.stato.trilli, [{ pos: '3', owner: MIO }]);
  assert.equal(TETTO_SECONDI, 1800);
});

test('senza owner o con il task completato: l\'avviso del Trillo senza task da trillare', () => {
  const nessuno = { tipo: 'rifiuto', testo: { chiave: 'tasklist.btn.nudge.none.warning' } };
  assert.deepEqual(trilla(S0, '2'), nessuno);
  assert.deepEqual(trilla(S0, '1'), nessuno);
  assert.deepEqual(trilla(con(S0, '3', { fatto: true }), '3'), nessuno);
});

test('il pulsante senza task da trillare: l\'avviso dice come dare un proprietario, con l\'icona di Owner', () => {
  assert.equal(avvisoSenzaTask(),
    "<:tip:0> No task to nudge: a nudge reminds the owner of a task that isn't done yet.\n\nTo give a task an owner, " +
    'press <:owner_border:0> **Owner**, choose the person in the menu that appears under the buttons, then pick the ' +
    'task in the menu above.');
  const c = contestoDelCanale(S0);
  assert.match(markdown(avvisoSenzaTask(), c),
    /<img class="sc-emoji" src="\/icons\/owner_border\.png" alt=""> <strong>Owner<\/strong>/);
  usaLingua('it');
  try {
    assert.match(avvisoSenzaTask(), /premi <:owner_border:0> \*\*Proprietario\*\*, scegli la persona nel menu/);
  } finally {
    usaLingua('en');
  }
});

test('un task tuo non si trilla: l\'avviso dice che è tuo', () => {
  const suo = con(S0, '4', { owner: { tipo: 'persona', id: SAM } });
  assert.deepEqual(trilla(suo, '4'), { tipo: 'rifiuto', testo: { chiave: 'tasklist.slct.nudge.self.warning' } });
});

test('un secondo trillo alla stessa persona aspetta 30 minuti; a un\'altra persona parte', () => {
  const due = con(S0, '4', { owner: MIO });
  const primo = trilla(due, '3');
  assert.equal(primo.tipo, 'fatto');
  if (primo.tipo !== 'fatto') return;
  const secondo = trilla(primo.stato, '4');
  assert.deepEqual(secondo, {
    tipo: 'rifiuto',
    testo: { chiave: 'tasklist.slct.nudge.wait.warning', argomenti: [`<@${MIA}>`, String(ADESSO + 1800)] },
  });
  assert.equal(testoDi((secondo as { testo: { chiave: string } }).testo as never).includes('<t:'), true);
  const altro = con(primo.stato, '4', { owner: { tipo: 'persona', id: LEO } });
  assert.equal(trilla(altro, '4').tipo, 'fatto');
});

test('il messaggio nel canale: menzione e chi manda, la riga push, poi l\'embed con la citazione e il task', () => {
  const esito = trilla(S0, '3');
  assert.equal(esito.tipo, 'fatto');
  if (esito.tipo !== 'fatto') return;
  const html = htmlDelTrillo(esito.stato, esito.stato.trilli[0]);
  assert.match(html, /<span class="sc-mention">@Mia<\/span>, a nudge from <strong>Sam<\/strong> about this task…/);
  assert.match(html, /<span class="sc-subtext">Push notification<\/span>/);
  assert.match(html, /<span class="sc-quote"><img class="sc-emoji" src="\/icons\/nudge_blue\.png" alt="">\s+<em>I sent the nudge to <span class="sc-mention">@Mia<\/span> about the following task<\/em><\/span>/);
  assert.match(html, /<div class="sc-row[^"]*" data-task="3">/);
  assert.match(html, /VOD review: mid rotations, game 3/);
  assert.equal(htmlDeiTrilli(S0), '');
  assert.equal(htmlDeiTrilli(esito.stato), html);
});

test('la citazione `> ` e il titolo grande `# ` del Markdown, e lo stile R delle date, in italiano', () => {
  const c = contestoDelCanale(S0);
  assert.equal(markdown('> citato', c), '<span class="sc-quote">citato</span>');
  assert.equal(markdown('# Info\nvoce', c), '<span class="sc-h1">Info</span>voce');
  // Le sezioni della news (dal 2026-12-01): `## ` e `### ` sono blocchi loro; la riga vuota davanti resta.
  assert.equal(markdown('### 📳 Trillo\nvoce', c), '<span class="sc-h3">📳 Trillo</span>voce');
  assert.equal(markdown('## Due', c), '<span class="sc-h2">Due</span>');
  assert.equal(markdown('prima\n\n### Dopo', c), 'prima<br><br><span class="sc-h3">Dopo</span>');
  assert.equal(markdown('#### quattro', c), '#### quattro');
  usaLingua('it');
  try {
    assert.equal(markdown('<t:1794763440:R>', contestoDelCanale(S0)), '<span class="sc-ts">tra 20 minuti</span>');
    assert.match(testo('tasklist.guide.card.nudge'), /^Trillo$/);
  } finally {
    usaLingua('en');
  }
});

test('i colori del Trillo: grigio e blu, mai rosso; gli altri pulsanti anche il rosso', () => {
  assert.equal(prossimoColore(null, 'nudge'), 'blue');
  assert.equal(prossimoColore('blue', 'nudge'), null);
  assert.equal(prossimoColore('blue', 'owner'), 'red');
  assert.equal(prossimoColore('red', 'owner'), null);
  assert.equal(prossimoColore('blue'), 'red');
  assert.equal(dopoIlClic(null, 'nudge')?.colore, 'blue');
  assert.equal(dopoIlClic({ tasto: 'nudge', colore: 'blue' }, 'nudge'), null);
  assert.deepEqual(dopoIlClic({ tasto: 'nudge', colore: 'blue' }, 'owner'), { tasto: 'owner', colore: 'blue' });
});

test('la seconda riga del canale ha il Trillo e non il Contenuto; il pannello li ha tutti e sei', () => {
  assert.deepEqual(tasti().map((t) => t.k), ['nudge', 'owner', 'tag', 'reminder', 'webhook']);
  assert.deepEqual(tastiDelPannello().map((t) => t.k), ['nudge', 'content', 'owner', 'tag', 'reminder', 'webhook']);
  assert.equal(tasti()[0].icona, 'nudge');
  assert.ok(pulsantiAccesi(S0).has('nudge') && !pulsantiAccesi(S0).has('content'));
  assert.equal(frasi().nudge.blue, 'Nudge the owner');
  assert.equal(menzioneDi({ tipo: 'ruolo', id: '5' }), '<@&5>');
});
