import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import rehypeNoteDiRilascio from './src/lib/rehype-note-di-rilascio.mjs';
import rehypeLinkEsterni from './src/lib/rehype-link-esterni.mjs';
import rehypeLinkDellaLingua from './src/lib/rehype-link-della-lingua.mjs';
import rehypeAncoreInglesi from './src/lib/rehype-ancore-inglesi.mjs';
import rehypeSchermate from './src/lib/rehype-schermate.mjs';
import rehypeTabelle from './src/lib/rehype-tabelle.mjs';
import { LINGUE_PUBBLICATE } from './src/i18n/lingue.ts';
import { raccogli, riga } from './src/lib/traduzioni.mjs';
import { dateDaGit, lastmodDi } from './src/lib/lastmod.mjs';

// I link che portano FUORI dal sito si aprono in una scheda nuova; quelli interni no.
//
// La distinzione non e' un dettaglio: nel contenuto ci sono 68 link interni contro 8 esterni, e i
// due casi sono opposti. Fra pagine di documentazione si legge di seguito — si segue un rimando, si
// legge, si torna indietro — e aprire ogni rimando altrove romperebbe il tasto Indietro, che e' il
// modo in cui una documentazione si naviga davvero; chi vuole una scheda nuova ce l'ha gia' con
// ctrl-click. Un link esterno e' il contrario: la mappa dei fusi e' uno STRUMENTO che serve mentre
// si sta seguendo una procedura, e perdere la pagina a meta' istruzioni e' un costo vero.
//
// Il plugin lavora sulla sola pipeline markdown. Ne consegue, gratis, la cosa giusta anche per il
// marchio nell'intestazione e nel pie' di pagina (`Base.astro`): chi lo clicca sta scegliendo di
// andarsene, e non deve ritrovarsi una scheda in piu' che non ha chiesto. Nessuna eccezione da
// mantenere a mano: sta fuori dalla pipeline, quindi e' fuori dalla regola.
// Comandi e blocchi di codice restano come sono anche con la traduzione automatica del browser.
//
// Il sito e' solo in inglese e il pubblico del soft launch lo legge tradotto: senza questo, Chrome
// traduce anche `/create-list` (in un comando che non esiste) e gli esempi di lista, dove perde
// l'indentazione che insegna proprio la regola dei sottotask. `translate="no"` e' l'attributo HTML
// che i traduttori rispettano. Plugin locale di poche righe invece di una dipendenza.
function rehypeNoTranslateCode() {
  const visit = (node) => {
    if (node.type === 'element' && (node.tagName === 'pre' || node.tagName === 'code')) {
      node.properties = { ...node.properties, translate: 'no' };
    }
    (node.children ?? []).forEach(visit);
  };
  return (tree) => visit(tree);
}

// Le pagine da cui si registrano i video (spec 2026-11-15-home-video-e-demo-design.md, §7.1, e
// 2026-11-17-video-activity-esplora-design.md, §8, nel repo team-tasks-manager): i video della home, quello di
// Esplora sull'Activity e lo Short di Capodanno; con loro quelle delle immagini del sito: la lista di Getting started, From a message e le altre
// funzionalità (2026-12-08-immagini-delle-funzionalita-design.md). Esistono solo con `astro dev`: injectRoute le aggiunge
// quando il comando è dev, e così `astro build` non le conosce e `dist` non le contiene. Non sono pagine del sito:
// disegnano le scene per scripts/registra-video.cjs e scripts/schermate.cjs.
const registrazioneVideo = {
  name: 'registrazione-video',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      const pagina = (nome) => fileURLToPath(new URL(`./src/video/${nome}.astro`, import.meta.url));
      injectRoute({ pattern: '/registrazione-video/[...lingua]', entrypoint: pagina('Registrazione') });
      injectRoute({ pattern: '/registrazione-esplora/[...lingua]', entrypoint: pagina('RegistrazioneEsplora') });
      injectRoute({ pattern: '/registrazione-capodanno/[...lingua]', entrypoint: pagina('RegistrazioneCapodanno') });
      injectRoute({ pattern: '/schermate-lista/[...lingua]', entrypoint: pagina('Schermate') });
      injectRoute({ pattern: '/schermate-messaggio/[...lingua]', entrypoint: pagina('SchermateMessaggio') });
      injectRoute({ pattern: '/schermate-funzioni/[...lingua]', entrypoint: pagina('SchermateFunzioni') });
    },
  },
};

// Le copie allineate (spec 2026-11-19-sito-multilingua-design.md, §7, nel repo team-tasks-manager): prima della build
// il controllo di src/lib/traduzioni.mjs. Per una lingua pubblicata un problema ferma la build: il sito non esce con
// una traduzione mancante o indietro. Per una lingua spenta che ha già delle traduzioni il rapporto si stampa e basta;
// una lingua mai cominciata tace. In `astro dev` si stampa sempre e basta. Il dettaglio, coi diff dell'inglese:
// `npm run traduzioni`.
const controlloTraduzioni = {
  name: 'controllo-traduzioni',
  hooks: {
    'astro:build:start': async ({ logger }) => {
      const radice = fileURLToPath(new URL('.', import.meta.url));
      const errori = [];
      for (const l of await raccogli(radice)) {
        if (!l.problemi.length || (!l.pubblicata && !l.tradotti)) continue;
        const righe = l.problemi.map(riga).join('\n');
        if (l.pubblicata) errori.push(righe);
        else logger.warn(`${l.lingua} (non pubblicata): ${l.problemi.length} problemi\n${righe}`);
      }
      if (errori.length) {
        throw new Error(`Traduzioni da allineare (npm run traduzioni per i dettagli):\n${errori.join('\n')}`);
      }
    },
    'astro:server:start': async ({ logger }) => {
      const radice = fileURLToPath(new URL('.', import.meta.url));
      for (const l of await raccogli(radice)) {
        if (l.problemi.length && (l.pubblicata || l.tradotti)) logger.warn(`${l.lingua}: ${l.problemi.length} problemi\n${l.problemi.map(riga).join('\n')}`);
      }
    },
  },
};

// Gli alternate hreflang della sitemap (spec 2026-11-19-sito-multilingua-design.md, §9, nel repo team-tasks-manager):
// ogni URL porta le sue versioni nelle lingue pubblicate che l'hanno nel dist, e un URL che esiste in una lingua sola
// non ne porta, come faceva l'opzione `i18n` dell'integrazione. Non quell'opzione: @astrojs/sitemap 3.7 vuole i valori
// dei locale di sole lettere e trattini, rifiuta `es-419` con un WARN e non scrive la sitemap (2026-11-24).
const DIST = fileURLToPath(new URL('./dist/', import.meta.url));
// Il lastmod di ogni URL che viene da un file di contenuto: la data del suo ultimo commit (src/lib/lastmod.mjs). Le
// date si leggono una volta sola. In un clone superficiale non sono vere: la sitemap esce senza lastmod.
const RADICE = fileURLToPath(new URL('./', import.meta.url));
const DATE_DEI_FILE = dateDaGit(RADICE);
const PREFISSI_PUBBLICATI = LINGUE_PUBBLICATE.map((l) => l.prefisso).filter(Boolean);
function voceDellaSitemap(item) {
  const lastmod = DATE_DEI_FILE && lastmodDi(new URL(item.url).pathname, PREFISSI_PUBBLICATI, DATE_DEI_FILE, RADICE);
  return alternateDellaSitemap(lastmod ? { ...item, lastmod } : item);
}
function alternateDellaSitemap(item) {
  const { pathname } = new URL(item.url);
  const da = LINGUE_PUBBLICATE.find((l) => l.prefisso && l.prefisso === pathname.split('/')[1]);
  const base = da ? pathname.slice(da.prefisso.length + 1) : pathname;
  const links = LINGUE_PUBBLICATE
    .map((l) => ({ lang: l.codice, percorso: (l.prefisso ? `/${l.prefisso}` : '') + base }))
    .filter((l) => existsSync(join(DIST, l.percorso, 'index.html')))
    .map((l) => ({ lang: l.lang, url: new URL(l.percorso, item.url).href }));
  return links.length > 1 ? { ...item, links } : item;
}

export default defineConfig({
  site: 'https://tasks.bitsplitters.app',

  // Una pagina alla volta, come già fa Astro di suo: la lingua della demo è uno stato globale
  // (src/components/home/demo/lingua.ts) e con due pagine insieme una inglese potrebbe uscire con i testi italiani.
  // Scritto qui perché non cambi senza che qualcuno lo veda.
  build: { concurrency: 1 },

  // Le pagine che hanno cambiato indirizzo: il vecchio è già pubblicato, e chi l'ha salvato o linkato arriva alla
  // pagina nuova. «Personalize your lists» è confluita in «Writing a list» (spec della documentazione divisa fra
  // canale e Activity, §6, nel repo team-tasks-manager).
  redirects: {
    '/docs/personalize-your-lists': '/docs/writing-a-list/',
  },

  // La mappa del sito per i motori di ricerca (sitemap-index.xml, citata da public/robots.txt).
  // Fuori /invite/ e gli indirizzi per canale sotto: sono rimandi a Discord, con noindex e il canonical
  // sull'URL OAuth2, e una pagina nella mappa che chiede di non essere indicizzata e' un segnale
  // contraddittorio che Search Console riporta come errore. Fuori anche le pagine di arrivo dopo l'installazione,
  // /added/ e /not-added/: hanno noindex, e ci porta solo Discord.
  integrations: [
    sitemap({
      filter: (page) => !/^\/(invite|added|not-added)\//.test(new URL(page).pathname),
      serialize: voceDellaSitemap,
    }),
    registrazioneVideo,
    controlloTraduzioni,
  ],

  // Il processore Markdown va dichiarato esplicitamente. Dalla 7 il default di Astro e' Satteri, e
  // `@astrojs/markdown-remark` non e' piu' installato d'ufficio: la vecchia forma
  // `markdown.rehypePlugins` e' deprecata, e con quel pacchetto assente la build muore.
  //
  // Si resta su `unified` e non si passa a Satteri per una ragione concreta, non per inerzia: i
  // markdown di commands.md e config-lists.md contengono HTML grezzo inline (<img class="inline-ic">,
  // anche dentro le tabelle GFM) che oggi passa grazie a rehype-raw, dipendenza di
  // @astrojs/markdown-remark. Con Satteri quel comportamento andrebbe riverificato pagina per pagina.
  //
  // ATTENZIONE al modo peggiore di sbagliare qui: impostare `processor: satteri()` lasciando anche
  // `markdown.rehypePlugins` NON fa fallire la build — stampa un avviso e ignora i plugin. I link
  // esterni perderebbero target, rel e testo per screen reader, e la CI passerebbe lo stesso.
  markdown: {
    processor: unified({
      rehypePlugins: [
        rehypeNoTranslateCode,
        // Le immagini delle funzionalità: il Markdown scrive il nome e l'alt, qui i file della lingua e le misure
        // (src/lib/rehype-schermate.mjs).
        rehypeSchermate,
        // Le tabelle larghe, a schede dove lo spazio manca (src/lib/rehype-tabelle.mjs).
        rehypeTabelle,
        // Le traduzioni (spec 2026-11-19-sito-multilingua-design.md, §4.5 e §8, nel repo team-tasks-manager): i link
        // interni prendono il prefisso della lingua, i titoli gli id della pagina inglese. Lavorano solo sui file di
        // src/content/traduzioni*/; le ancore vanno date prima che le note di rilascio spostino i titoli.
        rehypeLinkDellaLingua,
        rehypeAncoreInglesi,
        // Le note di rilascio a riquadri: solo nelle pagine con `releases: true` (src/lib/rehype-note-di-rilascio.mjs).
        rehypeNoteDiRilascio,
        [
          // rehype-external-links, col testo per gli screen reader nella lingua del file (src/lib/rehype-link-esterni.mjs).
          rehypeLinkEsterni,
          {
            target: '_blank',
            rel: ['noopener', 'noreferrer'],

            // I domini riservati agli esempi (RFC 2606) sono dimostrazioni, non destinazioni: in
            // «Personalize your lists» il link `[our roadmap](https://example.com/roadmap)` esiste
            // per far VEDERE com'e' un link cliccabile. Marcarlo come «esce dal sito», freccina
            // compresa, direbbe una cosa vera di una finzione, e in una pagina che insegna la
            // sintassi sarebbe solo rumore.
            test: (element) =>
              !/^https?:\/\/(www\.)?example\.(com|org|net)(\/|$)/i.test(
                String(element.properties?.href ?? '')
              ),

            // La freccina che il CSS aggiunge e' decorativa, e uno screen reader non la legge.
            // Senza il testo « (opens in a new tab)», che rehypeLinkEsterni aggiunge nella lingua del
            // file, chi non la vede scopre la scheda nuova solo premendo Indietro e non ottenendo niente.
          },
        ],
      ],
    }),

    // I blocchi di codice prendono i colori del sito. Col tema di default Shiki scrive nello stile in linea il fondo
    // e il testo di github-dark, che vincono su qualunque regola dei fogli. Col tema `css-variables` scrive invece
    // due variabili, `--astro-code-background` e `--astro-code-foreground`, che docs.css definisce. I blocchi del
    // sito sono tutti senza lingua: a uno con una lingua mancherebbero i colori dei token (`--astro-code-token-*`),
    // quindi il suo testo resterebbe tutto nel colore del blocco.
    shikiConfig: { theme: 'css-variables' },
  },
});
