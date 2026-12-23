/*
 * I testi della documentazione (spec 2026-11-19-sito-multilingua-design.md, §4.4, nel repo team-tasks-manager):
 * indice, menu laterale, gruppi, pillole del posto. Le pagine sono Markdown, in src/content/docs/ e, tradotte, in
 * src/content/traduzioni/<prefisso>/. Le chiavi dei gruppi sono quelle di src/lib/gruppi-docs.ts.
 */
export const testi = {
  titolo: 'Documentation',
  title: 'Documentation — Team Tasks Manager',
  sottotitolo: 'Everything you need to run Team Tasks Manager on your Discord server.',
  sfoglia: 'Browse the docs',
  panoramica: 'Overview',
  'pagina.suffisso': '{titolo} — Team Tasks Manager',
  'menu.apri': 'Open documentation menu',
  'menu.pulsante': 'Documentation',
  'menu.chiudi': 'Close menu',
  // Il nome dell'elenco delle sezioni nel menu, per gli screen reader.
  'menu.sezioni': 'On this page',
  'riserva': 'This page is not translated yet: here it is in English.',
  // Il pulsante di copia sui blocchi di codice: l'etichetta e l'annuncio dopo il click.
  'copia': 'Copy',
  'copiato': 'Copied',
  'inizi.nome': 'Where to start',
  'inizi.lista.t': 'Create your first list',
  'inizi.lista.d': 'Add TTM to your server, write the tasks and tick the first one.',
  'inizi.uso.t': 'Use a list in your channel',
  'inizi.uso.d': 'Tick a task, take it, set a reminder: what each button does.',
  'inizi.server.t': 'Set TTM up for your server',
  'inizi.server.d': 'Notifications, history and permissions, with /config.',
  'passo.nome': 'Previous and next page',
  'passo.prima': 'Previous',
  'passo.dopo': 'Next',
  'gruppo.inizio': 'Getting started',
  'gruppo.funzioni': 'Features',
  'gruppo.funzioni.intro': 'What each feature does and its rules. They are the same in the channel and in the Activity.',
  'gruppo.canale': 'In the channel',
  'gruppo.canale.intro': 'The list as a message in a Discord channel: what you see, and which buttons to press.',
  'gruppo.activity': 'In the Activity',
  'gruppo.activity.intro':
    'The list in a window inside Discord, where you work on it together: what you see, and where to tap.',
  'gruppo.perte': 'For you',
  'gruppo.perte.intro': 'What TTM keeps for you alone, the same in every server and in the Activity.',
  'gruppo.configurazione': 'Server settings',
  'gruppo.configurazione.intro':
    'Set by whoever runs the server, with /config, from any channel. They apply to the lists in the channel and in the Activity.',
  'gruppo.riferimento': 'Reference',
  'gruppo.piani': 'Plans',
  'gruppo.aiuto': 'Help & community',
  'posto.channel': 'In the channel',
  'posto.activity': 'In the Activity',
} as const;
