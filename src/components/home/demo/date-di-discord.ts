/*
 * Una data `<t:N:stile>` come la scrive un client Discord nella sua lingua (spec 2026-11-19-sito-multilingua-design.md,
 * §10, nel repo team-tasks-manager). La usano la demo della home (dataDelCanale, demo/modello.ts) e le riproduzioni dei
 * casi d'uso (dataDelTeam, src/lib/esempi/discord.ts). Le date si compongono per parti (formatToParts): la frase intera
 * di Intl cambia da un motore all'altro. I formattatori si fanno una volta per lingua e fuso.
 *
 * Le forme sono quelle lette nel client in ogni lingua il 2026-12-29: fra il giorno e l'ora c'è una parola.
 *
 * - In inglese americano, a 12 ore: `<t:N>` «November 15, 2026 at 6:14 PM», `:F` «Sunday, November 15, 2026 at 6:14 PM»,
 *   `:t` «6:14 PM», `:D`, il solo giorno, «November 15, 2026».
 * - Nelle altre lingue, a 24 ore:
 *   - italiano: «15 novembre 2026 alle ore 18:14», «domenica 15 novembre 2026 alle ore 18:14», «18:14»;
 *   - francese: «15 novembre 2026 à 18:14», «dimanche 15 novembre 2026 à 18:14»;
 *   - tedesco: «15. November 2026 um 18:14», «Sonntag, 15. November 2026 um 18:14»;
 *   - spagnolo, le due varianti: «15 de noviembre de 2026 a las 18:14», ma col giorno della settimana c'è una virgola,
 *     «domingo, 15 de noviembre de 2026, 18:14». In Spagna l'ora non ha lo zero davanti («9:05»), in America Latina sì;
 *   - portoghese del Brasile: «15 de novembro de 2026 às 18:14», «domingo, 15 de novembro de 2026 às 18:14».
 *
 *   Con `:D` il giorno senza l'ora: «15 novembre 2026», «15. November 2026», «15 de noviembre de 2026».
 *
 * Gli stili che né la demo né i casi usano si scrivono come `<t:N>`.
 */
import type { Lingua } from '../../../i18n/lingue.ts';

const FORMATI = new Map<string, Intl.DateTimeFormat>();

function formato(zona: string, lingua: Lingua): Intl.DateTimeFormat {
  const chiave = `${lingua} ${zona}`;
  let f = FORMATI.get(chiave);
  if (!f) {
    f = lingua === 'en'
      ? new Intl.DateTimeFormat('en-US', {
        timeZone: zona, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric',
        minute: '2-digit', hour12: true,
      })
      : new Intl.DateTimeFormat(lingua, {
        timeZone: zona, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit',
        minute: '2-digit', hourCycle: 'h23',
      });
    FORMATI.set(chiave, f);
  }
  return f;
}

/** Le parti di un istante nel fuso e nella lingua: weekday, day, month, year, hour, minute, dayPeriod. */
export function parti(at: number, zona: string, lingua: Lingua): Record<string, string> {
  const p: Record<string, string> = {};
  for (const x of formato(zona, lingua).formatToParts(new Date(at * 1000))) p[x.type] = x.value;
  return p;
}

const SPAGNOLO = (lingua: Lingua): boolean => lingua === 'es-ES' || lingua === 'es-419';

/** La parola fra il giorno e l'ora: «November 15, 2026 at 6:14 PM», «15 novembre 2026 alle ore 18:14». */
const LEGAME: Record<Lingua, string> = {
  en: 'at', it: 'alle ore', de: 'um', fr: 'à', 'es-ES': 'a las', 'es-419': 'a las', 'pt-BR': 'às',
};

/** L'ora di un istante come la scrive Discord: «6:14 PM», «18:14», nello spagnolo di Spagna «9:05». */
export function oraDiDiscord(at: number, zona: string, lingua: Lingua): string {
  const p = parti(at, zona, lingua);
  if (lingua === 'en') return `${p.hour}:${p.minute} ${p.dayPeriod}`;
  return `${lingua === 'es-ES' ? String(Number(p.hour)) : p.hour}:${p.minute}`;
}

/** Una data `<t:N:stile>` come la scrive un client Discord nella lingua, senza lo stile R. */
export function dataDiDiscord(at: number, stile: string, zona: string, lingua: Lingua): string {
  const p = parti(at, zona, lingua);
  const ora = oraDiDiscord(at, zona, lingua);
  if (stile === 't') return ora;
  let giorno = `${p.day} ${p.month} ${p.year}`;
  if (lingua === 'en') giorno = `${p.month} ${p.day}, ${p.year}`;
  else if (lingua === 'de') giorno = `${p.day}. ${p.month} ${p.year}`;
  else if (SPAGNOLO(lingua) || lingua === 'pt-BR') giorno = `${p.day} de ${p.month} de ${p.year}`;
  if (stile === 'D') return giorno;
  if (stile === 'F' && SPAGNOLO(lingua)) return `${p.weekday}, ${giorno}, ${ora}`;
  const data = `${giorno} ${LEGAME[lingua]} ${ora}`;
  if (stile !== 'F') return data;
  return lingua === 'it' || lingua === 'fr' ? `${p.weekday} ${data}` : `${p.weekday}, ${data}`;
}
