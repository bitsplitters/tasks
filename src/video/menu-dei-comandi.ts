/*
 * Il menu dei comandi di Discord, quello che si apre scrivendo `/` nel campo del messaggio (spec
 * 2026-12-08-immagini-delle-funzionalita-design.md, §5 e §10.4, nel repo team-tasks-manager): la colonna delle app con
 * TTM scelta, poi i comandi di TTM che vede chiunque, in ordine di nome, ognuno col nome e la descrizione, nella lingua
 * della pagina. Discord lo disegna da sé e lo cambia senza avvisare: qui ci sono solo le parti che servono a
 * riconoscerlo. Il nome dell'app che Discord ripete in fondo a ogni riga non c'è: lo dice già l'intestazione, e il suo
 * posto serve alla descrizione, che altrimenti resterebbe tagliata. A fuoco resta il comando del passaggio, gli altri
 * sono sfocati. Sotto, il campo del messaggio con `/`.
 */
import { escape } from '../components/home/demo/markdown.ts';
import { testo } from '../components/home/demo/testi.ts';

export interface Comando {
  /** La chiave stabile, per `data-k`: cmd-<k>. */
  k: string;
  /** Il nome nella lingua di Discord, senza la barra; un sottocomando dopo uno spazio. */
  nome: string;
  descrizione: string;
}

/** I comandi globali di TTM che il menu mostra a chi non gestisce il server: /config gli resta nascosto. */
export function comandiDiTTM(): Comando[] {
  return [
    { k: 'beta', nome: testo('beta.name'), descrizione: testo('beta.description') },
    { k: 'create-list', nome: testo('tasklist.name'), descrizione: testo('tasklist.description') },
    { k: 'help', nome: testo('help.name'), descrizione: testo('help.description') },
    {
      k: 'my-timezone', nome: `${testo('my.name')} ${testo('my.timezone.name')}`,
      descrizione: testo('my.timezone.description'),
    },
    { k: 'news', nome: testo('news.name'), descrizione: testo('news.description') },
  ].sort((a, b) => a.nome.localeCompare(b.nome));
}

/** Il menu aperto sopra il campo del messaggio, con `scelto` a fuoco. */
export function htmlDelMenuDeiComandi(scelto: string): string {
  const comandi = comandiDiTTM();
  if (!comandi.some((c) => c.k === scelto)) throw new Error(`il menu dei comandi non ha ${scelto}`);
  const righe = comandi.map((c) =>
    `<div class="mc-riga${c.k === scelto ? '' : ' mc-sfocata'}" data-k="cmd-${c.k}">` +
    `<span class="mc-nome">/${escape(c.nome)}</span><span class="mc-desc">${escape(c.descrizione)}</span></div>`)
    .join('');
  const avatar = '<img src="/icons/ttm-avatar.png" alt="">';
  return '<div class="mc-menu">' +
    `<div class="mc-colonna"><span class="mc-icona">${avatar}</span></div>` +
    `<div class="mc-lista"><p class="mc-testa">${avatar}<span>Team Tasks Manager</span></p>${righe}</div>` +
    '</div>' +
    '<div class="mc-campo"><span class="mc-piu" aria-hidden="true">+</span><span>/</span>' +
    '<span class="mc-caret" aria-hidden="true"></span></div>';
}

export interface SceltaDellOpzione {
  /** La chiave stabile, per `data-k`: opz-<k>. */
  k: string;
  /** Il nome nella lingua di Discord. */
  nome: string;
}

/**
 * Il menu delle scelte di un'opzione, aperto sopra il campo del messaggio col comando già scritto: in testa l'opzione con
 * la sua descrizione, poi le scelte, con `scelta` a fuoco e le altre sfocate, come nel menu dei comandi. Nel campo, dopo
 * il comando, l'opzione da riempire col cursore: Discord la mette da sé quando è obbligatoria.
 */
export function htmlDelleScelte(
  comando: string, opzione: { nome: string; descrizione: string }, scelte: SceltaDellOpzione[], scelta: string,
): string {
  if (!scelte.some((s) => s.k === scelta)) throw new Error(`l'opzione ${opzione.nome} non ha la scelta ${scelta}`);
  const righe = scelte.map((s) =>
    `<div class="mc-riga${s.k === scelta ? '' : ' mc-sfocata'}" data-k="opz-${s.k}">` +
    `<span class="mc-nome mc-scelta">${escape(s.nome)}</span></div>`)
    .join('');
  return '<div class="mc-menu mc-scelte"><div class="mc-lista">' +
    `<p class="mc-opzione"><span class="mc-nome">${escape(opzione.nome)}</span>` +
    `<span class="mc-desc">${escape(opzione.descrizione)}</span></p>${righe}</div></div>` +
    `<div class="mc-campo"><span class="mc-piu" aria-hidden="true">+</span><span>/${escape(comando)}</span>` +
    `<span class="mc-chip"><span class="mc-chip-nome">${escape(opzione.nome)}</span>` +
    '<span class="mc-caret" aria-hidden="true"></span></span></div>';
}
