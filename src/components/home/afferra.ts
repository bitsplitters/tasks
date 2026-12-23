/*
 * La scena dei messaggi che scorrono via (Afferra.astro): la chat sale di un messaggio alla volta e, prima che il piano
 * esca dalla vista, una sua copia scende nella lista, passando dietro la mascotte. Una volta sola quando la scena si
 * vede, e di nuovo quando il puntatore torna sulla chat: dura meno di cinque secondi, quindi non serve un comando per
 * fermarla.
 */

/** Ogni quanto arriva un messaggio, e quanto dura il suo ingresso. */
const PASSO_MS = 850;
const SALITA_MS = 260;
/** Dopo quanti messaggi nuovi la mascotte prende quello del piano: è ancora ben in vista. */
const PRESA_DOPO = 2;
const VOLO_MS = 750;
const CONTENTA_MS = 1800;

const aspetta = (ms: number) => new Promise<void>((r) => { window.setTimeout(r, ms); });

export function avviaAfferra(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-afferra]').forEach(avvia);
}

function avvia(el: HTMLElement): void {
  const corda = el.querySelector<HTMLElement>('[data-k="corda"]');
  const preso = el.querySelector<HTMLElement>('[data-k="preso"]');
  const riga = el.querySelector<HTMLElement>('[data-k="riga"]');
  const mascotte = el.querySelector<HTMLElement>('[data-sbircia]');
  if (!corda || !preso || !riga) return;
  const dopo = [...corda.children].slice([...corda.children].indexOf(preso) + 1) as HTMLElement[];
  let inCorso = false;

  /** Di quanto la corda sta più giù quando gli ultimi `n` messaggi devono ancora arrivare. */
  const giu = (n: number) =>
    n === 0 ? 0 : corda.getBoundingClientRect().bottom - dopo[dopo.length - n].getBoundingClientRect().top;

  /** Lo stato di partenza: gli ultimi messaggi ancora sotto il bordo, il task non ancora nella lista. */
  const prepara = () => {
    corda.style.transform = `translateY(${giu(dopo.length)}px)`;
    riga.classList.add('ha-vuota');
  };

  /** La copia del messaggio che scende al posto del task. */
  async function prendi(): Promise<void> {
    const c = el.getBoundingClientRect();
    const da = preso!.getBoundingClientRect();
    const a = riga!.getBoundingClientRect();
    const copia = preso!.cloneNode(true) as HTMLElement;
    copia.classList.add('ha-presa');
    copia.style.left = `${da.left - c.left}px`;
    copia.style.top = `${da.top - c.top}px`;
    copia.style.width = `${da.width}px`;
    el.append(copia);
    preso!.classList.add('ha-andato');
    await copia.animate([
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(-6px)', opacity: 1, offset: 0.2 },
      { transform: `translate(${a.left - da.left}px, ${a.top - da.top}px)`, opacity: 1, offset: 0.9 },
      { transform: `translate(${a.left - da.left}px, ${a.top - da.top}px)`, opacity: 0 },
    ], { duration: VOLO_MS, easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished;
    copia.remove();
    riga!.classList.remove('ha-vuota');
    if (!mascotte) return;
    mascotte.dataset.umore = 'contento';
    await aspetta(CONTENTA_MS);
    if (!el.querySelector('.ha-lista:hover')) delete mascotte.dataset.umore;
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
