/*
 * Il video tutorial di /videos/to-do-list-in-discord/ (spec 2026-12-21-pagina-video-tutorial-design.md, nel repo
 * team-tasks-manager): i file, i tempi delle tredici didascalie e i cinque capitoli. I testi stanno nei moduli
 * src/i18n/testi/<lingua>/tutorial.ts; da qui li leggono la pagina (src/pagine/Tutorial.astro) e i sottotitoli
 * (src/pages/videos/to-do-list-in-discord/[lingua].vtt.ts), così la trascrizione e i sottotitoli non possono dire cose
 * diverse.
 *
 * Il video è la copia del sito del tutorial di YouTube (`registra_tutorial.cjs --sito`, nel repo team-tasks-manager):
 * la stessa sequenza, con la chiusura senza «Link in the description». I tempi sono quelli del .srt che lo script
 * scrive accanto al video: quando il video si rifà, si ricopiano da lì, insieme alla durata e al peso del file.
 * Dal 22/12 il file ha la musica, «Positive Fuse» dalla Raccolta audio di YouTube, montata dopo la registrazione col
 * video copiato com'è: la ricetta sta in docs/marketing/bozze/youtube-tutorial.md, nel repo team-tasks-manager.
 */
import { LINGUE_PUBBLICATE } from '../i18n/lingue.ts';
import type { Lingua } from '../i18n/lingue.ts';
import { t } from '../i18n/t.ts';

/** L'indirizzo inglese della pagina; nelle altre lingue col prefisso (`percorso`). */
export const PERCORSO = '/videos/to-do-list-in-discord/';

/** I file in public/video/tutorial/: il video, il poster della pagina e la miniatura di YouTube (Google, anteprime). */
export const VIDEO = {
  mp4: '/video/tutorial/to-do-list-in-discord.mp4',
  poster: '/video/tutorial/to-do-list-in-discord.webp',
  miniatura: '/video/tutorial/to-do-list-in-discord.png',
  larghezza: 1920,
  altezza: 1080,
};

/** La durata in secondi, da ffprobe. */
export const DURATA = 84.367;

/** Il video su YouTube, per il link in fondo alla pagina. */
export const YOUTUBE = 'https://www.youtube.com/watch?v=GSkwkDZp6m8';

/** La prima pubblicazione del video, su YouTube: l'`uploadDate` dei dati strutturati. */
export const PUBBLICATO = '2026-12-21T05:01:00+00:00';

export interface Didascalia { n: number; chiave: string; inizio: number; fine: number; }

/** Le tredici didascalie, inizio e fine in secondi come nel .srt; `chiave` è quella dei testi (`cue.02.t`). */
export const DIDASCALIE: readonly Didascalia[] = [
  [0.3, 3.933], [4.533, 12.733], [13.667, 20], [20.533, 24.733], [25.3, 33.733], [34.3, 39.233], [39.8, 44.3],
  [45.267, 49.167], [49.533, 55.6], [55.967, 62.033], [62.4, 68.467], [68.833, 73.8], [74.733, 84.367],
].map(([inizio, fine], i) => ({ n: i + 1, chiave: String(i + 1).padStart(2, '0'), inizio, fine }));

export interface Capitolo { n: number; inizio: number; fine: number; didascalie: readonly Didascalia[]; }

/** I cinque capitoli di YouTube: dove cominciano (secondi interi, come su YouTube) e quali didascalie tengono. */
export const CAPITOLI: readonly Capitolo[] = [
  { inizio: 0, didascalie: [1, 2] },
  { inizio: 13, didascalie: [3, 4] },
  { inizio: 25, didascalie: [5, 6, 7] },
  { inizio: 45, didascalie: [8, 9, 10, 11, 12] },
  { inizio: 74, didascalie: [13] },
].map((c, i, tutti) => ({
  n: i + 1,
  inizio: c.inizio,
  fine: tutti[i + 1]?.inizio ?? Math.floor(DURATA),
  didascalie: c.didascalie.map((n) => DIDASCALIE[n - 1]),
}));

const due = (n: number) => String(n).padStart(2, '0');

/** Un tempo come lo scrive il lettore: `1:24`. */
export function mss(secondi: number): string {
  const s = Math.floor(secondi);
  return `${Math.floor(s / 60)}:${due(s % 60)}`;
}

/** Una durata ISO 8601 per i dati strutturati: `PT1M24S`. */
export function durataIso(secondi: number): string {
  const s = Math.floor(secondi);
  return `PT${Math.floor(s / 60)}M${s % 60}S`;
}

/** L'indirizzo dei sottotitoli di una lingua: `/videos/to-do-list-in-discord/it.vtt`, `en.vtt` per l'inglese. */
export function sottotitoliDi(prefisso: string): string {
  return `${PERCORSO}${prefisso || 'en'}.vtt`;
}

/** Le tracce del video, una per lingua pubblicata, col nome della lingua scritto nella lingua stessa. */
export function tracce(): { lingua: Lingua; label: string; src: string }[] {
  return LINGUE_PUBBLICATE.map((l) => ({ lingua: l.codice, label: l.nome, src: sottotitoliDi(l.prefisso) }));
}

function tempoVtt(secondi: number): string {
  const ms = Math.round(secondi * 1000);
  return `${due(Math.floor(ms / 3600000))}:${due(Math.floor(ms / 60000) % 60)}:${due(Math.floor(ms / 1000) % 60)}.${String(ms % 1000).padStart(3, '0')}`;
}

const testoVtt = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * I sottotitoli WebVTT di una lingua: per ogni didascalia il titolo in grassetto e il testo. In alto (`line:0`): in
 * basso coprirebbero i pulsanti che il cursore preme nel video (Submit, Save), mentre in alto c'è solo l'intestazione
 * del canale.
 */
export function sottotitoli(lingua: Lingua): string {
  const righe = ['WEBVTT', ''];
  for (const d of DIDASCALIE) {
    righe.push(
      String(d.n),
      `${tempoVtt(d.inizio)} --> ${tempoVtt(d.fine)} line:0`,
      `<b>${testoVtt(t(lingua, `tutorial.cue.${d.chiave}.t`))}</b>`,
      testoVtt(t(lingua, `tutorial.cue.${d.chiave}.d`)),
      '',
    );
  }
  return righe.join('\n');
}
