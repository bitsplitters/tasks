---
title: "Die Liste im Kanal"
seoTitle: "Discord-Bot für Checklisten: die geteilte Aufgabenliste"
description: "Die Nachricht der Liste in einem Discord-Kanal: das Abhak-Menü, die erste Button-Reihe, Mehr und was passiert, wenn zwei Personen sie gleichzeitig bearbeiten."
fonte: 00081eadf92f
---

Sobald eine Liste existiert, zeigt TTM darunter ein **Abhak-Menü** und **zwei Reihen Buttons**. Fast nichts hier braucht einen Befehl: Du klickst einfach. Die erste Reihe wirkt auf die ganze Liste und wird hier erklärt. Die zweite wirkt auf eine einzelne Aufgabe: Siehe [Eine Aufgabe im Kanal bearbeiten](/docs/channel-tasks/).

<picture class="screen-steps" data-schermata="list-map">
  <img alt="Die Liste Samstagsturnier in Discord, mit vier nummerierten Markierungen links. 1 fasst die Hilfezeile unter den Aufgaben und den Fortschrittsbalken zusammen, 2 zeigt auf das Abhak-Menü, Aufgabe abhaken, 3 auf die erste Reihe Buttons, von Activity bis Mehr, und 4 auf die zweite Reihe, von Anstupser bis Webhook." />
</picture>

1. [Unter der Liste](#under-the-list) — die Hilfezeile und der Fortschrittsbalken.
2. [Das Abhak-Menü](#the-check-selector) — hake eine Aufgabe ab oder wähle die, auf die ein Button wirkt.
3. [Reihe 1](#row-1--acts-on-the-whole-list) — wirkt auf die ganze Liste, [Mehr](#whats-inside-more) inklusive.
4. [Reihe 2](#row-2--acts-on-a-single-task) — wirkt auf eine einzelne Aufgabe.

## Unter der Liste

Die Liste endet mit einem dünnen **Fortschrittsbalken**: dem Anteil der abgehakten Kästchen, Aufgaben und Unteraufgaben zusammen, in Schritten von 5 %. Er bewegt sich, sobald ein Kästchen abgehakt wird, und ist nur voll, wenn alle es sind. Eine versiegelte Liste behält ihn und zeigt, wo die Liste aufgehört hat.

Über dem Balken hilft eine kleine Zeile allen, die neu sind: *Du weißt nicht, was die Buttons machen? Mehr → Anleitung*. Die **Anleitung** in [Mehr](#whats-inside-more) erklärt jeden Button, ohne Discord zu verlassen. Braucht dein Team sie nicht, blende die **Tipps** in [/config app](/docs/configuration/#tips) aus: Die Zeile verschwindet, der Balken bleibt.

Solange die Liste in der [Activity](/docs/activity/) ist, sagt die Zeile es, und **Activity beitreten** ist der einzige Button unter der Liste.

## Das Abhak-Menü

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="Das Abhak-Menü unter der Liste, Aufgabe abhaken, ist geöffnet: Der Zeiger steht auf 1 Die Sprachkanäle buchen. Dann die Liste mit dieser Aufgabe abgehakt und ausgegraut, und der grüne Balken, der sich zu füllen beginnt." />
</picture>

Über den Buttons sitzt das **Abhak-Menü**: das Dropdown-Menü mit der Aufschrift *Aufgabe abhaken*. Damit kannst du:

1. **Aufgaben als erledigt oder offen markieren**: Hake eine Aufgabe ab, um sie abzuschließen, nimm den Haken weg, um sie wieder zu öffnen. Ihr Kästchen zeigt <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> oder <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Die Aufgabe wählen, auf die ein aktiver Button wirkt** (siehe [die zweite Reihe](/docs/channel-tasks/#the-second-row)).

Eine Gruppe abzuhaken oder den Haken wegzunehmen, macht dasselbe mit ihren Unteraufgaben. Alle ihre Unteraufgaben abzuschließen schließt die Gruppe ab.

<div class="callout"><div class="callout-t">Lass die Aufgaben-Buttons aus</div>Um Aufgaben abzuhaken oder den Haken wegzunehmen, muss <strong>jeder Button der zweiten Reihe aus sein</strong>. Ist ein Aufgaben-Button aktiv (blau oder rot), wendet die Auswahl einer Aufgabe diese Aktion an, statt sie abzuhaken.</div>

## Reihe 1: wirkt auf die ganze Liste

Diese Buttons berühren nie eine einzelne Aufgabe: Sie wirken auf die **ganze Liste**. Was jede Aktion tut, an beiden Orten: [Aktionen auf der Liste](/docs/list-actions/).

|  | Button | Was er tut |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Öffnet die Liste in der Activity, einem Fenster in Discord, in dem du gemeinsam mit anderen daran arbeitest. Siehe [Die Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Sammelbearbeitung** | Bearbeitet den Titel und die ganze Liste als Text, in einem Formular. Für den Besitzer, die Tags, die Erinnerung oder den Webhook einer einzelnen Aufgabe nutze die [zweite Reihe](#row-2--acts-on-a-single-task).
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Liste bereinigen** | Entfernt nach einer Bestätigung jede erledigte Aufgabe. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Alle wieder öffnen** | Setzt jede erledigte Aufgabe wieder auf offen. Du kannst auch ihre Erinnerungen auf ein neues Datum verschieben. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Mehr** | Öffnet ein Panel mit den Aktionen, die du seltener brauchst, in drei Bereichen: **News**, die **Anleitung** in Discord und **Aktionen** (die Liste klonen, herunterladen, versiegeln oder löschen). Solange der Server eine ungeöffnete Neuigkeit hat, ist **Mehr** animiert. |

### Sammelbearbeitung<img class="inline-ic" src="/icons/edit.png" alt="" />

**Sammelbearbeitung** öffnet ein Formular mit dem Titel und der ganzen Liste als Text: eine Zeile pro Aufgabe, im Format, das unter [Eine Liste von Hand bearbeiten](/docs/writing-a-list/) erklärt wird. Ändere, was du brauchst, und sende ab.

- Personen, Rollen und Kanäle erscheinen mit Namen und Erinnerungsdaten in deiner Zeitzone.
- Eine Zeile unter dem Text sagt, wie man jemand Neuen hinzufügt: Siehe [Personen, Rollen und Kanäle mit Namen](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Solange das Formular offen ist, nutzen alle anderen die Liste weiter: Siehe [Wenn zwei Personen dieselbe Liste bearbeiten](#when-two-people-edit-the-same-list).

Lässt sich der Text nicht speichern, zeigt TTM ihn dir mit allen Problemen wieder an: Siehe [Wenn der Text sich nicht speichern lässt](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Liste bereinigen<img class="inline-ic" src="/icons/clean.png" alt="" />

Ein Bestätigungsfenster sagt dir, wie viele Aufgaben gehen und was mit ihnen geht. Sende es ab, um zu bestätigen, oder schließe das Fenster, um abzubrechen. Was Bereinigen entfernt und was es behält: [Bereinigen](/docs/list-actions/#clean).

### Alle wieder öffnen<img class="inline-ic" src="/icons/reopen.png" alt="" />

Der Bot fragt dich in einer Nachricht, die nur du sehen kannst: **Wieder öffnen**, **Neues Datum** oder **Abbrechen**. **Neues Datum** öffnet das Fenster **Wann**, dasselbe wie bei einer [Erinnerung](/docs/channel-tasks/#reminder): Wähle das Datum, auf das die erste Erinnerung verschoben wird. Was Alle wieder öffnen ändert: [Alle wieder öffnen](/docs/list-actions/#reopen-all).

### Was in Mehr steckt<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="Der Zeiger auf Mehr, dem letzten Button der ersten Reihe. Dann das Panel, das nur du siehst, in drei Bereichen: News, mit der neuesten Neuigkeit, schon gelesen; Anleitung; und Aktionen für die Liste Samstagsturnier, mit Klonen, Herunterladen, Versiegeln und Löschen, jeweils mit einer Erklärung und ihrem Button." />
</picture>

Discord erlaubt fünf Buttons pro Reihe, deshalb stehen die Aktionen, die du seltener brauchst, in einem Panel, das nur du sehen kannst. Es hat drei Bereiche, **News**, **Anleitung** und **Aktionen**, und zeigt nur die Einträge, die du nutzen kannst:

**News** und **Anleitung**

|  | Button | Was er tut |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | Die neueste Neuigkeit zu TTM. <span class="c-blue">Blau</span> und animiert, bis du sie liest, danach <span class="c-grey">grau</span>. Dasselbe wie [`/news`](/docs/commands/#news). |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Anleitung** | Die kurze Anleitung in Discord, mit einem Link zurück zu dieser Dokumentation. |

**Aktionen**

|  | Button | Was er tut |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Klonen** | Kopiert die Liste in einen anderen Kanal. Siehe [Klon-Optionen](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Herunterladen** | Eine `.txt`-Datei der Liste, **nur an dich** gesendet. Siehe [Herunterladen](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Versiegeln** | Behält eine fertige Liste als Protokoll im Kanal, ohne Buttons oder Menüs. Siehe [Versiegeln](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Löschen** | Löscht die Liste **endgültig**. Siehe [Löschen](/docs/list-actions/#delete). |

**Versiegeln** und **Löschen** brauchen *Nachrichten verwalten* im Kanal: dieselbe Berechtigung, mit der du die Nachricht der Liste von Hand löschen könntest.

Ohne sie fehlen diese zwei Einträge. Anleitung, Klonen und Herunterladen gibt es für alle, ebenso News, sobald es eine Neuigkeit gibt.

### Klon-Optionen<img class="inline-ic" src="/icons/clone.png" alt="" />

**Klonen** in **Mehr** öffnet eine Nachricht, die nur du sehen kannst. Die Liste behält währenddessen ihre Buttons, für dich und für alle anderen. In der Nachricht wählst du:

- **Den Kanal**, im Menü: Textkanäle und Sprachkanäle. Sobald du einen wählst, geht der erste Button <img class="inline-ic" src="/icons/clone.png" alt="" /> an und trägt seinen Namen. Drücke ihn, um die Liste dorthin zu klonen.
- **Die Haken**, mit dem Kästchen <img class="inline-ic" src="/icons/ce_white.png" alt="" />: im Klon behalten oder nicht.
- **Die Erinnerungen**, mit der Glocke <img class="inline-ic" src="/icons/alertW.png" alt="" />: im Klon behalten oder nicht. Die Glocke gibt es nur, wenn die Liste Erinnerungen hat.

Sind die [Tipps](/docs/configuration/#tips) an, erklären zwei kleine Zeilen in der Nachricht das Kästchen und die Glocke.

Was ein Klon behält und die Grenzen deines Tarifs: [Klonen](/docs/list-actions/#clone).

## Reihe 2: wirkt auf eine einzelne Aufgabe

Die zweite Reihe hat fünf Buttons (Anstupser, Besitzer, Tag, Erinnerung und Webhook). Besitzer, Tag, Erinnerung und Webhook sind Schalter mit drei Zuständen: aus, bearbeiten oder löschen; der Anstupser hat nur aus und an. Schalte einen ein und wähle dann die Aufgabe. Um den Text einer Aufgabe zu ändern oder zu löschen, nimm **Sammelbearbeitung** (erste Reihe). Jeder Button, seine Formulare und seine Menüs: [Eine Aufgabe im Kanal bearbeiten](/docs/channel-tasks/).

## Wenn zwei Personen dieselbe Liste bearbeiten

An den beiden Orten funktioniert es unterschiedlich. **Im Kanal wird die Liste nie gesperrt**: Alle nutzen sie weiter, während du sie bearbeitest. **In der Activity ändert immer nur eine Person** eine Aufgabe, und die anderen warten, bis sie an der Reihe sind.

|  | Im Kanal | In der Activity |
| :--- | :--- | :--- |
| **Während jemand bearbeitet** | Die anderen nutzen die ganze Liste weiter: Haken, Menüs und Buttons. | Für die anderen ist diese Aufgabe gesperrt, bei **Liste bearbeiten** die ganze Liste. Sie sehen, wer gerade bearbeitet. |
| **Zwei Personen an derselben Aufgabe** | Beide können sie ändern. Wer als Zweites speichert, entscheidet, was bleibt. | Die zweite wartet, bis die erste fertig ist. |
| **Wie die Sperre endet** | Es gibt keine Sperre. | Von selbst: wenn diese Person speichert oder abbricht, nach 30 Sekunden ohne Berührung oder wenn sie geht. |

Der Grund liegt darin, wie Discord funktioniert. Es teilt dem Bot nicht mit, wenn jemand ein Formular schließt, ohne es abzusenden. Im Kanal bliebe eine Sperre deshalb für alle bestehen. Die Activity ist eine eigene Seite und sagt TTM, wenn jemand aufhört oder geht.

### Im Kanal

Während du in der **Sammelbearbeitung** schreibst oder das Datum einer Erinnerung wählst, arbeiten die anderen weiter an der Liste. Wenn du die **Sammelbearbeitung** speicherst, führt TTM beides zusammen: deinen Text und die Haken, Besitzer, Tags, Erinnerungen und Webhooks, die sich in der Zwischenzeit geändert haben.

TTM fragt dich nur, wenn es nicht beides behalten kann, weil jemand eine Aufgabe geändert hat, die du auch geändert hast, oder Aufgaben hinzugefügt, entfernt oder umgeschrieben hat. Dann wird noch nichts gespeichert: Eine Nachricht, die nur du sehen kannst, sagt, wer die Liste aktualisiert hat, zeigt den Text, den du geschrieben hast, und bietet drei Möglichkeiten an:

- **Überschreiben**: speichert deinen Text. Die Aktualisierungen, die in der Zwischenzeit gemacht wurden, gehen verloren.
- **Neu laden**: öffnet die **Sammelbearbeitung** mit der aktualisierten Liste wieder. Dein Text bleibt in der Nachricht, zum Kopieren.
- **Abbrechen**: lässt die Liste, wie sie ist, mit den Aktualisierungen.

### In der Activity

Ab deiner ersten Änderung gehört eine Aufgabe dir, bis du speicherst oder abbrichst, und die anderen erfahren, wer sie bearbeitet. Was wartet und wie lange: [Wer bearbeitet was](/docs/activity-list/#who-is-editing-what).

## Grenzen und Sonderfälle

### Aufgaben abhaken

- Eine Liste mit mehr als 25 Aufgaben hat zwei Menüs: Jedes zeigt auch die Position seiner letzten Aufgabe, zum Beispiel *Aufgabe abhaken · ...25*.
- Eine Aufgabe mit Besitzer können nur ihr Besitzer und alle mit *Nachrichten verwalten* im Kanal abhaken: Siehe [Wer eine Aufgabe abhaken darf](/docs/core-concepts/#who-can-tick-a-task). Eine Ablehnung erreicht nur die Person, die die Aufgabe gewählt hat.

### Das Panel Mehr

- Die Fußzeile des Panels zeigt die Zeile über ungelesene Neuigkeiten nicht: Die Neuigkeit steht schon ganz oben.
- Auch der Button **Mehr** unter der Liste ist animiert, solange der Server eine Neuigkeit hat, die niemand geöffnet hat. Sobald jemand auf dem Server sie öffnet, steht der Button wieder still, aber erst bei der nächsten Aktion auf jeder Liste: Bis dahin behält eine Liste ihre Animation. Wenn du **Mehr** lieber immer ruhig hast, schalte [Hinweis auf Neuigkeiten](/docs/configuration/#news-notification) in `/config app` aus: Die Neuigkeit bleibt oben im Panel.

### Wenn sich die Liste ändert, während du sie bearbeitest

- TTM behält die Aktualisierungen der anderen nur dann ohne Nachfrage, wenn sie den Titel und den Text der Aufgaben gelassen haben, wie sie waren. Hat jemand eine Aufgabe hinzugefügt, entfernt, verschoben oder umgeschrieben, zum Beispiel mit **Liste bereinigen** oder aus einer Nachricht, fragt es nach.
- Die Nachricht nennt die Person, die die Liste zuletzt aktualisiert hat. Weiß TTM es nicht, zum Beispiel weil es in der Zwischenzeit neu gestartet ist, sagt sie nur, dass die Liste aktualisiert wurde.
- Wird die Liste versiegelt, gelöscht oder in die Activity gebracht, während du schreibst, wird nichts gespeichert. Der Bot sagt es dir und gibt dir den Text zurück, den du geschrieben hast.
- Eine Erinnerung folgt ihrer Aufgabe: Werden andere Aufgaben hinzugefügt oder entfernt, während du das Datum wählst, geht sie trotzdem an die Aufgabe, die du gewählt hast. Wurde diese Aufgabe erledigt oder entfernt oder hat sich ihre Erinnerung geändert, wird deine nicht gespeichert, und TTM sagt dir, warum.
- Wird die Liste versiegelt, bevor du **Liste bereinigen** oder **Alle wieder öffnen** bestätigst, ändert sich nichts, und TTM sagt es dir.

## Wie es weitergeht

- [Eine Aufgabe im Kanal bearbeiten](/docs/channel-tasks/): die zweite Reihe, also Anstupser, Besitzer, Tags, Erinnerung und Webhook.
- [Die Activity](/docs/activity/): gemeinsam an einer Liste arbeiten, in einem Fenster in Discord.
- [Eine Liste von Hand bearbeiten](/docs/writing-a-list/): Erwähnungen, Besitzer, Links und Erinnerungen im Text der Sammelbearbeitung.
- [/config app](/docs/configuration/): Benachrichtigungen, Verlauf und Berechtigungen steuern.
- [FAQ](/docs/troubleshooting/#in-the-channel): schnelle Antworten auf die häufigsten Probleme.
