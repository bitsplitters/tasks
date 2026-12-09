// Die Texte der Demo auf Deutsch: die gleichen Schlüssel wie src/i18n/testi/en/demo.ts.
export const fonte = '076360bfccf0';

export const testi = {
  // Was die Buttons tun, in den Tooltips: die erste Zeile des Kanals
  'tooltip.activity': 'Öffne die Liste in einem Fenster innerhalb von Discord und arbeite gemeinsam daran.',
  'tooltip.bulk': 'Bearbeite den Titel und alle Aufgaben auf einmal.',
  'tooltip.clean': 'Entferne die erledigten Aufgaben.',
  'tooltip.reopen': 'Setze jede erledigte Aufgabe wieder auf „zu tun“.',
  'tooltip.more': 'Die letzte Neuigkeit und die Anleitung zu jedem Button, dann klone, lade herunter, versiegle oder lösche die Liste.',
  // Die zweite Zeile und das Panel der Activity
  'tooltip.nudge': 'Erinnere den Besitzer an seine Aufgabe: Eine Nachricht im Kanal erwähnt ihn, die Liste bleibt unverändert.',
  'tooltip.content': 'Bearbeite oder lösche eine Aufgabe.',
  'tooltip.owner': 'Gib einer Aufgabe ihren Besitzer: eine Person, eine Rolle oder mehrere Personen.',
  'tooltip.tag': 'Wähle, wer Bescheid bekommt, wenn die Aufgabe erledigt ist.',
  'tooltip.reminder': 'Lege fest, wann der Besitzer erinnert wird.',
  'tooltip.webhook': 'Sag deinen anderen Systemen Bescheid, wenn die Aufgabe abgehakt oder wieder geöffnet wird.',
  'tooltip.colori': 'Blau bearbeitet, Rot löscht.',
  // Die Activity
  'tooltip.guide': 'Was jeder Button tut.',
  'tooltip.exit': 'Verlasse die Activity. Wer als Letzter geht, schickt die Liste mit einer Zusammenfassung zurück in den Kanal.',
  'tooltip.home': 'Sieh die anderen Listen dieses Kanals.',
  'tooltip.invite': 'Hol jemanden in die Activity: Discord öffnet sein Fenster, um auszuwählen.',
  'tooltip.people.nome': 'Wer ist da',
  'tooltip.people': 'Wer gerade an der Liste arbeitet.',
  'tooltip.settings': 'Dein Design und deine Textgröße, nur für dich.',
  'tooltip.news': 'Die letzte Neuigkeit von TTM. Der Komet kreist, bis du sie liest.',

  // Der Discord-Client in dieser Sprache
  'discord.annulla': 'Abbrechen',
  'discord.invia': 'Senden',
  'discord.chiudi': 'Schließen',
  'discord.obbligatorio': 'Dieses Feld ist erforderlich.',
  'discord.almeno': 'Muss mindestens {n} Zeichen lang sein.',
  'discord.togli': '{nome} entfernen',
  'discord.nessuno': 'Keine Ergebnisse gefunden',
  'discord.soloTu': 'Nur du kannst das sehen',
  'discord.dismiss': 'Nachricht ausblenden',
  'discord.scrivi': 'Nachricht an #{nome}',
  'discord.app': 'Apps',
  // From a message: il messaggio di Mia che diventa un task
  'messaggio.aggiungi': 'Nicht vergessen: Pizza fürs Finale bestellen',

  'avviso': 'Nur zur Veranschaulichung: Diese Demo bildet die Funktionsweise von TTM nicht vollständig nach.',

  // La voce News del pannello More: il titolo e la prima frase di una news d'esempio, sul Trillo (2.8.0)
  'news.titolo': '2.8.0 — Mit einem Klick anstupsen',
  'news.frase': '🤔 Eine Aufgabe wartete auf jemanden, und zum Erinnern musstest du im Chat schreiben und auf die Liste zeigen…',
  'news.corpo': '> 🤔 **Eine Aufgabe wartete auf jemanden, und zum Erinnern musstest du im Chat schreiben und auf die Liste zeigen.**\n\nJetzt reicht ein Klick.\n\n### 📳 Anstupser\nDrück im Kanal unter einer Liste **Anstupser**, bis er blau ist, und wähle eine Aufgabe mit Besitzer. In der Activity drückst du **Anstupser** im Feld einer Aufgabe mit Besitzer. TTM erwähnt den Besitzer im Kanal, mit der Aufgabe.\nEin Anstupser alle 30 Minuten für dieselbe Person in einer Liste, und das Aufräumen der Benachrichtigungen lässt ihn stehen, bis die Aufgabe erledigt ist.\n👉 **Schick jetzt einen:** Gib einer Aufgabe einen Besitzer und drück **Anstupser**.\n\n### ✏️ Inhalt\n**Im Kanal** macht er Platz für den **Anstupser**: Seit die **Sammelbearbeitung** Namen, Daten, Links und Emojis lesbar zeigt, war das Ändern einzelner Aufgaben im Kanal fast überflüssig. Wir haben den Platz lieber dem **Anstupser** gegeben, der unserer Meinung nach eine Lücke füllt: Um im Kanal eine Aufgabe zu ändern oder zu löschen, nimm **Sammelbearbeitung**.\n**In der Activity** bleibt er: Das Aufgabenfeld hat **Inhalt** neben **Anstupser**.\n\n### 🔗 Kürzere Formen\nIn der **Sammelbearbeitung** stehen Links als `[Text](🔗1)` und Server-Emojis als `:name:`; beim Speichern kommen sie vollständig zurück.\n\n### 📰 Die News\n**Mehr** beginnt mit **Infos**: die letzte Neuigkeit mit ihrem Knopf **News**, dann die **Anleitung**; danach kommen die **Aktionen**. Die Startseite von `/help` zeigt die Neuigkeit auch.\nErscheint eine Neuigkeit, leuchtet **Mehr** unter den Listen, bis jemand sie öffnet, und **News** bleibt animiert, bis du sie liest. In der Activity hat die Neuigkeit ihren eigenen Knopf **News** oben rechts, der leuchtet, bis du sie liest.\nLieber ein ruhiges **Mehr**? Schalte **Hinweis auf Neuigkeiten** in `/config app` aus.\n\n-# Hat **Mehr** oder **News** geleuchtet und dich hergebracht? Das ist das neue Signal: Dies ist die erste Neuigkeit, die es nutzt.',
  // L'Activity, il Trillo partito dal pannello del task
  'nudgeSent': 'Anstupser gesendet',

  // Die Liste der Demo und der Videos, mit den Namen des Servers
  'lista.titolo': 'Roster und Scrims — Woche 12',
  'lista.task.1': 'Das Fünfer-Roster für die Scrims am Samstag bestätigen',
  'lista.task.2': 'Scrims gegen Nova Collective festmachen',
  'lista.task.2.1': 'Die drei Teamfights für das Review clippen',
  'lista.task.3': 'VOD-Review: Mid-Rotationen, Game 3',
  'lista.task.4': 'Die Match-Day-Grafik veröffentlichen',
  'lista.webhook.risultati': 'Scrim-Ergebnisse',
  'lista.webhook.staff': 'Staff-Hinweise',
  'lista.ruolo': 'Coaches',
};
