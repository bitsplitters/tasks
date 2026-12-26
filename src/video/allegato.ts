/*
 * Il file della lista allegato a un messaggio, come lo disegna Discord sul computer (spec
 * 2026-12-08-immagini-delle-funzionalita-design.md, §10.9, nel repo team-tasks-manager): sopra l'inizio del testo, sotto
 * il pulsante che lo apre, il nome del file col peso e i tre comandi. Il file è quello che scrive il bot
 * (FormatoFileLista.scrivi), il messaggio quello di TaskListBtnDownload. Misure e proporzioni sono lette dal riquadro
 * vero di Discord il 2026-12-26: chiuso, il riquadro tiene le prime sei righe del file, e in 126 px ne mostra sei e tre
 * quarti di quelle andate a capo. La demo non ha file: questo serve solo alle immagini del sito.
 */
import { escape, markdown } from '../components/home/demo/markdown.ts';
import { statoIniziale, type Lista } from '../components/home/demo/modello.ts';
import { testoDellaLista } from '../components/home/demo/regole.ts';
import { contestoDelCanale } from '../components/home/demo/righe.ts';
import { emoji, testo } from '../components/home/demo/testi.ts';
import { htmlDellEffimero } from '../components/home/demo/ui/effimero.ts';

/** Le righe del file che Discord mette nel riquadro chiuso. */
const RIGHE_DELL_ANTEPRIMA = 6;

const icona = (tratti: string) => `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${tratti}"/></svg>`;
const APRI = icona('M4 6.5l5 5 5-5');
/** I tre comandi a destra: il linguaggio del testo, il file intero, il menu. */
const COMANDI = icona('M6 4.5L1.5 9 6 13.5M12 4.5L16.5 9 12 13.5') +
  icona('M10.5 7.5l5-5M11 2.5h4.5V7M7.5 10.5l-5 5M7 15.5H2.5V11') +
  '<svg viewBox="0 0 18 18" aria-hidden="true"><path class="al-punti" d="M3 9h.01M9 9h.01M15 9h.01"/></svg>';

/** Il file di Download come lo scrive il bot: il marcatore, l'avviso, il titolo, una riga vuota, i task. */
export function fileDellaLista(lista: Lista): string {
  const avviso = testo('tasklist.btn.download.file.warning');
  return `#!ttm/1\n#! ${avviso}\n## ${lista.titolo.trim()}\n\n${testoDellaLista(lista)}\n`;
}

/** La risposta a Download, che vede solo chi l'ha chiesta: il file, poi l'embed che dice che cosa farne. */
export function htmlDelDownload(lista: Lista): string {
  const inizio = fileDellaLista(lista).split('\n').slice(0, RIGHE_DELL_ANTEPRIMA).join('\n');
  const pronto = testo('tasklist.btn.download.ready', emoji('download_blue'));
  return htmlDellEffimero(
    `<div class="al-file"><div class="al-testo"><code>${escape(inizio)}</code></div>` +
    `<div class="al-riga"><span class="al-apri">${APRI}</span>` +
    `<span class="al-nome"><span>${escape(lista.titolo.trim())}.txt</span><span class="al-peso">1 KB</span></span>` +
    `${COMANDI}</div></div>` +
    `<div class="sc-embed ui-emb"><div class="ui-td">${markdown(pronto, contestoDelCanale(statoIniziale(lista)))}` +
    '</div></div>');
}
