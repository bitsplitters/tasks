/*
 * Il messaggio effimero sotto la lista (piano 2026-11-15-demo-fedele, §5; spec §3.5 e §9.2; nel repo
 * team-tasks-manager): da TTM, visto solo da chi ha agito, col piede di Discord «Only you can see this • Dismiss
 * message». Ce n'è uno alla volta: il nuovo prende il posto del vecchio, Dismiss lo toglie. I pulsanti del contenuto
 * (`e-<id>`) li ascolta chi lo mostra.
 */
import { discord } from '../../scene-data.ts';
import { ADESSO, dataDelCanale } from '../modello.ts';
import { OCCHIO } from './comune.ts';

/** L'avatar e l'intestazione del bot con l'ora, poi il contenuto com'è. */
function delBot(html: string, ora = ADESSO): string {
  return '<img class="sc-avatar" src="/icons/ttm-avatar.png" alt="">' +
    '<p class="sc-mhead"><span class="sc-name">Team Tasks Manager</span><span class="sc-app">APP</span>' +
    `<span class="sc-time">${dataDelCanale(ora, 't')}</span></p><div class="ui-effcorpo">${html}</div>`;
}

/**
 * Il messaggio in HTML: l'intestazione del bot con l'ora, il contenuto com'è, il piede di Discord. `ora` è quella del
 * messaggio, adesso se non si dice.
 */
export function htmlDellEffimero(html: string, ora = ADESSO): string {
  return `<div class="sc-msg ui-eff">${delBot(html, ora)}` +
    `<p class="ui-effpiede">${OCCHIO}<span>${discord().soloTu}</span><span aria-hidden="true">${discord().separa}</span>` +
    `<button type="button" class="ui-effvia" data-k="eph-dismiss">${discord().dismiss}</button></p></div>`;
}

/**
 * Un messaggio di TTM che vedono tutti, come la risposta di /create-list: lo stesso, senza il piede di Discord. `ora`
 * è quella del messaggio, adesso se non si dice.
 */
export function htmlDelMessaggioDelBot(html: string, ora = ADESSO): string {
  return `<div class="sc-msg ui-eff">${delBot(html, ora)}</div>`;
}

/**
 * Mostra il messaggio in `dove` (il posto `eph` sotto la lista), al posto di quello che c'era. Dismiss lo toglie, poi
 * dice ad `alla.dismiss` se il focus era nel messaggio: se n'è andato col pulsante, va rimesso da qualche parte.
 */
export function mostraEffimero(dove: HTMLElement, html: string,
  alla: { dismiss?(conIlFocus: boolean): void } = {}): void {
  dove.innerHTML = htmlDellEffimero(html);
  dove.hidden = false;
  dove.querySelector('[data-k="eph-dismiss"]')?.addEventListener('click', () => {
    const conIlFocus = dove.contains(document.activeElement);
    togliEffimero(dove);
    alla.dismiss?.(conIlFocus);
  });
}

/** Toglie il messaggio, coi suoi ascoltatori: stavano sui pulsanti che se ne vanno con lui. */
export function togliEffimero(dove: HTMLElement): void {
  dove.hidden = true;
  dove.replaceChildren();
}
