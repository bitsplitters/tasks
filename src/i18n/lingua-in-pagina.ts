/*
 * Le pagine con un indirizzo solo per tutte le lingue: la 404, che GitHub Pages serve a ogni indirizzo sbagliato, e gli
 * arrivi dall'invito (/added/, /not-added/), dove un indirizzo per lingua dividerebbe il conteggio per canale. Portano i
 * testi di tutte le lingue; prima del primo disegno lo script in testa sceglie quella di chi visita, con le regole del
 * rinvio (rinvio.mjs): il prefisso dell'indirizzo, poi la scelta salvata o la lingua del browser. La scrive in
 * `<html lang>` e in `data-nf`, da cui il CSS mostra i testi giusti (`data-lingua`), e nel titolo. Senza JavaScript
 * restano quelli inglesi.
 */
import { LINGUE_PUBBLICATE } from './lingue.ts';
import { linguaDaMostrare, linguaDelBrowser, linguaDelPercorso } from './rinvio.mjs';
import { t } from './t.ts';

const prefissi = Object.fromEntries(LINGUE_PUBBLICATE.map((l) => [l.codice, l.prefisso]));

/** Il titolo della finestra in ogni lingua, dalla chiave del titolo della pagina; `coda` è il nome del sito, se serve. */
export const titoliDi = (chiave: string, coda = ''): Record<string, string> =>
  Object.fromEntries(LINGUE_PUBBLICATE.map((l) => [l.codice, t(l.codice, chiave) + coda]));

export const scriptLingua = (titoli: Record<string, string>): string => [
  '(function(){',
  `var P=${JSON.stringify(prefissi)};`,
  `${linguaDelPercorso}`,
  `${linguaDelBrowser}`,
  `${linguaDaMostrare}`,
  "var s=null;try{s=localStorage.getItem('lingua')}catch(e){}",
  `var l=${linguaDaMostrare.name}(s,${linguaDelPercorso.name}(location.pathname,P),navigator.languages||[navigator.language],Object.keys(P));`,
  'document.documentElement.lang=l;document.documentElement.dataset.nf=l;',
  `document.title=${JSON.stringify(titoli)}[l];`,
  '})();',
].join('\n');

/** Dentro `main`, un testo per lingua, nascosto tranne quello scelto; l'inglese anche quando lo script non gira. */
export const CSS_LINGUE = [
  'main [data-lingua] { display: none; }',
  [
    'html:not([data-nf]) main [data-lingua="en"]',
    ...LINGUE_PUBBLICATE.map((l) => `html[data-nf="${l.codice}"] main [data-lingua="${l.codice}"]`),
  ].join(',\n') + ' { display: revert; }',
].join('\n');
