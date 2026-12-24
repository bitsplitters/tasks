/*
 * La scena dei messaggi che scorrono via (Afferra.astro): la chat sale di un messaggio alla volta e, prima che il piano
 * esca dalla vista, la mascotte allunga il braccio, lo prende e lo porta nella lista, dove lo fissa con due colpetti.
 * Con gli occhi segue il piano che sale, poi guarda in basso, dove lo porta (utente, 2026-12-24). Una volta sola quando
 * la scena si vede, e di nuovo quando il puntatore torna sulla chat: dura meno di cinque secondi, quindi non serve un
 * comando per fermarla.
 */
import { spostamento } from '../mascotte/sguardo.ts';

/** Ogni quanto arriva un messaggio, e quanto dura il suo ingresso. */
const PASSO_MS = 850;
const SALITA_MS = 260;
/** Dopo quanti messaggi nuovi la mascotte prende quello del piano: è ancora ben in vista. */
const PRESA_DOPO = 2;
/** Il braccio: arriva al messaggio, lo porta giù, dà un colpetto, torna sul bordo. */
const ALLUNGA_MS = 320;
const TIRA_MS = 620;
const COLPO_MS = 200;
const TORNA_MS = 240;
const CONTENTA_MS = 1100;
/** Dove prende il messaggio e dove batte sulla riga, in px dal bordo sinistro: poco prima della mascotte. */
const PRESA_X = 212;

/** I punti di gesto-afferra.svg (riquadro 86 56 349 × 230): la spalla sulla cornice, la mano sul bordo, gli occhi. */
const LARGO = 349;
const SPALLA = { x: 114 - 86, y: 196 - 56 };
const MANO = { x: 158 - 86, y: 264 - 56 };
const OCCHI = { x: 202 - 86, y: 163 - 56 };

interface Punto { x: number; y: number; }
const fra = (a: Punto, b: Punto, t: number): Punto => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const morbido = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

const aspetta = (ms: number) => new Promise<void>((r) => { window.setTimeout(r, ms); });

/** Chiama `passo` a ogni fotogramma con t da 0 a 1. */
const scorri = (ms: number, passo: (t: number) => void) => new Promise<void>((fatto) => {
  const inizio = performance.now();
  const giro = (ora: number) => {
    const t = Math.min(1, Math.max(0, (ora - inizio) / ms));
    passo(t);
    if (t < 1) requestAnimationFrame(giro);
    else fatto();
  };
  requestAnimationFrame(giro);
});

export function avviaAfferra(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-afferra]').forEach(avvia);
}

function avvia(el: HTMLElement): void {
  const corda = el.querySelector<HTMLElement>('[data-k="corda"]');
  const preso = el.querySelector<HTMLElement>('[data-k="preso"]');
  const riga = el.querySelector<HTMLElement>('[data-k="riga"]');
  const mascotte = el.querySelector<HTMLElement>('[data-gesto]');
  const pupille = mascotte?.querySelector<SVGGElement>('.mx-pupille');
  const braccio = el.querySelector<SVGSVGElement>('[data-k="braccio"]');
  if (!corda || !preso || !riga || !mascotte || !pupille || !braccio) return;
  const dopo = [...corda.children].slice([...corda.children].indexOf(preso) + 1) as HTMLElement[];
  let inCorso = false;
  /** Gli occhi sul messaggio del piano, finché non lo trascina. */
  let segue = true;

  /** Di quanto la corda sta più giù quando gli ultimi `n` messaggi devono ancora arrivare. */
  const giu = (n: number) =>
    n === 0 ? 0 : corda.getBoundingClientRect().bottom - dopo[dopo.length - n].getBoundingClientRect().top;

  /** Un punto della mascotte, nelle coordinate della scena. */
  const punto = (p: Punto): Punto => {
    const m = mascotte.getBoundingClientRect();
    const c = el.getBoundingClientRect();
    const k = m.width / LARGO;
    return { x: m.left - c.left + p.x * k, y: m.top - c.top + p.y * k };
  };

  /**
   * Gli occhi verso un punto della scena. Si chiama una volta per meta, non a ogni fotogramma: il movimento lo fa la
   * transizione di .mx-pupille (mascotte.css), che ripartendo di continuo resterebbe quasi ferma.
   */
  const guarda = (p: Punto) => {
    const occhi = punto(OCCHI);
    const s = spostamento((p.x - occhi.x) * 3, (p.y - occhi.y) * 3);
    pupille.style.transform = `translate(${s.x}px, ${s.y}px)`;
  };

  /** In alto, sul messaggio del piano dov'è adesso. */
  const guardaIlPiano = () => {
    const m = preso.getBoundingClientRect();
    guarda({ x: PRESA_X, y: m.top + m.height / 2 - el.getBoundingClientRect().top });
  };

  /** Lo stato di partenza: gli ultimi messaggi ancora sotto il bordo, il task non ancora nella lista. */
  const prepara = () => {
    corda.style.transform = `translateY(${giu(dopo.length)}px)`;
    riga.classList.add('ha-vuota');
    segue = true;
    guardaIlPiano();
  };

  /** Il braccio dalla spalla alla mano, col gomito in fuori. */
  const disegna = (mano: Punto) => {
    const k = mascotte.offsetWidth / LARGO;
    const spalla = punto(SPALLA);
    const gomito = { x: Math.min(spalla.x, mano.x) - 26 * k, y: spalla.y + (mano.y - spalla.y) * 0.3 };
    const linea = braccio.querySelector('path')!;
    linea.setAttribute('d', `M ${spalla.x} ${spalla.y} Q ${gomito.x} ${gomito.y} ${mano.x} ${mano.y}`);
    linea.setAttribute('stroke-width', `${18 * k}`);
    const pugno = braccio.querySelector('circle')!;
    pugno.setAttribute('cx', `${mano.x}`);
    pugno.setAttribute('cy', `${mano.y}`);
    pugno.setAttribute('r', `${19 * k}`);
  };

  /** La mascotte prende il messaggio, che intanto sale con gli altri, e lo porta al posto del task. */
  async function prendi(): Promise<void> {
    const scena = () => el.getBoundingClientRect();
    /** La mano prende il messaggio dal bordo basso. */
    const presa = (r: DOMRect): Punto => ({ x: PRESA_X, y: r.bottom - scena().top - 3 });
    const riposo = punto(MANO);
    mascotte!.dataset.posa = 'tira';
    braccio!.removeAttribute('hidden');
    await scorri(ALLUNGA_MS, (t) => disegna(fra(riposo, presa(preso!.getBoundingClientRect()), morbido(t))));

    const c = scena();
    const da = preso!.getBoundingClientRect();
    const a = riga!.getBoundingClientRect();
    const copia = preso!.cloneNode(true) as HTMLElement;
    copia.classList.add('ha-presa');
    copia.style.left = `${da.left - c.left}px`;
    copia.style.top = `${da.top - c.top}px`;
    copia.style.width = `${da.width}px`;
    el.append(copia);
    preso!.classList.add('ha-andato');
    const mano = presa(da);
    // Dritto in giù, col centro sul centro della riga.
    const arrivo = { x: 0, y: a.top + a.height / 2 - da.top - da.height / 2 };
    // Mentre lo trascina guarda già dove lo porta.
    segue = false;
    guarda({ x: PRESA_X, y: a.top - c.top + a.height / 2 });
    await scorri(TIRA_MS, (t) => {
      const q = fra({ x: 0, y: 0 }, arrivo, morbido(t));
      copia.style.transform = `translate(${q.x}px, ${q.y}px)`;
      disegna({ x: mano.x + q.x, y: mano.y + q.y });
    });

    riga!.classList.remove('ha-vuota');
    void copia.animate({ opacity: 0 }, { duration: 160, fill: 'forwards' }).finished.then(() => copia.remove());
    mascotte!.dataset.umore = 'contento';
    const giu = { x: mano.x + arrivo.x, y: mano.y + arrivo.y };
    const sopra = { x: giu.x, y: a.top - c.top + a.height / 2 };
    for (let i = 0; i < 2; i++) {
      const parte = i === 0 ? giu : sopra;
      await scorri(COLPO_MS, (t) => {
        const p = fra(parte, sopra, t);
        disegna({ x: p.x, y: p.y - 14 * Math.sin(Math.PI * t) });
      });
      riga!.animate([{ translate: '0 0' }, { translate: '0 2px' }, { translate: '0 0' }], { duration: 140 });
    }
    await scorri(TORNA_MS, (t) => disegna(fra(sopra, punto(MANO), morbido(t))));
    braccio!.setAttribute('hidden', '');
    mascotte!.dataset.posa = '';
    pupille!.style.transform = '';
    await aspetta(CONTENTA_MS);
    delete mascotte!.dataset.umore;
  }

  async function gira(): Promise<void> {
    if (inCorso || el.offsetWidth === 0) return;
    inCorso = true;
    preso!.classList.remove('ha-andato');
    prepara();
    await aspetta(PASSO_MS);
    let presa = Promise.resolve();
    for (let n = dopo.length - 1; n >= 0; n--) {
      const da = corda!.style.transform;
      const y = giu(n) - 0;
      corda!.style.transform = `translateY(${y}px)`;
      if (segue) guardaIlPiano();
      await corda!.animate([{ transform: da }, { transform: `translateY(${y}px)` }], { duration: SALITA_MS, easing: 'ease-out' }).finished;
      await aspetta(PASSO_MS - SALITA_MS);
      if (dopo.length - n === PRESA_DOPO) presa = prendi();
    }
    await presa;
    inCorso = false;
  }

  if (el.offsetWidth > 0) prepara();
  const io = new IntersectionObserver((voci) => {
    if (!voci.some((v) => v.isIntersecting)) return;
    io.disconnect();
    void gira();
  }, { threshold: 0.7 });
  io.observe(el);
  el.querySelector('.ha-chat')?.addEventListener('pointerenter', () => { void gira(); });
}
