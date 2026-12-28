/**
 * I testi inglesi del bot che la demo usa (demo/testi.ts li compone), per chiave, nell'ordine dei gruppi. Generati dal
 * bundle, coi riferimenti ${…} risolti dal bundle stesso come PropertyResolver: non si correggono a mano, si allineano
 * al bundle. Sono anche la lista delle chiavi della demo: scripts/testi-demo.mjs scrive dalle stesse chiavi le tabelle
 * delle altre lingue (testi/<prefisso>.ts), dal bundle di ciascuna.
 */
export const TESTI: Readonly<Record<string, string>> = Object.freeze({
  // Owner
  'tasklist.slct.owner': 'Pick a task in the menu above to take it, or choose who gets it',
  'tasklist.slct.owner.sameselection.error': 'What you chose is already the owner of the task.',
  'tasklist.slct.owner.claim.yours.error':
    "This task is already yours. To leave it, press **Owner** until it's red, then pick the task.",
  'tasklist.slct.owner.claim.taken.error':
    'This task already has an owner: {0}. Replacing them takes an explicit choice: choose yourself, other people or a ' +
    'role in the menu under the buttons, then pick the task again.',
  'tasklist.slct.owner.mixed.error':
    '{0} A task has one owner: several people or one role — not people and roles together, and not more than one ' +
    'role.',
  'tasklist.slct.owner.delete.notpresent.error': 'The selected task has no owner.',
  'tasklist.modal.owner.remove.title': 'Remove the owner?',
  'tasklist.modal.owner.remove.question':
    '{0} Task **{1}** has a reminder: without an owner it would reach no one, so the reminder is removed too.\n\n' +
    'Submit to remove the owner and its reminder, or close the window to leave everything as it is.',
  // Il Trillo (Nudge): gli avvisi e il messaggio nel canale; la frase push chiude il testo con `config.slct.push.msg`
  'tasklist.btn.nudge.none.warning': "No task to nudge. A nudge goes to a task with an owner that isn't done yet.",
  'tasklist.btn.nudge.howto.warning':
    "No task to nudge: a nudge reminds the owner of a task that isn't done yet.\n\nTo give a task an owner, press {0} " +
    '**Owner**, choose the person in the menu that appears under the buttons, then pick the task in the menu above.',
  'tasklist.slct.nudge.self.warning': 'This task is yours. A nudge reminds someone else of their task.',
  'tasklist.slct.nudge.wait.warning': '{0} already got a nudge for this list. You can send another one <t:{1}:R>.',
  'tasklist.slct.nudge.message': '{0}, a nudge from **{1}** about this task…',
  'tasklist.slct.nudge.embed': '> {1}  *I sent the nudge to {2} about the following task*\n\n{0}',
  'config.slct.push.msg': '\n-# Push notification',
  // I tag
  'tasklist.slct.tag.me': 'Pick a task in the menu above to tag yourself, or choose the tags',
  'tasklist.slct.tag.me.full.error':
    'This task already has 25 tags, the most it can have. To tag yourself, someone has to be removed first.',
  'tasklist.slct.tag.delete.notpresent.error': 'There are no tags in the selected task.',
  'tasklist.slct.tag.delete.blank.error':
    'The task contains only tags: removing them would leave it without text, so they stay. No change applied.',
  // Il contenuto (solo nell'Activity, dalla 2.8.0)
  'tasklist.modal.task.blank.error':
    'The task was left without text, so the change was not saved. Reminders, owners and webhooks don\'t count as ' +
    'text: you set them with their buttons.',
  'tasklist.modal.task.months.error':
    'The task text contains a reminder in months (`M`), which aren\'t accepted, so the change was not saved. A ' +
    'task\'s reminder is set with its button, in days, hours or minutes.',
  'tasklist.modal.task.filtered.warning':
    'I removed {0} from the task text.\n\nThis form only changes the task\'s content: owners, tags, reminders and ' +
    'webhooks have their own buttons.',
  'tasklist.modal.task.delete.question.group':
    '{0} Task **{1}** has subtasks. If you delete it, its subtasks stay where they are and become subtasks of task ' +
    '**{2}**, the group right above.\n\nSubmit to delete the task, or close the window to leave everything as it is.',
  'tasklist.modal.task.delete.question.first':
    '{0} Task **{1}** has subtasks. If you delete it, its subtasks stay where they are and, with no group above, all ' +
    'become main tasks.\n\nSubmit to delete the task, or close the window to leave everything as it is.',
  'tasklist.modal.names.legend.people.new':
    'Someone new: add them using the **Owner** and **Tag** buttons. [How to write the list]' +
    '(https://tasks.bitsplitters.app/docs/writing-a-list/#people-roles-and-channels-by-name)',
  // Il promemoria
  'tasklist.modal.alert.title': 'Set reminder for task {0}',
  'tasklist.modal.alert.timezone': 'Time zone at: timezones.bitsplitters.app',
  'tasklist.modal.alert.timezone.placeholder': 'Example: Europe/Rome',
  'tasklist.modal.alert.date.minutes.error':
    '- **Invalid reminder**. Reminder must be at least 5 minutes away from now.',
  'tasklist.modal.alert.timezone.error':
    '- **Incorrect time zone**. There is no match between the official time zones and the one you entered. Copy and ' +
    'paste your zone by searching for it on [Time Zone Picker](https://timezones.bitsplitters.app).',
  'tasklist.modal.alert.errors': '**Unable to create reminder due to the following errors:**\n\n{0}',
  'tasklist.modal.when.day': 'Day',
  'tasklist.modal.when.month': 'Month',
  'tasklist.modal.when.year': 'Year (yyyy)',
  'tasklist.modal.when.time': 'Time (HH:mm)',
  'tasklist.modal.when.date.error': 'The date does not exist: check day, month and year.',
  'tasklist.modal.when.time.error': 'Invalid time: use the 24h format HH:mm (e.g. 15:30).',
  'tasklist.modal.when.year.error': 'Invalid year.',
  'tasklist.modal.when.month.error': 'Invalid month: pick one from the list.',
  'tasklist.slct.alert.checkedtask.error': "A completed task can't have a reminder. Untick it first if it's still to do.",
  'tasklist.slct.alert.noreminder.error': 'There is no reminder in the selected task.',
  'tasklist.reminder.unchanged': 'No changes: the reminder stays as it was.',
  // Il webhook
  'tasklist.slct.webhook': 'Choose the webhook to associate',
  'tasklist.slct.webhook.none': 'Choose a webhook first, then select the task to associate it with.',
  'tasklist.slct.webhook.delete.notpresent.error': 'There is no webhook in the selected task.',
  // La prima riga del canale
  'tasklist.btn.activity.enter': 'Join the Activity',
  'tasklist.modal.edit.title': 'Edit your activities list',
  'tasklist.modal.edit.txt.title.label': 'List title',
  'tasklist.modal.edit.txt.list.label': 'List of activities',
  'tasklist.btn.clean.noselection': 'No tasks selected.',
  'tasklist.btn.clean.emptylist':
    'Unable to proceed! Please deselect at least one task, or delete the list with **Delete**.',
  'tasklist.modal.clean.title': 'Clean the list',
  'tasklist.modal.clean.question':
    '{0} {1, plural, one {Remove the only completed task of **{2}**?} other {Remove the # completed tasks of ' +
    '**{2}**?}}',
  'tasklist.modal.clean.warning.all':
    '{0, plural, one {It leaves the list for good, together with its reminder and tags. If your server\'s ' +
    'configuration allows it, the notification in the list\'s channel or in its own thread will show the removed ' +
    'task.} other {They leave the list for good, together with their reminders and tags. If your server\'s ' +
    'configuration allows it, the notification in the list\'s channel or in its own thread will show the removed ' +
    'tasks.}}\n-# Submit to confirm, close this window to cancel.',
  'tasklist.modal.clean.warning.reminders':
    '{0, plural, one {It leaves the list for good, together with its reminder. If your server\'s configuration ' +
    'allows it, the notification in the list\'s channel or in its own thread will show the removed task.} other ' +
    '{They leave the list for good, together with their reminders. If your server\'s configuration allows it, the ' +
    'notification in the list\'s channel or in its own thread will show the removed tasks.}}\n-# Submit to confirm, ' +
    'close this window to cancel.',
  'tasklist.modal.clean.warning.tags':
    '{0, plural, one {It leaves the list for good, together with its tags. If your server\'s configuration allows ' +
    'it, the notification in the list\'s channel or in its own thread will show the removed task.} other {They leave ' +
    'the list for good, together with their tags. If your server\'s configuration allows it, the notification in the ' +
    'list\'s channel or in its own thread will show the removed tasks.}}\n-# Submit to confirm, close this window to ' +
    'cancel.',
  'tasklist.modal.clean.warning.plain':
    '{0, plural, one {It leaves the list for good. If your server\'s configuration allows it, the notification in ' +
    'the list\'s channel or in its own thread will show the removed task.} other {They leave the list for good. If ' +
    'your server\'s configuration allows it, the notification in the list\'s channel or in its own thread will show ' +
    'the removed tasks.}}\n-# Submit to confirm, close this window to cancel.',
  'tasklist.reopen.bridge.question':
    '{0} {1, plural, one {Reopen the only completed task of **{2}**?} other {Reopen the # completed tasks of ' +
    '**{2}**?}}\n\nEvery task goes back to to-do: those with a webhook call it.',
  'tasklist.reopen.bridge.date':
    'With **New date** you also move the reminders of the tasks you reopen: the first one in the calendar lands on ' +
    'the date you pick, the others follow at the same distance from it. The reminders of tasks still to do stay as ' +
    'they are.',
  'tasklist.reopen.none.error': '{0} No task is completed: there is nothing to reopen.',
  'tasklist.reopen.done': '{0} *List reopened: every task is to-do again.*',
  'tasklist.reopen.cancelled': 'Reopening cancelled.',
  'tasklist.modal.reopen': 'New date for the reminders',
  'tasklist.modal.clone.date.now.error':
    '- **Invalid date**. The base date must be at least 5 minutes away from now.',
  'tasklist.btn.reopen.confirm': 'Reopen',
  'tasklist.btn.reopen.newdate': 'New date',
  'tasklist.btn.reopen.cancel': 'Cancel',
  'tasklist.modal.activity.error':
    'In the meantime the list moved into the Activity: the change was not saved. To continue there, use ' +
    '**Join the Activity** under the list.',
  // More
  'tasklist.btn.other.section.news': 'News',
  'tasklist.btn.other.section.actions': 'Actions',
  'tasklist.btn.other.section.actions.of': 'on the list **{0}**',
  'tasklist.tips.line':
    '-# Not sure what the buttons do? {0} More → {1} Guide · [Full docs](https://tasks.bitsplitters.app/docs/the-task-list/)',
  'tasklist.btn.other.guide': 'Guide',
  'tasklist.btn.other.guide.desc': 'How every button of the list works, in short.',
  'tasklist.btn.other.clone': 'Clone',
  'tasklist.btn.clone.desc': 'Copies the list into another channel: you pick it in the message that opens.',
  'tasklist.btn.other.download': 'Download',
  'tasklist.btn.download.desc': 'Downloads the list as a .txt file, which you can import again with /create-list.',
  // La risposta a Download (le immagini del sito): il messaggio e l'avviso in testa al file
  'tasklist.btn.download.ready':
    '{0} *Here is the list as a file: you can import it again with /create-list.*',
  'tasklist.btn.download.file.warning':
    'File made by Team Tasks Manager: import it with /create-list. Editing it by hand may prevent it from loading.',
  'tasklist.btn.other.seal': 'Seal',
  'tasklist.btn.seal.desc':
    'The list stays in the channel as a record, without buttons; it leaves the database and frees its slot.',
  'tasklist.btn.other.delete': 'Delete',
  'tasklist.btn.delete.desc': 'Deletes the list **{0}** and its reminders.',
  'embed.footer.text': 'Team Tasks Manager is in beta. What does it mean? /beta',
  // I nomi dei pulsanti della lista (la Guida, tasklist.guide.card.*): le scene e i tooltip
  'tasklist.guide.card.activity': 'Activity',
  'tasklist.guide.card.bulk': 'Bulk update',
  'tasklist.guide.card.clean': 'Clean list',
  'tasklist.guide.card.reopen': 'Reopen all',
  'tasklist.guide.card.other': 'More',
  'tasklist.guide.card.nudge': 'Nudge',
  'tasklist.guide.card.owner': 'Owner',
  'tasklist.guide.card.tag': 'Tag',
  'tasklist.guide.card.reminder': 'Reminder',
  'tasklist.guide.card.webhook': 'Webhook',
  'tasklist.activity.line': '-# {0} This list is being worked on in the Activity.',
  // Il selettore dei task
  'tasklist.slct.activities.hint.check': 'Tick a task',
  'tasklist.slct.activities.hint.nudge': 'Nudge the owner',
  'tasklist.slct.activities.hint.content.edit': 'Edit task',
  'tasklist.slct.activities.hint.content.delete': 'Delete task',
  'tasklist.slct.activities.hint.owner.edit': 'Edit owner',
  'tasklist.slct.activities.hint.owner.delete': 'Remove owner',
  'tasklist.slct.activities.hint.owner.take': 'Take or assign a task',
  'tasklist.slct.activities.hint.tag.edit': 'Edit tags',
  'tasklist.slct.activities.hint.tag.me': 'Tag yourself or choose the tags',
  'tasklist.slct.activities.hint.tag.delete': 'Remove tags',
  'tasklist.slct.activities.hint.reminder.edit': 'Edit reminder',
  'tasklist.slct.activities.hint.reminder.delete': 'Remove reminder',
  'tasklist.slct.activities.hint.webhook.edit': 'Link webhook',
  'tasklist.slct.activities.hint.webhook.delete': 'Unlink webhook',
  // L'Activity
  'activity.tips.line':
    '-# Not sure where to start? Tap a box to tick a task, tap its text for the rest. {0} Guide · '
    + '[Docs](https://tasks.bitsplitters.app/docs/activity/)',
  'activity.btn.guide': 'Guide',
  'activity.btn.edit': 'Edit the list',
  'activity.btn.clean': 'Clean the list',
  'activity.btn.reopen': 'Reopen all',
  'activity.btn.exit': 'Exit',
  'activity.btn.home': 'Home',
  'activity.btn.news': 'News',
  'activity.btn.invite': 'Invite',
  'activity.btn.settings': 'Settings',
  'activity.here.list': '{0, plural, one {# person in this list} other {# people in this list}}',
  'activity.panel.choose': 'Choose what to change in task {0}',
  'activity.panel.label': 'Task {0}',
  'activity.panel.save': 'Save',
  'activity.panel.delete': 'Delete',
  'activity.panel.close': 'Close',
  'activity.content.label': 'Text of the task',
  'activity.content.help': '-# Want to mention channels or roles? Write them with the prefix `#` for channels and `@` for roles: spelled correctly, they become mentions. Want to name them without a mention? Use the prefix `\\#` or `\\@`.',
  'activity.content.last':
    '{0} This is the last task of the list, and a list can\'t be left empty. To delete the whole list, use the ' +
    'channel.',
  'activity.picker.here': 'Now in the Activity',
  'activity.picker.search': 'Search people and roles',
  'activity.picker.none': 'Nobody matches «{0}»',
  'activity.picker.you': 'you',
  'activity.picker.add': 'Add {0}',
  'activity.picker.remove': 'Remove {0}',
  'activity.picker.full': '25 tags at most: remove one to add another.',
  'activity.tag.delete.blank': 'The task contains only tags: removing them would leave it without text, so they stay.',
  'activity.reminder.date': 'Date',
  'activity.reminder.time': 'Time',
  'activity.reminder.zone': 'Time zone',
  'activity.reminder.device': 'On this device: {0}',
  'activity.reminder.past': '**The date has already passed.** Choose a new one to save.',
  'activity.reminder.owner.you': '{0} The task has no owner: saving the reminder makes you its owner automatically.',
  'activity.zone.title': 'Time zone',
  'activity.zone.back': 'Back',
  'activity.zone.search': 'City, country, Europe/Rome or +5:30',
  'activity.zone.yours': 'Your time zones',
  'activity.zone.reason.device': 'this device',
  'activity.zone.reason.server': 'the server',
  'activity.zone.none': 'No time zone matches «{0}»',
  'activity.webhook.trigger.completion': 'on completion',
  'activity.webhook.trigger.both': 'always',
  'activity.webhook.none':
    '{0} The server has no webhooks yet. They are created in the channel with **/config webhook**, by whoever ' +
    'manages the server.',
  'activity.webhook.missing': 'no longer exists',
  'activity.exit.title': 'Exit the Activity',
  'activity.exit.question':
    '{0, plural, one {Someone else is working on the list with you.} other {# other people are working on the list ' +
    'with you.}} You can leave on your own and let the others carry on, or bring the list back to the channel for ' +
    'everyone.',
  'activity.exit.channel.only':
    '-# Only in the channel: Clone, Download, Seal, Delete and the import from a file.',
  'activity.exit.me': 'Leave on your own',
  'activity.exit.all': 'Bring back to the channel for everyone',
  'activity.exit.hint':
    '⚠️ **Important**:\nTo leave this mode properly, tap {0} **Exit**: this lets TTM update the list in the channel ' +
    'instantly.',
  'activity.dialog.close': 'Close',
  'activity.dialog.cancel': 'Cancel',
  'activity.guide.page': '{0} of {1}',
  'activity.guide.prev': 'Previous page',
  'activity.guide.next': 'Next page',
  'activity.guide.1':
    '**Tick a task by tapping its box.**\n\nA group carries its subtasks along and follows their state, as in the ' +
    'channel.',
  'activity.guide.2':
    '**Tap the text of a task** to open its panel, with the buttons of the channel: content, owner, tags, reminder ' +
    'and webhook.\n\nOne tap turns a button blue, to change; a second turns it red, to delete.\n\nNothing is deleted ' +
    'until you tap **Delete**.',
  'activity.guide.3':
    '**While you change a task**, whoever is with you sees it locked, but can work on every other task.\n\nEdit, ' +
    'Clean and Reopen all wait until you are done.',
  'activity.guide.4': '**The first row** works on the whole list:',
  'activity.guide.4.doc': 'this guide',
  'activity.guide.4.edit': 'edit the list as text',
  'activity.guide.4.clean': 'clean the completed tasks',
  'activity.guide.4.reopen': 'reopen the completed tasks',
  'activity.guide.4.back': 'exit',
  'activity.guide.5':
    '**Exit** brings the list back to the channel when you are alone.\n\nWith others you choose: leave on your own, ' +
    'or bring the list back for everyone.\n\n**Only in the channel:** Clone, Download, Seal, Delete and the import ' +
    'from a file.\n\n[The guide on our site](https://tasks.bitsplitters.app/docs/activity/) covers everything.',
  'activity.edit.locked': '-# 🔒 The list is locked for the others until you save or cancel.',
  'activity.clean.note': '-# The summary at the end of the session records how many tasks you removed.',
  'activity.clean.confirm': 'Clean',
  'activity.clean.none': '{0} No task is completed: there is nothing to clean.',
  'activity.clean.all':
    '{0} All the tasks are completed: cleaning would leave the list empty. To delete a list, use the channel.',
  'activity.lock.mine':
    '{0} You are changing task {1}: Edit, Clean and Reopen all wait until you save or close its panel.',
  // Il fumetto sulla casella di un task che un altro sta cambiando: l'immagine di Who is editing what
  // (src/video/SchermateFunzioni.astro).
  'activity.lock.task': '{0} {1} is editing this task now: try again when they are done.',
  // La home del canale e le impostazioni della rotella: le immagini di The Activity (src/video/SchermateFunzioni.astro).
  'activity.home.new': 'New list',
  'activity.home.sessions': 'Now in the Activity',
  'activity.home.lists': 'In the channel',
  'activity.settings.title': 'Settings',
  'activity.settings.group.everywhere': 'For you, everywhere',
  'activity.settings.zone': 'Time zone',
  'activity.settings.zone.origin.chosen': 'Chosen by you: it applies in the channel and in every server too.',
  'activity.settings.zone.remove': 'Remove my time zone',
  'activity.settings.group.device': 'On this device',
  'activity.settings.size': 'Text size',
  'activity.settings.size.discord': 'Match Discord',
  'activity.settings.theme': 'Theme',
  'activity.settings.theme.discord': 'Match Discord',
  'activity.settings.spaced': 'Spaced rows',
  'activity.settings.spaced.description': 'More room around each task, easier to tap on a phone.',
  'activity.settings.remember': 'Remember me on this device',
  'activity.settings.remember.description': 'Each time it opens, the Activity asks Discord for the authorization that confirms your identity. With this option on, the authorization is kept on this device for up to 7 days and opening takes less time: on a phone, about 1 second instead of 5. You can turn it off at any time in Settings: the saved authorization is deleted immediately.',
  'activity.settings.note': '-# Only for you, on this device.',
  'news.voce.stato.daleggere': '● Unread',
  'news.voce.stato.letta': '✓ Read',
  // Dal messaggio al task (2.9.0): le schermate di From a message (src/video/SchermateMessaggio.astro)
  'addtolist.name': 'Add to a list',
  // L'aggiunta la dice la notifica nel canale (dall'8/12 niente conferma a chi agisce): la frase e il testo push
  'addtolist.log': '> *I added the following task from a message:*',
  'addtolist.log.push': '{0}: I added a task from a message…',
  'listfrommessage.name': 'New list from message',
  'tasklist.modal.create.title': 'Create your activities list',
  'tasklist.modal.create.txt.title.label': 'List Title',
  'tasklist.modal.create.txt.list.label': 'List of activities',
  'tasklist.modal.names.legend.rules.create':
    'People: add them using the **Owner** and **Tag** buttons once the list exists. [How to write the list]' +
    '(https://tasks.bitsplitters.app/docs/writing-a-list/#people-roles-and-channels-by-name)',
  // /create-list: la legenda, l'invito all'Activity e i due pulsanti (le immagini del sito)
  'tasklist.legend':
    '## How to write your list\nEach line starting with `-` is a task. Add spaces before the `-` to create a ' +
    'subtask.\n```\n- Do the shopping\n  - Buy milk\n  - Buy bread\n- Book the dentist\n```\n\n{2}Is this your ' +
    'first list? Follow the **Tutorial** to quickly learn the main features of Team Tasks Manager. All the ' +
    'information is always at hand in {1} **More** → {0} **Guide**.',
  'tasklist.activity.try':
    'Press {0} and try Activity mode: smoother and free from the limits of text channels, ideal for longer or ' +
    'collaborative work sessions.',
  'tasklist.btn.create': 'Create your list',
  'tasklist.btn.tutorial': 'Tutorial',
  // I comandi di TTM nel menu dei comandi di Discord (le immagini del sito): i nomi nella lingua di Discord
  'beta.name': 'beta',
  'beta.description': 'What being in beta means for you',
  'tasklist.name': 'create-list',
  'tasklist.description': 'Create and manage a new task list',
  'help.name': 'help',
  'help.description': 'Starting point',
  'my.name': 'my',
  'my.timezone.name': 'timezone',
  'my.timezone.description': 'Your time zone, the same in every server',
  'news.name': 'news',
  'news.description': 'Read the latest Team Tasks Manager news',
  // Il pannello di /my timezone e la sua modale (le immagini del sito)
  'my.timezone.title': '### 🕐 Your time zone',
  'my.timezone.current': 'Current: **{0}** · {1}',
  'my.timezone.origin.language':
    'From your Discord language. Choose it yourself: TTM will always propose it, in every server and in the Activity.',
  'my.timezone.origin.server':
    'It\'s the server\'s time zone. Choose yours: TTM will always propose it, in every server and in the Activity.',
  'my.timezone.picker':
    'Find it on the [Time Zone Picker](https://timezones.bitsplitters.app), then press **Choose** and paste it.',
  'my.btn.zone': 'Choose',
  'my.modal.zone.title': 'Your time zone',
  // Il pannello di /config app (ConfigUI), coi valori di un server appena arrivato (le immagini del sito)
  'config.header.title': '# Configuration',
  'config.header.intro': 'Customize your experience by adjusting the following options:',
  'config.group.tips.title': '### 💡 Tips',
  'config.group.tips.desc':
    'For newcomers: how to write a list before creating it and where to find the guide. In new lists, the first ' +
    'notification explains what TTM does automatically.',
  'config.btn.tips.on': 'On',
  'config.group.notification.title': '### 🔔 Notification mode',
  'config.group.notification.desc':
    'Choose how many notifications the bot leaves in the channel when the lists are used.',
  'config.slct.notification.0': 'Delete all notifications except the last one',
  'config.group.history.title': '### 📜 History tracking',
  'config.group.history.desc': 'A thread for each list records every action taken on the list.',
  'config.slct.log.1': 'Next to each list',
  // Le altre due voci, con le descrizioni, e la riga di chi vede il canale: il menu aperto e il canale scelto
  // dell'immagine config-history-channel (src/video/SchermateFunzioni.astro).
  'config.slct.log.2': 'In a channel of your choice',
  'config.slct.log.0': 'Off',
  'config.slct.log.1.description': 'A thread in the list\'s channel, not in voice channels',
  'config.slct.log.2.description': 'The threads of all lists in one channel, voice channels included',
  'config.slct.log.0.description': 'Actions on lists aren\'t recorded',
  'config.group.history.visible':
    '-# ⚠️ Whoever sees {0} sees the history of every list, including lists in channels they can\'t open.',
  'config.group.behavior.title': '### 🎯 Behavior',
  'config.group.behavior.desc': 'What TTM does when someone acts on a list.',
  'config.slct.behavior.push': 'Readable push notifications',
  'config.slct.behavior.mentions': 'Mention owners in new lists',
  'config.slct.behavior.news': 'News notification',
  'config.group.appearance.title': '### 🎨 List appearance',
  'config.group.appearance.desc':
    'How tasks look in lists. Lists already in a channel change at their next update, for example when someone ticks ' +
    'a task.',
  'config.slct.appearance.dimdone': 'Completed tasks and lists dimmed',
  'config.group.recurring.title': '### 🔁 Recurring reminders {0}',
  'config.group.recurring.desc':
    'Let members set repetitions and interval on reminders. When off, every reminder is a single event (simpler to ' +
    'create and edit).',
  'config.slct.recurring.0': 'Recurring off',
  'config.group.timezone.title': '### 🕐 Time zone',
  'config.group.timezone.current': 'Current: **{0}**',
  'config.group.timezone.default': 'This is the bot\'s default zone: pick your team\'s if it differs.',
  'config.group.timezone.desc':
    'Pick your team\'s zone on the [Time Zone Picker](https://timezones.bitsplitters.app), then click the button and ' +
    'paste it.',
  'config.btn.zone': 'Time zone',
  'config.group.permissions.title': '### 🛡 Sync permissions',
  'config.group.permissions.desc':
    'Extend command permissions to the generated buttons/lists (read-only for non-enabled users).',
  'config.btn.perms': 'Load Permissions',
  'config.lists.header': '### Server lists\nOne button per list: grey no action, blue regenerates, green seals, red deletes.',
  'config.lists.page': '-# Page {0} of {1}',
  'config.lists.note': '-# The listed lists are not verified: being plain messages, they can be deleted without TTM noticing. Your choices are kept when you change page.',
  'config.lists.btn.cancel': 'Cancel',
  'config.lists.btn.apply': 'Apply',
  'config.lists.modal.apply.title': 'Apply the changes',
  'config.lists.modal.apply.question': 'Delete **{0}** {0, plural, one {list} other {lists}}, seal **{2}** and regenerate **{1}**?\n\nDeletion is permanent and takes tasks, owners, tags and reminders with it. Sealing leaves the message as a record without buttons and removes everything else. Regeneration publishes a new message with the same contents and keeps the activity timeline.',
  'config.lists.modal.apply.group.delete': '**To delete ({0})**',
  'config.lists.modal.apply.group.seal': '**To seal ({0})**',
  'config.lists.modal.apply.group.regenerate': '**To regenerate ({0})**',
  'config.lists.modal.apply.hint': '-# Submit to confirm, close this window to cancel.',
  // Il messaggio diretto del promemoria, con Done e Snooze (le immagini del sito)
  'reminder.dm.btn.done': 'Done',
  'reminder.dm.slct.snooze': 'Snooze for…',
  'reminder.dm.slct.snooze.15m': '15 minutes',
  'reminder.dm.slct.snooze.1h': '1 hour',
  'reminder.dm.slct.snooze.3h': '3 hours',
  'reminder.dm.slct.snooze.1d': '1 day',
  'reminder.dm.snoozed': '⏰ I\'ll remind you again {0}.',
  // Le azioni sulla lista (le immagini del sito): il messaggio di Clone col suo menu dei canali, la marcatura della
  // lista sigillata, la ricevuta di Delete
  'tasklist.clone.panel.title': 'Clone list',
  'tasklist.clone.panel.config': 'Configuration',
  'tasklist.clone.panel.config.description':
    'Choose the channel to clone the list into, then press the {0} button to continue.\n' +
    'Here\'s a summary of your settings:',
  'tasklist.clone.panel.channel.none': '**Channel**: not chosen yet',
  'tasklist.clone.panel.ticks.off': '**Ticks**: not copied, every task in the copy is still to do',
  'tasklist.clone.panel.reminders.on': '**Reminders**: copied, starting from a date you pick next',
  'tasklist.slct.clone': 'In which channel do you want to recreate this list?',
  'tasklist.seal.mark': 'Sealed list',
  'tasklist.delete.receipt': '> {0}  *I deleted the list **{1}***',
  // /config webhook (le immagini del sito): il comando con l'opzione action e le sue scelte, poi la modale di create
  'config.name': 'config',
  'webhook.name': 'webhook',
  'webhook.opt.type.name': 'action',
  'webhook.opt.type.description': 'manage webhooks by selecting the desired action',
  'webhook.opt.type.view.name': 'view',
  'webhook.opt.type.add.name': 'create',
  'webhook.opt.type.edit.name': 'modify',
  'webhook.opt.type.delete.name': 'delete',
  'webhook.modal.title': 'Configure Webhook Action',
  'webhook.modal.method': 'HTTP Method',
  'webhook.modal.url': 'URL',
  'webhook.modal.headers': 'Headers (one "Key: value" per line)',
  'webhook.modal.body': 'Body (JSON)',
  // /help e /news (le immagini del sito): il testo della Home, con le icone blu delle altre schermate al posto dei
  // segnaposto, e i pulsanti del pannello della news
  'help.btn.home.description': '## TEAM TASKS MANAGER\n\n> _**Give your team a boost!** Bring process control to 100% and give yourself some peace of mind thanks to the reminder function! These and many other features await you!_\n\n### {0} Get started\nRead the detailed guide and take advantage of all the features.\n\n### {1} Configuration\nCustomize your experience by configuring the bot as you prefer.\n\n### {2} Premium\nWhat the paid plan will look like after the beta. Today everything is unlocked.\n\n### {3} About us\nDiscover [Bitsplitters](https://bitsplitters.app), an independent software house.',
  'news.btn.discord': 'Discord server',
  'news.btn.notes': 'Release notes',
  'news.btn.prev': 'Previous',
  'news.btn.next': 'Next',
  // Il webhook fallito (le immagini del sito): l'avviso nel canale con la frase di una delle sue cause
  'tasklist.webhook.failed.error': 'The webhook **{0}** was not executed for task **{1}**:\n{2}\n\n**Error:**\n{3}\nThe list is up to date, but the external system was **not** notified.\nCheck the configuration with `/config webhook` → **modify**.',
  'tasklist.webhook.failed.detail.http.notfound': "The address doesn't exist on the server (HTTP {0}): check the URL.",
  // La lista di liste (le immagini del sito): l'opzione type di /create-list con le sue scelte, la modale della
  // creazione e la riga in fondo al messaggio
  'tasklist.opt.type.name': 'type',
  'tasklist.opt.type.description': 'What to create: a task list, the usual one, or a list of lists',
  'tasklist.opt.type.tasks': 'Task list',
  'tasklist.opt.type.lists': 'List of lists',
  'listoflists.modal.create.title': 'New list of lists',
  'listoflists.modal.title.label': 'Title',
  'listoflists.modal.title.placeholder': 'For example: Project Alpha',
  'listoflists.modal.rules': 'Move the lines to order the lists. A line without a link is a group: the lists indented under it belong to it.\nTo add a list, take its line from **Unused lists**, or paste the link of its message (right-click the message → *Copy Message Link*).',
  'listoflists.modal.lists.label': 'The list of lists',
  'listoflists.modal.lists.placeholder': 'Move the lines of the lists here, from the field below',
  'listoflists.modal.unused.label': "Unused lists (this field isn't saved)",
  'listoflists.updated.line': '-# Updated {0}.',
  // La lista di liste nell'Activity (le immagini del sito): la home con le liste di liste sopra quelle di task, la
  // pagina in lettura con Edit, l'editor coi due pulsanti in fondo e il foglio delle non usate, il gruppo nuovo
  // senza liste e il dialogo di New list con la scelta del tipo
  'activity.home.lols': 'Lists of lists',
  'activity.home.tasklists': 'Task lists',
  'activity.lol.edit': 'Edit',
  'activity.lol.title': 'Title',
  'activity.lol.unused': 'Unused lists',
  'activity.lol.unused.open': 'Add a list',
  'activity.lol.search': 'Search by title or channel',
  'activity.lol.group.add': 'Add a group',
  'activity.lol.group.name': 'Group name',
  'activity.lol.group.empty': 'A group needs at least one list: drag one under its name, or remove the group.',
  'activity.lol.empty': '**There are no lists yet.** Add the first one from **Unused lists**.',
  'activity.lol.handle': 'Move {0}',
  'activity.lol.remove': 'Remove {0}',
  'activity.lol.add': 'Add {0}',
  'activity.create.kind': 'List type',
  'activity.create.kind.tasks': 'Task list',
  'activity.create.kind.lists': 'List of lists',
  'activity.create.confirm': 'Create',
  'activity.create.syntax': '-# Each line starting with `-` is a task. Add spaces before the `-` to create a subtask.',
  'tasklist.modal.create.txt.list.placeholder': '- first task\n- second task\n- third task',
});
