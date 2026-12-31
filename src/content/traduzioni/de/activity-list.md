---
title: "An einer Liste in der Activity arbeiten"
description: "Die Kästchen, die erste Reihe, das Panel einer Aufgabe (Anstupser, Inhalt, Besitzer, Tag, Erinnerung und Webhook) und wer was bearbeitet."
fonte: 88f79faa58c7
---

In der Activity ist die Liste eine eigene Seite: ein Kästchen vor jeder Aufgabe, eine Reihe Buttons oben und ein Panel für jede Aufgabe. Es gelten die Regeln des Kanals: Besitzer, Servereinstellungen, Tarifgrenzen. Was jede Funktion tut: [Besitzer und Tags](/docs/owners-and-tags/), [Erinnerungen](/docs/reminders/), [Webhooks](/docs/webhooks/), [Listenaktionen](/docs/list-actions/).

Unter der Liste hilft eine Zeile allen, die neu sind: *Du weißt nicht, wo du anfangen sollst? Tippe auf das Kästchen einer Aufgabe, um sie abzuhaken, oder auf ihren Text, um sie zu bearbeiten.* Sie folgt den [Tipps](/docs/configuration/#tips) des Servers, wie im Kanal.

## Die erste Reihe

Diese Buttons wirken auf die ganze Liste.

|  | Button | Was er tut |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Anleitung** | Eine kurze Anleitung zur Activity, auf fünf Seiten. |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Liste bearbeiten** | Der Titel und die ganze Liste als Text: Siehe [Liste bearbeiten](#edit-the-list). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Liste bereinigen** | Entfernt die erledigten Aufgaben: Siehe [Liste bereinigen und Alle wieder öffnen](#clean-the-list-and-reopen-all). |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Alle wieder öffnen** | Setzt die erledigten Aufgaben wieder auf offen; **Neues Datum** verschiebt ihre Erinnerungen. |
| <img class="inline-ic" src="/icons/back.png" alt="" /> | **Verlassen** | Bringt die Liste in den Kanal zurück: Siehe [Zurück in den Kanal](/docs/activity/#back-to-the-channel). |

Über der Reihe führt dich **Startseite** zur [Startseite des Kanals](/docs/activity/#the-home-of-the-channel), **News** <img class="inline-ic" src="/icons/news.png" alt="" /> öffnet die letzte Neuigkeit von TTM und das Zahnrad öffnet [deine Einstellungen](/docs/activity/#your-settings). Klonen, Herunterladen, Versiegeln und Löschen sind nicht hier: Sie [bleiben im Kanal](/docs/activity/#what-stays-in-the-channel).

## Eine Aufgabe abhaken

**Tippe auf das Kästchen** vor einer Aufgabe, um sie abzuhaken, und tippe noch einmal, um sie wieder zu öffnen. Eine Gruppe nimmt ihre Unteraufgaben mit und ist abgehakt, wenn alle es sind, wie im Kanal. Jede Aufgabe, die sich ändert, löst ihren [Webhook](#webhook) aus, Unteraufgaben und Gruppe eingeschlossen, wie im Kanal.

## Das Panel einer Aufgabe

<picture class="screen-steps" data-schermata="activity-task-reminder">
  <img alt="Die Liste in der Activity, mit dem Zeiger auf dem Text von Aufgabe 4, Das Finale streamen. Dann das Panel dieser Aufgabe mit Erinnerung in Blau: ein Hinweis, dass du beim Speichern zum Besitzer wirst, weil die Aufgabe keinen hat, Datum und Uhrzeit in zehn Minuten, die Zeitzone von Rom und Speichern." />
</picture>

**Tippe auf den Text einer Aufgabe**, um ihr Panel zu öffnen, mit dem Titel *Wähle, was du an Aufgabe … ändern möchtest*. Es hat die Buttons der zweiten Reihe des Kanals, **Anstupser**, **Besitzer**, **Tag**, **Erinnerung** und **Webhook**, und dazu **Inhalt**, den es nur hier gibt: Im Kanal änderst oder löschst du den Text einer Aufgabe in der **Sammelbearbeitung**. Der **Anstupser** ist ein Tippen, unten erklärt; jeder der anderen wechselt durch drei Farben:

- <span class="c-grey">Grau</span>: aus.
- <span class="c-blue">Blau</span>: ändern, das Panel zeigt die Felder und **Speichern**.
- <span class="c-red">Rot</span>: löschen, das Panel zeigt **Löschen**. Bei einer Aufgabe, in der es nichts zu löschen gibt, sagt der Satz oben es, zum Beispiel *Kein Besitzer zum Entfernen*, und **Löschen** bleibt aus.

Ein drittes Tippen macht den Button wieder grau. Nichts passiert, bis du auf **Speichern** oder **Löschen** tippst. Nach einer Aktion bleibt das Panel bei derselben Aufgabe, mit grauen Buttons, bereit für die nächste Änderung. Es schließt mit **Schließen**, mit einem Tippen außerhalb oder von selbst nach 30 Sekunden ohne Aktivität.

Solange das Panel offen ist, ist die Aufgabe für die anderen gesperrt: Siehe [Wer bearbeitet was](#who-is-editing-what).

## Anstupser<img class="inline-ic" src="/icons/nudge.png" alt="" />

**Tippe darauf**, um den Besitzer der Aufgabe sofort zu erinnern: TTM schickt im Kanal der Liste eine Nachricht, die ihn erwähnt, mit der Aufgabe. Es gibt keine zweite Farbe und nichts zu speichern: Das Panel sagt *Anstupser gesendet*, und die Aufgabe bleibt, wie sie war. Anders als bei den übrigen Änderungen, deren Erwähnungen mit der Zusammenfassung am Ende der Sitzung ankommen, geht der Anstupser sofort raus.

## Inhalt<img class="inline-ic" src="/icons/task.png" alt="" />

<picture class="screen-steps" data-schermata="activity-content">
  <img alt="Das Panel von Aufgabe 4, Das Finale streamen, mit dem Titel Wähle, was du an Aufgabe 4 ändern möchtest, und dem Zeiger auf Inhalt, dem zweiten Button. Dann ist Inhalt blau: Text der Aufgabe enthält Das Finale streamen, bereit zum Ändern. Darunter eine Zeile dazu, wie man Kanäle und Rollen erwähnt, dann Schließen und Speichern, noch deaktiviert." />
</picture>

**Blau** zeigt den Text der Aufgabe, um ihn zu ändern, mit Kanälen als Namen, etwa `#general`. Dort getippte Besitzer, Tags, Erinnerungen und Webhooks werden entfernt: Sie haben ihre eigenen Buttons. Ein Besitzer, den TTM nicht kennt, wird nicht gespeichert: Die Meldung schickt dich zu **Besitzer**.

**Rot** löscht die Aufgabe. Eine Gruppe mit Unteraufgaben zu löschen, fragt dich vorher, wie im Kanal. Die letzte Aufgabe einer Liste lässt sich nicht löschen: Eine Liste kann nicht leer bleiben. Um die ganze Liste zu löschen, nutze den Kanal.

## Besitzer<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="activity-owner">
  <img alt="Das Panel von Aufgabe 4, Das Finale streamen, mit dem Zeiger auf Besitzer, dem dritten Button. Dann ist Besitzer blau: Die Aufgabe hat keinen Besitzer, also ist Sam (du) schon gewählt. Darunter die Suche nach Personen und Rollen, dann Mia unter Jetzt in der Activity, zum Hinzufügen. Speichern ist schon aktiv." />
</picture>

**Blau** zeigt eine Suche über die Personen und Rollen des Servers, mit denen zuerst, die in der Activity sind. Tippe auf einen Namen, um ihn hinzuzufügen, tippe noch einmal, um ihn zu entfernen, dann **Speichern**. Entferne alle Namen, und **Speichern** entfernt den Besitzer, wie es **Rot** tut.

**Um eine Aufgabe zu übernehmen**, die keinen Besitzer hat, drücke **Besitzer**, bis er blau wird: Dein Name ist schon gewählt, **Speichern** macht die Aufgabe also zu deiner.

Um sie stattdessen jemand anderem zu geben, tippe auf dessen Namen: Er tritt an die Stelle deines. Eine Aufgabe, die schon einen Besitzer hat, zeigt ihn und ändert sich nur, wenn du jemanden wählst.

Mehrere Personen bei einer Aufgabe erfordern Premium: Siehe [Premium](#premium).

**Rot** entfernt den Besitzer und auch seine Erinnerung: Niemand ist mehr übrig, der sie bekommt. Wurde die Erinnerung noch nicht ausgelöst, bittet dich das Panel vorher um Bestätigung.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="activity-tag">
  <img alt="Aufgabe 4, Das Finale streamen, hat die Tags @Coaches und @Mia; der Zeiger steht auf Tag, dem vierten Button ihres Panels. Dann ist Tag blau: @Coaches und Mia sind schon gewählt, Sam (du) ist hinter ihnen hinzugefügt. Speichern, schon aktiv, fügt dich also hinzu." />
</picture>

**Blau** zeigt die Tags, die die Aufgabe jetzt hat, schon ausgewählt. Füge Personen oder Rollen aus der Suche hinzu und entferne sie, bis zu 25, dann **Speichern**: Die Aufgabe bekommt genau die Menge, die du siehst. Es gibt keinen Überschreibmodus und keine Live-Bearbeitung: Du startest immer von den aktuellen Tags.

**Um dich zu den Tags hinzuzufügen**, drücke **Tag**, bis er blau wird: Bist du nicht unter den Tags, ist dein Name schon hinter ihnen hinzugefügt, **Speichern** fügt dich also hinzu. Um stattdessen jemand anderen zu taggen, tippe auf dessen Namen: Er tritt an die Stelle deines. Ändert jemand die Tags, während du schaust, fügt dich **Speichern** trotzdem zu den neuen hinzu.

Entferne sie alle, und **Speichern** entfernt alle Tags, wie es **Rot** tut.

**Rot** entfernt alle Tags. In beiden Fällen behält eine Aufgabe, die nur aus Tags besteht, sie, denn ohne sie hätte sie keinen Text.

## Erinnerung<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="activity-reminder">
  <img alt="Das Panel von Aufgabe 4 mit Erinnerung in Blau: der Hinweis, dass du beim Speichern zum Besitzer wirst, Datum, Uhrzeit und das Feld Zeitzone mit der Zeitzone von Rom, darauf der Zeiger. Dann die Zeitzonen: die Suche, Stadt, Land, Europe/Berlin oder +5:30, und unter Deine Zeitzonen Rom, die Zeitzone dieses Geräts und des Servers." />
</picture>

**Blau** zeigt **Datum**, **Uhrzeit** und **Zeitzone** zusammen und die Wiederholungen, wenn sie zutreffen.

- Eine **neue** Erinnerung beginnt bei zehn Minuten ab jetzt, mit schon eingeschaltetem **Speichern**.
- Eine **bestehende** Erinnerung zeigt ihre Werte. **Speichern** bleibt aus, bis du etwas änderst.

Tippe auf **Zeitzone**, um sie zu wählen: Suche nach Stadt, Land, einem Namen wie `Europe/Rome` oder einem Versatz wie `+5:30`.

- *Deine Zeitzonen* listet die auf, die für dich zählen: die dieses Geräts, deine eigene, die des Servers.
- Eine Zeile unter dem Feld sagt dir, woher die Zone kommt: deine, die dieses Geräts oder die des Servers, mit **Einstellungen**, um deine zu wählen. Eine andere Zone gilt nur für dieses Datum: Siehe [Deine Zeitzone](/docs/reminders/#your-time-zone).
- *Auf diesem Gerät* zeigt denselben Moment in der Zeit deines Geräts, wenn die Zone eine andere ist.

**Rot** entfernt die Erinnerung.

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="activity-webhook">
  <img alt="Das Panel von Aufgabe 4, Das Finale streamen, mit dem Zeiger auf Webhook, dem letzten Button. Dann ist Webhook blau: die Webhooks des Servers mit Namen, jeder mit dem Zeitpunkt, an dem er auslöst: Scrim-Ergebnisse beim Abschluss, Staff-Hinweise immer. Noch ist keiner gewählt, also ist Speichern deaktiviert." />
</picture>

Webhooks sind eine [Premium](/docs/premium/)-Funktion.

**Blau** listet die Webhooks des Servers mit Namen auf, jeden mit dem Zeitpunkt, an dem er auslöst: *beim Abschluss*, *bei Wiedereröffnung* oder *immer*. Die Adresse erscheint nie. Wähle einen, dann **Speichern**.

**Rot** entfernt den Webhook von der Aufgabe.

## Liste bearbeiten<img class="inline-ic" src="/icons/edit.png" alt="" />

<picture class="screen-steps" data-schermata="activity-edit">
  <img alt="Die Liste, in der Leo der Besitzer von Aufgabe 3 ist und Sam der von Aufgabe 4, die eine Erinnerung hat. Der Zeiger steht auf Liste bearbeiten, dem zweiten Button der ersten Reihe. Dann das Fenster Bearbeite deine Aufgabenliste: In Titel der Liste steht Samstagsturnier, in Aufgabenliste die ganze Liste als Text, mit @Leo, @Sam und dem Datum der Erinnerung. Unter dem Text die Zeile für jemand Neues mit So schreibst du die Liste, dann Die Liste ist für die anderen gesperrt, bis du speicherst oder abbrichst. Unten Abbrechen und Speichern." />
</picture>

**Liste bearbeiten** zeigt den Titel und jede Aufgabe als Text, im Format, das unter [Eine Liste von Hand bearbeiten](/docs/writing-a-list/) erklärt wird: derselbe Text wie bei der **Sammelbearbeitung** des Kanals, nach denselben Regeln gelesen: Personen, Rollen und Kanäle mit Namen, Erinnerungsdaten in deiner Zeitzone.

Eine Zeile unter dem Text sagt, wie man jemand Neuen hinzufügt, und verlinkt auf [Eine Liste von Hand bearbeiten](/docs/writing-a-list/#people-roles-and-channels-by-name). Ändere, was du brauchst, und speichere.

## Liste bereinigen<img class="inline-ic" src="/icons/clean.png" alt="" /> und Alle wieder öffnen<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="activity-clean">
  <img alt="Die Liste mit zwei abgehakten Aufgaben, 1 Die Sprachkanäle buchen und 2.1 Die Anmeldungen sammeln. Der Zeiger steht auf Liste bereinigen, dem dritten Button der ersten Reihe. Dann das Fenster Liste bereinigen: Die 2 erledigten Aufgaben aus Samstagsturnier entfernen? Darunter: Die Zusammenfassung am Ende der Sitzung nennt die Anzahl der entfernten Aufgaben. Unten Abbrechen und Bereinigen, in Rot." />
</picture>

**Liste bereinigen** bittet dich vorher um Bestätigung. Die Zusammenfassung am Ende der Sitzung hält fest, wie viele Aufgaben du entfernt hast. Ist keine Aufgabe erledigt oder sind es alle, sagt sie es und ändert nichts.

<picture class="screen-steps" data-schermata="activity-reopen">
  <img alt="Alle Aufgaben der Liste sind abgehakt und der grüne Balken ist voll; Das Finale streamen hat außerdem eine Erinnerung. Der Zeiger steht auf Alle wieder öffnen, dem vierten Button der ersten Reihe. Dann das Fenster Alle wieder öffnen: Die 6 erledigten Aufgaben von Samstagsturnier wieder öffnen? Alle Aufgaben sind wieder offen und die verknüpften Webhooks werden aufgerufen. Ein Hinweis erklärt Neues Datum, das auch die Erinnerungen verschiebt. Unten Abbrechen, Neues Datum und Wieder öffnen." />
</picture>

**Alle wieder öffnen** bittet dich jedes Mal um Bestätigung. **Neues Datum** im selben Fenster verschiebt die Erinnerungen der Aufgaben, die du wieder öffnest. Das Wiedereröffnen löst die Webhooks zur Wiedereröffnung der Aufgaben aus, die du wieder öffnest. Was beide Aktionen ändern: [Listenaktionen](/docs/list-actions/).

## Grenzen und Sonderfälle

### Wenn das Abhaken abgelehnt wird

Wird ein Haken abgelehnt, sagt dir eine Sprechblase am Kästchen, warum: Eine Aufgabe mit Besitzer können nur ihr Besitzer und alle mit *Nachrichten verwalten* im Kanal abhaken (siehe [Wer eine Aufgabe abhaken darf](/docs/core-concepts/#who-can-tick-a-task)). Bei einer Aufgabe, die jemand anderes bearbeitet, sagt die Sprechblase, wer.

### Wer angestupst werden kann

Er braucht eine Aufgabe mit Besitzer, die noch nicht erledigt ist: Ohne sagt das Panel es und schickt nichts. Eine Aufgabe von dir bekommt keinen Anstupser, denn er erinnert jemand anderen: Dort ist der Button grau, auch wenn du zu den Personen einer Rolle gehörst, die TTM erstellt hat. Dieselbe Person kann in einer Liste alle 30 Minuten einen bekommen, wie im Kanal: Siehe [Anstupser](/docs/channel-tasks/#nudge).

### Premium

- Eine Person oder eine Rolle genügt in jedem Tarif.
- Mehrere Personen werden zu einer Rolle, die TTM erstellt, in Premium: Siehe [Die Rollen, die TTM erstellt](/docs/owners-and-tags/#the-roles-ttm-creates). Fehlt etwas, bleibt **Speichern** aus und das Panel sagt, warum.

Die drei Wiederholungsmenüs erscheinen in Premium, bei eingeschaltetem Schalter für [wiederkehrende Erinnerungen](/docs/reminders/#repeating-reminders-and-the-plan), oder wenn sich die Erinnerung schon wiederholt: Siehe [Die Wiederholungsfelder](/docs/reminders/#the-repetition-fields).

### Regeln für Erinnerungen

**Speichern** bleibt aus bei einem Datum, das vergangen ist oder weniger als 5 Minuten entfernt liegt: *Das Datum ist bereits vergangen* sagt dir, ein neues zu wählen.

Eine abgehakte Aufgabe kann keine Erinnerung bekommen. Bei einer Aufgabe ohne Besitzer sagt das Panel, dass du mit dem Speichern ihr Besitzer wirst.

### Webhooks, die es nicht mehr gibt

Ein Webhook, den es nicht mehr gibt, erscheint oben, markiert mit *gibt es nicht mehr*, damit du einen anderen wählen kannst. Hat der Server keinen, sagt das Panel, dass sie mit [/config webhook](/docs/config-webhook/) erstellt werden.

### Die Liste während der Bearbeitung

Die Liste ist für die anderen gesperrt, ab dem Moment, in dem sie sich öffnet, bis du speicherst oder abbrichst: **Abbrechen**, das ✕ und ein Tippen außerhalb entsperren sie. Das Fenster schließt sich von selbst nach 30 Sekunden ohne Aktivität. Lässt sich der Text nicht speichern, erscheinen die Probleme darunter: Siehe [Wenn der Text sich nicht speichern lässt](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Wer bearbeitet was

<picture class="screen-steps" data-schermata="activity-lock">
  <img alt="Was die anderen sehen, während Sam Aufgabe 4, Das Finale streamen, bearbeitet: Ihr Kästchen ist blass, und der Zeiger steht darauf. Dann die weiße Sprechblase am Kästchen: @Sam bearbeitet gerade diese Aufgabe: Versuche es erneut, wenn die Person fertig ist." />
</picture>

Zwei Personen ändern nie dasselbe gleichzeitig:

- Deine erste Änderung an einer Aufgabe sperrt sie für die anderen. Ein Tippen auf ihr Kästchen sagt ihnen, wer sie bearbeitet; die anderen Aufgaben bleiben frei.
- Solange jemand eine Aufgabe ändert, warten **Liste bearbeiten**, **Liste bereinigen** und **Alle wieder öffnen** und sagen, auf wen sie warten.
- **Liste bearbeiten** sperrt die ganze Liste: Die Kästchen kommen zurück, wenn die Person fertig ist.

Ändert jemand anderes eine Aufgabe, leuchtet ihre Zeile einen Moment lang grün auf: So siehst du, was sich geändert hat.

Eine Bearbeitung, die 20 Sekunden liegen bleibt, fragt *Keine Aktivität erkannt: Die Bearbeitung wird in 10 Sekunden geschlossen*; bei 30 schließt sie und was nicht gespeichert wurde, geht verloren. Lesen hat keine Zeitgrenze.

Ändert jemand dasselbe kurz bevor du speicherst, entscheidest du: **Überschreiben**, was deine Änderung speichert und die der anderen Person verliert; **Neu laden**, mit deinem Text unten zum Kopieren; oder **Abbrechen**.

All das gilt nur in der Activity. Im Kanal wird die Liste nie gesperrt: Alle nutzen sie weiter, und wer als Zweites speichert, entscheidet. Beides im Vergleich: [Wenn zwei Personen dieselbe Liste bearbeiten](/docs/the-task-list/#when-two-people-edit-the-same-list).

## Wie es weitergeht

- [Die Activity](/docs/activity/): wie du hineinkommst, die Startseite des Kanals und zurück in den Kanal.
- [Eine Aufgabe im Kanal bearbeiten](/docs/channel-tasks/): dieselben fünf Buttons, unter der Liste im Kanal.
- [FAQ](/docs/troubleshooting/#in-the-activity): schnelle Antworten auf die häufigsten Probleme.
