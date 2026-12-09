/*
 * Le sezioni di una pagina nel menu della documentazione, sotto la sua voce (spec
 * 2026-12-09-indice-delle-sezioni-design.md, §3, nel repo team-tasks-manager): i titoli principali, nell'ordine della
 * pagina. Una pagina con un titolo solo non ne mostra. Le note di rilascio, che vanno dalla versione più nuova, mostrano
 * le ultime cinque: tutte farebbero una riga in più a ogni rilascio.
 */

/** Un titolo della pagina come lo dà Astro (`render(entry).headings`). */
export interface Titolo {
  depth: number;
  slug: string;
  text: string;
}

export interface Sezione {
  slug: string;
  testo: string;
}

const MINIMO = 2;
const VERSIONI_NEL_MENU = 5;

export function sezioniDelMenu(titoli: readonly Titolo[], noteDiRilascio: boolean): Sezione[] {
  const principali = titoli.filter((t) => t.depth === 2).map((t) => ({ slug: t.slug, testo: t.text }));
  if (principali.length < MINIMO) return [];
  return noteDiRilascio ? principali.slice(0, VERSIONI_NEL_MENU) : principali;
}
