/*
 * Il messaggio diretto del promemoria (spec 2026-12-08-immagini-delle-funzionalita-design.md, §3.1 punto 8 e §10.5, nel
 * repo team-tasks-manager), com'è nel bot dalla 2.9.0 (ReminderSender.mandaDm, ReminderNotificationHandler, RigheDelDm):
 * il testo del task in chiaro, che fa l'anteprima della notifica; l'embed col server in testa, la lista in piccolo, il
 * task in grassetto col suo numero e la scadenza su due righe; poi Done e il link alla lista, e il menu Snooze for….
 * Dopo una durata il testo prende in coda la riga di Snooze, e dei pulsanti resta il link (RispostaDelDm, AggiornaIlDm).
 * Discord scrive «(edited)» dopo il testo cambiato: non c'è, come la riga «used /create-list», perché la sua parola
 * in sei lingue non l'abbiamo vista. La demo non ha messaggi diretti: questo serve solo alle immagini del sito.
 */
import { escape, markdown } from '../components/home/demo/markdown.ts';
import { ADESSO, statoIniziale, type Lista } from '../components/home/demo/modello.ts';
import { contestoDelCanale } from '../components/home/demo/righe.ts';
import { emoji, testo } from '../components/home/demo/testi.ts';
import { htmlDelMessaggioDelBot } from '../components/home/demo/ui/effimero.ts';
import { htmlDellaScelta } from '../components/home/demo/ui/scelta.ts';

/** Il server della demo nell'autore dell'embed: un nome senza icona, che Discord disegna con la sigla. */
const SERVER = { nome: 'Game Night', sigla: 'GN' };

/** Il promemoria scaduto due minuti fa: il messaggio è arrivato allora, e chi lo apre adesso legge «2 minutes ago». */
const SCADENZA = ADESSO - 2 * 60;

/** Le durate del menu, nell'ordine del bot (DurataDelRimando). */
const DURATE = ['15m', '1h', '3h', '1d'] as const;
const SECONDI: Record<(typeof DURATE)[number], number> = { '15m': 900, '1h': 3600, '3h': 10800, '1d': 86400 };

const LINK_ESTERNO = '<svg class="sf-ext" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15 2a1 1 0 1 0 0 2h3.6l-7.3 7.3a1 1 0 0 0 1.4 1.4L20 5.4V9a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1h-6Z"/><path fill="currentColor" d="M5 4a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-5a1 1 0 1 0-2 0v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5a1 1 0 1 0 0-2H5Z"/></svg>';

/**
 * Il DM del promemoria del task `pos` della lista. Prima della scelta, `aperto` dice se il menu Snooze è aperto; con
 * `rimandato` è il messaggio dopo quella durata, senza i comandi.
 */
export function htmlDelMessaggioDiretto(lista: Lista, pos: string,
  stato: { aperto?: boolean; rimandato?: (typeof DURATE)[number] } = {}): string {
  const [main, sub] = pos.split('.').map(Number);
  const task = lista.tasks.find((t) => t.pos.main === main && t.pos.sub === (sub || 0));
  if (!task) throw new Error(`la lista non ha il task ${pos}`);
  const contesto = contestoDelCanale(statoIniziale(lista));
  // getTaskNumberToEmbed: il numero in codice, con lo spazio dopo che lo allinea ai numeri più lunghi.
  const numero = sub ? `\`${main} .${sub} \`` : `\`${main} \``;
  const notifica = `-# ${lista.titolo.trim()}\n\n**${numero} ${task.testo}**\n\n\n` +
    `-# ${emoji('alert')} <t:${SCADENZA}:F>\n-# ${emoji('blank')} <t:${SCADENZA}:R>`;
  const riga = stato.rimandato
    ? `\n\n${testo('reminder.dm.snoozed', `<t:${ADESSO + SECONDI[stato.rimandato]}:R>`)}` : '';
  const link = `<span class="sc-btn ui-scritta sf-link">${escape(lista.titolo.trim())}${LINK_ESTERNO}</span>`;
  const comandi = stato.rimandato ? `<div class="ui-tasti">${link}</div>` :
    `<div class="ui-tasti"><button type="button" class="sc-btn ui-scritta ui-verde" data-k="e-done">` +
    `${escape(testo('reminder.dm.btn.done'))}</button>${link}</div>` +
    `<div class="sf-snooze"${stato.aperto ? ' data-aperto' : ''}>${menu(stato.aperto ?? false)}</div>`;
  return htmlDelMessaggioDelBot(
    `<div class="ui-td sf-testo">${markdown(`${task.testo}${riga}`, contesto)}</div>` +
    `<div class="sc-embed ui-emb"><p class="sf-autore"><span class="sf-sigla">${SERVER.sigla}</span>` +
    `<span>${escape(SERVER.nome)}</span></p><div class="ui-td">${markdown(notifica, contesto)}</div></div>` +
    comandi, SCADENZA);
}

/** Il menu Snooze for…, chiuso o aperto: aperto, il campo prende il bordo blu. */
function menu(aperto: boolean): string {
  const opzioni = DURATE.map((d) => ({ valore: d, testo: testo(`reminder.dm.slct.snooze.${d}`) }));
  const html = htmlDellaScelta('snooze', opzioni, testo('reminder.dm.slct.snooze'), null, 1);
  return aperto ? html.replace('aria-expanded="false"', 'aria-expanded="true"') : html;
}
