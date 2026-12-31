/*
 * Le pagine con un indirizzo solo per tutte le lingue: la 404, che GitHub Pages serve a ogni indirizzo sbagliato, e gli
 * arrivi dall'invito (/added/, /not-added/), dove un indirizzo per lingua dividerebbe il conteggio per canale. Portano
 * i testi di tutte le lingue, col piè di pagina e lo switch del tema (Base.astro, `linguaInPagina`); prima del primo
 * disegno lo script in testa sceglie quella di chi visita, con le regole del rinvio (rinvio.mjs): il prefisso
 * dell'indirizzo, poi la scelta salvata o la lingua del browser. La scrive in `<html lang>` e in `data-nf`, da cui il
 * CSS mostra i testi giusti (`data-lingua`), e nel titolo. Senza JavaScript restano quelli inglesi.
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

/**
 * Un testo per lingua: il CSS nasconde quelli delle altre lingue, così quello scelto tiene il suo `display`. Quando lo
 * script non gira resta l'inglese. Il selettore della lingua, che nei suoi link usa lo stesso attributo, in queste
 * pagine non c'è.
 */
export const CSS_LINGUE = [
  'html:not([data-nf]) [data-lingua]:not([data-lingua="en"])',
  ...LINGUE_PUBBLICATE.map((l) => `html[data-nf="${l.codice}"] [data-lingua]:not([data-lingua="${l.codice}"])`),
].join(',\n') + ' { display: none; }';
