/*
 * Il test dei messaggi effimeri del bot nel canale della demo (piano 2026-11-15-demo-fedele.md, compito 10, nel repo
 * team-tasks-manager): il ponte di Riapri tutti col suo esito; il pannello More con le sue tre sezioni; il messaggio
 * di Clone delle immagini del sito. Si lancia dalla cartella tasks con `node --test "scripts/*.test.ts"`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  esitoDelPonte, htmlDellaCopia, htmlDellAnnullamento, htmlDellaNews, htmlDelPannello, htmlDelPonte,
} from '../src/components/home/demo/messaggi.ts';
import { statoIniziale } from '../src/components/home/demo/modello.ts';
import type { Stato } from '../src/components/home/demo/modello.ts';
import { invertiSpunta, riapri, riapriConfermato } from '../src/components/home/demo/regole.ts';
import type { Domanda } from '../src/components/home/demo/regole.ts';
import { avvisoIllustrativo } from '../src/components/home/scene-data.ts';

/** Le chiavi dei pulsanti del messaggio, in ordine. */
const tasti = (html: string) => [...html.matchAll(/data-k="e-([a-z]+)"/g)].map((m) => m[1]);

/** Quante volte c'è il pezzo. */
const quante = (html: string, pezzo: string) => html.split(pezzo).length - 1;

/** La domanda di Riapri tutti: un altro esito fa fallire il test. */
function domandaDi(stato: Stato): Extract<Domanda, { tipo: 'riapri' }> {
  const esito = riapri(stato);
  assert.ok(esito.tipo === 'domanda' && esito.domanda.tipo === 'riapri', JSON.stringify(esito));
  return esito.domanda;
}

const EMBED = '<div class="sc-embed ui-emb"><div class="ui-td">';

test('il ponte di Riapri tutti: la domanda nell\'embed verde, poi Reopen e Cancel', () => {
  const s0 = statoIniziale();
  const html = htmlDelPonte(domandaDi(s0), s0);
  assert.ok(html.startsWith(`${EMBED}<img class="sc-emoji" src="/icons/reopen_blue.png" alt=""> Reopen the only ` +
    'completed task of <strong>Roster &amp; scrims — week 12</strong>?'), html);
  assert.match(html, /Every task goes back to to-do: those with a webhook call it\.<\/div><\/div><div class="ui-tasti">/);
  assert.doesNotMatch(html, /New date/);
  assert.deepEqual(tasti(html), ['reopen', 'cancel']);
  assert.match(html, /<button type="button" class="sc-btn sc-blue ui-scritta" data-k="e-reopen">Reopen<\/button>/);
  assert.match(html, /<button type="button" class="sc-btn ui-scritta" data-k="e-cancel">Cancel<\/button>/);
});

test('il ponte con un promemoria da spostare: la nota e New date, fra Reopen e Cancel', () => {
  const s = invertiSpunta(statoIniziale(), '3');
  const html = htmlDelPonte(domandaDi(s), s);
  assert.match(html, /Reopen the 2 completed tasks of <strong>/);
  assert.match(html, /With <strong>New date<\/strong> you also move the reminders of the tasks you reopen/);
  assert.deepEqual(tasti(html), ['reopen', 'newdate', 'cancel']);
  assert.match(html, /<button type="button" class="sc-btn ui-scritta" data-k="e-newdate">New date<\/button>/);
});

test('il ponte chiuso: la riapertura fatta, il rifiuto nell\'embed giallo, l\'annullamento; mai pulsanti', () => {
  const s0 = statoIniziale();
  const fatto = esitoDelPonte(riapriConfermato(s0), s0);
  assert.equal(fatto, `${EMBED}<img class="sc-emoji" src="/icons/reopen_blue.png" alt=""> ` +
    '<em>List reopened: every task is to-do again.</em></div></div>');
  const altrove = { ...s0, inActivity: true };
  const no = esitoDelPonte(riapriConfermato(altrove), altrove);
  assert.equal(no, '<div class="sc-embed ui-emb" data-barra="gialla"><div class="ui-td"><img class="sc-emoji" ' +
    'src="/icons/tip.png" alt=""> In the meantime the list moved into the Activity: the change was not saved. To ' +
    'continue there, use <strong>Join the Activity</strong> under the list.</div></div>');
  assert.equal(htmlDellAnnullamento(s0), `${EMBED}Reopening cancelled.</div></div>`);
});

/** La chiusura dei pannelli V2 (TTMEmbed.chiusuraV2): lo spazio, le tre emoji dei separatori, il footer in grigio. */
const CHIUSURA = '<div class="ui-spazio"></div><div class="ui-td">' +
  '<img class="sc-emoji" src="/icons/separator.png" alt="">'.repeat(3) +
  '<span class="sc-subtext">Team Tasks Manager is in beta. What does it mean? /beta</span></div></div>';

/** I titoli grandi delle tre sezioni (`# News`, `# Guida`, `# Azioni`, 2.13.0). */
const TITOLO_NEWS = '<div class="ui-td ui-sezione"><span class="sc-h1">News</span></div>';
const TITOLO_GUIDA = '<div class="ui-td ui-sezione"><span class="sc-h1">Guide</span></div>';
// Sotto «Actions» la riga col titolo della lista (OtherUI.intestazioneAzioni, 2.10.0).
const AZIONI = '<div class="ui-td ui-sezione"><span class="sc-h1">Actions</span>on the list ' +
  '<strong>Roster &amp; scrims — week 12</strong></div>';
const GRANDE = '<div class="ui-linea ui-grande"></div>';
const LINEA_PICCOLA = '<div class="ui-linea"></div>';

/** La voce News della demo: la riga di stato, il titolo in grassetto e la prima frase con «…», il pulsante News a destra. */
const TITOLO = '2.8.0 — Nudge a teammate in one click';
const FRASE = '🤔 A task was waiting on someone, and reminding them meant writing in the chat and pointing at the list…';
const NEWS = '<div class="ui-voce"><div class="ui-td">● Unread<br>' +
  `<strong>${TITOLO}</strong><br>${FRASE}</div>` +
  `<button type="button" class="sc-btn sc-blue" data-k="e-news" aria-label="${TITOLO}">` +
  '<picture><source media="(prefers-reduced-motion: reduce)" srcset="/icons/news_new_fermo.png">' +
  '<img src="/icons/news_new.gif" alt="" draggable="false"></picture></button></div>';

test("More: l'avviso, poi # News, # Guida e # Azioni divise da un divisore grande; le azioni sono quattro", () => {
  const html = htmlDelPannello(statoIniziale());
  // La Guida ha la sola descrizione: il nome lo dice già il titolo della sezione.
  const guida = '<div class="ui-voce"><div class="ui-td">How every button of the list works, in short.</div>' +
    '<button type="button" class="sc-btn sc-blue" data-k="e-guide" aria-label="Guide" ' +
    'aria-disabled="true"><img src="/icons/doc.png" alt=""></button></div>';
  assert.ok(html.startsWith(`<div class="ui-cont"><div class="ui-avviso" role="note">${avvisoIllustrativo()}</div>` +
    `${TITOLO_NEWS}${NEWS}${GRANDE}${TITOLO_GUIDA}${guida}${GRANDE}${AZIONI}<div class="ui-voce">`), html);
  assert.ok(html.endsWith(CHIUSURA), html);
  assert.deepEqual(tasti(html), ['news', 'guide', 'clone', 'download', 'seal', 'delete']);
  assert.equal(quante(html, 'aria-disabled="true"'), 5);
  assert.equal(quante(html, LINEA_PICCOLA), 3);
  assert.equal(quante(html, GRANDE), 2);
  assert.match(html, /<strong>Clone<\/strong><br>Copies the list into another channel/);
  assert.match(html, /<strong>Download<\/strong><br>Downloads the list as a \.txt file/);
  assert.ok(html.includes('class="sc-btn ui-verde" data-k="e-seal" aria-label="Seal" aria-disabled="true">' +
    '<img src="/icons/seal.png" alt="">'));
  assert.match(html, /<strong>Delete<\/strong><br>Deletes the list <strong>Roster &amp; scrims — week 12<\/strong> and/);
  assert.ok(html.includes('class="sc-btn ui-rosso" data-k="e-delete" aria-label="Delete" ' +
    'aria-disabled="true"><img src="/icons/delete.png" alt="">'));
});

test("More com'è nel bot, per le immagini del sito: senza l'avviso della demo, coi pulsanti accesi", () => {
  const html = htmlDelPannello(statoIniziale(), true);
  assert.ok(html.startsWith(`<div class="ui-cont">${TITOLO_NEWS}${NEWS}`), html);
  assert.deepEqual(tasti(html), ['news', 'guide', 'clone', 'download', 'seal', 'delete']);
  assert.doesNotMatch(html, /aria-disabled/);
});

test('il messaggio di Clone (CloneUI): il titolo, il nome della lista, una riga per opzione, il menu e i pulsanti', () => {
  const s0 = statoIniziale();
  const html = htmlDellaCopia(s0);
  const icona = (nome: string) => `<img class="sc-emoji" src="/icons/${nome}.png" alt="">`;
  const configurazione = `<span class="sc-h1">${icona('clone_blue')} Clone list</span>` +
    '<span class="sc-subtext">Roster &amp; scrims — week 12</span><span class="sc-h2">Configuration</span>' +
    `Choose the channel to clone the list into, then press the ${icona('clone_blue')} button to continue.<br>` +
    "Here's a summary of your settings:<br><br>" +
    '#\uFE0F\u20E3 <strong>Channel</strong>: not chosen yet<br>' +
    `${icona('checkbox_empty')} <strong>Ticks</strong>: not copied, every task in the copy is still to do`;
  assert.ok(html.startsWith(`${EMBED}${configurazione}<br>${icona('alert_blue')} <strong>Reminders</strong>: copied, ` +
    'starting from a date you pick next</div></div>'), html);
  assert.match(html, /<span class="sc-sel"><span>In which channel do you want to recreate this list\?<\/span>/);
  assert.match(html, /data-k="e-copia-add" aria-label="" aria-disabled="true"><img src="\/icons\/clone.png"/);
  // La lista della demo ha un promemoria: c'è anche la campanella, che senza promemoria non c'è, e nemmeno la sua riga.
  assert.equal(quante(html, 'data-k="e-copia-'), 3);
  const senza = { ...s0, lista: { ...s0.lista, tasks: s0.lista.tasks.map((t) => ({ ...t, promemoria: undefined })) } };
  assert.equal(quante(htmlDellaCopia(senza), 'data-k="e-copia-'), 2);
  assert.ok(htmlDellaCopia(senza).startsWith(`${EMBED}${configurazione}</div></div>`), htmlDellaCopia(senza));
  assert.doesNotMatch(htmlDellaCopia(senza), /alertW|alert_blue/);
});

test("More con la news letta: «✓ Read» sopra il titolo, News grigio con l'icona col bordo", () => {
  const html = htmlDelPannello({ ...statoIniziale(), newsLetta: true });
  assert.ok(html.includes(`✓ Read<br><strong>${TITOLO}</strong>`), html);
  assert.ok(html.includes(`<button type="button" class="sc-btn" data-k="e-news" aria-label="${TITOLO}">` +
    '<img src="/icons/news_border.png" alt=""></button>'), html);
  assert.doesNotMatch(html, /Unread|news_new/);
});

test('la news aperta da News: titolo grande e testo della 2.8.0, con la citazione e le sezioni', () => {
  const html = htmlDellaNews(statoIniziale());
  assert.match(html, new RegExp(`<span class="sc-h1">${TITOLO}</span>`));
  assert.match(html, /<span class="sc-quote">🤔 <strong>A task was waiting on someone, and reminding them meant/);
  assert.match(html, /Now one click does it\./);
  // Dal 2026-12-01 la news è a sezioni, senza elenchi, com'è nel bot (deploy/news/2026-11-30-2.8.0.txt): il Trillo,
  // Contenuto nel canale e nell'Activity, le forme più corte, le news.
  const sezioni = [...html.matchAll(/<span class="sc-h3">([^<]*)<\/span>/g)].map((m) => m[1]);
  assert.deepEqual(sezioni, ['📳 Nudge', '✏️ Content', '🔗 Shorter forms', '📰 News']);
  assert.match(html, /In the channel, press <strong>Nudge<\/strong> under a list until it's blue/);
  assert.match(html, /<strong>In the Activity<\/strong> it stays/);
  assert.doesNotMatch(html, /class="sc-li"/);
});
