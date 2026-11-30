/*
 * I segnali della news in evidenza (spec 2026-11-30-news-in-evidenza-design.md, nel repo team-tasks-manager): l'emoji
 * animata di More sotto la lista e di News nel pannello, quella ferma col bordo di News letta. Il bot le sceglie a
 * ogni disegno; la demo fa lo stesso. Le GIF sono quelle di docs/brand/emoji: con «riduci animazioni» il browser prende
 * il primo fotogramma (`*_fermo.png`), perché <picture> sceglie la sorgente col media query.
 */

/** Un'icona animata: la GIF, e con «riduci animazioni» il suo primo fotogramma, fermo. */
export function htmlIconaAnimata(nome: string): string {
  return `<picture><source media="(prefers-reduced-motion: reduce)" srcset="/icons/${nome}_fermo.png">` +
    `<img src="/icons/${nome}.gif" alt="" draggable="false"></picture>`;
}

/** L'icona di More: la cometa che gira finché la news non è letta (other_news), poi quella di sempre. */
export function htmlIconaDiMore(letta: boolean): string {
  return letta ? '<img src="/icons/other.png" alt="">' : htmlIconaAnimata('other_news');
}

/** L'icona del pulsante News nel pannello: animata e blu se non è letta, grigia col bordo (news_border) se letta. */
export function htmlIconaDiNews(letta: boolean): string {
  return letta ? '<img src="/icons/news_border.png" alt="">' : htmlIconaAnimata('news_new');
}
