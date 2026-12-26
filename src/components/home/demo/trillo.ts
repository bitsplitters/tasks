/*
 * Il Trillo nella demo della home (2.8.0; spec 2026-11-27-trillo-design.md, nel repo team-tasks-manager): il pulsante
 * che ricorda a un owner il suo task con un messaggio nel canale, senza toccare la lista. Funzioni pure sullo stato,
 * come regole.ts: idoneo, la regola (Trillo.prepara del bot) e il messaggio che ne esce (MessaggioDelTrillo).
 *
 * Le regole: un task senza owner o completato non si trilla (tasklist.btn.nudge.none.warning); se la lista non ha
 * nessun task da trillare il pulsante non si accende, e l'avviso dice come dare un proprietario a un task
 * (tasklist.btn.nudge.howto.warning); a un owner si manda un trillo ogni 30 minuti per lista, quindi un secondo trillo
 * alla stessa persona dice quando si potrà rimandare (tasklist.slct.nudge.wait.warning); il task di chi guarda è suo
 * (tasklist.slct.nudge.self.warning). Il trillo non cambia i task: lo stato nuovo ha solo il trillo in più, da cui il
 * canale disegna il messaggio.
 */
import { ADESSO, SAM } from './modello.ts';
import type { Owner, Stato } from './modello.ts';
import { posizione } from './modello.ts';
import { avviso, emoji, testo } from './testi.ts';
import { markdown } from './markdown.ts';
import { contestoDelCanale, nomiDi, righeDelCanale } from './righe.ts';
import { idoneo } from './regole.ts';
import type { Esito } from './regole.ts';

/** Quanto bisogna aspettare per trillare di nuovo alla stessa persona nella stessa lista (Trillo, tetto per owner). */
export const TETTO_SECONDI = 30 * 60;

/** La menzione dell'owner come la scrive il bot: `<@id>` per una persona, `<@&id>` per un ruolo. */
export const menzioneDi = (owner: Owner): string => (owner.tipo === 'ruolo' ? `<@&${owner.id}>` : `<@${owner.id}>`);

const stessoOwner = (a: Owner, b: Owner): boolean => a.tipo === b.tipo && a.id === b.id;

/**
 * Il trillo sul task `pos` (Trillo.prepara): un rifiuto con l'avviso del bot, o lo stato col trillo in più. Il tetto
 * è per destinatario: il trillo precedente è partito «adesso» dell'orologio fermo della demo, quindi si può rimandare
 * fra 30 minuti.
 */
export function trilla(stato: Stato, pos: string): Esito {
  const task = stato.lista.tasks.find((t) => posizione(t.pos) === pos);
  if (!task) throw new Error(`La demo non ha il task «${pos}»`);
  if (!task.owner || task.fatto) return { tipo: 'rifiuto', testo: { chiave: 'tasklist.btn.nudge.none.warning' } };
  const owner = task.owner;
  if (owner.tipo === 'persona' && owner.id === SAM) {
    return { tipo: 'rifiuto', testo: { chiave: 'tasklist.slct.nudge.self.warning' } };
  }
  if (stato.trilli.some((t) => stessoOwner(t.owner, owner))) {
    return {
      tipo: 'rifiuto',
      testo: { chiave: 'tasklist.slct.nudge.wait.warning', argomenti: [menzioneDi(owner), String(ADESSO + TETTO_SECONDI)] },
    };
  }
  return { tipo: 'fatto', stato: { ...stato, trilli: [...stato.trilli, { pos, owner }] } };
}

/**
 * Il rifiuto del pulsante Trillo senza un task da trillare: l'avviso del bot (TaskListBtnNudge), che dice come dare un
 * proprietario a un task, con l'icona di Proprietario da spento, quella che ha sotto la lista.
 */
export const avvisoSenzaTask = (): string => avviso(testo('tasklist.btn.nudge.howto.warning', emoji('owner_border')));

/** C'è almeno un task da trillare. */
export const cEUnTaskDaTrillare = (stato: Stato): boolean => stato.lista.tasks.some(idoneo);

const SEGNAPOSTO_RIGA = '@@riga@@';

/**
 * Il messaggio che il bot scrive nel canale (MessaggioDelTrillo): il testo con la menzione dell'owner e chi manda, e
 * la riga della notifica push (il server della demo l'ha accesa, come di default); sotto, l'embed con chi manda come
 * autore, «ho mandato il trillo a … per il seguente task» e la riga del task come nella lista.
 */
export function htmlDelTrillo(stato: Stato, trillo: Stato['trilli'][number]): string {
  const contesto = contestoDelCanale(stato);
  const nomi = nomiDi(stato);
  const task = stato.lista.tasks.find((t) => posizione(t.pos) === trillo.pos);
  if (!task) return '';
  const nome = contesto.persona(SAM) ?? 'Sam';
  const menzione = menzioneDi(trillo.owner);
  const intestazione = testo('tasklist.slct.nudge.message', menzione, nome) + testo('config.slct.push.msg');
  const descrizione = markdown(testo('tasklist.slct.nudge.embed', SEGNAPOSTO_RIGA, emoji('nudge_blue'), menzione), contesto)
    .replace(SEGNAPOSTO_RIGA, righeDelCanale({ titolo: stato.lista.titolo, tasks: [task] }, nomi));
  const iniziale = [...nome][0]?.toUpperCase() ?? '?';
  return '<div class="sc-msg ui-trillo"><img class="sc-avatar" src="/icons/ttm-avatar.png" alt="">' +
    '<p class="sc-mhead"><span class="sc-name">Team Tasks Manager</span><span class="sc-app">APP</span></p>' +
    `<div class="ui-trtesto">${markdown(intestazione, contesto)}</div>` +
    `<div class="sc-embed ui-emb"><p class="ui-autore"><span class="ui-av" aria-hidden="true">${iniziale}</span>` +
    `<span>${nome}</span></p><div class="ui-td">${descrizione}</div></div></div>`;
}

/** Tutti i trilli mandati, uno sotto l'altro. */
export function htmlDeiTrilli(stato: Stato): string {
  return stato.trilli.map((t) => htmlDelTrillo(stato, t)).join('');
}
