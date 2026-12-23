/*
 * I testi della pagina della beta (src/pagine/Beta.astro e src/components/beta/), spec
 * 2026-11-19-sito-multilingua-design.md, §4.4, nel repo team-tasks-manager. Lo stato del Founder sta in premium.ts
 * (`fd.stato`): lo scrivono tutte e due le pagine.
 */
export const testi = {
  'titolo': 'Open beta',
  'descrizione':
    'Every feature of Team Tasks Manager is unlocked during the open beta, on every server. What you build now stays yours when the beta ends.',
  'anteprima.vedi': 'See the beta',
  'hero.titolo1': 'Everything unlocked.',
  'hero.titolo2': 'Nothing to lose.',
  'hero.intro':
    'Team Tasks Manager is in open beta: every feature works on every server, with no trial clock and no locked buttons. What you build now stays yours when the beta ends.',

  'sbloccato.titolo': 'Unlocked for you, right now.',
  'sbloccato.1.t': 'Unlimited lists',
  'sbloccato.1.d': 'Every project, squad or event gets its own list.',
  'sbloccato.2.t': '50 tasks per list',
  'sbloccato.2.d': 'Room for a real backlog, subtasks included.',
  'sbloccato.3.t': 'Reminders without a cap',
  'sbloccato.3.d': 'As many waiting at once as your team needs.',
  'sbloccato.4.t': 'Repeating reminders',
  'sbloccato.4.d': 'Up to 50 pings, every day or every two hours. An admin turns them on first.',
  'sbloccato.5.t': 'A team as owner',
  'sbloccato.5.d': 'Up to 25 people share a task, through a role TTM creates.',
  'sbloccato.6.t': 'Webhooks',
  'sbloccato.6.d': 'A ticked task calls your deploy, your spreadsheet or your ticket system.',
  'sbloccato.7.t': 'Lists of lists',
  'sbloccato.7.d': 'Lists from every channel in one message, with how much of each is done.',
  'sbloccato.7.lista1': 'Saturday tournament',
  'sbloccato.7.lista2': 'Monthly league',
  'sbloccato.7.lista3': 'Prizes and sponsors',
  'sbloccato.dopo': 'After the beta, these are what <a class="h-link" href="{premium}">Premium</a> adds.',

  'promessa.titolo': 'Our promise for when the beta ends.',
  'promessa.1.t': 'Nothing is deleted or hidden.',
  'promessa.1.d': 'Your lists, tasks and reminders stay exactly where they are.',
  'promessa.2.t': 'Lists above the Free limits keep working.',
  'promessa.2.d': 'Their reminders still arrive, and their tasks can still be ticked.',
  'promessa.3.t': 'The Free plan stays, forever.',
  'promessa.3.d': 'Hosted by us. A small team can keep using TTM for good.',
  'promessa.riquadro.t': 'We will never switch the bot off to make you pay.',
  'promessa.riquadro': 'A task manager that stops working is useless, and we know it.',
  'promessa.dettagli': 'All the details: How the beta works',

  'tempi.titolo': 'No surprises, step by step.',
  'tempi.ora': 'Now',
  'tempi.ora.t': 'Open beta',
  'tempi.ora.d': 'Every feature, on every server. Add TTM, build your lists, set your reminders.',
  'tempi.fd.quando': 'Before the beta ends',
  'tempi.fd.evento': 'Limited-time event',
  'tempi.fd.t': 'The Founder badge',
  'tempi.fd.d': 'Your first and last chance at the exclusive Founder badge.',
  'tempi.fd.link': 'How Founder works',
  'tempi.dopo': 'After the beta',
  'tempi.dopo.t': 'Free and Premium',
  'tempi.dopo.d':
    'The Free plan stays, forever. Premium gives growing teams more room and connects your lists to your tools with webhooks.',

  'voce.titolo': 'Shape what comes next.',
  'voce.intro':
    "The beta is when your voice counts most: on our Discord server you can ask questions, report bugs and tell us what's missing.",
  'voce.ritmo': 'TTM keeps getting better, with frequent new versions.',
  'voce.note': 'See the release notes',

  'finale.titolo': 'Start while everything is unlocked.',
} as const;
