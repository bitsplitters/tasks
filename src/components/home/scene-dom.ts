/*
 * Le funzioni che cambiano lo stato delle scene della home (ChannelScene, ActivityScene). disegnaLista riscrive la
 * lista da uno Stato della demo: le righe, le opzioni del selettore, la barra, i pulsanti spenti. Le altre scrivono
 * gli attributi data-* che scene.css disegna. Le usano la demo (demo.ts, demo/canale.ts, demo/activity.ts) e i
 * copioni dei video (src/video/render-*.ts).
 *
 * Non tengono stato: ogni chiamata dice com'è un pezzo della scena, da capo. Così un copione può ridisegnare
 * qualunque istante e la demo non deve ricordare cosa c'era prima.
 */
import { fraseDelPannello, fraseSpunta, frasi, frasiNelCanale, type Colore, type Tasto } from './scene-data.ts';
import type { Stato } from './demo/modello.ts';
import { avanzamento, pulsantiAccesi } from './demo/regole.ts';
import { nomiDi, opzioniDelSelettore, righeDelCanale, righeDellActivity } from './demo/righe.ts';
import { testo } from './demo/testi.ts';
import { htmlDeiTrilli } from './demo/trillo.ts';
import { htmlIconaDiMore } from './scene-news.ts';

export type Salvataggio = 'off' | 'on' | 'pending';

/** I tre pulsanti della prima riga che aspettano mentre un task è in modifica (FirstRow, locked). */
const BLOCCABILI = ['a-edit', 'a-clean', 'a-reopen'];

const k = (radice: ParentNode, chiave: string) => radice.querySelector<HTMLElement>(`[data-k="${chiave}"]`);
const attributo = (el: HTMLElement, nome: string, valore: string | null) =>
  valore === null ? el.removeAttribute(nome) : el.setAttribute(nome, valore);

/** Un px di Discord in px CSS: --u è registrata come lunghezza, quindi la si legge già calcolata. */
export function unita(el: Element): number {
  return parseFloat(getComputedStyle(el).getPropertyValue('--u')) || 1;
}

/** Il pulsante acceso fra quelli con l'attributo dato (uno alla volta), come aria-pressed: blu sì, rosso a metà. */
function accendi(radice: HTMLElement, attr: 'tasto' | 'ptasto', tasto: Tasto | null, colore: Colore | null): void {
  radice.querySelectorAll<HTMLElement>(`[data-${attr}]`).forEach((b) => {
    const acceso = tasto !== null && colore !== null && b.dataset[attr] === tasto;
    attributo(b, 'data-mode', acceso ? colore : null);
    b.setAttribute('aria-pressed', !acceso ? 'false' : colore === 'blue' ? 'true' : 'mixed');
  });
}

/** L'HTML scritto per ultimo in ogni contenitore: lo stesso non si riscrive. */
const SCRITTO = new WeakMap<HTMLElement, string>();

/**
 * Il contenuto di un contenitore, riscritto se è cambiato. Se il focus era dentro torna sull'elemento nuovo con lo
 * stesso data-k: chi usa la tastiera non perde il posto a ogni spunta.
 */
function riscrivi(contenitore: HTMLElement, html: string): void {
  if (SCRITTO.get(contenitore) === html) return;
  const attivo = document.activeElement;
  const chiave = attivo instanceof HTMLElement && contenitore.contains(attivo) ? attivo.dataset.k : undefined;
  contenitore.innerHTML = html;
  SCRITTO.set(contenitore, html);
  if (chiave) k(contenitore, chiave)?.focus({ preventScroll: true });
}

/**
 * La lista dello stato nel canale (.sc-chan) o nella pagina dell'Activity (.sc-win): il titolo, le righe (righe.ts),
 * la barra. Nel canale anche le opzioni del selettore e i pulsanti spenti dove il bot li spegne (pulsantiAccesi); con
 * la lista nell'Activity resta «Join the Activity» al posto dei pulsanti, col selettore chiuso. Nella pagina rimette
 * il pannello sotto il suo task, perché una riga in più o in meno lo sposta.
 */
export function disegnaLista(radice: HTMLElement, stato: Stato): void {
  const nellaPagina = radice.matches('.sc-win');
  const nomi = nomiDi(stato);
  const titolo = radice.querySelector<HTMLElement>('.sc-title');
  if (titolo) titolo.textContent = stato.lista.titolo;
  const righe = radice.querySelector<HTMLElement>(nellaPagina ? '.sc-arows' : '.sc-rows');
  if (righe) riscrivi(righe, (nellaPagina ? righeDellActivity : righeDelCanale)(stato.lista, nomi));
  const pct = avanzamento(stato.lista);
  radice.querySelectorAll<HTMLElement>('[data-bar]').forEach((b) => {
    b.style.setProperty('--pct', `${pct}%`);
    attributo(b, 'data-empty', pct === 0 ? '' : null);
  });
  if (nellaPagina) {
    cometaDellaNews(radice, stato);
    posizionaPannello(radice);
    return;
  }
  // More: l'emoji animata finché la news non è letta, ferma dal disegno dopo la lettura (come nel bot).
  const piu = k(radice, 'b-more');
  const segnale = stato.newsLetta ? 'letta' : 'nuova';
  if (piu && piu.dataset.news !== segnale) {
    piu.dataset.news = segnale;
    piu.innerHTML = htmlIconaDiMore(stato.newsLetta);
  }
  const menu = k(radice, 'menu');
  if (menu) riscrivi(menu, opzioniDelSelettore(stato.lista));
  const accesi = pulsantiAccesi(stato);
  radice.querySelectorAll<HTMLElement>('[data-k="sel"], [data-k^="b-"]').forEach((b) => {
    const nome = b.dataset.k === 'sel' ? 'sel' : (b.dataset.k ?? '').slice(2);
    b.setAttribute('aria-disabled', String(!accesi.has(nome)));
  });
  const trilli = k(radice, 'trilli');
  if (trilli) riscrivi(trilli, htmlDeiTrilli(stato));
  attributo(radice, 'data-inact', stato.inActivity ? '' : null);
  if (stato.inActivity) apriSelettore(radice, false);
}

/** La cometa sul bordo del pulsante News in alto a destra nell'Activity: gira finché la news non è letta (classe `news-nuova`, scene.css). */
export function cometaDellaNews(win: HTMLElement, stato: Stato): void {
  win.querySelector('[data-k="a-news"]')?.classList.toggle('news-nuova', !stato.newsLetta);
}

/** Il menu del selettore aperto o chiuso. */
export function apriSelettore(chan: HTMLElement, aperto: boolean): void {
  attributo(chan, 'data-menu', aperto ? '' : null);
  k(chan, 'sel')?.setAttribute('aria-expanded', String(aperto));
}

/** Il pulsante acceso della seconda riga, o nessuno (null), con la frase del selettore dei task. */
export function accendiNelCanale(chan: HTMLElement, tasto: Tasto | null, colore: Colore | null): void {
  accendi(chan, 'tasto', tasto, colore);
  // Col Trillo blu il menu dei task offre solo quelli da trillare (scene.css).
  attributo(chan, 'data-trillo', tasto === 'nudge' && colore === 'blue' ? '' : null);
  const sel = k(chan, 'sel-text');
  if (sel) sel.textContent = tasto && colore ? frasiNelCanale()[tasto][colore] : fraseSpunta();
}

/** Il pannello aperto sul task id, da capo (pulsanti grigi, area vuota, Save spento), o chiuso (null). */
export function apriPannello(win: HTMLElement, id: string | null): void {
  attributo(win, 'data-panel', id);
  k(win, 'panel')?.setAttribute('aria-label', testo('activity.panel.label', id ?? ''));
  azzeraIlPannello(win);
  posizionaPannello(win);
}

/**
 * I pulsanti del pannello grigi, l'area vuota, Save e Delete spenti: com'è all'apertura e dopo un salvataggio. L'area
 * (p-form) torna al contenuto vuoto, alto come per ogni azione: l'azione di prima sparisce col suo DOM.
 */
export function azzeraIlPannello(win: HTMLElement): void {
  tastoDelPannello(win, null, null);
  const area = k(win, 'p-form');
  if (area) area.innerHTML = '<div class="sc-pcontent"></div>';
  salva(win, 'off');
  eliminaAttivo(win, false);
}

/**
 * Il pannello sotto le righe visibili del suo task (TaskPanel.tsx, rowsOf e unionRect), le righe del task scelte, e
 * la colonna alta abbastanza da farlo scorrere fino in fondo: un elemento assoluto non allunga il suo contenitore.
 */
export function posizionaPannello(win: HTMLElement): void {
  const id = win.dataset.panel ?? null;
  win.querySelectorAll<HTMLElement>('.sc-arow').forEach((r) => {
    attributo(r, 'data-selected', id !== null && r.dataset.task === id ? '' : null);
  });
  const pannello = k(win, 'panel');
  const colonna = k(win, 'page-in');
  if (!pannello || !colonna) return;
  if (id === null) {
    pannello.style.removeProperty('top');
    colonna.style.removeProperty('min-height');
    return;
  }
  const righe = [...win.querySelectorAll<HTMLElement>(`.sc-arow[data-task="${id}"]`)].filter(
    (r) => r.getClientRects().length > 0,
  );
  if (righe.length === 0) return;
  const fondo = Math.max(...righe.map((r) => r.getBoundingClientRect().bottom));
  const top = fondo - colonna.getBoundingClientRect().top;
  const u = unita(win);
  pannello.style.top = `${top}px`;
  colonna.style.minHeight = `${top + 6 * u + pannello.offsetHeight + 16 * u}px`;
}

/** Il pulsante acceso del pannello, o nessuno: la frase in cima e, in rosso, Delete al posto di Save. */
export function tastoDelPannello(win: HTMLElement, tasto: Tasto | null, colore: Colore | null): void {
  accendi(win, 'ptasto', tasto, colore);
  const frase = k(win, 'p-phrase');
  if (frase) frase.textContent = tasto && colore ? frasi()[tasto][colore] : fraseDelPannello(win.dataset.panel ?? '');
  attributo(win, 'data-delete', colore === 'red' ? '' : null);
}

/** Edit, Clean e Reopen all bloccati e sbiaditi, mentre nel pannello Save è acceso (useTaskLock), o di nuovo liberi. */
export function bloccaLaPrimaRiga(radice: HTMLElement, bloccata: boolean): void {
  for (const chiave of BLOCCABILI) {
    const b = k(radice, chiave);
    if (!b) continue;
    b.toggleAttribute('data-locked', bloccata);
    attributo(b, 'aria-disabled', bloccata ? 'true' : null);
  }
}

/** Save spento, acceso o in attesa: i tre puntini al posto della scritta, anche su Delete (Button, aria-busy). */
export function salva(win: HTMLElement, stato: Salvataggio): void {
  win.dataset.save = stato;
  k(win, 'p-save')?.setAttribute('aria-disabled', String(stato !== 'on'));
  for (const b of [k(win, 'p-save'), k(win, 'p-delete')]) {
    if (b) attributo(b, 'aria-busy', stato === 'pending' ? 'true' : null);
  }
}

/** Delete, in rosso al posto di Save: acceso solo se c'è qualcosa da togliere. */
export function eliminaAttivo(win: HTMLElement, attivo: boolean): void {
  k(win, 'p-delete')?.setAttribute('aria-disabled', String(!attivo));
}

/**
 * Dove deve arrivare lo scorrimento della pagina perché il pannello si veda tutto, 16 px di margine compresi, come
 * scrollIntoView({ block: 'nearest' }): in giù se esce sotto, in su se esce sopra, altrimenti dov'è.
 */
export function scorrimentoPerIlPannello(win: HTMLElement): number {
  const pagina = k(win, 'page');
  const pannello = k(win, 'panel');
  if (!pagina) return 0;
  if (!pannello || win.dataset.panel === undefined) return pagina.scrollTop;
  const vista = pagina.getBoundingClientRect();
  const p = pannello.getBoundingClientRect();
  const margine = 16 * unita(win);
  if (p.bottom + margine > vista.bottom) return pagina.scrollTop + p.bottom + margine - vista.bottom;
  if (p.top - margine < vista.top) return Math.max(0, pagina.scrollTop + p.top - margine - vista.top);
  return pagina.scrollTop;
}

/** La chat del canale in fondo, come Discord all'arrivo di un messaggio. */
export function chatInBasso(scena: HTMLElement): void {
  scena.querySelectorAll<HTMLElement>('[data-k="feed"]').forEach((f) => {
    f.scrollTop = f.scrollHeight;
  });
}
