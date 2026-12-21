/*
 * Prepara la pagina /registrazione-capodanno (RegistrazioneCapodanno.astro): render(t) mette ogni pezzo dello Short al
 * suo posto all'istante t; DURATA è la sua lunghezza. scripts/registra-video.cjs aspetta PRONTA; con ?t la pagina
 * resta ferma su quell'istante. Un errore finisce nel titolo («ERRORE: …»), dove il registratore lo legge e si ferma.
 *
 * I tempi sono in secondi. Ogni passo ha la sua didascalia e le sue schede: ai confini la didascalia esce in 0,3 s e la
 * successiva entra in 0,3 s, come nel video di Esplora (cornice-esplora.ts), e le schede del passo escono con lei. Il
 * primo fotogramma è già lo Short, con la didascalia e la lista: chi scorre gli Shorts decide nel primo secondo. La
 * lista è più alta della scena, quindi scorre fino in fondo prima del passo dopo.
 */
import { easeInOutCubic, tra } from './render-comune';

declare global {
  interface Window {
    render?: (t: number) => Promise<void>;
    DURATA?: number;
    PRONTA?: boolean;
  }
}

/**
 * [inizio, fine) di ogni passo: la lista, chi prende un obiettivo, chi lo dà, il promemoria della sera, quello della
 * domenica, il webhook.
 */
const PASSI: readonly (readonly [number, number])[] = [
  [0, 4.8], [4.8, 8.2], [8.2, 11.6], [11.6, 15], [15, 18.4], [18.4, 21.8],
];
/** Quando entra la scheda di ogni passo dopo la lista: poco dopo la sua didascalia. */
const ENTRATE = PASSI.slice(1).map(([a]) => a + 0.2);
/** La lista scorre dall'alto in basso in questo intervallo. */
const SCORRE: readonly [number, number] = [1.3, 4.3];
/** La chiusura entra quando l'ultimo passo è uscito, e resta fino alla fine. */
const CHIUSURA: readonly [number, number] = [21.8, 22.4];
const DURATA = 26;
const INCROCIO = 0.3;

/** Da 0 a 1 fra a e b, con l'andatura morbida. */
const seg = (t: number, a: number, b: number) => easeInOutCubic(tra(t, a, b));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

function el(selettore: string): HTMLElement {
  const e = document.querySelector<HTMLElement>(selettore);
  if (!e) throw new Error(`la pagina non ha ${selettore}`);
  return e;
}

/**
 * Le misure che lo Short deve rispettare in ogni lingua: ogni didascalia sta nella sua fascia, la scheda di un passo
 * sta nella parte della scena che l'interfaccia degli Shorts lascia scoperta (l'altezza del suo gruppo). Una
 * traduzione più lunga diventa un errore, non un fotogramma tagliato.
 */
function controllaLeMisure(): void {
  const fascia = el('.ny-caps').getBoundingClientRect();
  document.querySelectorAll<HTMLElement>('.ny-cap').forEach((c) => {
    if (c.getBoundingClientRect().height > fascia.height) {
      throw new Error(`la didascalia «${c.textContent?.trim()}» è più alta della sua fascia`);
    }
  });
  document.querySelectorAll<HTMLElement>('.ny-group:not([data-passo="0"])').forEach((g) => {
    const alte = [...g.children].reduce((somma, c) => somma + c.getBoundingClientRect().height, 0);
    if (alte > g.clientHeight) throw new Error(`la scheda del passo ${g.dataset.passo} esce dalla parte scoperta`);
  });
}

async function avvia(): Promise<void> {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode().catch(() => undefined)));
  controllaLeMisure();

  const didascalie = [...document.querySelectorAll<HTMLElement>('.ny-cap')];
  const gruppi = [...document.querySelectorAll<HTMLElement>('.ny-group')];
  const schede = [...document.querySelectorAll<HTMLElement>('.ny-group:not([data-passo="0"]) .ny-card')];
  if (didascalie.length !== PASSI.length || gruppi.length !== PASSI.length) {
    throw new Error(`servono ${PASSI.length} didascalie e ${PASSI.length} gruppi di schede`);
  }
  if (schede.length !== ENTRATE.length) throw new Error(`servono ${ENTRATE.length} schede dopo la lista`);
  const lista = el('.ny-group[data-passo="0"] .ny-card');
  // Quanto la lista deve salire perché la sua ultima riga arrivi in fondo alla parte scoperta, l'altezza dei gruppi.
  const scoperta = el('.ny-group[data-passo="1"]').clientHeight;
  const corsa = Math.max(0, lista.offsetTop + lista.getBoundingClientRect().height - scoperta);
  const marchio = el('.ny-brand');
  const chiusura = el('#outro');

  window.render = async (t: number) => {
    PASSI.forEach(([a, b], i) => {
      // Il primo passo c'è già al primo fotogramma; gli altri entrano salendo.
      const dentro = i === 0 ? 1 : seg(t, a, a + INCROCIO);
      const fuori = 1 - seg(t, b - INCROCIO, b);
      const opacita = String(Math.min(dentro, fuori));
      didascalie[i].style.opacity = opacita;
      didascalie[i].style.transform = `translateY(${(1 - dentro) * 18}px)`;
      gruppi[i].style.opacity = opacita;
    });
    schede.forEach((s, i) => {
      const k = seg(t, ENTRATE[i], ENTRATE[i] + 0.45);
      s.style.opacity = String(k);
      s.style.transform = `translateY(${(1 - k) * 24}px)`;
    });
    lista.style.transform = `translateY(${-corsa * seg(t, SCORRE[0], SCORRE[1])}px)`;
    marchio.style.opacity = String(1 - seg(t, CHIUSURA[0] - INCROCIO, CHIUSURA[0]));
    chiusura.style.opacity = String(seg(t, CHIUSURA[0], CHIUSURA[1]));
    chiusura.style.transform = `scale(${lerp(0.97, 1, seg(t, CHIUSURA[0], CHIUSURA[0] + 1.2))})`;
  };
  window.DURATA = DURATA;
  const t = new URLSearchParams(location.search).get('t');
  await window.render(t === null ? 0 : parseFloat(t));
  window.PRONTA = true;
}

avvia().catch((e: Error) => {
  console.error(e);
  document.title = `ERRORE: ${e.message}`;
});
