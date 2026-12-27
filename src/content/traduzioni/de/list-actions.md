---
title: "Listenaktionen"
description: "Bereinigen, Alle wieder öffnen, Klonen, Herunterladen, Versiegeln und Löschen — was jede Aktion mit der ganzen Liste macht und wo du sie findest."
fonte: 01f9198307dc
---

Diese Aktionen wirken auf die **ganze Liste**, nie auf eine einzelne Aufgabe. Zwei gibt es an beiden Orten, die anderen nur im Kanal.

|  | Aktion | Im Kanal | In der Activity |
| :---: | :--- | :---: | :---: |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | [**Bereinigen**](#clean) | ja | ja |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | [**Alle wieder öffnen**](#reopen-all) | ja | ja |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | [**Klonen**](#clone) | ja | — |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | [**Herunterladen**](#download) | ja | — |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | [**Versiegeln**](#seal) | ja, und in `/config lists` | nur über `/config lists` |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | [**Löschen**](#delete) | ja, und in `/config lists` | nur über `/config lists` |

<div class="howto" id="how-to-do-it"><div class="howto-t">So geht's</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/the-task-list/#row-1--acts-on-the-whole-list"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />Im Kanal</span><span class="howto-d">Die erste Reihe unter der Liste, und Mehr für Klonen, Herunterladen, Versiegeln und Löschen.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#the-first-row"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />In der Activity</span><span class="howto-d">Liste bereinigen und Alle wieder öffnen, oben in der Liste.</span></a></div></div>

## Bereinigen<img class="inline-ic" src="/icons/clean.png" alt="" />

<picture class="screen-steps" data-schermata="action-clean">
  <img alt="Die Liste mit zwei abgehakten Aufgaben, 1 Die Sprachkanäle buchen und 2.1 Die Anmeldungen sammeln. Der Zeiger steht auf Liste bereinigen, dem dritten Button unter der Liste. Dann das Fenster zur Bestätigung, Liste bereinigen: Soll ich die 2 erledigten Aufgaben aus Samstagsturnier entfernen?" />
</picture>

**Liste bereinigen** entfernt jede erledigte Aufgabe, Unteraufgaben eingeschlossen, und nummeriert die verbleibenden Aufgaben neu. Eine Gruppe, die nicht erledigt ist, bleibt bestehen, auch wenn einige ihrer Unteraufgaben verschwinden.

Zuerst sagt dir eine Bestätigung, wie viele Aufgaben verschwinden und was mit ihnen geht. Sie verschwinden **endgültig**, samt ihren Erinnerungen und Tags, falls sie welche haben.

## Alle wieder öffnen<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="action-reopen">
  <img alt="Alle Aufgaben der Liste sind abgehakt und der grüne Balken ist voll; Das Finale streamen hat außerdem eine Erinnerung. Der Zeiger steht auf Alle wieder öffnen, dem vierten Button unter der Liste. Dann die Frage, die nur du siehst: Die 6 erledigten Aufgaben von Samstagsturnier wieder öffnen? Darunter drei Buttons: Wieder öffnen; Neues Datum, das auch die Erinnerungen verschiebt; Abbrechen." />
</picture>

**Alle wieder öffnen** setzt jede erledigte Aufgabe zurück auf offen. Text, Besitzer, Tags und Erinnerungen bleiben, wie sie sind.

Zuerst bittet dich der Bot, zu wählen:

- **Wieder öffnen** — öffnet jetzt jede Aufgabe wieder.
- **Neues Datum** — öffnet wieder und verschiebt die Erinnerungen der Aufgaben, die du wieder öffnest. Die erste dieser Erinnerungen im Kalender wird auf das Datum verschoben, das du wählst, mindestens 5 Minuten ab jetzt. Die anderen behalten denselben Abstand zu ihr.

  Erinnerungen von Aufgaben, die noch offen sind, bleiben, wie sie sind. Diese Auswahl erscheint nur, wenn eine Aufgabe, die du wieder öffnest, eine Erinnerung hat.
- **Abbrechen** — lässt die Liste, wie sie ist.

## Klonen<img class="inline-ic" src="/icons/clone.png" alt="" />

<picture class="screen-steps" data-schermata="action-clone">
  <img alt="Der Zeiger auf Klonen, der ersten der Aktionen in dem Panel, das Mehr öffnet. Dann die Nachricht, die nur du siehst: Kopie der Liste Samstagsturnier: Wähle den Kanal, dann drücke den Button mit seinem Namen. Zwei kleine Zeilen erklären die Symbole: leeres Kästchen, Kopie ohne Haken; Kästchen mit Haken, Kopie mit den Haken; Glocke, Kopie mit den Erinnerungen, ab einem Datum deiner Wahl; leere Glocke, ohne. Darunter fragt das Menü In welchem Kanal möchtest du diese Liste neu erstellen? Dann drei Buttons: der zum Klonen, deaktiviert, bis du einen Kanal wählst; das Kästchen für die Haken, leer; die Glocke für die Erinnerungen, an. Der Klon beginnt also mit allen Aufgaben offen und behält die Erinnerungen." />
</picture>

**Klonen** kopiert die Liste als neue Liste in einen anderen Kanal. In einer Nachricht, die nur du sehen kannst, wählst du:

- den Kanal: Textkanäle und Sprachkanäle;
- ob der Klon die Haken behält;
- ob er die Erinnerungen behält.

Nur im Kanal.

## Herunterladen<img class="inline-ic" src="/icons/download.png" alt="" />

<picture class="screen-steps" data-schermata="action-download">
  <img alt="Der Zeiger auf Herunterladen, dem Button mit dem Pfeil nach unten unter den Aktionen. Dann die Nachricht, die nur du sehen kannst, mit der Datei Samstagsturnier.txt und einer Vorschau ihrer ersten Zeilen. Der Text darunter sagt, dass du die Liste mit /liste-erstellen wieder importieren kannst." />
</picture>

**Herunterladen** gibt dir eine `.txt`-Datei der Liste, geschrieben wie in [Eine Liste von Hand bearbeiten](/docs/writing-a-list/) erklärt, und **nur an dich** gesendet. Die Datei behält die Codes von Discord anstelle der Namen: siehe [Die Codes hinter den Namen](/docs/writing-a-list/#the-codes-behind-the-names).

Heb sie als Backup auf oder baue die Liste daraus mit `/liste-erstellen` wieder auf, auch auf einem anderen Server: siehe [Eine Liste überall wiederverwenden](/docs/tips/#reuse-a-list-anywhere).

Nur im Kanal.

## Versiegeln<img class="inline-ic" src="/icons/seal.png" alt="" />

<picture class="screen-steps" data-schermata="action-seal">
  <img alt="Der Zeiger auf Versiegeln, dem grünen Button unter den Aktionen. Dann die fertige Liste mit allen Aufgaben abgehakt, ohne Buttons und Menüs, unten mit der Kennzeichnung Versiegelte Liste." />
</picture>

**Versiegeln** bewahrt eine fertige Liste als Protokoll im Kanal auf, mit der Kennzeichnung *Versiegelte Liste*, ohne Buttons und Menüs. Ihre Erinnerungen hören auf, und sie gibt einen [Platz in deinem Tarif](/docs/premium/#how-the-three-places-work) frei. Was bleibt und was verschwindet: [Versiegeln](/docs/config-lists/#seal).

Das Versiegeln lässt sich nicht rückgängig machen, und der Bot bittet dich vorher um Bestätigung. Wenn du die Liste vielleicht wiederverwenden willst, lade sie vor dem Versiegeln herunter.

## Löschen<img class="inline-ic" src="/icons/delete.png" alt="" />

<picture class="screen-steps" data-schermata="action-delete">
  <img alt="Der Zeiger auf Löschen, dem roten Button, der letzten der Aktionen. Dann die kurze Quittung, die im Kanal an die Stelle der Liste tritt, mit dem Namen von Sam: ich habe die Liste Samstagsturnier gelöscht." />
</picture>

**Löschen** entfernt die Liste **endgültig**, mit ihren Aufgaben, Besitzern, Tags und Erinnerungen. Die Nachricht wird entfernt, und an ihrer Stelle erscheint im Kanal eine kurze Quittung.

Das Löschen lässt sich nicht rückgängig machen, und der Bot bittet dich vorher um Bestätigung.

<div class="callout"><div class="callout-t">Warum löschen, statt die Nachricht zu entfernen?</div>Wenn du die Nachricht von Hand löschst, bleiben die Daten der Liste erhalten, und ihre Erinnerungen kommen weiter an. <strong>Liste löschen</strong> nimmt die Erinnerungen mit. Wenn eine Nachricht schon weg ist, kannst du mit <a href="/docs/config-lists/"><code>/config lists</code></a> aufräumen oder die Liste zurückholen.</div>

## Grenzen und Sonderfälle

### Bereinigen und Alle wieder öffnen: Sonderfälle

- Im Kanal zeigt die Benachrichtigung im Kanal der Liste oder in ihrem Thread die entfernten Aufgaben, wenn die Konfiguration deines Servers das vorsieht: siehe [Benachrichtigungsmodus](/docs/configuration/#notification-mode). In der Activity landen sie in der Zusammenfassung am Ende der Sitzung.
- **Keine Aufgabe erledigt**: Es gibt nichts zu entfernen, und der Bot sagt es sofort.
- **Jede Aufgabe erledigt**: Bereinigen lehnt ab, denn eine Liste darf nicht leer sein. Nimm bei mindestens einer Aufgabe den Haken weg, oder entferne die ganze Liste mit [Löschen](#delete), im Kanal.
- Wenn keine Aufgabe erledigt ist, sagt der Bot, dass es nichts wieder zu öffnen gibt.
- Das Wiedereröffnen löst die **Webhooks für die Wiedereröffnung** der Aufgaben aus, die es wieder öffnet, und ignoriert die Besitzer: Wer die Liste bearbeiten darf, darf sie wieder öffnen.

### Klonen: Sonderfälle

- Ein Klon in einem Sprachkanal hat nur dann einen Verlauf, wenn dein Server einen Verlaufskanal gewählt hat: siehe [Sprachkanäle](/docs/known-limits/#voice-channels).
- Ein Klon bekommt neue Erinnerungen, deshalb kann eine wiederkehrende Erinnerung abgelehnt werden: siehe [Wiederkehrende Erinnerungen](/docs/reminders/#repeating-reminders-and-the-plan).
- Der Klon veröffentlicht seine eigene Benachrichtigung im neuen Kanal und kann die Besitzer seiner Aufgaben erwähnen: siehe [Wenn eine Liste erstellt wird](/docs/configuration/#when-a-list-is-created). Der Kanal der ursprünglichen Liste bekommt die übliche Benachrichtigung über den Klon, ohne Erwähnungen.
- Ein Klon ist eine neue Liste: Er braucht einen freien Platz und darf nicht mehr Aufgaben haben, als dein Tarif erlaubt. Siehe [Was Premium freischaltet](/docs/premium/).

### Herunterladen: die Größe

Eine Discord-Nachricht ist auf 2000 Zeichen begrenzt, deshalb veröffentlicht Herunterladen die Liste nie als Text: Es ist immer eine Datei.

### Versiegeln und Löschen: die Berechtigungen

- Im Kanal, über **Mehr**, braucht das Versiegeln die Berechtigung *Nachrichten verwalten* im Kanal. Über [`/config lists`](/docs/config-lists/) gelten die Berechtigungen von `/config`, und ein Admin kann auch eine Liste in der Activity versiegeln: Sie geht vorher zurück in den Kanal.
- Die Berechtigungen für Löschen sind dieselben wie bei [Versiegeln](#seal).
- Wenn du über `/config lists` eine Liste in der Activity löschst, verschwindet sie auch für die Leute, die gerade darin sind.
