/*
 * I gesti della mascotte (Gesto.astro; spec 2026-11-21-mascotte-nel-sito-design.md, §10, nel repo team-tasks-manager).
 * Ognuno parte una volta, quando il contenitore si vede, e poi solo in risposta a quello che fa chi visita. Con meno
 * animazioni non fanno nulla: la mascotte resta ferma nella posa scritta nella pagina. La scena della home, `afferra`,
 * la muove afferra.ts: qui la mascotte sale e basta.
 */
import { quandoSiVede } from './sbircia.ts';

/** Il corpo tutto sotto il bordo, in unità del disegno: mx-attesa in mascotte.css. */
const SOTTO = 230;
const MOLLA = 'cubic-bezier(.2, .8, .2, 1)';
const CADE = 'cubic-bezier(.5, 0, .9, .5)';
/** Dopo il tuffo, se la pagina è ancora qui (il link aperto in un'altra scheda), la mascotte torna su. */
const RITORNO_MS = 1800;
/** Il tuffo, e il tempo massimo che il link lo aspetta, qualunque cosa succeda all'animazione. */
const TUFFO_MS = 420;
const ATTESA_MASSIMA_MS = 600;

export const aspetta = (ms: number) => new Promise<void>((r) => { window.setTimeout(r, ms); });

/** Una mascotte coi suoi pezzi e i movimenti che i gesti hanno in comune. */
class Mascotte {
  private readonly corpo: SVGGElement;
  private readonly pupille: SVGGElement;
  private giro?: Animation;

  constructor(readonly el: HTMLElement) {
    this.corpo = el.querySelector<SVGGElement>('.mx-corpo')!;
    this.pupille = el.querySelector<SVGGElement>('.mx-pupille')!;
  }

  /** Quali braccia si vedono (mx-b-<posa>); senza posa, le mani sul bordo. */
  posa(nome: string): void { this.el.dataset.posa = nome; }

  contenta(si: boolean): void {
    if (si) this.el.dataset.umore = 'contento';
    else delete this.el.dataset.umore;
  }

  /** Dove guarda, in unità del disegno: gli sguardi di gen_mascotte.py (SGUARDI), che restano dentro gli occhi. */
  guarda(x: number, y: number): void { this.pupille.style.transform = `translate(${x}px, ${y}px)`; }

  get nascosta(): boolean { return this.el.classList.contains('mx-attesa'); }

  /** Il corpo da un'altezza all'altra: 0 è a riposo, sopra è negativo, SOTTO è nascosto, e lì resta. */
  async muovi(passi: [y: number, offset: number, easing?: string][], duration: number): Promise<void> {
    this.el.classList.remove('mx-attesa');
    const fotogrammi = passi.map(([y, offset, easing]) => ({ transform: `translateY(${y}px)`, offset, easing: easing ?? 'linear' }));
    // `forwards` tiene l'ultima posizione finché la classe non prende il suo posto: senza, un fotogramma a riposo.
    const giro = this.corpo.animate(fotogrammi, { duration, fill: 'forwards' });
    this.giro?.cancel();
    this.giro = giro;
    // Annullata da un movimento nuovo: il gesto va avanti, senza errori.
    const intera = await giro.finished.then(() => true, () => false);
    if (!intera) return;
    if (passi[passi.length - 1][0] === SOTTO) this.el.classList.add('mx-attesa');
    giro.cancel();
  }

  sali(): Promise<void> { return this.muovi([[SOTTO, 0, MOLLA], [0, 1]], 520); }

  scendi(): Promise<void> { return this.muovi([[0, 0, CADE], [SOTTO, 1]], 260); }
}

/** Quello su cui la mascotte sta cede di qualche pixel sotto il colpo, e lei con lui. */
function cede(el: HTMLElement, px: number, duration: number): void {
  el.animate([{ translate: '0 0' }, { translate: `0 ${px}px`, offset: 0.35 }, { translate: '0 0' }], { duration, easing: 'ease-out' });
}

/** Il puntatore (non il dito) o il focus da tastiera sopra un elemento. */
function sopra(el: HTMLElement, cambia: (si: boolean) => void): void {
  let puntatore = false;
  let fuoco = false;
  const aggiorna = () => cambia(puntatore || fuoco);
  el.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') { puntatore = true; aggiorna(); } });
  el.addEventListener('pointerleave', () => { puntatore = false; aggiorna(); });
  el.addEventListener('focusin', (e) => { fuoco = e.target instanceof Element && e.target.matches(':focus-visible'); aggiorna(); });
  el.addEventListener('focusout', () => { fuoco = false; aggiorna(); });
}

/**
 * Salta su da dietro il pulsante, che cede sotto il peso; sul pulsante alza le braccia, col clic si tuffa. Il link si
 * apre a tuffo finito (utente, 2026-12-23: «al click il cambio pagina è troppo rapido, il tuffo non si vede»); subito,
 * invece, con un'altra scheda o finestra.
 */
function tuffo(m: Mascotte, contenitore: HTMLElement): void {
  const pulsante = contenitore.querySelector<HTMLAnchorElement>('a.btn');
  if (!pulsante) return;
  let pronta = false;
  let su = false;
  let giu = false;
  const mostra = () => {
    if (!pronta || giu) return;
    m.posa(su ? 'su' : '');
    m.contenta(su);
  };
  const entra = async () => {
    m.posa('su');
    m.contenta(false);
    window.setTimeout(() => { m.posa(''); cede(contenitore, 4, 320); }, 560);
    await m.muovi([[SOTTO, 0, MOLLA], [-86, 0.55, 'ease-in'], [0, 0.86, 'ease-out'], [7, 0.92, 'ease-out'], [0, 1]], 650);
    pronta = true;
    mostra();
  };
  quandoSiVede(contenitore, () => { void entra(); });
  sopra(pulsante, (si) => { su = si; mostra(); });
  pulsante.addEventListener('click', async (e) => {
    const qui = e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;
    // Al secondo clic, o prima che sia arrivata, il link fa da sé.
    if (!pronta || giu) return;
    if (qui) e.preventDefault();
    giu = true;
    m.posa('su');
    m.contenta(true);
    const salto = m.muovi([[-46, 0, 'ease-out'], [-84, 0.35, CADE], [SOTTO, 1]], TUFFO_MS);
    await Promise.race([salto, aspetta(ATTESA_MASSIMA_MS)]);
    if (qui) window.location.assign(pulsante.href);
    await aspetta(RITORNO_MS);
    giu = false;
    m.posa('');
    m.contenta(false);
    await m.sali();
    mostra();
  });
}

/** Spunta a sinistra, si abbassa, rispunta a destra e resta al centro. Mentre si scrive lascia il posto ai risultati. */
function cerca(m: Mascotte, contenitore: HTMLElement): void {
  let via = false;
  let finito = false;
  const posto = (destra: string) => m.el.style.setProperty('--mx-destra', destra);
  const scruta = async (giri: number) => {
    for (let i = 0; i < giri && !via; i++) {
      m.guarda(-9, 4);
      await aspetta(420);
      m.guarda(9, 4);
      await aspetta(420);
    }
  };
  const gioca = async () => {
    for (const [destra, giri] of [['calc(100% - var(--mx-w) - 24px)', 1], ['24px', 1], ['calc(50% - var(--mx-w) / 2)', 2]] as const) {
      if (via) break;
      posto(destra);
      await m.sali();
      await scruta(giri);
      if (via) break;
      if (giri === 1) await m.scendi();
    }
    posto('calc(50% - var(--mx-w) / 2)');
    m.guarda(0, 18);
    finito = true;
    aggiorna();
  };
  // Un movimento alla volta, anche se si scrive e si cancella in fretta: conta com'è il campo quando tocca a lui.
  let coda = Promise.resolve();
  const aggiorna = () => {
    if (!finito) return;
    coda = coda.then(() => {
      if (via === m.nascosta) return undefined;
      return via ? m.scendi() : m.sali();
    });
  };
  quandoSiVede(m.el, () => { void gioca(); });
  // Il campo lo scrive Pagefind dopo il caricamento: si ascolta dal contenitore.
  contenitore.addEventListener('input', (e) => { via = (e.target as HTMLInputElement).value !== ''; aggiorna(); });
  contenitore.addEventListener('click', () => {
    // Il pulsante che svuota la ricerca non manda `input`.
    const campo = contenitore.querySelector('input');
    if (campo && campo.value === '') { via = false; aggiorna(); }
  });
}

/** «Qui non c'è»: le braccia aperte e le spalle su, a ogni ricerca andata a vuoto (NessunRisultato.astro). */
function spalle(m: Mascotte): void {
  let fuori = false;
  m.el.addEventListener('mx:vuota', async () => {
    m.guarda(0, -14);
    if (!fuori) { fuori = true; await m.sali(); }
    m.el.classList.add('mx-alza');
    await m.muovi([[0, 0, 'ease-out'], [-20, 0.3, 'linear'], [-20, 0.7, 'ease-in-out'], [0, 1]], 900);
    m.el.classList.remove('mx-alza');
    m.guarda(-7, 8);
  });
  m.el.addEventListener('mx:trovato', () => { fuori = false; void m.scendi(); });
}

/** Due colpetti col dito sul pulsante, che poi indica; il pollice quando ci si passa sopra. */
function bussa(m: Mascotte, contenitore: HTMLElement): void {
  const pulsante = contenitore.querySelector<HTMLElement>('.btn');
  if (!pulsante) return;
  let pronta = false;
  let su = false;
  const mostra = () => {
    if (!pronta) return;
    m.posa(su ? 'pollice' : 'dito');
    m.contenta(su);
  };
  quandoSiVede(contenitore, async () => {
    m.guarda(9, 4);
    await m.sali();
    m.el.classList.add('mx-bussa');
    // I due colpi di mx-bussa (mascotte.css), a 30% e a 75% di 800 ms.
    for (const attesa of [240, 360]) { await aspetta(attesa); cede(contenitore, 2, 200); }
    await aspetta(200);
    m.el.classList.remove('mx-bussa');
    pronta = true;
    mostra();
  });
  sopra(pulsante, (si) => { su = si; mostra(); });
}

export function avviaGesti(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-gesto]').forEach((el) => {
    const contenitore = el.parentElement;
    if (!contenitore) return;
    const m = new Mascotte(el);
    if (el.dataset.gesto === 'afferra') quandoSiVede(contenitore, () => { void m.sali(); });
    if (el.dataset.gesto === 'tuffo') tuffo(m, contenitore);
    if (el.dataset.gesto === 'cerca') cerca(m, contenitore);
    if (el.dataset.gesto === 'spalle') spalle(m);
    if (el.dataset.gesto === 'bussa') bussa(m, contenitore);
  });
}
