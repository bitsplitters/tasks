---
layout: ../../../layouts/Articolo.astro
title: "Discord-To-do-Listen-Bots im Vergleich"
seoTitle: "Beste Discord-To-do-Listen-Bots im Vergleich (2026)"
description: "Ein ehrlicher Vergleich von Discord-Bots für To-do-Listen und Aufgaben: Team Tasks Manager, Todo Bot, To-Do List Bot, Task Manager und Apollo, mit Quellen."
updated: "Vom Team, das Team Tasks Manager entwickelt. Zuletzt geprüft: 15. Dezember 2026."
fonte: c1cf76ed2479
---

Wir entwickeln Team Tasks Manager (TTM), also sind wir nicht neutral. Wir haben diese Seite trotzdem so geschrieben, dass sie nützt: Sie nennt, wo andere Bots die bessere Wahl sind, und jede Aussage über einen anderen Bot hat eine öffentliche Quelle und ein Datum.

## Die kurze Antwort

Für eine gemeinsame Checkliste, die in einem Kanal lebt, mit Besitzern, Erinnerungen und einem Live-Fenster innerhalb von Discord (einer Activity), ist TTM gemacht. Für eine schnelle Liste mit möglichst wenig Einrichtung reicht Todo Bot oder To-Do List Bot. Für ein vollständiges Projektboard in Discord lohnt sich ein Blick auf Task Manager. Für Termine mit Anmeldung nimm Apollo: Das ist ein Kalender-Bot, kein Aufgaben-Bot.

## Vergleichstabelle

So liest du die Tabelle:

- **Ja:** Die öffentlichen Seiten des Bots sagen es selbst.
- **Nicht angegeben:** Seine Seiten erwähnen es nicht, was kein Beweis ist, dass es fehlt.
- **Nicht geprüft:** Wir haben es nicht nachgesehen.

| Funktion | TTM | Todo Bot | To-Do List Bot | Task Manager | Apollo |
|---|---|---|---|---|---|
| Gemeinsame Aufgabenliste in einem Kanal | Ja | Ja | Ja | Ja, als Board | Nicht angegeben |
| Persönliche Liste | Nein | Teilweise: funktioniert in DMs | Ja | Nicht angegeben | Nicht angegeben |
| Aufgabe einer Person oder Rolle zuweisen | Ja | Ja | Ja | Ja, an Mitglieder | Nicht angegeben |
| Mehrere Besitzer bei einer Aufgabe | Ja, mit Premium | Ja (Teams) | Nicht angegeben | Nicht angegeben | Nicht angegeben |
| Unteraufgaben und Aufgabengruppen | Ja | Nicht angegeben | Nicht angegeben | Projekte und Meilensteine | Nicht angegeben |
| Erinnerungen an eine Aufgabe | Ja, per Direktnachricht | Nicht angegeben | Nicht angegeben | Ja, für Fristen | Ja, für Termine |
| Wiederkehrende Erinnerungen | Premium | Nicht angegeben | Nicht angegeben | Wiederkehrende Aufgaben | Ja, für Termine |
| Fenster innerhalb von Discord (Activity) | Ja | Nein | Nein | Nein | Nicht geprüft |
| Kalender, Anmeldungen, RSVP | Nein | Nicht angegeben | Nicht angegeben | Nicht angegeben | Ja |
| Kanban-Spalten | Nein | Nicht angegeben | Nicht angegeben | Ja, auch auf einem Web-Board | Nicht angegeben |
| Webhook bei Änderung einer Aufgabe | Premium | Nicht angegeben | Nicht angegeben | Nicht angegeben | Nicht angegeben |
| Sprachen der Oberfläche | 7 | Englisch | Mehrere | 20+ | Nicht angegeben |
| Liest Nachrichtentext oder Mitgliederliste | Nein | Nein | Mitgliederliste | Mitgliederliste | Nicht geprüft |

Woher die Daten stammen:

- **TTM:** unsere Dokumentation.
- **Die anderen Bots:** ihre eigenen Seiten, gelesen am 15. Dezember 2026 ([todo-bot.com](https://www.todo-bot.com/), die Seite von To-Do List Bot auf [app.xernerx.com](https://app.xernerx.com/bots/todo), die Seite von Task Manager auf [top.gg](https://top.gg/bot/602460094940184587), [apollo.fyi](https://apollo.fyi/)).
- **Activity und Mitgliederliste:** die Flags, die jede App Discord meldet, wie [discord.watch](https://discord.watch/) sie am 18. November 2026 zeigte.
- **Sprache von Todo Bot und sein Limit von 13 Aufgaben:** unsere Notizen vom 17. November 2026, nicht neu gelesen.

Die Limits von TTM je nach Tarif stehen auf den Seiten [Premium](/premium/) und [Bekannte Grenzen](/docs/known-limits/).

## Einfachheit der Bedienung

Apollo fehlt hier: Es plant Termine und hat keine Aufgabenlisten.

| | TTM | Todo Bot | To-Do List Bot | Task Manager |
|---|---|---|---|---|
| Befehle, um eine Liste zu erstellen und zu nutzen | Einer: `/liste-erstellen` | Einer: `/list` | `/list` und `/item`, mit 12 Unterbefehlen | `/task`, mit 23 Unterbefehlen |
| Eine Aufgabe abhaken | Du wählst sie im Menü unter der Liste | Ein Klick auf die Liste | `/item status` | `/task status` |
| Aufgaben zu einer Liste hinzufügen | **Sammelbearbeitung**: ein Formular mit einer Zeile pro Aufgabe; oder **Zu einer Liste hinzufügen** bei einer Nachricht | **Add new item** auf der Liste | `/item add`, oder **Add to List** bei einer Nachricht | `/task create` |
| Befehlsnamen in deiner Sprache | Ja: `/liste-erstellen` in sechs Sprachen | Nicht angegeben | Nicht angegeben; die Antworten folgen deiner Sprache | Nicht angegeben; der Bot spricht 20+ Sprachen |

TTM und Todo Bot funktionieren gleich: Ein Befehl erstellt die Liste, dann klickt das Team auf die Liste selbst. To-Do List Bot und Task Manager arbeiten mit Befehlen: Es gibt mehr zu lernen, und alles lässt sich tippen. Task Manager zeigt die Aufgaben außerdem auf einem Web-Board, außerhalb von Discord.

Woher die Daten stammen:

- **Befehle:** die fünf meistgenutzten, die die Seite jeder App im App-Verzeichnis von Discord zeigt ([TTM](https://discord.com/discovery/applications/1531611457152618516), [Todo Bot](https://discord.com/discovery/applications/1344124592616247409), [To-Do List Bot](https://discord.com/discovery/applications/782105629572464652), [Task Manager](https://discord.com/discovery/applications/602460094940184587)), gelesen am 15. Dezember 2026.
- **Wie eine Aufgabe abgehakt oder hinzugefügt wird:** [todo-bot.com](https://www.todo-bot.com/), [app.xernerx.com](https://app.xernerx.com/bots/todo) und die Seite von Task Manager auf [top.gg](https://top.gg/bot/602460094940184587), am selben Tag gelesen.
- **TTM:** [Die Liste im Kanal](/docs/the-task-list/) und [Befehlsreferenz](/docs/commands/#command-names-in-your-language).

## Wähle TTM, wenn …

- die Liste in einem Kanal stehen soll, wo alle sie sehen, und sich aktualisiert, sobald jemand ein Kästchen abhakt;
- das Team nach `/liste-erstellen` mit Klicks arbeitet und keine Befehle lernen muss;
- Aufgaben einen Besitzer brauchen, und der Besitzer zu einer festgelegten Zeit eine Erinnerung bekommen soll, mit Erledigt und Verschieben in der Nachricht;
- du die Liste in einem Fenster innerhalb von Discord öffnen und live mit deinem Team daran arbeiten willst (die Activity);
- du Aufgaben mit Unteraufgaben willst, Klone einer Liste in mehreren Kanälen oder eine in eine Datei exportierte Liste;
- du einen Bot ohne privilegierte Intents bevorzugst: TTM liest weder Chatnachrichten noch die Mitgliederliste;
- dein Team nicht zuerst Englisch spricht: Der Bot und die Activity gibt es in sieben Sprachen.

TTM ist nicht die beste Wahl, wenn du eine persönliche Liste in deinen DMs willst, einen Terminkalender oder ein Kanban-Board. Eine Liste fasst höchstens 50 Aufgaben, Unteraufgaben eingeschlossen, und 4000 Zeichen ([Bekannte Grenzen](/docs/known-limits/)), sehr große Backlogs gehören also woandershin.

## Wähle Todo Bot, wenn …

- du den einfachsten Start willst: ein Befehl, `/list`;
- du eine ganze Liste oder einzelne Einträge Nutzern, Rollen oder Teams zuweisen und sehen willst, wer was erledigt hat;
- du ihn auch in Direktnachrichten nutzen willst.

Todo Bot kann weniger: Seine Seite erwähnt keine Erinnerungen, und unsere Notizen vom November 2026 fanden ein Limit von 13 Aufgaben pro Liste und eine Sprache.

## Wähle To-Do List Bot, wenn …

- du sowohl eine persönliche Liste willst, die dir über Server hinweg folgt, als auch Listen für den Server;
- du Einträge Personen zuweisen musst, in einem Bot, der sich deiner Sprache oder der deines Servers anpasst.

Seine öffentliche Seite führt Umsortieren und Prioritäten als „demnächst“ auf und erwähnt weder Erinnerungen noch Fälligkeitsdaten.

## Wähle Task Manager, wenn …

- du ein Projektboard in Discord brauchst: Spalten, Fristen mit Erinnerungen, wiederkehrende Aufgaben, Kommentare und Dateien, Projekte und Meilensteine;
- du deine Aufgaben auch auf einem Web-Kanban-Board haben willst, außerhalb von Discord;
- das Team mit einem größeren Befehlssatz zurechtkommt.

Das ist mehr, als TTM für Projektarbeit bietet.

## Wähle Apollo, wenn …

- du Termine planst: Anmeldungen, Wartelisten, wiederkehrende Termine, Terminerinnerungen, Synchronisierung mit Google Kalender.

Die Seite von Apollo erwähnt keine Aufgabenlisten.

## Auch einen Blick wert

KanbanCord bringt Kanban-Boards nach Discord, für Teams, die in Spalten denken statt in Checklisten. Es ist Open Source.

## So haben wir verglichen

- Wir haben am 15. Dezember 2026 die öffentliche Seite, die Dokumentation oder den Verzeichniseintrag jedes Bots gelesen, ohne Login und ohne private Daten. Wo eine Seite zu einer Funktion nichts sagt, steht in der Tabelle „Nicht angegeben“, nicht „Nein“.
- Fakten, die wir nicht neu gelesen haben, sind markiert, mit dem Datum unserer früheren Notizen.
- Wir haben Bots gewählt, denen man begegnet, wenn man in Discord nach To-do-Listen- und Aufgaben-Bots sucht, dazu einen Kalender-Bot, um zu zeigen, wo ein Aufgaben-Bot aufhört.
- Serverzahlen lassen wir weg: Verzeichnisse zeigen Installationen, nicht Nutzung.
- Wir aktualisieren diese Seite, wenn sich ein Bot ändert, und nehmen sie vom Netz, wenn sie veraltet. Einen Fehler entdeckt? [Sag es uns](/docs/community/), wir korrigieren ihn.

Neu bei Listen in Discord? Beginne mit [To-do-Liste in Discord erstellen](/guides/to-do-list-in-discord/). Du willst TTM ausprobieren? [Füge es deinem Server hinzu](/invite) oder lies [Loslegen](/docs/getting-started/).
