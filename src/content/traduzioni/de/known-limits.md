---
title: "Bekannte Grenzen"
description: "Die Obergrenzen für Listen, Aufgaben, Erinnerungen und mehr: Die meisten kommen von Discord selbst, und so arbeitest du damit."
fonte: 6eeea00ec0c4
---

Team Tasks Manager arbeitet komplett innerhalb von Discord, deshalb sind die meisten Grenzen unten nicht die Entscheidung von TTM. Sie kommen von Discord selbst. Zum Beispiel: wie lang eine Nachricht sein darf, wie viele Menüs in eine Nachricht passen. Wo eine Grenze von Discord kommt, sagen wir es dazu.

## Listen und Aufgaben

| Grenze | Wert | Warum |
| :--- | :--- | :--- |
| Genutzte Listen pro Server | **3** im Free-Tarif | Siehe [So funktionieren die drei Plätze](/docs/premium/#how-the-three-places-work). |
| Zeichen pro Liste | **4000** | Die ganze Liste wird in einem einzigen Discord-Feld bearbeitet, und Discord begrenzt dieses Feld auf 4000 Zeichen. Gezählt wird *alles, was angezeigt wird*: Aufgabentext, Kästchen, eine eventuelle Erinnerungszeit und ein Zeilenumbruch pro Zeile, nicht nur das, was du tippst. TTM lässt einen kleinen Sicherheitsabstand unter der harten Grenze. |
| Einträge pro Liste | **50** (Aufgaben + Unteraufgaben) | Discord erlaubt 5 Komponentenreihen pro Nachricht und bis zu 25 Optionen pro Dropdown. TTM reserviert Reihen für die Aktions-Buttons, sodass insgesamt 50 auswählbare Einträge übrig bleiben, Unteraufgaben eingeschlossen. Dein Tarif kann niedriger liegen: siehe [Was Premium freischaltet](/docs/premium/). |
| Titel der Liste | **90** Zeichen | Die Fenster zum Erstellen, Bearbeiten und Klonen lassen dich nicht mehr eingeben. Der Titel benennt auch das Menü der Liste und ihren Verlaufs-Thread, die Discord kurz hält. |
| Importierte Datei | `.txt`, bis zu **64 KB** | `/liste-erstellen` importiert nur die Datei, die **Herunterladen** erzeugt. Was sonst noch geprüft wird: siehe [`/liste-erstellen`](/docs/commands/#create-list). |

<div class="callout"><div class="callout-t">An eine Grenze gestoßen?</div>Verteile die Arbeit auf mehrere Listen. Zwei gezielte Listen lesen sich leichter als eine, die ausgereizt ist, und jede hat ihre eigenen Erinnerungen, Besitzer und Tags.</div>

**Herunterladen gibt dir immer eine Datei.** Eine normale Discord-Nachricht ist auf 2000 Zeichen begrenzt. Deshalb postet **Herunterladen**, im Panel **Mehr** <img class="inline-ic" src="/icons/other.png" alt="" /> unter der Liste im Kanal, die Liste nie als Text.

Es schickt dir eine `.txt`-Datei, nur dir, in einer Nachricht, die nur du sehen kannst. Es ist dieselbe Datei, die `/liste-erstellen` wieder importieren kann.

**Die Nachricht zu löschen ist nicht dasselbe, wie die Liste zu löschen.** Die Liste behält ihren Platz, und ihre Erinnerungen kommen weiter an: siehe [Was mit einer vierten Liste passiert](/docs/premium/#what-happens-to-a-fourth-list).

## Listen von Listen

| Grenze | Wert | Warum |
| :--- | :--- | :--- |
| Listen in einer Liste von Listen | **40** | Eine Discord-Nachricht fasst 6000 Zeichen. Jede Zeile verbraucht davon etwa 120 vor ihrem Titel: das Symbol und den Link zur Nachricht der Liste. |
| Titel in einer Liste von Listen | Bei Bedarf mit «…» gekürzt | Damit 40 Listen immer in die Nachricht passen. |

**Lange Titel werden gekürzt, kurze bleiben ganz.** TTM sucht die größte Länge, die passt, und kürzt nur die Titel, die länger sind, mit «…» am Ende. Die Liste selbst behält ihren ganzen Titel.

TTM lehnt eine Liste von Listen nur ab, wenn sie nicht einmal mit jedem Titel auf 6 Zeichen passen würde, und dafür braucht es viele lange Gruppennamen. Die Nachricht sagt, um wie viele Zeichen es zu viel ist.

**Sie aktualisiert sich nicht von selbst.** Im Kanal zeigt eine Liste von Listen die Listen so, wie sie beim Zeichnen waren, bis jemand **Aktualisieren** drückt: siehe [Sie aktualisiert sich nicht von selbst](/docs/lists-of-lists/#it-doesnt-update-by-itself).

## Erinnerungen

| Grenze | Wert | Warum |
| :--- | :--- | :--- |
| Gleichzeitig wartende Erinnerungen | **10** im Free-Tarif | Siehe [Was Premium freischaltet](/docs/premium/). |
| Wiederholungen pro Erinnerung | **bis zu 50** mit Premium, keine mit Free | Wiederkehrende Erinnerungen sind eine Premium-Funktion: Im Free-Tarif ist jede Erinnerung ein Einzelereignis. Mit Premium kann eine Erinnerung insgesamt höchstens 50-mal ankommen, die erste eingeschlossen; wähle **1 Mal** für eine einmalige Erinnerung. Im Text einer Liste, in der **Sammelbearbeitung** oder in **Liste bearbeiten** zählt das Tripel die Wiederholungen nach der ersten: höchstens 49. |
| Wie bald eine Erinnerung ausgelöst werden kann | **5 Minuten** ab jetzt | Das Startdatum muss mindestens fünf Minuten in der Zukunft liegen, damit der Scheduler Zeit hat, sie aufzunehmen. |
| Wie pünktlich eine Erinnerung ist | innerhalb von etwa **10 Sekunden** | Gleichzeitig fällige Erinnerungen werden auf bis zu zehn Sekunden verteilt, um innerhalb der Rate-Limits von Discord zu bleiben. Die Erinnerung kommt trotzdem in der richtigen Minute an. |

Wiederholungen gibt es nur in einem Tarif, der wiederkehrende Erinnerungen enthält, und nur, wenn **Wiederkehrende Erinnerungen** in [/config app](/docs/configuration/#recurring-reminders) eingeschaltet ist. Standardmäßig ist jede Erinnerung ein Einzelereignis. Wiederkehrende Erinnerungen, die du schon hast, werden in jedem Fall weiter ausgelöst: siehe [Wiederkehrende Erinnerungen](/docs/reminders/#repeating-reminders-and-the-plan).

### Erinnerungen per Direktnachricht

Die Erinnerung an eine Person kommt per Direktnachricht an und hängt deshalb von den DM-Einstellungen des Besitzers ab. Nimmt der Besitzer keine Direktnachrichten von Servermitgliedern an, lehnt Discord die Nachricht ab, und diese Erinnerung kommt nicht an. Dasselbe passiert, wenn der Besitzer keinen Server mehr mit dem Bot teilt.

Um Direktnachrichten von den Mitgliedern eines Servers anzunehmen, klicke auf den Servernamen und dann auf *Datenschutzeinstellungen*.

Nach einer abgelehnten Nachricht merkt sich TTM das und versucht es **6 Stunden** lang nicht erneut bei dieser Person. Danach versucht es TTM wieder, und die erste Direktnachricht, die durchkommt, hebt die Pause auf.

### Erinnerungen an eine Rolle

Wenn der Besitzer einer Aufgabe eine Rolle ist, ist die Erinnerung eine Nachricht im Kanal der Liste, die die Rolle erwähnt. Discord macht aus der Erwähnung nur in einem dieser Fälle eine Benachrichtigung:

- Die Rolle darf von jedem erwähnt werden: In *Servereinstellungen → Rollen* kann die Rolle von allen per @ erwähnt werden;
- der Bot hat die Berechtigung *@everyone, @here und alle Rollen erwähnen* im Kanal der Liste. Der Einladungslink gewährt sie.

Sonst erscheint die Nachricht im Kanal, und niemand bekommt eine Benachrichtigung. TTM warnt dich, wenn du so eine Erinnerung einrichtest. Es warnt dich auch, wenn du eine solche Rolle zum Besitzer einer Aufgabe mit Erinnerung machst.

- **@everyone als Besitzer**: Es zählt nur die Berechtigung des Bots.
- **Eine Rolle, die TTM erstellt** für mehrere Besitzer, ist von Anfang an erwähnbar. Ihre Erinnerungen benachrichtigen sie auch ohne die Berechtigung, es sei denn, jemand schaltet diese Einstellung aus.
- **Eine gelöschte Rolle** bekommt gar keine Erinnerung. TTM sagt es dir, und die Lösung ist, einen anderen Besitzer zu wählen.

In jedem Fall werden nur die Mitglieder benachrichtigt, die den Kanal der Liste sehen können.

## Besitzer und Tags

Jede Aufgabe hat **einen Besitzer**: eine Person oder eine Rolle. Mit Premium können es auch bis zu 25 Personen sein, die sich eine Rolle teilen, die TTM für sie erstellt. 25 ist das Maximum des Besitzer-Menüs.

Eine Aufgabe kann **bis zu 25 Tags** tragen, die Benutzer oder Rollen, die benachrichtigt werden sollen: 25 ist das Maximum von Discord für ein Menü.

**Rollen, die TTM erstellt, zählen zu den 250 Rollen pro Server von Discord.** Bei 250 Rollen kann TTM keine neue erstellen und sagt es dir. Wann TTM seine Rollen löscht: siehe [Die Rollen, die TTM erstellt](/docs/owners-and-tags/#the-roles-ttm-creates).

**TTM sieht, wie viele Mitglieder eine Rolle hat, nicht wer sie sind.** Tauschst du in einer von TTM erstellten Rolle ein Mitglied gegen ein anderes, zeigt TTM weiter die Personen an, denen es die Rolle gegeben hat: siehe [Die Rollen, die TTM erstellt](/docs/owners-and-tags/#the-roles-ttm-creates).

## Webhooks

| Grenze | Wert |
| :--- | :--- |
| Webhooks pro Server | **25** mit Premium, im Free-Tarif keine neuen. Die Auswahl ist ein Discord-Dropdown, und 25 Optionen sind sein Maximum. |
| Name des Webhooks | bis zu **96** Zeichen \* |
| URL des Webhooks | bis zu **2000** Zeichen |

\* Die Grenze von Discord selbst ist 100, aber der Name reist zusammen mit einer
kurzen Markierung in der Kennung des Formularfelds, und auch diese Zeichen zählen: TTM prüft 96 und sagt es dir, wenn du darüber liegst. Die Fehlermeldung
nennt dieselbe Zahl, die du hier liest.

## Der Aktivitätsverlauf

Wenn der Verlauf eingeschaltet ist, postet TTM jede Aktion über einen Discord-Webhook in den Thread der Liste. Der Thread liegt neben der Liste oder im Verlaufskanal, der in [`/config app`](/docs/configuration/#history-tracking) gewählt wurde.

Discord erlaubt **15 Webhooks pro Kanal**, deshalb erstellt TTM **einen Webhook pro Kanal** und nutzt ihn für jede Liste in diesem Kanal weiter. Mit einem Verlaufskanal bedient ein einziger Webhook dort alle Listen des Servers. Name und Bild, die du bei jeder Nachricht siehst, werden pro Nachricht gesetzt, optisch ändert sich also nichts.

Hat ein Kanal die 15 von Discord schon erreicht (wegen anderer Bots oder Integrationen), kann der Verlauf einer neuen Liste nicht starten. Gib einen frei unter **Kanal bearbeiten → Integrationen → Webhooks**. Den Verlaufskanal prüft TTM, wenn du ihn wählst.

Wenn der Verlauf in einen Kanal umzieht, bleiben die Webhooks, die TTM in den Kanälen der Listen erstellt hat, dort ungenutzt: TTM verwendet sie wieder, wenn du zu **Neben jeder Liste** zurückkehrst. Um sie zu entfernen, lösche *TTM timeline* unter **Kanal bearbeiten → Integrationen → Webhooks** in jedem Kanal.

## Die Activity

Die Activity öffnet sich immer aus einem Kanal, und ihre Startseite zeigt nur die Listen dieses Kanals. Zwei Regeln, beide von Discord, halten die Listen anderer Kanäle draußen:

- **Jeder Kanal hat seine eigene Activity.** Discord startet in jedem Kanal eine eigene Activity und kann dich nicht von einer in die andere bringen. **Activity beitreten** unter einer Liste öffnet immer die Activity des Kanals dieser Liste.
- **Berechtigungen gelten Kanal für Kanal.** Wer in der Activity eines Kanals ist, darf einen anderen Kanal vielleicht nicht sehen. Auch die Berechtigungen von TTM und die [synchronisierten Berechtigungen](/docs/configuration/#sync-permissions) in `/config app` ändern sich von Kanal zu Kanal.

Um an einer Liste aus einem anderen Kanal zu arbeiten, geh in diesen Kanal und drücke **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" /> unter der Liste. Um alle Listen des Servers an einem Ort zu sehen, nutze eine [Liste von Listen](/docs/lists-of-lists/).

## Sprachkanäle

Listen funktionieren auch im Chat eines Sprachkanals, mit einem Unterschied: Neben ihnen gibt es keinen [Aktivitätsverlauf](#the-activity-timeline), weil Discord in Sprachkanälen keine Threads erlaubt. Um ihnen einen Verlauf zu geben, wähle einen Verlaufskanal in [`/config app`](/docs/configuration/#history-tracking): Dorthin gehen die Threads aller Listen, Sprachkanäle eingeschlossen.

Alles andere funktioniert wie in einem Textkanal: die Buttons, Benachrichtigungen, Erinnerungen, die [Activity](/docs/activity/), **Klonen**, **Herunterladen**, **Versiegeln** und **Löschen**.

Ist der Verlauf neben jeder Liste eingeschaltet, bekommt jede Person, die eine Liste in einem Sprachkanal erstellt, eine kurze Nachricht dazu, die nur sie sehen kann; die Übungsliste des Tutorials überspringt sie. Wenn du den Verlauf brauchst, kann ein Admin einen Verlaufskanal wählen. Oder erstelle die Liste in einem Textkanal oder kopiere sie mit **Klonen** dorthin.

In einem Sprachkanal braucht TTM weder *Öffentliche Threads erstellen* noch *Webhooks verwalten*, die nur dem Verlauf dienen. Stattdessen braucht es *Verbinden*: Ohne diese Berechtigung kann TTM nicht im Chat des Sprachkanals schreiben.

Discord gibt *Verbinden* standardmäßig allen; nimmt dein Server sie in einem Sprachkanal weg, gib sie dort TTM, sonst sagt dir `/liste-erstellen`, dass sie fehlt.

---

Diese Zahlen entsprechen der aktuellen Version des Bots. Jede Änderung wird in den [Versionshinweisen](/docs/release-notes/) vermerkt.
