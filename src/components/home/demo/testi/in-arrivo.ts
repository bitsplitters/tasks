/*
 * I testi del bot che il bundle non ha ancora: la riga di stato della news (Lotto 4 del piano
 * 2026-11-30-news-in-evidenza.md, nel repo team-tasks-manager), nelle parole che il piano fissa per le sette lingue.
 * Il generatore (scripts/testi-demo.mjs) li usa dove il bundle non ha la chiave, e il test li confronta col bundle
 * appena ce l'ha: da quel momento questo file si svuota (toglilo quando il bundle le ha).
 */
export const IN_ARRIVO: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  en: { 'news.voce.stato.daleggere': '● Unread', 'news.voce.stato.letta': '✓ Read' },
  it: { 'news.voce.stato.daleggere': '● Da leggere', 'news.voce.stato.letta': '✓ Letta' },
  de: { 'news.voce.stato.daleggere': '● Ungelesen', 'news.voce.stato.letta': '✓ Gelesen' },
  fr: { 'news.voce.stato.daleggere': '● Non lue', 'news.voce.stato.letta': '✓ Lue' },
  'es-ES': { 'news.voce.stato.daleggere': '● Sin leer', 'news.voce.stato.letta': '✓ Leída' },
  'es-419': { 'news.voce.stato.daleggere': '● Sin leer', 'news.voce.stato.letta': '✓ Leída' },
  'pt-BR': { 'news.voce.stato.daleggere': '● Não lida', 'news.voce.stato.letta': '✓ Lida' },
};
