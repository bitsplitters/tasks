/*
 * Il `lastmod` della sitemap: la data dell'ultimo commit che ha toccato il contenuto di una pagina (analisi SEO del
 * 15/12, raccomandazione 9, nel repo team-tasks-manager). Non la data della build: una data che cambia a ogni
 * pubblicazione Google impara a ignorarla, mentre una data vera fa ripassare prima dalle pagine cambiate.
 *
 * Solo le pagine che vengono da un file di contenuto: documentazione, casi d'uso, pagine legali, la guida e il
 * confronto, in ogni lingua. Le
 * home, gli indici, Premium e la beta sono fatti di componenti e moduli di testo: una data presa da lì direbbe poco.
 * Restano senza `lastmod`, che è facoltativo.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { SOTTOCARTELLE } from './lingua-del-file.mjs';

/** Le cartelle da cui vengono le pagine con un file di contenuto. */
export const CARTELLE = ['src/content', 'src/pages'];

/**
 * Le date dei file, dall'uscita di `git log --format=%x00%cI --name-only`: per ogni percorso la data del commit più
 * recente che lo nomina (il log va dal più nuovo al più vecchio, quindi vince il primo incontrato).
 */
export function dateDalLog(uscita) {
  const date = new Map();
  for (const blocco of uscita.split('\0').slice(1)) {
    const [data, ...percorsi] = blocco.split('\n').map((r) => r.trim());
    for (const p of percorsi) if (p && !date.has(p)) date.set(p, data);
  }
  return date;
}

/**
 * Le date dei file dalla storia del repo, o null quando non sono affidabili: senza git, o in un clone superficiale
 * (il checkout di GitHub Actions di default ha un commit solo: ogni file avrebbe la data di quello).
 */
export function dateDaGit(radice) {
  try {
    const git = (...a) => execFileSync('git', a, { cwd: radice, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') return null;
    return dateDalLog(git('log', '--format=%x00%cI', '--name-only', '--', ...CARTELLE));
  } catch {
    return null;
  }
}

/**
 * I file di contenuto di una pagina, dal suo percorso. La pagina tradotta conta anche l'inglese, che dà gruppo, ordine
 * e note di rilascio e fa da riserva quando la traduzione manca. Vuoto per le pagine senza un file loro.
 */
export function fileDellaPagina(pathname, prefissi) {
  const parti = pathname.split('/').filter(Boolean);
  const prefisso = prefissi.includes(parti[0]) ? parti.shift() : '';
  if (parti.length === 2 && parti[0] === 'docs') {
    const inglese = `src/content/docs/${parti[1]}.md`;
    return prefisso ? [`src/content/traduzioni/${prefisso}/${parti[1]}.md`, inglese] : [inglese];
  }
  if (parti.length === 2 && parti[0] === 'use-cases') {
    const inglese = `src/content/use-cases/${parti[1]}.md`;
    return prefisso ? [`src/content/traduzioni-casi/${prefisso}/${parti[1]}.md`, inglese] : [inglese];
  }
  if (parti.length === 1 && ['privacy', 'terms', 'gdpr', 'license'].includes(parti[0])) {
    return [prefisso ? `src/pages/${prefisso}/${parti[0]}.md` : `src/pages/${parti[0]}.md`];
  }
  if (parti.length === 2 && SOTTOCARTELLE.includes(parti[0])) {
    return [prefisso ? `src/pages/${prefisso}/${parti[0]}/${parti[1]}.md` : `src/pages/${parti[0]}/${parti[1]}.md`];
  }
  return [];
}

/** La data più recente fra i file della pagina che esistono e hanno una storia, in UTC; undefined se non ce n'è. */
export function lastmodDi(pathname, prefissi, date, radice) {
  const tempi = fileDellaPagina(pathname, prefissi)
    .filter((f) => date.has(f) && existsSync(join(radice, f)))
    .map((f) => Date.parse(date.get(f)));
  return tempi.length ? new Date(Math.max(...tempi)).toISOString() : undefined;
}
