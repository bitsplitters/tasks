/*
 * I messaggi effimeri del bot sotto la lista, nel canale della demo (piano
 * docs/superpowers/plans/2026-11-15-demo-fedele.md, compito 10, nel repo team-tasks-manager): il ponte di Riapri tutti
 * e il pannello More, in HTML, come li compone il bot. ui/effimero.ts mette loro intorno il messaggio di TTM; i
 * pulsanti (`e-<id>`) li ascolta canale.ts.
 */
import { CHEV, avvisoIllustrativo } from '../scene-data.ts';
import { escape, markdown } from './markdown.ts';
import { linguaDellaDemo } from './lingua.ts';
import { CANALE, SAM, posizione } from './modello.ts';
import { delSito } from './sito.ts';
import type { Stato, Task } from './modello.ts';
import { batteria, conOwner, statoDellaBarra } from './regole.ts';
import type { Domanda, Esito } from './regole.ts';
import { contestoDelCanale } from './righe.ts';
import { avviso, emoji, testo, testoDellaDomanda, testoDi } from './testi.ts';
import { CROCE, FRECCIA, riquadroAvviso } from './ui/comune.ts';
import { htmlIconaDiNews } from '../scene-news.ts';

/**
 * Gli stili dei pulsanti di Discord in questi messaggi: primario, secondario, verde (Success), rosso (Danger) e
 * collegamento (Link), grigio come il secondario, con la freccia dopo la scritta.
 */
type Stile = 'primario' | 'secondario' | 'verde' | 'rosso' | 'collegamento';

const CLASSI: Record<Stile, string> = {
  primario: 'sc-btn sc-blue', secondario: 'sc-btn', verde: 'sc-btn ui-verde', rosso: 'sc-btn ui-rosso',
  collegamento: 'sc-btn',
};

/** La freccia che Discord mette dopo la scritta di un pulsante link: dice che si esce da Discord. */
const ESTERNO = '<svg class="ui-esterno" viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

/** Un pulsante: la sola emoji (l'icona), col nome per chi legge lo schermo, o la sola scritta. */
interface Tasto {
  id: string;
  stile: Stile;
  nome: string;
  icona?: string;
  /** L'immagine già in HTML (un'icona animata): al posto di `icona`, che è un PNG di /icons/. */
  immagine?: string;
  spento?: boolean;
}

function htmlDelTasto(t: Tasto): string {
  const conIcona = Boolean(t.icona || t.immagine);
  const classe = conIcona ? CLASSI[t.stile] : `${CLASSI[t.stile]} ui-scritta`;
  const nome = conIcona ? ` aria-label="${escape(t.nome)}"` : '';
  const spento = t.spento ? ' aria-disabled="true"' : '';
  const dentro = t.immagine ?? (t.icona ? `<img src="/icons/${t.icona}.png" alt="">` : escape(t.nome));
  const freccia = t.stile === 'collegamento' ? ESTERNO : '';
  return `<button type="button" class="${classe}" data-k="e-${t.id}"${nome}${spento}>${dentro}${freccia}</button>`;
}

/** Un TextDisplay, o il testo di un embed: il Markdown del bot in HTML. */
/** La testata di un messaggio di TTM nel canale: l'avatar, il nome e il distintivo APP. */
const TESTA_DI_TTM = '<img class="sc-avatar" src="/icons/ttm-avatar.png" alt="">' +
  '<p class="sc-mhead"><span class="sc-name">Team Tasks Manager</span><span class="sc-app">APP</span></p>';

function td(md: string, stato: Stato, classe = 'ui-td'): string {
  return `<div class="${classe}">${markdown(md, contestoDelCanale(stato))}</div>`;
}

/**
 * Un embed del bot (TTMEmbed.getStandardEmbed), con la descrizione: la barra verde del bot, o quella gialla di un
 * avviso (TTMEmbed.avviso). Col `piede`, il testo sotto (getStandardWithFooter), senza Markdown, come in Discord.
 */
function embed(md: string, stato: Stato, barra: 'verde' | 'gialla' = 'verde', piede?: string): string {
  const gialla = barra === 'gialla' ? ' data-barra="gialla"' : '';
  const sotto = piede === undefined ? '' : `<p class="ui-embpiede">${escape(piede)}</p>`;
  return `<div class="sc-embed ui-emb"${gialla}>${td(md, stato)}${sotto}</div>`;
}

/**
 * La risposta di /create-list con la legenda accesa (TaskListCmd.testoDellaLegenda): come si scrive una lista,
 * l'invito all'Activity dove l'Activity si apre, il Tutorial e la Guida in More; poi i separatori e il piede dell'embed,
 * e Create your list e Tutorial (CreateListUI.getCreateListButton). La demo non la mostra: la usano le immagini del
 * sito (src/video/SchermateFunzioni.astro).
 */
export function htmlDellaLegenda(stato: Stato): string {
  const invito = `${testo('tasklist.activity.try', emoji('activity_blue'))}\n\n`;
  const legenda = testo('tasklist.legend', emoji('doc_blue'), emoji('other_blue'), invito);
  const tasti: Tasto[] = [
    { id: 'create', stile: 'primario', nome: testo('tasklist.btn.create') },
    { id: 'tutorial', stile: 'secondario', nome: testo('tasklist.btn.tutorial') },
  ];
  return embed(`${legenda.trimEnd()}\n\n${emoji('separator').repeat(3)}`, stato, 'verde', testo('embed.footer.text')) +
    `<div class="ui-tasti">${tasti.map(htmlDelTasto).join('')}</div>`;
}

/**
 * Il ponte di Riapri tutti (ReopenUI): la domanda nell'embed, poi [Reopen] [New date] [Cancel]. New date c'è solo se
 * uno dei task da riaprire ha un promemoria: allora la domanda ne ha la nota (testoDellaDomanda).
 */
export function htmlDelPonte(domanda: Extract<Domanda, { tipo: 'riapri' }>, stato: Stato): string {
  const tasti: Tasto[] = [{ id: 'reopen', stile: 'primario', nome: testo('tasklist.btn.reopen.confirm') }];
  if (domanda.nuovaData) tasti.push({ id: 'newdate', stile: 'secondario', nome: testo('tasklist.btn.reopen.newdate') });
  tasti.push({ id: 'cancel', stile: 'secondario', nome: testo('tasklist.btn.reopen.cancel') });
  return embed(testoDellaDomanda(domanda, stato.lista.titolo), stato) +
    `<div class="ui-tasti">${tasti.map(htmlDelTasto).join('')}</div>`;
}

/**
 * Il ponte chiuso dall'esito di riapriConfermato, senza pulsanti (ReopenLogic.scrivi): la riapertura che il bot non
 * rifà da lì, o il rifiuto nell'embed giallo dell'avviso.
 */
export function esitoDelPonte(esito: Esito, stato: Stato): string {
  if (esito.tipo === 'rifiuto') return embed(avviso(testoDi(esito.testo)), stato, 'gialla');
  return embed(testo('tasklist.reopen.done', emoji('reopen_blue')), stato);
}

/**
 * La ricevuta di Delete nel canale (TaskListMdlDeleteConfirm.dopoLEliminazione): un messaggio di TTM col solo embed,
 * chi ha eliminato la lista come autore e la riga della ricevuta. Ha la forma della notifica del Trillo, senza il
 * testo sopra. La demo non la mostra: la usano le immagini del sito (src/video/SchermateFunzioni.astro).
 */
export function htmlDellaRicevuta(stato: Stato): string {
  const nome = contestoDelCanale(stato).persona(SAM) ?? 'Sam';
  const iniziale = [...nome][0]?.toUpperCase() ?? '?';
  const riga = testo('tasklist.delete.receipt', emoji('delete_blue'), stato.lista.titolo.trim());
  return `<div class="sc-msg ui-trillo">${TESTA_DI_TTM}` +
    `<div class="sc-embed ui-emb"><p class="ui-autore"><span class="ui-av" aria-hidden="true">${escape(iniziale)}</span>` +
    `<span>${escape(nome)}</span></p>${td(riga, stato)}</div></div>`;
}

/**
 * L'avviso di un webhook fallito nel canale (AvvisoWebhookFallito.testo, mandato da InnescoWebhookDiscord con
 * NotificationManager.publishStandaloneWarning): un messaggio di TTM col solo embed giallo dell'avviso
 * (TTMEmbed.avviso), senza autore. Nomina il webhook e il task, col numero e il testo che ha nella lista, poi dà la
 * frase della causa. Il bot accorcia i testi lunghi (adaptContentLength), che qui non ci sono. La demo non lo mostra:
 * lo usano le immagini del sito.
 */
export function htmlDellAvvisoDelWebhook(stato: Stato, webhook: string, task: Task, causa: string): string {
  const riga = avviso(testo('tasklist.webhook.failed.error', webhook, posizione(task.pos), conOwner(task), causa));
  return `<div class="sc-msg ui-trillo">${TESTA_DI_TTM}${embed(riga, stato, 'gialla')}</div>`;
}

/** Una lista nel messaggio della lista di liste: il titolo, i suoi task fatti su tutti e l'id del suo messaggio. */
export interface ListaContenuta {
  titolo: string;
  fatti: number;
  totale: number;
  id: string;
}

/** Una riga del messaggio della lista di liste: una lista da sola, o un gruppo col nome e le sue liste. */
export type VoceDellaListaDiListe = ListaContenuta | { gruppo: string; liste: ListaContenuta[] };

/** Il rientro delle liste in un gruppo (MessaggioDellaListaDiListe.RIENTRO): gli apici inversi stretti dei task. */
const RIENTRO = '`  `';

/**
 * Il messaggio della lista di liste nel canale (MessaggioDellaListaDiListeUI, MessaggioDellaListaDiListe.descrizioni):
 * l'embed verde con l'intestazione, una riga per gruppo e per lista, una riga vuota, quella dell'aggiornamento
 * all'istante `aggiornata`, poi la barra dei task fatti di tutte le liste; sotto, i pulsanti blu a sola icona: il 🚀
 * dell'Activity, Edit, Refresh e More. Una lista è la batteria, il titolo e ↗ col link al suo messaggio; un gruppo è la
 * batteria delle sue liste e il nome in grassetto, con le liste rientrate. Coi completati in secondo piano, accesi di
 * default, una riga completa prende il subtext, prima del rientro. I pulsanti non hanno scritta, come nel bot
 * (listoflists.btn.* vuoti): il loro nome è quello dell'emoji. Il bot protegge le parentesi quadre dei titoli e
 * accorcia i titoli lunghi: quelli delle immagini non ne hanno bisogno. La demo non lo mostra: lo usano le immagini del
 * sito.
 */
export function htmlDellaListaDiListe(
  stato: Stato, titolo: string, voci: VoceDellaListaDiListe[], aggiornata: number,
): string {
  const riga = (fatti: number, totale: number, corpo: string, rientrata: boolean) => {
    const icona = batteria(fatti, totale);
    return `${icona === 'checkbox_marked' ? '-# ' : ''}${rientrata ? RIENTRO : ''}${emoji(icona)} ${corpo}`;
  };
  const lista = (l: ListaContenuta, rientrata: boolean) => riga(l.fatti, l.totale,
    `${l.titolo} [↗](https://discord.com/channels/${SERVER}/${CANALE}/${l.id})`, rientrata);
  const somma = (liste: ListaContenuta[], campo: 'fatti' | 'totale') => liste.reduce((s, l) => s + l[campo], 0);
  const righe = voci.flatMap((v) => ('gruppo' in v
    ? [riga(somma(v.liste, 'fatti'), somma(v.liste, 'totale'), `**${v.gruppo}**`, false),
      ...v.liste.map((l) => lista(l, true))]
    : [lista(v, false)]));
  const tutte = voci.flatMap((v) => ('gruppo' in v ? v.liste : [v]));
  const pct = statoDellaBarra(somma(tutte, 'fatti'), somma(tutte, 'totale'));
  const md = `${righe.join('\n')}\n\n${testo('listoflists.updated.line', `<t:${aggiornata}:R>`)}`;
  const tasti: Tasto[] = ['activity', 'edit', 'refresh', 'other']
    .map((icona) => ({ id: `lol-${icona}`, stile: 'primario', nome: icona, icona }));
  return `<div class="sc-msg">${TESTA_DI_TTM}<div class="sc-embed ui-emb"><p class="sc-title">${escape(titolo)}</p>` +
    `${td(md, stato)}<div class="sc-bar"${pct === 0 ? ' data-empty' : ''} style="--pct: ${pct}%">` +
    '<div class="sc-bar-fill"></div></div></div>' +
    `<div class="ui-tasti">${tasti.map(htmlDelTasto).join('')}</div></div>`;
}

/** Il ponte chiuso da Cancel (TaskListBtnReopenCancel). */
export function htmlDellAnnullamento(stato: Stato): string {
  return embed(testo('tasklist.reopen.cancelled'), stato);
}

const LINEA = '<div class="ui-linea"></div>';
/** Il divisore grande fra due sezioni (Separator.Spacing.LARGE). */
const LINEA_GRANDE = '<div class="ui-linea ui-grande"></div>';

/** Una voce del pannello More (OtherUI.voce): il nome in grassetto, la descrizione sotto, il pulsante a destra. */
function voce(t: Tasto, descrizione: string, stato: Stato): string {
  return `<div class="ui-voce">${td(`**${t.nome}**
${descrizione}`, stato)}${htmlDelTasto(t)}</div>`;
}

/**
 * La riga di stato della news (spec 2026-11-30-news-in-evidenza-design.md, §4.2): «● Da leggere» o «✓ Letta», a
 * grandezza normale, sopra il titolo come nel bot (VoceDelleNews.blocco). Il simbolo è già nel testo del bundle.
 */
export function rigaDiStatoDellaNews(letta: boolean): string {
  return `${testo(letta ? 'news.voce.stato.letta' : 'news.voce.stato.daleggere')}`;
}

/**
 * La voce News (OtherUI, VoceDelleNews): la riga di stato, il titolo in grassetto e la prima frase con «…»; il pulsante
 * News a destra, che si preme: da leggere è blu con l'emoji animata, letta è grigio con l'icona col bordo. Il titolo e
 * la frase sono quelli della news della 2.8.0 (`news.titolo`, `news.frase`); la news intera si apre premendo News
 * (`htmlDellaNews`), come /news.
 */
function voceDelleNews(stato: Stato): string {
  const anteprima = `${rigaDiStatoDellaNews(stato.newsLetta)}
**${delSito('news.titolo')}**
${delSito('news.frase')}`;
  const pulsante: Tasto = {
    id: 'news', stile: stato.newsLetta ? 'secondario' : 'primario', nome: delSito('news.titolo'),
    immagine: htmlIconaDiNews(stato.newsLetta),
  };
  return `<div class="ui-voce">${td(anteprima, stato)}${htmlDelTasto(pulsante)}</div>`;
}

/** La news intera, in un effimero nuovo (/news): il titolo grande e il testo della 2.8.0 (`news.corpo`). */
export function htmlDellaNews(stato: Stato): string {
  return embed(`# ${delSito('news.titolo')}
${delSito('news.corpo')}`, stato);
}

/** Il giorno della news della 2.8.0 in /news: il 1° dicembre 2026, quando è uscita, a mezzogiorno UTC come in /news. */
const GIORNO_DELLA_NEWS = Date.UTC(2026, 11, 1, 12) / 1000;

/**
 * Il pannello di /news (NewsUI.componenti) con la news della 2.8.0: nel contenitore col colore del bot l'immagine della
 * release nella lingua della demo, il titolo, il giorno sotto il titolo, che Discord scrive nella lingua di chi legge, il
 * testo e, sotto, i due link con la sola scritta, Discord server e Release notes. Fuori dal contenitore Previous e Next,
 * grigi: la 2.8.0 ha una news prima e una dopo. La demo apre la news in un embed (htmlDellaNews): questo pannello lo
 * usano le immagini del sito (src/video/SchermateFunzioni.astro).
 */
export function htmlDelPannelloDelleNews(stato: Stato): string {
  const titolo = delSito('news.titolo');
  const link: Tasto[] = [
    { id: 'news-discord', stile: 'collegamento', nome: testo('news.btn.discord') },
    { id: 'news-notes', stile: 'collegamento', nome: testo('news.btn.notes') },
  ];
  const frecce: Tasto[] = [
    { id: 'news-prev', stile: 'secondario', nome: testo('news.btn.prev') },
    { id: 'news-next', stile: 'secondario', nome: testo('news.btn.next') },
  ];
  const immagine = `<img class="ui-galleria" src="/releases/2.8.0/${linguaDellaDemo()}.webp" alt="${escape(titolo)}">`;
  const testoDellaNews = `## ${titolo}\n-# <t:${GIORNO_DELLA_NEWS}:D>\n\n${delSito('news.corpo')}`;
  return `<div class="ui-cont">${immagine}${td(testoDellaNews, stato)}` +
    `<div class="ui-tasti">${link.map(htmlDelTasto).join('')}</div></div>` +
    `<div class="ui-tasti">${frecce.map(htmlDelTasto).join('')}</div>`;
}

/**
 * La Home di /help con la news (HelpUI.home): il testo della Home con le icone blu delle altre schermate, un divisore,
 * la voce della news come in More, uno spazio e la chiusura dei pannelli V2, il cui footer qui non annuncia la news.
 * Fuori dal contenitore la barra di /help (HelpUI.getButtonsRow): cinque pulsanti blu con la sola icona, senza nome come
 * nel bot, con Home spento perché è la schermata in vista. La demo non la mostra: la usano le immagini del sito
 * (src/video/SchermateFunzioni.astro).
 */
export function htmlDellaHomeDiHelp(stato: Stato): string {
  const home = testo('help.btn.home.description', emoji('start_blue'), emoji('config_blue'), emoji('premium_blue'),
    emoji('abouts_blue'));
  const chiusura = `${emoji('separator').repeat(3)}
-# ${testo('embed.footer.text')}`;
  const barra = ['home', 'start', 'config', 'premium', 'aboutus'].map((icona): Tasto =>
    ({ id: `help-${icona}`, stile: 'primario', nome: '', icona, spento: icona === 'home' }));
  return `<div class="ui-cont">${td(home, stato)}${LINEA}${voceDelleNews(stato)}<div class="ui-spazio"></div>` +
    `${td(chiusura, stato)}</div><div class="ui-tasti">${barra.map(htmlDelTasto).join('')}</div>`;
}

/**
 * L'intestazione di Azioni (OtherUI.intestazioneAzioni, 2.10.0): «Azioni» e, sotto, a grandezza normale, «sulla lista
 * **titolo**», perché con più liste nel canale il pannello dice su quale si agisce.
 */
function intestazioneAzioni(stato: Stato): string {
  return `${testo('tasklist.btn.other.section.actions')}\n` +
    testo('tasklist.btn.other.section.actions.of', stato.lista.titolo.trim());
}

/**
 * Un menu a tendina chiuso (StringSelectMenu) in un pannello: le voci scelte, in ordine, separate da una virgola,
 * troncate coi puntini se non ci stanno, come in Discord.
 */
function menuChiuso(voci: string[]): string {
  return `<div class="ui-cfgmenu">${campoDelMenu(voci)}</div>`;
}

/** Il campo di un menu a tendina: le voci scelte e la freccia, che il CSS gira quando il menu è aperto. */
function campoDelMenu(voci: string[]): string {
  return `<span class="sc-sel ui-cfgsel"><span>${escape(voci.join(', '))}</span>` +
    `<svg class="sc-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="${CHEV}" fill="currentColor" /></svg></span>`;
}

/**
 * Il gruppo della cronologia di /config app nelle immagini del sito (config-history-channel; spec della cronologia in
 * un canale, §17.8, nel repo team-tasks-manager). Senza, è chiuso su «Accanto a ogni lista», com'è di partenza. Con
 * `menu`, il menu del modo è aperto. Con `canale`, la terza voce è scelta (ConfigUI.gruppoDellaCronologia): la riga di
 * chi vede il canale, che il bot scrive per nome (CanaliDelleListe.nome), e sotto il menu del modo quello dei canali.
 */
export type CronologiaDelPannello = { menu: true } | { canale: string };

/** Le voci del menu del modo nell'ordine del bot (ConfigSlctLoggingMode.getOptions): accanto, in un canale, spenta. */
const VOCI_DELLA_CRONOLOGIA = ['1', '2', '0'] as const;

/**
 * Il menu del modo aperto su «Accanto a ogni lista»: il campo col bordo blu e la freccia in su, sotto le voci, ognuna
 * col nome e sotto la descrizione, su una riga coi puntini, come in Discord. Le voci sono `cfg-log-<valore>`.
 */
function menuDellaCronologiaAperto(): string {
  const voci = VOCI_DELLA_CRONOLOGIA.map((v) => `<div class="ui-scvoce ui-condesc" data-k="cfg-log-${v}" role="option" ` +
    `aria-selected="${v === '1'}"><span class="ui-scnome">${escape(testo(`config.slct.log.${v}`))}</span>` +
    `<span class="ui-scdesc">${escape(testo(`config.slct.log.${v}.description`))}</span></div>`).join('');
  return `<div class="ui-cfgmenu" data-aperto>${campoDelMenu([testo('config.slct.log.1')])}` +
    `<div class="ui-scmenu" data-k="cfg-log-voci" role="listbox">${voci}</div></div>`;
}

/**
 * Il menu dei canali della cronologia chiuso sul canale scelto (ConfigUI.menuDeiCanali): l'etichetta col cancelletto,
 * il nome e la ×, come quelle del menu di menzioni (ui/menzioni.ts).
 */
function menuDeiCanali(canale: string): string {
  return '<div class="ui-cfgmenu" data-k="cfg-log-canali"><div class="ui-mzcampo" data-pieno><span class="ui-mztag">' +
    `<span class="ui-mzhash">#</span><span class="ui-mztn">${escape(canale)}</span><span class="ui-mztx">${CROCE}</span>` +
    `</span>${FRECCIA}</div></div>`;
}

/** Il gruppo della cronologia (`cfg-history`): il titolo, la descrizione, la riga se c'è, i menu. */
function gruppoDellaCronologia(stato: Stato, cronologia?: CronologiaDelPannello): string {
  const testoDelGruppo = (riga?: string) => td([testo('config.group.history.title'), testo('config.group.history.desc'),
    ...(riga ? [riga] : [])].join('\n'), stato);
  let corpo = testoDelGruppo() + menuChiuso([testo('config.slct.log.1')]);
  if (cronologia && 'canale' in cronologia) {
    corpo = testoDelGruppo(testo('config.group.history.visible', `#${cronologia.canale}`)) +
      menuChiuso([testo('config.slct.log.2')]) + menuDeiCanali(cronologia.canale);
  } else if (cronologia) corpo = testoDelGruppo() + menuDellaCronologiaAperto();
  return `<div data-k="cfg-history">${corpo}</div>`;
}

/** Il fuso predefinito del bot (DEFAULT_TIMEZONE in compose.yaml): finché il server lo usa, /config app lo dice. */
const FUSO_PREDEFINITO = 'Europe/Rome';

/**
 * Il pannello di /config app (ConfigUI.assembleContainer) di un server appena arrivato, coi valori predefiniti del
 * bot: i Tips accesi, verdi; le notifiche che tengono solo l'ultima; lo storico acceso; nel comportamento le notifiche
 * push leggibili, le menzioni degli owner nelle liste nuove e la notifica delle news; nell'aspetto i completati
 * attenuati; i ricorrenti spenti ma nel piano, perché i limiti dei piani sono spenti (ttm.monetization.gates-enabled).
 * `fuso` è quello del server con lo scarto di adesso, «Europe/Rome +01:00» (ConfigUI.etichettaDelFuso): se è il
 * predefinito del bot, sotto «Current» c'è la sua nota. `cronologia` cambia il gruppo della cronologia
 * (CronologiaDelPannello). La demo non lo mostra: lo usano le immagini del sito (src/video/SchermateFunzioni.astro).
 */
export function htmlDelPannelloDiConfig(stato: Stato, fuso: string, cronologia?: CronologiaDelPannello): string {
  const gruppo = (chiave: string, voci: string[], titolo = testo(`config.group.${chiave}.title`)) =>
    td(`${titolo}\n${testo(`config.group.${chiave}.desc`)}`, stato) + menuChiuso(voci);
  const conPulsante = (md: string, t: Tasto) => `<div class="ui-voce">${td(md, stato)}${htmlDelTasto(t)}</div>`;
  const delFuso = [testo('config.group.timezone.title'), testo('config.group.timezone.current', fuso),
    ...(fuso.split(' ')[0] === FUSO_PREDEFINITO ? [testo('config.group.timezone.default')] : []),
    testo('config.group.timezone.desc')].join('\n');
  const chiusura = `${emoji('separator').repeat(3)}
-# ${testo('embed.footer.text')}`;
  return '<div class="ui-cont">' +
    td(`${testo('config.header.title')}\n${testo('config.header.intro')}`, stato) + LINEA +
    conPulsante(`${testo('config.group.tips.title')}\n${testo('config.group.tips.desc')}`,
      { id: 'tips', stile: 'verde', nome: testo('config.btn.tips.on') }) + LINEA +
    gruppo('notification', [testo('config.slct.notification.0')]) + LINEA +
    gruppoDellaCronologia(stato, cronologia) + LINEA +
    gruppo('behavior', ['push', 'mentions', 'news'].map((v) => testo(`config.slct.behavior.${v}`))) + LINEA +
    gruppo('appearance', [testo('config.slct.appearance.dimdone')]) + LINEA +
    gruppo('recurring', [testo('config.slct.recurring.0')],
      testo('config.group.recurring.title', emoji('premium_blue'))) + LINEA_GRANDE +
    conPulsante(delFuso, { id: 'zone', stile: 'primario', nome: testo('config.btn.zone') }) + LINEA +
    conPulsante(`${testo('config.group.permissions.title')}\n${testo('config.group.permissions.desc')}`,
      { id: 'perms', stile: 'primario', nome: testo('config.btn.perms') }) +
    `<div class="ui-linea ui-grande ui-invisibile"></div>${td(chiusura, stato)}</div>`;
}

/** Una sezione (OtherUI.sezione): il titolo grande `# `, poi le voci con una linea piccola fra l'una e l'altra. */
/** Lo stato di una riga di /config lists (ConfigListsUI.Azione): vive nello stile del pulsante, con la sua emoji. */
export type AzioneDellaLista = 'riposo' | 'rigenera' | 'sigilla' | 'elimina';

const AZIONI_DELLE_LISTE: Record<AzioneDellaLista, { stile: Stile; icona: string }> = {
  riposo: { stile: 'secondario', icona: 'noaction' },
  rigenera: { stile: 'primario', icona: 'refresh' },
  sigilla: { stile: 'verde', icona: 'seal' },
  elimina: { stile: 'rosso', icona: 'delete' },
};

/**
 * Una lista nel pannello di /config lists: l'id del suo messaggio, il titolo, la scelta fatta e il nome del canale, se
 * non sta in quello della demo.
 */
export interface RigaDelleListe {
  id: string;
  titolo: string;
  azione: AzioneDellaLista;
  canale?: string;
}

/** Il server della demo, per i link ai messaggi delle liste: non si vede, ma il link c'è. */
const SERVER = '1181730456203940000';
/** Il canale delle liste che non stanno in quello della demo: dopo il suo, perché il bot ordina per canale. */
const ALTRO_CANALE = '1181730456203947100';

/**
 * Il pannello di /config lists su una pagina sola (ConfigListsUI.assembleContainer): l'intestazione con la pagina; una
 * riga per lista, col titolo in grassetto che porta al messaggio, il canale sotto e il pulsante a quattro stati a
 * destra; la nota dopo una riga vuota (lo spazio a larghezza zero del bot); Cancel e Apply. Nessun divisore, come nel
 * bot: fra due componenti c'è lo spazio del contenitore.
 */
export function htmlDelPannelloDelleListe(stato: Stato, righe: RigaDelleListe[]): string {
  const base = contestoDelCanale(stato);
  const riga = (r: RigaDelleListe) => {
    const canale = r.canale === undefined ? CANALE : ALTRO_CANALE;
    const contesto = { ...base, canale: (id: string) => (id === ALTRO_CANALE ? r.canale : base.canale(id)) };
    const link = `https://discord.com/channels/${SERVER}/${canale}/${r.id}`;
    return `<div class="ui-voce"><div class="ui-td">${markdown(`**[${r.titolo}](${link})**\n<#${canale}>`, contesto)}` +
      `</div>${htmlDelTasto({ id: `lists-${r.id}`, nome: r.titolo, ...AZIONI_DELLE_LISTE[r.azione] })}</div>`;
  };
  const tasti: Tasto[] = [
    { id: 'lists-cancel', stile: 'secondario', nome: testo('config.lists.btn.cancel') },
    { id: 'lists-apply', stile: 'verde', nome: testo('config.lists.btn.apply') },
  ];
  return '<div class="ui-cont ui-liste">' +
    td(`${testo('config.lists.header')}\n${testo('config.lists.page', 1, 1)}`, stato) +
    righe.map(riga).join('') + td(`\u{200B}\n${testo('config.lists.note')}`, stato) +
    `<div class="ui-tasti">${tasti.map(htmlDelTasto).join('')}</div></div>`;
}

/**
 * Il testo della conferma di Apply (ConfigListsMdlApplyConfirm.build), in HTML: la domanda coi tre numeri, poi i
 * gruppi coi nomi in ordine alfabetico, prima quelli da eliminare e da sigillare, che non si disfano; in fondo il
 * suggerimento. Nessuna lista è nell'Activity, quindi niente avviso.
 */
export function htmlDellaConfermaDelleListe(stato: Stato, righe: RigaDelleListe[]): string {
  const nomi = (azione: AzioneDellaLista) => righe.filter((r) => r.azione === azione).map((r) => r.titolo)
    .sort((x, y) => x.localeCompare(y, undefined, { sensitivity: 'accent' }));
  const [eliminare, sigillare, rigenerare] = [nomi('elimina'), nomi('sigilla'), nomi('rigenera')];
  const gruppo = (chiave: string, titoli: string[]) => (titoli.length === 0 ? ''
    : `\n\n${testo(`config.lists.modal.apply.group.${chiave}`, titoli.length)}${titoli.map((t) => `\n- ${t}`).join('')}`);
  const md = testo('config.lists.modal.apply.question', eliminare.length, rigenerare.length, sigillare.length) +
    gruppo('delete', eliminare) + gruppo('seal', sigillare) + gruppo('regenerate', rigenerare) +
    `\n\n${testo('config.lists.modal.apply.hint')}`;
  return markdown(md, contestoDelCanale(stato));
}

function sezione(titolo: string, voci: string[], stato: Stato): string {
  return td(`# ${titolo}`, stato, 'ui-td ui-sezione') + voci.join(LINEA);
}

/**
 * Il pannello More (OtherUI.panel), dove si apre l'Activity: Clone sta qui, perché nella prima riga c'è il 🚀.
 * In cima l'avviso della demo, che dice perché i pulsanti delle voci sono spenti. Poi tre sezioni coi titoli grandi,
 * divise da un divisore grande (2.13.0): `# News` con la news; `# Guida` con la sola descrizione, perché il nome lo dice
 * già il titolo; `# Azioni` con sotto la riga del titolo della lista (OtherUI.intestazioneAzioni, 2.10.0), poi Clone,
 * Download, Seal e Delete, che Sam vede tutte perché gestisce i messaggi; Delete nomina la lista. In fondo uno spazio e
 * la chiusura dei pannelli V2 (TTMEmbed.chiusuraV2): le tre emoji dei separatori, il footer in grigio.
 *
 * `comeNelBot` è per le immagini del sito (src/video/SchermateFunzioni.astro): il pannello com'è nel bot, senza
 * l'avviso della demo e coi pulsanti accesi.
 */
export function htmlDelPannello(stato: Stato, comeNelBot = false): string {
  const spento = (id: string, nome: string, icona: string, stile: Stile = 'primario'): Tasto =>
    ({ id, stile, nome: testo(nome), icona, spento: !comeNelBot });
  const guida = `<div class="ui-voce">${td(testo('tasklist.btn.other.guide.desc'), stato)}` +
    `${htmlDelTasto(spento('guide', 'tasklist.btn.other.guide', 'doc'))}</div>`;
  const azioni = [
    voce(spento('clone', 'tasklist.btn.other.clone', 'clone'), testo('tasklist.btn.clone.desc'), stato),
    voce(spento('download', 'tasklist.btn.other.download', 'download'), testo('tasklist.btn.download.desc'), stato),
    voce(spento('seal', 'tasklist.btn.other.seal', 'seal', 'verde'), testo('tasklist.btn.seal.desc'), stato),
    voce(spento('delete', 'tasklist.btn.other.delete', 'delete', 'rosso'),
      testo('tasklist.btn.delete.desc', stato.lista.titolo.trim()), stato),
  ];
  const chiusura = `${emoji('separator').repeat(3)}
-# ${testo('embed.footer.text')}`;
  return `<div class="ui-cont">${comeNelBot ? '' : riquadroAvviso(avvisoIllustrativo())}` +
    `${sezione(testo('tasklist.btn.other.section.news'), [voceDelleNews(stato)], stato)}${LINEA_GRANDE}` +
    `${sezione(testo('tasklist.btn.other.guide'), [guida], stato)}${LINEA_GRANDE}` +
    `${sezione(intestazioneAzioni(stato), azioni, stato)}` +
    `<div class="ui-spazio"></div>${td(chiusura, stato)}</div>`;
}

/**
 * Il messaggio di Clone (CloneUI, 2.13.0), che vede solo chi copia, appena aperto: l'embed col titolo, il nome della
 * lista e la configurazione, una riga per opzione; poi il menu dei canali col suo suggerimento e i pulsanti. Aggiungi è
 * spento finché non si sceglie il canale, di cui prende il nome; le spunte da copiare, di partenza no; i promemoria da
 * copiare, accesi, solo se la lista ne ha. Nel bot ogni scelta cambia anche la sua riga. È per le immagini del sito
 * (src/video/SchermateFunzioni.astro): nella demo Clone è spento, quindi i pulsanti non hanno un nome.
 */
export function htmlDellaCopia(stato: Stato): string {
  const { titolo, tasks } = stato.lista;
  const pulsanti: Tasto[] = [
    { id: 'copia-add', stile: 'primario', nome: '', icona: 'clone', spento: true },
    { id: 'copia-check', stile: 'primario', nome: '', icona: 'ce_white' },
  ];
  const righe = [
    `# ${emoji('clone_blue')} ${testo('tasklist.clone.panel.title')}`,
    `-# ${titolo.trim()}`,
    `## ${testo('tasklist.clone.panel.config')}`,
    `${testo('tasklist.clone.panel.config.description', emoji('clone_blue'))}\n`,
    `#\uFE0F\u20E3 ${testo('tasklist.clone.panel.channel.none')}`,
    `${emoji('checkbox_empty')} ${testo('tasklist.clone.panel.ticks.off')}`,
  ];
  if (tasks.some((t) => t.promemoria)) {
    pulsanti.push({ id: 'copia-alert', stile: 'primario', nome: '', icona: 'alertW' });
    righe.push(`${emoji('alert_blue')} ${testo('tasklist.clone.panel.reminders.on')}`);
  }
  return embed(righe.join('\n'), stato) +
    '<div class="sc-comps"><div class="sc-selwrap"><span class="sc-sel">' +
    `<span>${escape(testo('tasklist.slct.clone'))}</span><svg class="sc-chev" viewBox="0 0 24 24" aria-hidden="true">` +
    `<path d="${CHEV}" fill="currentColor" /></svg></span></div>` +
    `<div class="sc-btns">${pulsanti.map(htmlDelTasto).join('')}</div></div>`;
}
