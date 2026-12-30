---
title: "Die Activity"
seoTitle: "Eine To-do-Liste als Discord-Activity"
description: "Öffne eine Liste in einem Fenster innerhalb von Discord, in dem dein Team gemeinsam daran arbeitet und jede Änderung sofort sieht."
fonte: c9b52f59c44a
---

Die **Activity** öffnet eine Liste in einem Fenster innerhalb von Discord, am Desktop und auf dem Handy. Mehrere Personen arbeiten gleichzeitig daran, an derselben Aufgabe immer nur eine, und sehen jede Änderung live. Wenn die letzte Person geht, kommt die Liste mit einer Zusammenfassung der Änderungen in ihren Kanal zurück. Sie spricht deine Discord-Sprache, wenn TTM sie kann, sonst Englisch.

Diese Seite handelt vom Hinein- und Hinausgehen. Wie du in der Liste arbeitest, wenn du drin bist: [An einer Liste in der Activity arbeiten](/docs/activity-list/).

## Vier Wege hinein

- **Aus einer Liste in einem Kanal**: Drücke **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, den ersten Button unter der Liste. Diese Liste öffnet sich. Siehe [Eine Liste in der Activity öffnen](#open-a-list-in-the-activity).
- **Aus der Nachrichtenleiste**: Öffne in einem Textkanal den **App Launcher** von Discord, wähle Team Tasks Manager und dann **Start**. Siehe [Die Startseite des Kanals](#the-home-of-the-channel).
- **Aus einem Sprachanruf**: Drücke den Aktivitäten-Button des Anrufs und wähle Team Tasks Manager.
- **Von jemandem, der schon drin ist**: Drücke **Activity beitreten** unter der Liste, das **Beitreten** von Discord im Profil der Person oder die Einladung, die sie dir schickt. Siehe [Den anderen beitreten](#join-the-others).

Der App Launcher und der Sprachanruf öffnen die Startseite des Kanals mit allen seinen Listen: Dort wählst du eine aus oder erstellst eine neue.

## Eine Liste in der Activity öffnen

<picture class="screen-steps" data-schermata="activity-open">
  <img alt="Die Liste im Kanal, mit dem Zeiger auf Activity, dem ersten Button darunter. Dann das Fenster der Activity mit derselben Liste: ein Kästchen zum Antippen für jede Aufgabe und unter der Liste ihre Buttons und der Hinweis, die Activity mit Verlassen zu beenden." />
</picture>

Drücke **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, den ersten Button der [ersten Reihe](/docs/the-task-list/#row-1--acts-on-the-whole-list), in einem Textkanal oder im Chat eines Sprachkanals. Eine ältere Liste bekommt den Button, sobald sie sich zum ersten Mal ändert.

Ist die Activity in diesem Kanal schon offen, bringt **Activity** oder **Activity beitreten** das Fenster, das du offen hast, zur Liste. Eine Liste, in der du allein warst, geht in den Kanal zurück, wie mit **Startseite**.

## Den anderen beitreten

<picture class="screen-steps" data-schermata="activity-join">
  <img alt="Die Liste im Kanal, während sie in der Activity ist: Die letzte Zeile sagt An dieser Liste wird gerade in der Activity gearbeitet, und unter der Liste gibt es nur Activity beitreten, mit dem Zeiger darauf. Dann das Fenster der Activity mit derselben Liste." />
</picture>

Solange eine Liste in der Activity ist, behält ihre Nachricht einen einzigen Button, **Activity beitreten** <img class="inline-ic" src="/icons/activity.png" alt="" />, und die letzte Zeile sagt <img class="inline-ic" src="/icons/activity_blue.png" alt="" /> *An dieser Liste wird gerade in der Activity gearbeitet*. Auch das **Beitreten** von Discord im Profil einer Person, die drin ist, funktioniert. In der Zwischenzeit ändert nichts die Liste vom Kanal aus.

Um jemanden dazuzuholen, drücke **Einladen** <img class="inline-ic" src="/icons/invite.png" alt="" />, oben rechts auf der Startseite und in jeder Liste. Discord öffnet sein eigenes Fenster, in dem du Freunde oder einen Kanal wählst, an die die Einladung geht.

## Dein Status auf Discord

Während du in der Activity bist, zeigt dein Discord-Profil Team Tasks Manager mit *Plant Aufgaben mit dem Team*, in deiner Sprache. Es sagt nichts über die Liste, den Server oder den Kanal.

Discord fragt dich vorher, in dem Fenster, in dem du TTM mitteilst, wer du bist. Lehnst du ab, bietet dir die Activity eine zweite Anfrage an, die nur deine Identität bestätigt: Stimmst du zu, öffnet sie sich ohne diese Zeile.

## Die Startseite des Kanals

<picture class="screen-steps" data-schermata="activity-home">
  <img alt="Die Liste in der Activity, mit dem Zeiger auf Startseite, oben links. Dann die Startseite des Kanals mit dem Titel #scrims, oben rechts News, Einladen und das Zahnrad, unter dem Titel Neue Liste. Unter Jetzt in der Activity steht Samstagsturnier mit 0/6, unter Im Kanal Monatsliga mit 3/8 und Preise und Sponsoren mit abgehaktem Kästchen und 5/5." />
</picture>

Wenn du vom **App Launcher** oder aus einem **Sprachanruf** startest (siehe [Vier Wege hinein](#four-ways-in)), öffnet TTM die Startseite des Kanals mit dem Namen des Kanals als Titel. Threads, Forenbeiträge, Ankündigungskanäle und Stages bleiben außen vor. Die Startseite hat drei Teile:

- **Neue Liste**, unter dem Titel: eine Aufgabenliste oder eine [Liste von Listen](/docs/activity-lists-of-lists/#create-one-from-the-home). Eine Aufgabenliste ist ein Titel und die Aufgaben, so geschrieben wie in [Erstelle deine erste Liste](/docs/getting-started/#2-create-your-first-list), hier erstellt und gleich in der Activity.

  Die Zusammenfassung, die mit ihr in den Kanal zurückkommt, beginnt mit ihrer Erstellung und kann die Besitzer ihrer Aufgaben erwähnen: siehe [Wenn eine Liste erstellt wird](/docs/configuration/#when-a-list-is-created). Dateien importierst du mit `/liste-erstellen` im Kanal.
- **Jetzt in der Activity**: die schon geöffneten Listen und wer sie bearbeitet. Tippe auf eine, um beizutreten.
- **Im Kanal**: die Listen, die neueste zuerst. Hat der Kanal Listen von Listen, teilt sich dieser Teil in zwei: zuerst **Listen von Listen**, nach Titel, dann **Aufgabenlisten**. Jede Zeile zeigt, wie viel erledigt ist, mit dem Symbol am Anfang und den erledigten Aufgaben am Ende. Tippe auf eine Liste, um sie zu lesen, dann auf **In die Activity bringen**. Eine Liste von Listen öffnet sich schreibgeschützt, mit **Bearbeiten** zum Anordnen: siehe [Liste von Listen in der Activity](/docs/activity-lists-of-lists/).

Der Button **Startseite** <img class="inline-ic" src="/icons/home.png" alt="" /> oben links in jeder Liste bringt dich dorthin zurück.

Oben rechts, hier und in jeder Liste, öffnet **News** <img class="inline-ic" src="/icons/news.png" alt="" /> die letzte Neuigkeit von TTM. Solange du sie nicht gelesen hast, zieht ein goldenes Licht über das Symbol. Ist auf dem Gerät «Bewegung reduzieren» aktiv, steht das Licht still. Unter der Neuigkeit öffnet **Discord-Server** unseren Support-Server.

## Zurück in den Kanal

<picture class="screen-steps" data-schermata="activity-exit">
  <img alt="Die Liste in der Activity, mit dem Zeiger auf Verlassen, dem letzten Button der ersten Reihe. Dann das Fenster Activity verlassen: Noch eine Person arbeitet mit dir an der Liste. Du kannst allein gehen, während die anderen weitermachen, oder die Liste für alle in den Kanal zurückbringen. Darunter, was im Kanal bleibt: Klonen, Herunterladen, Versiegeln, Löschen und der Import aus einer Datei. Unten Für alle in den Kanal zurückbringen und, in Blau, Ohne die anderen gehen." />
</picture>

**Verlassen** bringt die Liste zurück, wenn du allein bist. Mit anderen entscheidest du:

- **Ohne die anderen gehen**: Die anderen machen weiter;
- **Für alle in den Kanal zurückbringen**: Die Activity schließt sich für alle.

Die Liste geht auch 30 Sekunden nach dem Weggang der letzten Person zurück, auch wenn jemand das Fenster schließt oder das Handy sperrt. **Verlassen** und **Startseite** tun es sofort.

Danach folgt eine **Zusammenfassung**, eine Zeile pro Änderung mit der Person, die sie gemacht hat: im Kanal so, wie es dein [Benachrichtigungsmodus](/docs/configuration/#notification-mode) sagt, und vollständig im Thread des [Verlaufs](/docs/configuration/#history-tracking). Sie nutzt die Sprache der Person, die die Liste in die Activity gebracht hat.

## Was im Kanal bleibt

**Klonen**, **Herunterladen**, **Versiegeln**, **Löschen** und der Import aus einer Datei: siehe [Listenaktionen](/docs/list-actions/).

Ein Admin kann eine Liste in der Activity trotzdem über [`/config lists`](/docs/config-lists/) **löschen**, **versiegeln** oder **regenerieren**. Löschen entfernt sie auch für die Personen, die drin sind; Versiegeln bringt sie vorher in den Kanal zurück.

## Deine Einstellungen

<picture class="screen-steps" data-schermata="activity-settings">
  <img alt="Die Liste in der Activity, mit dem Zeiger auf dem Zahnrad, oben rechts. Dann das Fenster Einstellungen. Unter Für dich, überall steht Zeitzone auf der Zeitzone von Rom, UTC+1, mit Von dir gewählt: Sie gilt auch im Kanal und auf jedem Server, daneben Meine Zeitzone entfernen. Unter Auf diesem Gerät stehen Textgröße und Design auf Wie Discord, Zeilen mit Abstand ist aus, ebenso Auf diesem Gerät merken, mit dem Grund, warum TTM danach fragt, dann Nur für dich, auf diesem Gerät. Unten Schließen." />
</picture>

Das Zahnrad oben rechts hat zwei Gruppen. Unter **Für dich, überall** ist **Zeitzone** deine Zeitzone, dieselbe wie bei [/my timezone](/docs/my-timezone/): TTM schlägt sie dir im Kanal und auch auf jedem Server vor, und **Meine Zeitzone entfernen** vergisst sie.

Unter **Auf diesem Gerät** gelten **Textgröße**, **Design** und **Zeilen mit Abstand**, mehr Platz zum Tippen auf dem Handy, nur für dich und auf diesem Gerät.

**Auf diesem Gerät merken** ist aus, bis du es einschaltest. Bei jedem Öffnen fordert die Activity bei Discord die Autorisierung an, die deine Identität bestätigt. Wenn du diese Option aktivierst, wird die Autorisierung höchstens 7 Tage lang auf deinem Gerät gespeichert und die Activity öffnet sich schneller: am Handy in etwa 1 Sekunde statt 5. Die Activity fragt dich einmal, unten auf der Startseite oder unter der Liste. Du kannst die Option hier jederzeit deaktivieren: Die gespeicherte Autorisierung wird dann sofort gelöscht.

## Grenzen und Sonderfälle

### Wenn sich die Liste nicht öffnet

Verbindet sich das Fenster nicht innerhalb von 30 Sekunden, warnt dich TTM, und die Liste bleibt im Kanal.

Der Button folgt den Regeln der restlichen Liste, etwa den [synchronisierten Berechtigungen](/docs/configuration/#sync-permissions) in `/config app`. TTM lehnt auch ab, in einer Nachricht, die nur du siehst:

- ohne die Discord-Berechtigung *Aktivitäten nutzen* im Kanal, die ein Admin in den *Berechtigungen* des Kanals gewährt;
- wo TTM die Berechtigung *Kanal anzeigen* oder *Nachrichtenverlauf anzeigen* fehlt: Die Nachricht sagt, welche es ist und wie man sie hinzufügt;
- solange die Datenbank nicht antwortet;
- wo Discord die Activity in deiner Region nicht anbietet: Die Liste funktioniert weiter im Kanal;
- wenn dein Tarif keinen freien Platz hat: siehe [So funktionieren die drei Plätze](/docs/premium/#how-the-three-places-work).

### In einem Sprachkanal

Im Chat eines Sprachkanals verbindet dich **Activity** auch mit dem Anruf, denn dort öffnet Discord die Activity. Wenn du die Activity verlässt, bleibst du im Anruf, bis du die Verbindung trennst.

### Andere einladen

Dafür braucht es die Discord-Berechtigung *Einladung erstellen* im Kanal: Fehlt sie, sagt dir TTM das am Button und wie ein Admin sie gewährt.

### Welche Listen die Startseite zeigt

Die Startseite zeigt nur die Listen dieses Kanals, nie die anderer Kanäle: Siehe [Bekannte Grenzen](/docs/known-limits/#the-activity).

### Wenn die Datenbank nicht antwortet

Keine Liste kommt in die Activity, und die Startseite blendet **Neue Liste** aus. Eine Liste, die schon drin ist, wird schreibgeschützt, bis die Datenbank wieder da ist, und ein Streifen bietet an, sie in den Kanal zurückzubringen.

## Wie es weitergeht

- [An einer Liste in der Activity arbeiten](/docs/activity-list/): die Kästchen, das Panel einer Aufgabe und wer was bearbeitet.
- [Liste von Listen in der Activity](/docs/activity-lists-of-lists/): eine Liste von Listen anordnen, indem du ihre Zeilen ziehst.
- [Die Liste im Kanal](/docs/the-task-list/): jeder Button unter der Liste, im Kanal.
- [Was Premium freischaltet](/docs/premium/): die Plätze in deinem Tarif und was der bezahlte Tarif dazugibt.
- [FAQ](/docs/troubleshooting/#in-the-activity): schnelle Antworten auf die häufigsten Probleme.
