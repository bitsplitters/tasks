/*
 * I testi delle pagine in cui si arriva dall'invito: /added/<canale>/ dopo l'installazione (`added.*`) e /not-added/
 * dopo «Annulla» (`no.*`). L'indirizzo è uno solo per tutte le lingue: la lingua la sceglie il browser, come nella 404
 * (src/i18n/lingua-in-pagina.ts). `added.comando` è il nome del comando nel bundle del bot di quella lingua.
 */
export const testi = {
  'added.titolo': 'Team Tasks Manager is in your server',
  'added.sotto': 'One step to your first list.',
  'added.scrivi': 'Open the channel where you want the list and type:',
  'added.comando': '/create-list',
  'added.copia': 'Copy',
  'added.copiato': 'Copied. Paste it in the channel and press Enter.',
  'added.poi': 'Give it a title and write one task per line. The list appears in the channel, ready to tick.',
  'added.altra': 'Is your Discord in another language? The command has a translated name: type / and look under Team Tasks Manager.',
  'added.apriDiscord': 'Open Discord',
  'added.apriServer': 'Open your server',
  'no.titolo': "Team Tasks Manager wasn't added",
  'no.sotto': 'Nothing changed in your server.',
  'no.demo': 'Want a look first? Try it on our site, without installing anything: tick tasks, open the panels, see how a list works.',
  'no.permessi': 'Wondering about the permissions?',
  'no.permessiLink': 'What each one is for',
};
