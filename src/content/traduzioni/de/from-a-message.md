---
title: Von der Nachricht zur Aufgabe
description: "Mach aus einer Nachricht eine Aufgabe einer Liste oder eine neue Liste, über das Apps-Menü der Nachricht."
fonte: ce7e75e5ef64
---

Pläne beginnen oft im Chat: Jemand schreibt, was zu tun ist, und die Nachricht rutscht nach oben weg. TTM macht aus dieser Nachricht eine Aufgabe oder eine ganze Liste, ohne dass du sie von Hand abtippst. Klicke die Nachricht mit der rechten Maustaste an, oder halte sie auf dem Handy gedrückt, und öffne **Apps**: Dort findest du **Zu einer Liste hinzufügen** und **Neue Liste aus Nachricht**.

Beide funktionieren mit jeder Nachricht mit Text, deiner oder der einer anderen Person. Die Nachricht bleibt, wie sie ist: TTM reagiert nicht darauf und antwortet nicht darauf.

## Zu einer Liste hinzufügen

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/de/from-message-add-mobile.png" width="454" height="682" />
  <img src="/screens/de/from-message-add-desktop.png" width="884" height="458" loading="lazy" alt="Mias Nachricht in Discord mit geöffnetem Menü: Apps ist hervorgehoben, und im Menü daneben steht der Mauszeiger auf Zu einer Liste hinzufügen. Danach die Benachrichtigung von TTM im Kanal, Mia: ich habe eine Aufgabe aus einer Nachricht hinzugefügt. Darunter, mit Mia als Autorin, die neue Aufgabe: 5 Nicht vergessen: Pizza fürs Finale bestellen (link)." />
</picture>

Die Nachricht wird eine Aufgabe am Ende einer Liste des Kanals, mit einem Link zurück zur Nachricht.

Mit **einer einzigen Liste** im Kanal geht die Aufgabe direkt dorthin. Bei **mehreren Listen** fragt TTM, in welche: Das Menü zeigt sie von der zuletzt geänderten an, jede mit der Zahl der erledigten Aufgaben. Die Benachrichtigung im Kanal sagt es, wie bei den anderen Aktionen auf einer Liste.

**Nur die Listen dieses Kanals.** Listen anderer Kanäle erscheinen nicht. Die Aufgabe bleibt bei dem Gespräch, aus dem sie kommt: Wer die Liste liest, findet die Nachricht im selben Kanal. Ein anderer Kanal kann außerdem eigene Berechtigungen haben, mit Listen, die du nicht sehen oder nutzen darfst.

Die Aufgabe ist der Text der Nachricht:

- **In einer Zeile.** Zeilenumbrüche werden zu Leerzeichen.
- **Mit einem Link zurück.** Die Aufgabe endet mit *(link)*: Klicke darauf, um die Nachricht zu öffnen. In der **Sammelbearbeitung** steht `[link](🔗1)`, wie bei jedem anderen [Link](/docs/writing-a-list/#links-and-emoji-by-name).
- **So, wie sie geschrieben wurde.** Ein von Hand getipptes `@Name`, ein `#` oder ein Datum bleiben Text: Die Aufgabe hat weder Besitzer noch Erinnerung. Echte Erwähnungen von Personen und Rollen werden zu [Tags](/docs/owners-and-tags/#tags), und niemand wird benachrichtigt.
- **Discord-Daten ausgeschrieben.** Ein Discord-Datum in der Nachricht, wie `<t:1765213200:F>`, wird zu einem geschriebenen Datum in deiner Zeitzone, damit es nicht verschwindet.
- **Bis zu 1000 Zeichen**, das Maximum einer Aufgabe, Link eingeschlossen. Eine längere Nachricht wird mit «…» gekürzt, und eine Nachricht, die nur du siehst, sagt es dir.

Die Aufgabe hat weder Besitzer noch Erinnerung: Füge sie mit der [zweiten Reihe](/docs/channel-tasks/#the-second-row) unter der Liste hinzu. Die [Benachrichtigung](/docs/configuration/#notification-mode) geht raus wie bei jeder Änderung der Liste. Bei eingeschaltetem Verlauf sagt eine Zeile im Thread der Liste, wer eine Aufgabe aus einer Nachricht hinzugefügt hat.

### Wenn nichts hinzugefügt wird

TTM sagt dir warum, in einer Nachricht, die nur du siehst:

- **Im Kanal gibt es keine Liste.** Erstelle eine mit `/liste-erstellen` oder nutze **Neue Liste aus Nachricht**. In einem Thread gibt es nie eine: Listen leben nicht in Threads.
- **Die Nachricht hat keinen Text**, nur ein Bild, ein Embed oder einen Sticker.
- **Die Nachricht ist eine TTM-Liste.** Eine Liste kann keine Aufgabe werden.
- **Die Liste ist voll**: Für eine weitere Aufgabe ist kein Platz.
- **Jemand anderes bearbeitet die Liste.** Versuche es erneut, wenn die Person fertig ist.
- **Die Liste ist in der Activity geöffnet.** Füge die Aufgabe dort hinzu oder versuche es später.
- **Die Liste gibt es nicht mehr**: Sie wurde gelöscht oder versiegelt, nachdem das Menü sie gezeigt hatte.
- **Das Menü ist abgelaufen.** Es gilt 15 Minuten: Nutze **Zu einer Liste hinzufügen** erneut auf der Nachricht.
- **Du darfst TTM in diesem Kanal nicht nutzen**, wegen der [Berechtigungen](/docs/configuration/#sync-permissions) des Servers.

## Neue Liste aus Nachricht

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/de/from-message-new-mobile.png" width="454" height="939" />
  <img src="/screens/de/from-message-new-desktop.png" width="884" height="546" loading="lazy" alt="Leos Nachricht in Discord, ein Titel und eine Liste mit einer Unteraufgabe, mit geöffnetem Menü: Apps ist hervorgehoben, und der Mauszeiger steht auf Neue Liste aus Nachricht. Danach das Formular Erstelle deine Aufgabenliste, mit der Nachricht ausgefüllt: der Titel Samstagsturnier und eine Aufgabe pro Zeile, die Unteraufgabe eingerückt und der Link zurück zur Nachricht an der ersten Aufgabe." />
</picture>

Die Nachricht wird eine neue Liste, eine Aufgabe pro Zeile.

Das Erstellungsformular von `/liste-erstellen` öffnet sich, mit der Nachricht ausgefüllt. Korrigiere, was nötig ist, und sende es ab: Die Liste erscheint im Kanal, wie bei `/liste-erstellen`. Das Formular öffnet sich sofort, auch wenn dein Server zuerst die Erklärung zeigt: Der Text steht schon da.

So wird das Formular ausgefüllt:

- **Der Titel.** Hat die Nachricht mehrere Zeilen und ist die erste kein Listeneintrag, wird die erste Zeile zum Titel, ohne den Doppelpunkt am Ende. Sonst ist der Titel leer: Schreib einen, das Formular verlangt ihn. Ein Titel von mehr als 90 Zeichen wird gekürzt.
- **Die Aufgaben.** Jede andere nicht leere Zeile wird zu einer Aufgabe. Die Aufzählungszeichen `*` und `•` und die Nummern `1.` und `1)` werden zu einem Bindestrich `-`; eine Zeile ohne ihn bekommt einen.
- **Unteraufgaben.** Ein eingerückter Eintrag wird zur Unteraufgabe des Eintrags darüber, wie in [Aufgaben und Unteraufgaben](/docs/writing-a-list/#tasks-and-subtasks). Die erste Aufgabe kann keine Unteraufgabe sein.
- **Überschriften und Zitate** verlieren ihr Zeichen. Leere Zeilen fallen weg.
- **Erwähnungen** von Personen und Rollen werden zu Tags. Eine Erwähnung mit Doppelpunkt am Zeilenanfang, wie `@Ava: Raum buchen`, macht diese Person zum [Besitzer](/docs/writing-a-list/#owners-the-mention-with-a-colon): Prüfe das im Formular, bevor du speicherst.
- **Der Link zurück** zur Nachricht schließt die erste Aufgabe ab.

Der Text endet bei der letzten ganzen Zeile, die in die 4000 Zeichen des Formulars passt. Die anderen Grenzen einer Liste, 50 Aufgaben und die Länge einer Nachricht, werden beim Speichern geprüft, mit ihren üblichen Meldungen.

### Wenn sich das Formular nicht öffnet

- **Die Nachricht hat keinen Text.**
- **Die Nachricht ist eine TTM-Liste.** Um sie zu kopieren, nutze **Liste klonen** unter **Mehr**.
- **Die Nachricht steht in einem Thread.** Listen leben in Textkanälen und im Chat der Sprachkanäle.
- **Du darfst `/liste-erstellen` in diesem Kanal nicht nutzen**, wegen der [Berechtigungen](/docs/configuration/#sync-permissions) des Servers. Wer den Server verwaltet, kann die beiden Befehle auch unter *Servereinstellungen → Integrationen* einschränken.

## Wie es weitergeht

- [Eine Liste von Hand bearbeiten](/docs/writing-a-list/) — was der Text einer Liste enthalten kann.
- [Eine Aufgabe im Kanal bearbeiten](/docs/channel-tasks/) — Besitzer, Tags und Erinnerung für die neue Aufgabe.
