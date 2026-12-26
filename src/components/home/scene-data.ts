/*
 * I testi delle scene della home (spec docs/superpowers/specs/2026-11-15-home-video-e-demo-design.md, nel repo
 * team-tasks-manager): i pulsanti coi nomi del bot, le frasi del selettore e del pannello, i tooltip, i testi di
 * Discord e i tempi dei video. Li usano i componenti delle scene, la demo coi suoi pezzi (demo/ui), i tooltip, i video
 * e la pagina della registrazione. La lista, il
 * server della demo e le regole del bot stanno in demo/ (spec 2026-11-15-demo-fedele-design.md): modello.ts,
 * regole.ts, testi.ts.
 *
 * Le frasi dell'interfaccia sono quelle del bundle del bot (demo/testi.ts), con la chiave accanto; quelle dei tooltip
 * sono del §8 della spec; quelle di Discord, del suo client. Tutte nella lingua della demo (demo/lingua.ts, spec
 * 2026-11-19-sito-multilingua-design.md, §10): per questo sono funzioni, che la leggono quando servono, e non costanti.
 * I testi che non sono del bot stanno in src/i18n/testi/<lingua>/demo.ts.
 */
import { delSito } from './demo/sito.ts';
import { testo } from './demo/testi.ts';

/**
 * I pulsanti del task. Dalla 2.8.0 la seconda riga del canale è Trillo, Owner, Tag, Reminder, Webhook; Content c'è
 * solo nel pannello dell'Activity, dov'è dopo il Trillo.
 */
export type Tasto = 'nudge' | 'content' | 'owner' | 'tag' | 'reminder' | 'webhook';
export type Colore = 'blue' | 'red';

/** I pulsanti che hanno anche il rosso: il Trillo non ha niente da togliere. */
export type TastoConRosso = Exclude<Tasto, 'nudge'>;

/**
 * Grigio, blu, rosso, di nuovo grigio: un clic alla volta, come nel bot. Il Trillo ha solo grigio e blu: dal blu si
 * torna al grigio.
 */
export const prossimoColore = (c: Colore | null, tasto?: Tasto): Colore | null =>
  c === null ? 'blue' : c === 'blue' && tasto !== 'nudge' ? 'red' : null;

/** I pulsanti del task con le icone, nell'ordine del pannello dell'Activity. */
const I_TASTI: readonly { k: Tasto; icona: string }[] = [
  { k: 'nudge', icona: 'nudge' },
  { k: 'content', icona: 'task' },
  { k: 'owner', icona: 'owner' },
  { k: 'tag', icona: 'tag' },
  { k: 'reminder', icona: 'alertW' },
  { k: 'webhook', icona: 'api' },
];

type PulsanteDelTask = { k: Tasto; icona: string; nome: string };

/**
 * Il nome di un pulsante, quello della sua scheda nella Guida del bot. Content una scheda non ce l'ha più (2.12.0) e la
 * pagina dell'Activity ne mostra solo l'icona: il suo nome è del sito.
 */
const conNome = (t: { k: Tasto; icona: string }): PulsanteDelTask =>
  ({ ...t, nome: t.k === 'content' ? delSito('tooltip.content.nome') : testo(`tasklist.guide.card.${t.k}`) });

/** La seconda riga del canale (nomi: tasklist.guide.card.*): senza Content, che nel canale non c'è più. */
export const tasti = (): PulsanteDelTask[] => I_TASTI.filter((t) => t.k !== 'content').map(conNome);

/** I pulsanti del pannello del task nell'Activity: i sei, col Content dopo il Trillo. */
export const tastiDelPannello = (): PulsanteDelTask[] => I_TASTI.map(conNome);

/** Il selettore a riposo (tasklist.slct.activities.hint.check). */
export const fraseSpunta = (): string => testo('tasklist.slct.activities.hint.check');

const due = (k: string, blu: string, rosso: string): Record<Colore, string> => ({
  blue: testo(`tasklist.slct.activities.hint.${k}.${blu}`),
  red: testo(`tasklist.slct.activities.hint.${k}.${rosso}`),
});

/** Il pannello dell'Activity con un pulsante acceso (tasklist.slct.activities.hint.*). */
export const frasi = (): Record<Tasto, Record<Colore, string>> => ({
  // Il Trillo non cambia la frase del pannello: parte al tocco, e il suo titolo è questo suggerimento.
  nudge: { blue: testo('tasklist.slct.activities.hint.nudge'), red: testo('tasklist.slct.activities.hint.nudge') },
  content: due('content', 'edit', 'delete'),
  owner: due('owner', 'edit', 'delete'),
  tag: due('tag', 'edit', 'delete'),
  reminder: due('reminder', 'edit', 'delete'),
  webhook: due('webhook', 'edit', 'delete'),
});

/**
 * Il selettore del canale con un pulsante acceso: come il pannello, ma Owner blu dice il claim
 * (tasklist.slct.activities.hint.owner.take) e Tag blu il tag di sé (tasklist.slct.activities.hint.tag.me), che
 * nell'Activity non ci sono.
 */
export const frasiNelCanale = (): Record<Tasto, Record<Colore, string>> => ({
  ...frasi(),
  owner: due('owner', 'take', 'delete'),
  tag: due('tag', 'me', 'delete'),
});

/** Il pannello a riposo (activity.panel.choose). */
export const fraseDelPannello = (id: string): string => testo('activity.panel.choose', id);

export interface Pulsante {
  k: string;
  icona: string;
  nome: string;
  testo: string;
}

/** La prima riga del canale (nomi: tasklist.guide.card.*), tutta blu; i testi sono dei tooltip. */
export const primaRiga = (): Pulsante[] => [
  { k: 'activity', icona: 'activity', nome: testo('tasklist.guide.card.activity'), testo: delSito('tooltip.activity') },
  { k: 'bulk', icona: 'edit', nome: testo('tasklist.guide.card.bulk'), testo: delSito('tooltip.bulk') },
  { k: 'clean', icona: 'clean', nome: testo('tasklist.guide.card.clean'), testo: delSito('tooltip.clean') },
  { k: 'reopen', icona: 'reopen', nome: testo('tasklist.guide.card.reopen'), testo: delSito('tooltip.reopen') },
  { k: 'more', icona: 'other', nome: testo('tasklist.guide.card.other'), testo: delSito('tooltip.more') },
];

/** Cosa fanno i pulsanti della seconda riga e del pannello (§8, «I tooltip»). */
const testoDelTasto = (k: Tasto): string => delSito(`tooltip.${k}`);

/** La prima riga dell'Activity (activity.btn.*): Guide, Edit, Clean, Reopen in blu, Exit in grigio. */
export const primaRigaActivity = (): Pulsante[] => [
  { k: 'guide', icona: 'doc', nome: testo('activity.btn.guide'), testo: delSito('tooltip.guide') },
  { k: 'edit', icona: 'edit', nome: testo('activity.btn.edit'), testo: delSito('tooltip.bulk') },
  { k: 'clean', icona: 'clean', nome: testo('activity.btn.clean'), testo: delSito('tooltip.clean') },
  { k: 'reopen', icona: 'reopen', nome: testo('activity.btn.reopen'), testo: delSito('tooltip.reopen') },
  { k: 'exit', icona: 'back', nome: testo('activity.btn.exit'), testo: delSito('tooltip.exit') },
];

/**
 * In cima alla pagina dell'Activity (App.tsx, .list-top): Home a sinistra; News, Invita e la rotella a destra (activity.btn.home, activity.btn.news, activity.btn.invite, activity.btn.settings). Tutti a sola icona dal
 * 2026-12-01, come nella pagina.
 */
export const inCimaActivity = () => ({
  home: { nome: testo('activity.btn.home'), testo: delSito('tooltip.home') },
  news: { nome: testo('activity.btn.news'), testo: delSito('tooltip.news') },
  invite: { nome: testo('activity.btn.invite'), testo: delSito('tooltip.invite') },
  settings: { nome: testo('activity.btn.settings'), testo: delSito('tooltip.settings') },
});

export interface Tooltip {
  nome: string;
  testo: string;
  nota?: string;
}

/** La nota sui colori sta sui pulsanti che ne hanno tre: il Trillo è grigio o blu, e nel pannello parte al tocco. */
const conLaNota = (k: Tasto, tooltip: Tooltip, nota: string): Tooltip => (k === 'nudge' ? tooltip : { ...tooltip, nota });

/** I tooltip della demo, per chiave: `ch-` nel canale, `ac-` nell'Activity, `ac-p-` nel pannello. */
export function tooltipDellaDemo(): Record<string, Tooltip> {
  const nota = delSito('tooltip.colori');
  return Object.fromEntries([
    ...primaRiga().map((p) => [`ch-${p.k}`, { nome: p.nome, testo: p.testo }]),
    ...tasti().map((t) => [`ch-${t.k}`, conLaNota(t.k, { nome: t.nome, testo: testoDelTasto(t.k) }, nota)]),
    ...primaRigaActivity().map((p) => [`ac-${p.k}`, { nome: p.nome, testo: p.testo }]),
    ...tastiDelPannello().map((t) => [`ac-p-${t.k}`, conLaNota(t.k, { nome: t.nome, testo: testoDelTasto(t.k) }, nota)]),
    ...Object.entries(inCimaActivity()).map(([k, v]) => [`ac-${k}`, { ...v }]),
  ]);
}

export type Modo = 'channel' | 'activity';

/** Quanto durano i video (§4.2 e §4.3), in secondi. */
export const DURATA: Record<Modo, number> = { channel: 14, activity: 15.4 };

/** Da quando si accendono i tre passi sotto i video: «Tick a task», «Set an owner», «Add a reminder». */
export const PASSI: Record<Modo, readonly number[]> = { channel: [0.6, 3.3, 8.7], activity: [3.4, 6.1, 9.4] };

/** La freccia dei menu di Discord: il selettore dei task, i menu della demo (demo/ui). */
export const CHEV =
  'M5.3 9.3a1 1 0 0 1 1.4 0l5.3 5.3 5.3-5.3a1 1 0 1 1 1.4 1.4l-6 6a1 1 0 0 1-1.4 0l-6-6a1 1 0 0 1 0-1.4Z';

/**
 * I testi di Discord, non del bot (piano 2026-11-15-demo-fedele, §1.2.12 e §1.2.14), nella lingua della demo: la
 * modale coi suoi controlli, i menu, il messaggio effimero, la casella del messaggio. Quelli del bot stanno in
 * demo/testi.ts.
 */
export const discord = () => ({
  annulla: delSito('discord.annulla'),
  invia: delSito('discord.invia'),
  chiudi: delSito('discord.chiudi'),
  obbligatorio: delSito('discord.obbligatorio'),
  almeno: (n: number) => delSito('discord.almeno', { n }),
  togli: (nome: string) => delSito('discord.togli', { nome }),
  nessuno: delSito('discord.nessuno'),
  soloTu: delSito('discord.soloTu'),
  dismiss: delSito('discord.dismiss'),
  scrivi: (nome: string) => delSito('discord.scrivi', { nome }),
});

/** L'avviso della sola lettura (spec §1 e §8.3): in cima a Modifica in blocco, al pannello More, a Edit the list. */
export const avvisoIllustrativo = (): string => delSito('avviso');
