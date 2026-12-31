---
title: "Versionshinweise"
description: "Was es Neues in Team Tasks Manager gibt, das Neueste zuerst."
fonte: 4b355d7998bb
---

Jede Änderung, die du in Discord siehst, steht hier, das Neueste zuerst. Jeder Eintrag verlinkt auf die Seite, die ihn erklärt.

## 2.13.3 — Nachrichten, die sagen, was nicht stimmt

Released 2026-12-31

- **[Eine zu lange Aufgabe hat ihre eigene Nachricht](/docs/writing-a-list/#title-and-list-size)** — eine Aufgabe darf bis zu 1000 Zeichen haben, Tags eingeschlossen. Ist eine länger, sagt dir TTM jetzt, welche es ist, wie lang sie ist und wie sie beginnt. Vorher hieß es, die ganze Liste sei zu lang.
- **[Erledigt und Verschieben, wenn die Liste nicht mehr im Kanal ist](/docs/reminders/#done-and-snooze-the-exceptions)** — hat jemand die Nachricht der Liste gelöscht, sagt es dir jetzt die Erinnerung in deinen Direktnachrichten und erklärt, wie die Liste zurückkommt. Vorher sahst du nur einen internen Fehler.
- **[Die Activity, wo TTM den Kanal nicht lesen kann](/docs/activity/#when-the-list-doesnt-open)** — fehlt TTM *Kanal anzeigen* oder *Nachrichtenverlauf anzeigen*, sagt dir **Activity** jetzt, welche Berechtigung du hinzufügen musst und wie. Vorher öffnete sich die Activity und blieb bei einem internen Fehler stehen.
- **[Die Activity erklärt, warum sie deine Autorisierung benötigt](/docs/activity/#your-status-on-discord)** — lehnst du die Anfrage von Discord ab, sagt dir jetzt eine eigene Seite, wozu die Autorisierung dient und was du mit TTM teilst. Von dort aus kannst du eine zweite Anfrage annehmen, die nur deine Identität bestätigt. Vorher fragte Discord sofort noch einmal, und ein zweites Nein endete in einem allgemeinen Fehler.
- **[Berechtigungen heißen so, wie du sie in Discord liest](/docs/core-concepts/#the-permissions-ttm-asks-for)** — auf Deutsch, Französisch, Spanisch und Portugiesisch hatten einige Berechtigungen in den Nachrichten von TTM einen anderen Namen: In den Einstellungen von Discord waren sie schwer zu finden.

## 2.13.2 — Eine Liste von Listen öffnet sich zum Lesen

Released 2026-12-30

- **[Eine Liste von Listen in der Activity zu öffnen belegt sie nicht](/docs/activity-lists-of-lists/#who-is-editing)** — **Activity**, unter einer Liste von Listen im Kanal, öffnet sie jetzt schreibgeschützt, mit **Bearbeiten** darunter. Vorher ging es direkt in den Editor: Während du nur gelesen hast, konnte niemand sonst sie bearbeiten.
- **[TTM nennt den Kanal, den es nicht sieht](/docs/troubleshooting/#the-bot-says-a-permission-is-missing)** — fehlt ihm *Kanal anzeigen*, zum Beispiel in dem Kanal, in den du eine Liste klonen willst, nennt seine Nachricht jetzt diesen Kanal. Vorher hieß er dort *#hidden*.

## 2.13.1 — Die Activity fragt, bevor sie sich an dich erinnert

Released 2026-12-29

- **[Auf diesem Gerät merken](/docs/activity/#your-settings)** — der Zugang, den Discord TTM gibt, bleibt nur auf deinem Gerät, wenn du das einschaltest. Damit öffnet sich die Activity schneller: am Handy in etwa 1 Sekunde statt 5. Die Activity fragt dich einmal, und in ihren Einstellungen kannst du es dir anders überlegen. Vorher blieb der Zugang 7 Tage lang, ohne zu fragen.
- **[Eine ausgeblendete Liste kommt mit einem Button zurück](/docs/troubleshooting/#the-list-is-gone-and-only-its-buttons-are-left)** — das **×**, das Discord an der Nachricht anzeigt, blendet den Inhalt der Liste für alle aus, und nur ihre Buttons bleiben. Jetzt sagt dir TTM bei jedem Button, den du drückst, was passiert ist. Wenn du *Nachrichten verwalten* im Kanal hast, bekommst du auch **Regenerieren**: Damit veröffentlicht TTM die Liste wieder am Ende des Kanals. Vorher sagte dir nichts, wie du die Liste zurückbekommst. Dasselbe gilt für Listen von Listen.

## 2.13.0 — Im Kanal wird die Liste nicht mehr gesperrt

Released 2026-12-28

- **[Die Liste bleibt an, während jemand sie bearbeitet](/docs/the-task-list/#when-two-people-edit-the-same-list)** — im Kanal sperren **Sammelbearbeitung**, eine Erinnerung und **Klonen** die Liste nicht mehr: Alle haken weiter Aufgaben ab und nutzen jeden Button. Wenn du die **Sammelbearbeitung** speicherst, bleiben die Haken, Besitzer, Tags, Erinnerungen und Webhooks, die sich in der Zwischenzeit geändert haben, zusammen mit deinem Text erhalten. Vorher ging die Liste für alle aus, bis jemand speicherte oder **Entsperren** drückte.
- **[Du entscheidest nur, wenn sich zwei Änderungen widersprechen](/docs/the-task-list/#in-the-channel)** — hat jemand eine Aufgabe geändert, die du auch geändert hast, oder Aufgaben hinzugefügt, entfernt oder umgeschrieben, sagt TTM, wer die Liste aktualisiert hat, und fragt: **Überschreiben**, **Neu laden** oder **Abbrechen**.
- **[Klonen öffnet sich in einer Nachricht nur für dich](/docs/the-task-list/#clone-options)** — der Kanal, die Haken und die Erinnerungen des Klons stehen in einer Nachricht, die nur du sehen kannst. Vorher nahmen sie für alle den Platz der Buttons der Liste ein. Die Nachricht zeigt, wie der Klon wird, und ändert sich mit jedem Klick.
- **[Eine Erinnerung folgt ihrer Aufgabe](/docs/the-task-list/#when-the-list-changes-while-you-edit-it)** — werden Aufgaben hinzugefügt oder entfernt, während du das Datum wählst, geht die Erinnerung trotzdem an die Aufgabe, die du gewählt hast.
- **[Die Activity wartet nicht auf den Kanal](/docs/the-task-list/#in-the-activity)** — du kannst eine Liste dorthin bringen, auch während jemand sie im Kanal bearbeitet. Dort ändert weiterhin immer nur eine Person eine Aufgabe, und die anderen sehen, wer es ist.
- **[Dasselbe für Listen von Listen](/docs/lists-of-lists/#editing-and-deleting)** — im Kanal können zwei Personen **Bearbeiten** gleichzeitig öffnen. Hat sich die Liste von Listen in der Zwischenzeit geändert, speichert TTM nicht, gibt dir deinen Text zurück und zeigt sie, wie sie jetzt ist.
- **[Mehr hat drei Bereiche](/docs/the-task-list/#whats-inside-more)** — **News**, **Anleitung** und **Aktionen**. **Entsperren** gibt es nicht mehr, weil nichts mehr zu entsperren ist.
- **[Gesperrt gebliebene Listen gehen wieder an](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — eine Liste, die eine frühere Version gesperrt gelassen hat, bekommt ihre Buttons zurück, sobald jemand **Mehr** öffnet, oder bei ihrer ersten Änderung.
- **[Auch Kästchen wie auf GitHub gelten](/docs/writing-a-list/#tasks-and-subtasks)** — `- [ ]` ist jetzt eine offene Aufgabe, wie `- []`. Vorher blieben die eckigen Klammern im Text der Aufgabe.

## 2.12.1 — Erinnerungen, Anstupser und Aufgaben aus einer Nachricht, korrigiert

Released 2026-12-26

- **[Eine Erinnerung überschreibt keine fremde Änderung](/docs/channel-tasks/#reminder)** — wird die Aufgabe erledigt, während du das Datum wählst, oder setzt, ändert oder entfernt jemand ihre Erinnerung, dann wird deine nicht gespeichert und TTM sagt dir, was sich geändert hat. Vorher ersetzte deine die andere, oder sie blieb an einer erledigten Aufgabe, wo sie nie klingelt.
- **[Der Anstupser zeigt, wie eine Aufgabe einen Besitzer bekommt](/docs/channel-tasks/#nudge-rules)** — gibt es in der Liste keine Aufgabe zum Anstupsen, nennt dir die Nachricht von TTM die Schritte, mit dem Button, den du anklickst.
- **[Anstupser in der Activity, wenn niemand benachrichtigt wird](/docs/channel-tasks/#nudge-rules)** — ist der Besitzer eine Rolle, die in diesem Kanal niemand erwähnen kann, sagt das Panel jetzt, dass niemand benachrichtigt wurde und wie du das behebst. Vorher stand dort nur *Anstupser gesendet*.
- **[Zu einer Liste hinzufügen, ohne die Zeichen von Überschriften und Zitaten](/docs/from-a-message/#add-to-a-list)** — das `#` einer Überschrift, das `>` eines Zitats und das `-#` von kleinem Text landen nicht mehr in der Aufgabe. **Neue Liste aus Nachricht** lässt jetzt auch das letzte weg.

## 2.11.0 — TTM spricht jetzt Japanisch

Released 2026-12-21

- **[Japanisch](/docs/commands/#command-names-in-your-language)** — ist dein Discord auf Japanisch, dann auch TTM: Befehle, Buttons, Nachrichten und die Activity, ohne etwas einzustellen. Der Befehl zum Erstellen einer Liste heißt `/リスト作成`.

## 2.10.1 — Activity und Kanal, korrigiert

Released 2026-12-18

- **[Die offene Activity geht zur Liste](/docs/activity/#open-a-list-in-the-activity)** — ist die Activity im Kanal schon offen, bringt **Activity** unter einer Liste oder **Activity beitreten** dein Fenster zu dieser Liste. Vorher änderte sich nichts, und nach 30 Sekunden sagte TTM, es sehe die Activity noch nicht.
- **[Wo Discord die Activity nicht anbietet](/docs/activity/#when-the-list-doesnt-open)** — die Nachricht von TTM erreicht dich auch dann, wenn Discord die erste Antwort verliert: Vorher sahst du nur den Fehler von Discord über eine fehlgeschlagene Interaktion.
- **[Zwei Konten in einem Browser](/docs/activity/#open-a-list-in-the-activity)** — in der Activity tritt jedes Konto als es selbst ein. Mit zwei Discord-Konten desselben Servers im selben Browser trat das zweite als das erste ein und speicherte in dessen Namen.
- **[Anstupser in der Activity, bei deiner eigenen Aufgabe](/docs/activity-list/#who-can-be-nudged)** — der Button ist grau bei einer Aufgabe von dir, auch wenn du zu den Personen einer Rolle gehörst, die TTM erstellt hat. Vorher wirkte er aktiv, und nur der Bot lehnte ab.
- **[Anstupser bei beibehaltenem Zustand](/docs/channel-tasks/#nudge)** — mit eingeschaltetem [Zustand nach der Auswahl beibehalten](/docs/configuration/#keep-the-state-after-a-selection) bleibt **Anstupser** nach jedem Anstupser blau, sodass du gleich jemand anderen anstupsen kannst.
- **[Eine Rolle, die niemand erwähnen kann](/docs/channel-tasks/#nudge-rules)** — ein Anstupser an sie startet nicht mehr die 30-Minuten-Wartezeit: Sobald die Rolle erwähnt werden kann, kannst du sie gleich wieder anstupsen.
- **[Eine Liste wird nie aus Versehen geleert](/docs/the-task-list/#bulk-update)** — **Sammelbearbeitung** ohne verbleibende Aufgabe gespeichert gibt eine Warnung, gibt dir zurück, was du geschrieben hast, und entsperrt die Liste. Vorher wurde die Liste leer gespeichert: Du bekamst einen internen Fehler, und danach schlug jedes Abhaken fehl. Um eine Liste zu löschen, nimm **Mehr → Löschen**. Auch in `/liste-erstellen` braucht eine Liste mindestens eine Aufgabe.
- **[Das zweite Absenden speichert](/docs/the-task-list/#bulk-update)** — wenn Discord das Formular der **Sammelbearbeitung** nach **Absenden** offen lässt, weil die erste Antwort zu spät kam, speichert ein zweites **Absenden**. Vorher sagte TTM, das Formular sei zu alt.
- **[Formulare öffnen sich frisch](/docs/list-actions/#clone)** — **Klonen**, das neue Datum von **Alle wieder öffnen** und das Formular der Erinnerung zeigen jedes Mal die Werte von TTM. Discord setzte wieder ein, was du in einem mit **Abbrechen** geschlossenen Formular getippt hattest.
- **Titel mit einer Erwähnung** — eine Liste mit `@everyone`, `@here` oder einer Erwähnung im Titel behält ihren Link in den Benachrichtigungen, im Verlauf und in `/config lists`. Vorher zeigte die Zeile Klammern und die Adresse.
- **[Ein neuer Webhook behält seinen Namen](/docs/config-webhook/#creating-a-webhook)** — wenn du mit `/config webhook` einen Webhook erstellst, schlagen die Vorschläge den Namen vor, den du getippt hast: Enter ersetzt ihn nicht mehr durch einen vorhandenen Webhook.
- **[Das Tutorial endet mit einer Lektion, die du machen kannst](/docs/getting-started/#2-create-your-first-list)** — ohne *Nachrichten verwalten* lädt dich die letzte Lektion ein, deine eigene Liste zu schreiben, statt dich zu bitten, die Übungsliste über **Mehr** zu löschen, wo **Löschen** nur sieht, wer die Berechtigung hat.

## 2.10.0 — Alle Listen auf einen Blick

Released 2026-12-14

- **[Liste von Listen](/docs/lists-of-lists/)** (Premium) — eine einzige Nachricht sammelt Aufgabenlisten des Servers, auch aus anderen Kanälen, einzeln oder in Gruppen. Führe `/liste-erstellen` mit **`typ`** auf **Liste von Listen** aus und verschiebe die Listen, die du willst, aus **Nicht verwendete Listen** nach **Die Liste von Listen**. Jede Zeile zeigt, wie viel von ihrer Liste erledigt ist, von Rot bis Grün, und ihr ↗ bringt dich mit einem Klick zur Liste. Eine fertige Liste wird klein und grau, wie eine erledigte Aufgabe. **Aktualisieren** zeichnet die Nachricht mit den Listen neu, wie sie jetzt sind; mit **Bearbeiten** ändert sie immer nur eine Person.
- **[Liste von Listen in der Activity](/docs/activity-lists-of-lists/)** — **Activity** unter der Nachricht öffnet sie in der Activity, wo du sie anordnest, ohne zu schreiben: Du ziehst ihre Zeilen an ihren Platz. Dort aktualisiert sie sich von selbst, während sich ihre Listen ändern. **Neue Liste** auf der Startseite des Kanals erstellt eine von Grund auf, und die Startseite zeigt die Listen von Listen in einem eigenen Teil, über den Aufgabenlisten.
- **[Listen von Listen in /config lists](/docs/lists-of-lists/#in-config-lists)** — sie stehen zuerst, nach Titel. **Regenerieren** veröffentlicht die Nachricht neu am Ende ihres Kanals; **Löschen** funktioniert wie bei einer Aufgabenliste.
- **[Verlauf in einem Kanal deiner Wahl](/docs/configuration/#history-tracking)** — in `/config app` hat **Verlaufsverfolgung** eine neue Option, **In einem Kanal deiner Wahl**: Die Threads aller Listen gehen in den Kanal, den du wählst, und auch Listen in Sprachkanälen bekommen endlich ihren Verlauf. Jede Liste zieht bei ihrer nächsten Aktion dorthin um, mit einem Link zu ihrem früheren Thread. Wer diesen Kanal sieht, sieht den Verlauf aller Listen: Wähle einen, den nur die richtigen Leute sehen.
- **[Discord-Server in der Neuigkeit der Activity](/docs/activity/#the-home-of-the-channel)** — das Fenster der Neuigkeit in der Activity hat unten links **Discord-Server**, denselben Button wie unter der Neuigkeit von `/news`: Er öffnet unseren Support-Server.

## 2.9.0 — Aus einer Nachricht eine Aufgabe

Released 2026-12-09

- **[Zu einer Liste hinzufügen](/docs/from-a-message/#add-to-a-list)** — klicke eine Nachricht mit der rechten Maustaste an, oder halte sie auf dem Handy gedrückt, öffne **Apps** und wähle **Zu einer Liste hinzufügen**: Die Nachricht wird eine Aufgabe am Ende einer Liste des Kanals, mit einem Link zurück. Gibt es mehrere Listen im Kanal, fragt TTM, welche.
- **[Neue Liste aus Nachricht](/docs/from-a-message/#new-list-from-message)** — im selben Menü öffnet sich das Erstellungsformular von `/liste-erstellen`, ausgefüllt mit der Nachricht: Die erste Zeile wird der Titel, die anderen Zeilen werden Aufgaben, eingerückte Punkte Unteraufgaben. Korrigiere, was nötig ist, und speichere.
- **[Erledigt und Verschieben in der Erinnerung](/docs/reminders/#done-and-snooze-in-the-direct-message)** — die Direktnachricht einer Erinnerung hat **Erledigt**, das die Aufgabe abschließt wie das Abhaken im Kanal, und **Verschieben um…**, das die Erinnerung um 15 Minuten, 1 Stunde, 3 Stunden oder 1 Tag verschiebt. Eine wiederkehrende Erinnerung hat nur **Erledigt**, das die Serie beendet; eine Erinnerung an eine Rolle ändert sich nicht.
- **[Die Activity öffnet schneller](/docs/activity/#open-a-list-in-the-activity)** — ab dem zweiten Mal auf demselben Gerät nutzt die Activity 7 Tage lang deine Discord-Anmeldung vom letzten Mal. Die Liste erscheint sofort, ohne auf die Nachricht im Kanal zu warten: auf dem Handy etwa eine Sekunde statt fünf. Namen, die TTM nicht kennt, kommen einen Moment später.

## 2.8.0 — Mit einem Klick anstupsen

Released 2026-12-01

- **[Anstupser](/docs/channel-tasks/#nudge)** — die zweite Reihe beginnt mit **Anstupser**, an der Stelle von **Inhalt**. Klick darauf, bis er blau wird, und wähle eine Aufgabe mit Besitzer: TTM schreibt im Kanal eine Nachricht, die den Besitzer erwähnt, mit der Aufgabe. Ein Anstupser alle 30 Minuten für dieselbe Person in einer Liste; das Aufräumen der Benachrichtigungen lässt die Nachricht stehen, bis die Aufgabe abgehakt oder gelöscht ist.
- **[Anstupser in der Activity](/docs/activity-list/#nudge)** — auch das Aufgabenfeld hat **Anstupser**, aktiv, wenn die Aufgabe einen anderen Besitzer als dich hat und nicht erledigt ist. Die Nachricht geht in den Kanal der Liste, mit derselben Wartezeit von 30 Minuten.
- **[Inhalt verlässt den Kanal](/docs/the-task-list/#bulk-update)** — um im Kanal eine Aufgabe zu ändern oder zu löschen, nimm **Sammelbearbeitung**; in der Activity bleibt **Inhalt**. Auf einer Liste von vor 2.8.0 zeichnet der alte Knopf die neue Reihe und sagt dir, wohin. Auch das Tutorial und die Anleitung nutzen **Sammelbearbeitung**.
- **[Links und Emojis per Name](/docs/writing-a-list/#links-and-emoji-by-name)** — in der **Sammelbearbeitung**, in **Liste bearbeiten** und in **Inhalt** der Activity steht ein Link als `[Text](🔗1)` und ein Server-Emoji als `:name:`; beim Speichern werden daraus wieder Adresse und Code. Eine Liste mit vielen Links, die nicht ins Formular passte, öffnet und speichert jetzt.
- **[Mehr in zwei Bereichen](/docs/the-task-list/#whats-inside-more)** — **Mehr** beginnt mit **Infos**: die letzte Neuigkeit mit Titel und erstem Satz, dann die **Anleitung**. Danach kommen die **Aktionen**: Entsperren, Klonen, Download, Versiegeln und Löschen. **News** öffnet die Neuigkeit in einer neuen Nachricht, und das Feld bleibt.
- **Neuigkeiten, die du nicht verpasst** — erscheint eine Neuigkeit, leuchtet **Mehr** unter den Listen, bis jemand auf dem Server sie öffnet. Im Feld sagt eine Zeile, ob du sie gelesen hast: **News** ist blau und animiert, bis du sie liest, danach grau. Die Startseite von `/help` zeigt dieselbe Neuigkeit unten. In der Activity hat die Neuigkeit ihren eigenen Button **News** oben rechts, mit einem Kometen darum, bis du sie liest. Damit **Mehr** ruhig bleibt, schalte [Hinweis auf Neuigkeiten](/docs/configuration/#news-notification) in `/config app` aus.

### Behobene Fehler

- **[Discord-Daten verschwinden nicht mehr](/docs/writing-a-list/#links-and-emoji-by-name)** — ein Discord-Datum im Text einer Aufgabe, etwa `<t:1765213200:F>`, wird zum geschriebenen Datum mit der Zeitzone dessen, der speichert, statt zu verschwinden. Das gilt auch für eine mit `/liste-erstellen` importierte Datei.

## 2.7.0 — Mit einem Klick dabei

Released 2026-11-27

- **[Mit einem Klick dabei](/docs/channel-tasks/#tag)** — klicke im Kanal **Tag**, bis er blau wird, und wähle dann eine Aufgabe, ohne jemanden auszuwählen: Du kommst zu ihren Tags dazu, hinter die, die sie schon hat. Wählst du eine Aufgabe, bei der du schon dabei bist, bist du wieder draußen: nur du, die anderen bleiben. Bisher wurde das leere Menü abgelehnt. Der Kanal zeigt, was du getan hast, ohne dich zu erwähnen. Ist [Zustand nach der Auswahl beibehalten](/docs/configuration/#keep-the-state-after-a-selection) an, lädt eine Aufgabe, die du bei leerem Menü wählst, wie bisher ihre Tags ins Menü.
- **[In der Activity fügt Tag dich hinzu](/docs/activity-list/#tag)** — drücke **Tag** bei einer Aufgabe, bei der du nicht unter den Tags bist: Dein Name ist schon hinter den anderen hinzugefügt, **Speichern** fügt dich also hinzu. Um stattdessen jemand anderen zu taggen, tippe auf dessen Namen: Er tritt an die Stelle deines. Ändert jemand die Tags, während du schaust, fügt dich **Speichern** trotzdem zu den neuen hinzu.
- **[Fragen, wer dabei ist](/docs/tips/#ask-whos-in)** — schreibe eine Frage als Aufgabe, etwa *Wer ist heute Abend für ein 1v1 dabei?*, und tagge dich selbst darauf. Wer dabei ist, hakt die Aufgabe ab, und die Benachrichtigung erwähnt dich.

## 2.6.1 — Die Anleitung in deiner Sprache

Released 2026-11-26

- **Die Anleitung in deiner Sprache** — die Links in den Nachrichten von TTM öffnen die Website in der Sprache, in der TTM mit dir spricht. Auf Italienisch, Deutsch, Französisch, Spanisch oder Portugiesisch öffnen sich die Anleitung, diese Versionshinweise und die Seiten Beta und Premium in dieser Sprache, egal welche Sprache dein Browser hat.
- **[Auch alte Benachrichtigungen verschwinden](/docs/configuration/#notification-mode)** — wenn der Benachrichtigungsmodus Benachrichtigungen löscht, verschwinden jetzt auch die, die älter als 14 Tage sind. Discord lehnte es ab, sie gesammelt zu löschen, deshalb blieben sie im Kanal: Jetzt entfernt TTM sie nach und nach, bei jeder neuen Benachrichtigung.
- **[Alte Dateien lassen sich wieder importieren](/docs/commands/#create-list)** — eine Datei von **Herunterladen** aus einer Liste, die vor dem 4. Oktober 2026 erstellt wurde, mit einem Titel über 90 Zeichen, stoppt `/liste-erstellen` nicht mehr: TTM kürzt den Titel auf 90 Zeichen. Ist ein Kanal aus der Datei ein archivierter Forumsbeitrag, sagt dir die Nachricht, dass du ihn wieder öffnen sollst.
- **[`@Name:` mitten in einer Aufgabe bleibt Text](/docs/writing-a-list/#owners-the-mention-with-a-colon)** — ein Name mit Doppelpunkt legt den Besitzer nur am Anfang der Aufgabe fest. Anderswo bleibt er, wie du ihn geschrieben hast: Niemand wird aus Versehen zum Besitzer. Um dort jemanden zu erwähnen, lass vor dem Doppelpunkt ein Leerzeichen: `@Ava :`.

## 2.6.0 — Deine Zeitzone, überall

Released 2026-11-24

- **[Wähle deine Zeitzone einmal](/docs/my-timezone/)** — **/my timezone** zeigt dir auf jedem Server deine Zeitzone und woher sie kommt. Mit **Wählen** legst du deine fest, und TTM schlägt sie dir auf jedem Server vor, im Kanal und in der Activity. Mit **Meine Zeitzone entfernen** gehst du zur vorgeschlagenen zurück.
- **[Eine andere Zone gilt nur für dieses Datum](/docs/my-timezone/)** — die Zone, die du in einer Erinnerung angibst, wird nicht mehr deine, und die Zonen, die TTM so gelernt hatte, sind vergessen: TTM schlägt dir deine erst vor, wenn du sie wählst. Unter der Zeitzone von **Wann** sagt dir eine Zeile, woher die Zone kommt und wie du deine wählst.
- **[Auch in der Activity](/docs/activity/#your-settings)** — das Zahnrad zeigt deine Zeitzone unter **Für dich, überall**, genau wie `/my timezone`. Unter der Zeitzone einer Erinnerung verlinkt die Zeile darauf.

## 2.5.0 — Namen statt Codes

Released 2026-11-23

- **[Personen, Rollen und Kanäle mit Namen](/docs/writing-a-list/#people-roles-and-channels-by-name)** — **Sammelbearbeitung** zeigt `@Ava`, `@Moderatoren` und `#allgemein` statt der Codes von Discord, und das Formular **Inhalt** zeigt Kanäle mit Namen. Schreibe `@` und einen Namen für jede Rolle und jeden Kanal und für alle, die schon in der Liste stehen. Jemand Neuen fügst du mit **Besitzer** oder **Tag** hinzu oder schreibst seinen Code. Ein Name, den TTM nicht kennt, bleibt Text, außer als Besitzer: Dann sagt TTM es dir und speichert nichts.
- **[Inhalt ist nur der Text](/docs/activity-list/#content)** — das Formular **Inhalt** zeigt die Tags der Aufgabe nicht mehr, wie in der Activity: Sie bleiben an der Aufgabe, und **Tag** ändert sie. Ein im Formular getippter Tag wird entfernt, und TTM sagt es dir.
- **[Lesbare Erinnerungsdaten](/docs/writing-a-list/#reminders-in-the-text)** — im Text einer Liste steht das Datum einer Erinnerung als `2026-12-08 18:00`, in deiner Zeitzone, statt als Code. Ändere es und speichere, dann wandert die Erinnerung. Um eine Uhrzeit zu behalten, die dir jemand in seiner Zone genannt hat, schreibe die Zone dahinter: `2026-12-08 18:00 America/New_York`.
- **[Die Anleitung einen Klick entfernt](/docs/writing-a-list/#people-roles-and-channels-by-name)** — unter dem Text von **Sammelbearbeitung** und `/liste-erstellen` sagt eine Zeile, wie du jemand Neuen hinzufügst, und verlinkt auf die Anleitung. Wenn ein Name oder ein Datum nicht gespeichert werden kann, verlinkt die Meldung auf den Teil der Anleitung, der es erklärt.
- **[Auch in der Activity](/docs/activity-list/#edit-the-list)** — **Liste bearbeiten** zeigt die Namen und die Daten in deiner Zeitzone. Unter dem Text haben **Liste bearbeiten** und **Neue Liste** dieselbe Zeile mit dem Link zur Anleitung. Links öffnen sich jetzt, im Text einer Aufgabe und in Nachrichten: Discord fragt dich zuerst, bevor es dich hinausführt.
- **[Codes funktionieren weiter](/docs/writing-a-list/#the-codes-behind-the-names)** — ein Code, den du schreibst oder einfügst, wird so gespeichert, wie er ist, und die Datei von **Herunterladen** behält die Codes, sodass ältere Dateien unverändert importiert werden.

## 2.4.1 — Webhooks und Daten, behoben

Released 2026-11-21

- **[Webhooks mit Anführungszeichen im Text](/docs/config-webhook/#tokens)** — eine Aufgabe, eine Variable oder ein Name mit Anführungszeichen, Backslash oder Zeilenumbruch bricht den Body des Aufrufs nicht mehr: TTM maskiert den Wert, sodass der Dienst gültiges JSON bekommt.
- **[Jedes `@time`-Format setzt die Erinnerung](/docs/writing-a-list/#reminders-in-the-text)** — Daten in den Discord-Stilen `s` und `S`, dem kurzen Datum mit Uhrzeit, zählen jetzt als Datum der Erinnerung. `S` ist das erste Format im `@time`-Menü: Bisher erkannte TTM es nicht, die Erinnerung wurde ab dem Speichern gerechnet, und das Datum blieb im Text.

## 2.4.0 — Die zweite Reihe zeigt dir den Weg

Released 2026-11-20

- **[Rot zeigt nur, was du entfernen kannst](/docs/channel-tasks/#the-second-row)** — ist **Besitzer**, **Tag**, **Erinnerung** oder **Webhook** rot, listet die Aufgabenauswahl nur die Aufgaben, die einen Besitzer, Tags, eine Erinnerung oder einen Webhook zum Entfernen haben. Hat keine davon etwas zu entfernen, ist die Auswahl aus und sagt es, zum Beispiel *Kein Besitzer zum Entfernen*, und du bekommst einen Hinweis, was du stattdessen tun kannst.
- **[Auch die Activity sagt es](/docs/activity-list/#the-panel-of-a-task)** — im roten Modus sagt das Panel einer Aufgabe ohne etwas zum Entfernen das oben, und **Löschen** bleibt aus.
- **[Inhalt und Erinnerung sagen dir, was als Nächstes kommt](/docs/channel-tasks/#the-second-row)** — drückst du **Inhalt** oder **Erinnerung**, sagt dir eine Nachricht, die nur du siehst, welche Aufgabe du in der Auswahl über den Buttons wählen sollst, mit einem Button, der dich zur Liste zurückbringt. Sie hört auf, sobald du auf diese Weise eine Aufgabe gewählt hast, auf jedem Server.

## 2.3.0 — Neue Listen kündigen sich an

Released 2026-11-19

- **[Eine neue Liste kündigt sich an](/docs/configuration/#when-a-list-is-created)** — wer eine Liste erstellt, importiert oder klont, löst unter ihr eine Benachrichtigung mit einem Link zur Liste aus. Sie erwähnt die Besitzer der Aufgaben, sodass Discord sie benachrichtigt. Ist die Verlaufsverfolgung an, beginnt der Thread mit der Liste.
- **[Eine Erklärung pro Liste](/docs/configuration/#tips)** — sind die Tipps an, erklärt die erste Benachrichtigung einer neuen Liste einmal, warum TTM Benachrichtigungen sendet und wo du sie einrichtest.
- **[`/config app` in neuer Reihenfolge](/docs/configuration/)** — **Tipps** kommen zuerst, mit einem grünen oder grauen Button. **Verhalten** fasst lesbare Push-Benachrichtigungen, das Beibehalten des Zustands nach der Auswahl und das neue **Besitzer in neuen Listen erwähnen** zusammen, standardmäßig an. Wiederkehrende Erinnerungen zeigen das Premium-Emoji.
- **[Jede Aufgabe, die sich ändert, löst ihren Webhook aus](/docs/webhooks/#when-a-webhook-fires)** — hakst du die letzte Unteraufgabe ab, ist auch die Gruppe erledigt: Jetzt lösen beide ihre Webhooks aus. Hakst du eine Gruppe ab, lösen ihre Unteraufgaben ihre aus. Die Aufrufe gehen in der Reihenfolge der Liste raus, und das ganze Abhaken zählt als ein Klick.
- **[Alle wieder öffnen löst die Webhooks der Wiedereröffnung aus](/docs/webhooks/#when-a-webhook-fires)** — die der Aufgaben, die es wieder öffnet, im Kanal und in der Activity.
- **[Eine Warnung pro Webhook](/docs/webhooks/#when-a-webhook-fails)** — hängt derselbe Webhook an mehreren Aufgaben, die sich gemeinsam ändern, und der Aufruf schlägt fehl, bekommst du eine Warnung.
- **[Erinnerungen beginnen in deiner Zeitzone](/docs/reminders/#your-time-zone)** — solange du keine Zeitzone gewählt hast, schlägt das Formular **Wann** die deiner Discord-Sprache vor: `America/Sao_Paulo` auf brasilianischem Portugiesisch, `Europe/Rome` auf Italienisch. Auch Erinnerungen, die du im Text einer Liste schreibst, nutzen sie, im Kanal und in der Activity. Eine Sprache, die in mehreren Zonen gesprochen wird, etwa Englisch (US), behält die Zone des Servers.
- **[Aus der Activity einladen](/docs/activity/#join-the-others)** — **Einladen**, oben rechts auf der Startseite und in jeder Liste, öffnet das Discord-Fenster, um Freunde einzuladen oder die Einladung an einen Kanal zu schicken.
- **[Dein Discord-Status zeigt die Activity](/docs/activity/#your-status-on-discord)** — solange du darin bist, steht in deinem Profil *Plant Aufgaben mit dem Team*, in deiner Sprache, und nichts über die Liste. Discord fragt dich vorher: Sagst du nein, öffnet sich die Activity trotzdem.

## 2.2.0 — Eine Aufgabe übernehmen

Released 2026-11-18

- **[Eine Aufgabe selbst übernehmen](/docs/channel-tasks/#owner)** — klicke **Besitzer**, bis er blau wird, und wähle dann eine Aufgabe, ohne jemanden auszuwählen: Sie gehört dir, und der Kanal zeigt, wer sie übernommen hat. Eine Aufgabe, die schon einen Besitzer hat, bleibt wie sie ist: Um ihn zu ersetzen, wähle zuerst dich selbst im Menü. Mit **Zustand nach der Auswahl beibehalten** übernimmst du eine Aufgabe nach der anderen, ohne erneut auf **Besitzer** zu klicken.
- **[Eine Aufgabe in der Activity übernehmen](/docs/activity-list/#owner)** — bei einer Aufgabe ohne Besitzer öffnet sich **Besitzer** schon mit deinem Namen: **Speichern** macht sie zu deiner.
- **[Wer eine Aufgabe bekommt, erfährt davon](/docs/channel-tasks/#owner)** — gibst du eine Aufgabe jemand anderem oder einer Rolle, erwähnt die Benachrichtigung im Kanal die Person, sodass Discord sie benachrichtigt. Übernimmst du eine Aufgabe selbst, wird niemand erwähnt.

## 2.1.0 — News im Bot

Released 2026-11-17

- **[`/news`](/docs/commands/#news)** — die neuesten Neuigkeiten über Team Tasks Manager, in deiner Sprache, in einer Nachricht, die nur du siehst. Unter jeder Neuigkeit öffnet **Discord-Server** unseren Support-Server und **Versionshinweise** öffnet diese Version auf dieser Seite. Die Buttons **Zurück** und **Weiter** gehen zu älteren und neueren News.
- **[Jede Version in `/news`](/docs/commands/#news)** — ab 1.0.0, jeweils mit dem Tag, an dem sie erschienen ist: Mit **Zurück** gehst du zurück.
- **[Eine Zeile für News, die niemand gelesen hat](/docs/commands/#news)** — gibt es News, die noch niemand auf deinem Server geöffnet hat, sagt die letzte Zeile der Panels des Bots das, bis jemand `/news` öffnet: Dann verschwindet sie für alle auf dem Server.

## 2.0.1 — Activity-Modus im Tutorial

Released 2026-11-16

- **[Eine Lektion zum Activity-Modus](/docs/getting-started/#2-create-your-first-list)** — die Übungsliste des Tutorials hat sieben Lektionen: Vor der letzten hakst du eine Aufgabe im Activity-Modus ab, flüssiger und frei von den Grenzen der Textkanäle.

## 2.0.0 — Die Activity

Released 2026-11-15

- **[Die Activity](/docs/activity/)** — eine Liste öffnet sich in einem Fenster innerhalb von Discord, auf dem Desktop und auf dem Handy. Mehrere Personen arbeiten gleichzeitig daran, und alle sehen jede Änderung, wie sie passiert. Wenn die letzte Person geht, kehrt die Liste in ihren Kanal zurück, mit einer Zusammenfassung der Änderungen.
- **[Ein neuer erster Button](/docs/activity/#open-a-list-in-the-activity)** — **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" /> bringt die Liste in die Activity, in Textkanälen und im Chat von Sprachkanälen. Dafür braucht es die Discord-Berechtigung *Aktivitäten nutzen* im Kanal. Eine Liste, die schon in deinen Kanälen steht, bekommt ihn bei ihrer nächsten Änderung.
- **[Liste klonen ist in Mehr](/docs/the-task-list/#whats-inside-more)** — oberhalb von **Herunterladen**, und dort auch bei gesperrter Liste. Die Anleitung sagt es auch.
- **[Solange eine Liste in der Activity ist](/docs/activity/#join-the-others)** — hat ihre Nachricht im Kanal nur **Activity beitreten**, und die Liste lässt sich dort nicht ändern.
- **[Start](/docs/activity/#the-home-of-the-channel)** — der **App Launcher** von Discord oder der Activities-Button eines Sprachanrufs öffnet die Listen des Kanals. Tritt einer bei, bringe eine andere in die Activity oder erstelle eine neue.
- **[`/config lists`](/docs/activity/#what-stays-in-the-channel)** — eine Liste in der Activity ist mit *in der Activity* markiert. **Löschen** entfernt sie für alle, und **Versiegeln** bringt sie vorher in den Kanal zurück.
- **[Das Founder-Angebot](/premium/#founder)** — für begrenzte Zeit vor dem Ende der Beta kann jeder Server das Founder-Abzeichen freischalten; die ersten 5.000 Founder, die kaufen (seit dem 22. November 2026 sind es 1.000), bekommen den Jahrestarif für 20 € statt 36 €, vor MwSt.
- **Erinnerungen an Rollen per DM** — kann der Bot im Kanal der Liste nicht schreiben, steht die Benachrichtigung, die zur Erinnerung gehört, in der Sprache der Person, die die Leute der Rolle gewählt hat.

## 1.5.0 — Wiederholung per Menü

Released 2026-11-07

- **[Die Wiederholung per Menü wählen](/docs/reminders/#the-repetition-fields)** — **Wiederholung bearbeiten** öffnet ein Formular mit drei Menüs statt zwei Feldern zum Tippen: **Wie oft insgesamt**, **Alle** und **Einheit** (Minuten, Stunden oder Tage). Du schreibst kein Intervall und kein Format, das schiefgehen kann, und für vier Pings wählst du 4.
- **[Das Abzeichen zählt jeden Ping](/docs/reminders/#reading-a-reminder-on-the-task)** — in der Aufgabenzeile bedeutet `↻1d ×4` jetzt vier Pings, eine pro Tag, die erste mitgezählt. Vorher zählte `×` die Wiederholungen nach der ersten. Eine Liste, die vor dieser Version geschrieben wurde, zeigt die alte Zahl, bis jemand sie ändert.
- **[Bis zu 50-mal insgesamt](/docs/known-limits/#reminders)** — mit Premium kommt eine Erinnerung höchstens 50-mal an, die erste mitgezählt, und eine Erinnerung, die schon mehr hatte, behält sie. In **Sammelbearbeitung** zählt das Triplet weiter die Wiederholungen nach der ersten: höchstens 49.

## 1.4.0 — Tutorial, Listen in Sprachkanälen

Released 2026-11-05

- **[Ein Tutorial für deine erste Liste](/docs/getting-started/#2-create-your-first-list)** — die Erklärung, die `/liste-erstellen` zeigt, hat neben **Erstelle deine Liste** einen Button **Tutorial**. Er macht aus der Erklärung eine Übungsliste mit sechs Lektionen, in deiner Sprache, und schickt dir die Anleitung, dieselbe wie unter **Mehr** → **Anleitung**, in einer Nachricht, die nur du siehst. Die Übungsliste ist eine normale Liste: Lösche sie unter **Mehr**, wenn du fertig bist. Den Button gibt es mit eingeschalteten Tipps, und die Willkommenskarte und `/help` verweisen darauf.
- **[Button-Emoji haben kurze Namen](/docs/writing-a-list/#button-emoji)** — in **Sammelbearbeitung**, im Formular für den Text einer Aufgabe und in der Datei von Herunterladen erscheinen die Emoji eines Listen-Buttons, wie die in den Lektionen des Tutorials, als `:owner:`, `:reminder:`, `:content:` und `:more:` statt als langer Code. Schreibe einen dieser Namen in eine Aufgabe, und die Liste zeigt das Emoji.
- **[Listen in Sprachkanälen](/docs/known-limits/#voice-channels)** — `/liste-erstellen` funktioniert im Chat eines Sprachkanals, und **Liste klonen** bietet auch Sprachkanäle an. Eine Liste dort kann alles, was sie in einem Textkanal kann, außer dem Verlauf, weil Discord in Sprachkanälen keine Threads erlaubt: Wer eine erstellt, bekommt eine kurze Nachricht, die es erklärt. In einem Sprachkanal braucht TTM *Verbinden* statt der zwei Berechtigungen für den Verlauf.

## 1.3.0 — Abstand um Gruppen

Released 2026-11-03

- **Abstand um Gruppen** — eine neue Option von `/config app`: Schalte sie aus, und deine Listen verlieren die Leerzeilen über und unter den Aufgaben mit Unteraufgaben, für eine kompaktere Liste. Standardmäßig an: Siehe [Abstand um Gruppen](/docs/configuration/#space-around-groups).
- **[Die Darstellung der Listen ist ein Dropdown](/docs/configuration/#list-appearance)** — **Tipps**, **Erledigte Aufgaben abgedunkelt** und **Abstand um Gruppen** sind jetzt Optionen desselben Dropdowns in `/config app`: Hake die an, die du willst.
- **[Die Anleitung sagt, wie man eine Aufgabe abhakt](/docs/the-task-list/#the-check-selector)** — ihre erste Seite und die Seite der Aufgaben-Buttons sagen es jetzt fett: Um eine Aufgabe abzuhaken oder den Haken zu entfernen, muss jeder Button der zweiten Reihe aus sein.
- **[Eine gesperrte Liste sagt, wer sie bearbeitet](/docs/the-task-list/#when-two-people-edit-the-same-list)** — solange jemand die Liste bearbeitet, sagt ihre letzte Zeile, wer, und wie du sie entsperrst, wenn sie gesperrt bleibt: **Mehr → Liste entsperren**. Sie ersetzt die Tipps-Zeile und erscheint auch bei ausgeblendeten Tipps.

## 1.2.1 — Eine Aufgabe abhaken

Released 2026-11-01

- **[Das Aufgabenmenü sagt *Aufgabe abhaken](/docs/channel-tasks/#the-second-row)*** — sind alle Aufgaben-Buttons grau, sagt das Menü über den Buttons, wofür es da ist, statt den Titel der Liste zu zeigen.
- **[Die Formulare, die die Liste sperren, sagen, wie man sie entsperrt](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — **Sammelbearbeitung** und das Formular für den Text einer Aufgabe enden mit einer Zeile: Schließt du sie mit **Abbrechen** oder dem ✕, bleibt die Liste gesperrt, und **Mehr → Liste entsperren** entsperrt sie.

## 1.2.0 — Tipps, Fortschrittsbalken, Liste abgeschlossen

Released 2026-11-01

- **[Das Aufgabenmenü sagt dir, was als Nächstes kommt](/docs/channel-tasks/#the-second-row)** — solange ein Aufgaben-Button blau oder rot ist, zeigt das Menü über den Buttons die Aktion, etwa *Aufgabe bearbeiten* oder *Aufgabe löschen*: Wähle dort die Aufgabe. Sind alle Buttons grau, zeigt es wieder den Titel der Liste.
- **Tipps unter jeder Liste** — eine kleine letzte Zeile verweist auf **Anleitung** unter **Mehr** und auf diese Seite. Die Einstellung Legende von `/config app` heißt jetzt **Tipps** und schaltet sowohl die Zeile als auch die von `/liste-erstellen` gezeigte Erklärung aus: Siehe [Tipps](/docs/configuration/#tips).
- **Ein Fortschrittsbalken** — ein dünner grüner Balken am unteren Rand jeder Liste, in 5-%-Schritten. Er ist nur voll, wenn jedes Kästchen abgehakt ist, und eine versiegelte Liste behält ihn: Siehe [Unter der Liste](/docs/the-task-list/#under-the-list).
- **Liste abgeschlossen** — der Haken, der eine Liste abschließt, sagt es in seiner Benachrichtigung und im Verlaufs-Thread: Siehe [Benachrichtigungsmodus](/docs/configuration/#notification-mode).
- **Die Anleitung** sagt, was nach dem Drücken eines Aufgaben-Buttons zu tun ist: die Aufgabe im Menü wählen.
- **Mehr** beginnt mit **Anleitung** und **Herunterladen**, dann **Liste versiegeln** und **Liste löschen**. Bei einer gesperrten Liste bleibt **Liste entsperren** oben: Siehe [Was in Mehr steckt](/docs/the-task-list/#whats-inside-more).

## 1.1.0 — Einladungskarte, Willkommensnachricht, Tipps im Status

Released 2026-10-26

- **`/invite`** — eine öffentliche Karte mit dem Logo, was der Bot kann und wie man anfängt (dieselbe Vorstellung wie auf seiner Seite im App-Verzeichnis) und drei Buttons: ihn zu einem anderen Server hinzufügen (die Autorisierungsseite von Discord, direkt vom Bot), die Anleitung, der Support-Server. In jeder Sprache derselbe Name: Siehe [Befehlsreferenz](/docs/commands/).
- **Eine Willkommenskarte beim ersten Beitritt** — einmal im Leben eines Servers, in seinem Systemkanal: was der Bot kann, drei Schritte für den Start mit `/liste-erstellen` und `/config app`, welche Berechtigungen er verlangt und warum: Siehe [Grundbegriffe](/docs/core-concepts/#the-permissions-ttm-asks-for). Nie als DM. Es wird nichts gesendet, wenn der Server keinen Systemkanal hat, dort Beitrittsnachrichten ausblendet oder der Bot dort nicht schreiben kann.
- **`/help` sagt, wer die Konfigurationsbefehle sieht** — die Seite Konfiguration sagt jetzt, dass Discord die drei Unterbefehle von `/config` nur denen zeigt, die *Server verwalten* haben, und wo ein Admin das ändern kann.
- **`/config app` sagt dir, wenn die Zeitzone noch die Standardzone ist** — eine Zeile unter der aktuellen Zone, bis du die deines Teams wählst.
- **Tipps im Status des Bots** — die Zeile unter dem Namen des Bots wechselt alle zehn Minuten.
- **Das Panel Mehr** endet mit der Fußzeile, wie jede andere Seite.

## 1.0.1 — Übersetzungen überarbeitet

Released 2026-10-24

- **Spanisch, Portugiesisch, Französisch und Deutsch, komplett überarbeitet** — ein Wort pro Funktion, ein durchgehender Ton und Berechtigungsnamen, wie Discord sie zeigt. Lateinamerikanisches Spanisch sagt jetzt *tú*, nicht *vos*.
- **Optionen von `/config webhook` mit Akzenten** in den Sprachen, die sie verwenden, etwa *acción*, *événement* oder *löschen*: Siehe [/config webhook](/docs/config-webhook/).

## 1.0.0 — Erste öffentliche Version

Released 2026-10-23

Die erste Version von Team Tasks Manager von **bitsplitters**. Was sie bringt:

### Listen

- **Gemeinsame Aufgabenlisten** — du schreibst eine Liste als einfachen Text, mit Aufgaben, Unteraufgaben und Aufgabengruppen: Siehe [Erste Schritte](/docs/getting-started/#2-create-your-first-list).
- **[Das Button-Panel](/docs/the-task-list/)** — eine Reihe wirkt auf die ganze Liste, eine Reihe von Buttons mit drei Zuständen auf eine einzelne Aufgabe.
- **Liste bereinigen** entfernt die erledigten Aufgaben, nach einer Bestätigung, die dir sagt, wie viele es sind und was mit ihnen geht: Siehe [Liste bereinigen](/docs/the-task-list/#clean-list).
- **Alle wieder öffnen** bringt jede erledigte Aufgabe zurück auf offen und kann die Erinnerungen auf ein neues Datum verschieben: Siehe [Alle wieder öffnen](/docs/the-task-list/#reopen-all).
- **Liste versiegeln** hält eine fertige Liste als Protokoll ohne Buttons im Kanal, und **Liste löschen** entfernt sie dauerhaft: Siehe [Was in Mehr steckt](/docs/the-task-list/#whats-inside-more).
- **Liste entsperren** — eine gesperrte Liste, weil jemand ein Formular mit dem ✕ geschlossen hat, entsperrst du unter **Mehr**: Siehe [Wenn zwei Personen dieselbe Liste bearbeiten](/docs/the-task-list/#when-two-people-edit-the-same-list).
- **Besitzer** — der Besitzer einer Aufgabe kann eine Person sein, eine Rolle oder mehrere Personen, die sich eine Rolle teilen, die TTM erstellt (Premium): Siehe [Besitzer und Tags](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).
- **[Nur der Besitzer hakt eine Aufgabe ab](/docs/core-concepts/#who-can-tick-a-task)** — oder ein Mitglied der Besitzerrolle oder wer im Kanal *Nachrichten verwalten* hat.
- **[Alle Fehler einer Sammelbearbeitung auf einmal](/docs/writing-a-list/#when-the-text-cant-be-saved)** — lässt sich eine Sammelbearbeitung nicht speichern, listet eine Nachricht alle Probleme auf.
- **`/config lists`** zeigt jede Liste des Servers und regeneriert, versiegelt oder löscht mehrere davon auf einmal: Siehe [/config lists](/docs/config-lists/).

### Herunterladen und Importieren

- **Herunterladen** schickt dir die Liste als `.txt`-Datei, in einer Nachricht, die nur du siehst: Siehe [Was in Mehr steckt](/docs/the-task-list/#whats-inside-more).
- **Eine Liste aus einer Datei importieren** — die Option `datei` von `/liste-erstellen` baut eine Liste aus dieser Datei neu auf, auch auf einem anderen Server: Siehe [`/liste-erstellen`](/docs/commands/#create-list).

### Erinnerungen

- **Erinnerungen** erreichen den Besitzer der Aufgabe in der richtigen Minute. Eine Person bekommt eine Direktnachricht, eine Rolle eine Erwähnung im Kanal der Liste: Siehe [Erinnerungen](/docs/reminders/).
- **Wiederkehrende Erinnerungen** (Premium) fügen ein Intervall und Wiederholungen hinzu, und ein Server schaltet sie in `/config app` ein: Siehe [Wiederkehrende Erinnerungen](/docs/reminders/#repeating-reminders).
- **Nur speichern, was sich geändert hat** — auf der Übersichtskarte einer bestehenden Erinnerung wird **Speichern** aktiv, sobald du etwas änderst. Eine unverändert gespeicherte Erinnerung sendet keine Benachrichtigung: Siehe [Bearbeiten oder Entfernen](/docs/channel-tasks/#editing-or-removing).
- **Erinnerungen bleiben, bis du sie entfernst** — TTM entfernt nie von sich aus eine Erinnerung. Eine, deren Termine vorbei sind, bleibt an ihrer Aufgabe. Eine ohne Besitzer oder Datum oder eine, die sich nicht lesen lässt, stoppt das Speichern, und die Nachricht nennt die Aufgabe, die du korrigieren musst: Siehe [Eine Erinnerung an der Aufgabe lesen](/docs/reminders/#reading-a-reminder-on-the-task). Entfernst du den Besitzer einer Aufgabe, deren Erinnerung noch nicht ausgelöst hat, musst du bestätigen, weil die Erinnerung mitgeht.

### Tarife, Konfiguration und Webhooks

- **Der Free-Tarif und Premium** — nach der Beta hat der Free-Tarif Grenzen, und Premium hebt sie auf: Siehe [Was Premium freischaltet](/docs/premium/). Was du während der Beta aufbaust: Siehe [So funktioniert die Beta](/docs/beta/).
- **Konfiguration** — `/config app` legt Benachrichtigungen, den Verlauf, Erinnerungen, Zeitzone und Berechtigungen für den Server fest: Siehe [/config app](/docs/configuration/).
- **Webhooks** (Premium) senden eine HTTP-Anfrage, die du definierst, wenn eine Aufgabe erledigt oder wieder geöffnet wird. Sie nehmen `{{ }}`-Tokens und nur öffentliche `https`-Adressen: Siehe [/config webhook](/docs/config-webhook/).
- **Dort Bescheid, wo es zählt** — kann TTM nicht im Kanal einer Liste schreiben, sagt es der Person, die gehandelt hat, privat. Auch ein fehlgeschlagener Webhook bekommt eine Warnung: Siehe [Der Bot sagt, dass eine Berechtigung fehlt](/docs/troubleshooting/#the-bot-says-a-permission-is-missing) und [Wenn ein Webhook fehlschlägt](/docs/webhooks/#when-a-webhook-fails).
- **Lokalisierte Oberfläche** — die Texte des Bots und einige Befehlsnamen erscheinen in deiner Sprache: Siehe [Befehlsnamen in deiner Sprache](/docs/commands/#command-names-in-your-language). Diese Seite arbeitet mit der Übersetzung deines Browsers.

---

<div class="callout"><div class="callout-t">Demnächst</div>Eine Aufgabenansicht nur für Besitzer und ein Fortschritts-Dashboard sind unterwegs. Diese Seite hält jeden Schritt fest.</div>
