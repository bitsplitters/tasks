---
title: Liste von Listen
description: "Eine Nachricht, die Aufgabenlisten des Servers sammelt, auch aus anderen Kanälen, mit dem Fortschritt jeder Liste."
fonte: 1bd5205f1833
---

Ein Team mit vielen Listen verliert sie aus den Augen: Jede lebt in ihrem eigenen Kanal, und niemand sieht das ganze Bild. Eine **Liste von Listen** ist eine Nachricht, die sie sammelt, einzeln oder in Gruppen, mit dem Fortschritt jeder Liste. Jede Zeile bringt dich mit einem Klick zu ihrer Liste. In der [Activity](#in-the-activity) ordnest du sie an, indem du die Zeilen ziehst.

Sie ist eine Premium-Funktion: siehe [Premium](#premium) ganz unten.

## Eine erstellen

<picture class="screen-steps" data-schermata="lists-create">
  <img alt="Das Nachrichtenfeld von Discord mit /liste-erstellen und der Option typ, die noch auszufüllen ist. Darüber die Beschreibung der Option, Was erstellt wird: eine Aufgabenliste wie bisher oder eine Liste von Listen, dann ihre zwei Werte, Aufgabenliste und Liste von Listen. Der Zeiger ist auf Liste von Listen. Dann, mit dem gesendeten Befehl, das Formular Neue Liste von Listen, so wie es sich öffnet: Titel, leer, mit dem Hinweis Zum Beispiel: Projekt Alpha; die Regeln für die Zeilen; Die Liste von Listen, leer; Nicht verwendete Listen, das nicht gespeichert wird, mit den Listen des Servers. Zuerst die drei des Kanals, Samstagsturnier, Monatsliga und Preise und Sponsoren, dann Testliste und Entwurf, mit · #staff nach dem Titel. Jede Zeile ist eine Liste mit ihrer Nummer nach 📋, etwa - [Monatsliga](📋2)." />
</picture>

Führe `/liste-erstellen` aus und setze die Option **`typ`** auf **Liste von Listen**. Das Formular öffnet sich sofort, mit drei Feldern:

- **Titel** — bis zu 90 Zeichen, wie bei einer Aufgabenliste.
- **Die Liste von Listen** — die Listen, die sie zeigt, in ihrer Reihenfolge. Am Anfang ist es leer.
- **Nicht verwendete Listen** — die Aufgabenlisten des Servers, die noch nicht darin sind. Zuerst die des Kanals, dann die anderen, die zuletzt geänderte zuerst. Eine Liste aus einem anderen Kanal hat den Namen des Kanals nach ihrem Titel.

Verschiebe die Zeilen, die du willst, aus **Nicht verwendete Listen** nach **Die Liste von Listen** und sende ab: Die Liste von Listen erscheint im Kanal. **Nicht verwendete Listen** wird nie gespeichert: Dort nimmst du nur die Zeilen her.

Du kannst auch in der Activity eine erstellen, ohne zu schreiben: siehe [Eine auf der Startseite erstellen](#create-one-from-the-home).

## Wie die Zeilen geschrieben werden

- **Eine Liste** sieht so aus: `- [Backend](📋4)`. Die Zahl nach 📋 ist die Nummer der Liste im Server. Der Text in eckigen Klammern ist nur zum Lesen für dich da: Beim Speichern schreibt TTM den echten Titel.
- **Eine Liste über ihren Link.** Füge den Link der Nachricht einer Liste ein: Rechtsklick auf die Nachricht, dann *Nachrichtenlink kopieren*. Er funktioniert allein oder in einem Markdown-Link, mit oder ohne `- ` davor.
- **Eine Gruppe** ist eine Zeile ohne Link, mit oder ohne `- ` davor, bis zu 90 Zeichen. Die darunter eingerückten Listen gehören zu ihr.
- **Einrücken** heißt ein Leerzeichen oder ein Tab am Zeilenanfang, wie bei [Unteraufgaben](/docs/writing-a-list/#tasks-and-subtasks).
- **Leere Zeilen** werden übersprungen.

```
Sprint 12
  - [Backend](📋4)
  - [Frontend](📋5)
- [Ideen](📋7)
```

Hier ist **Sprint 12** eine Gruppe mit zwei Listen, und **Ideen** ist eine Liste für sich. Hat der Server mehr Listen, als in **Nicht verwendete Listen** passen, sagt die letzte Zeile, wie viele fehlen: Füge sie über ihren Link hinzu. Dieselbe Liste kann in mehreren Listen von Listen stehen.

### Wenn nicht gespeichert wird

TTM speichert nichts und nennt jedes Problem mit seiner Zeile. Die Nachricht gibt dir deinen Text zurück, mit den falschen Zeilen markiert, damit er nicht verloren geht:

- eine Gruppe ohne Listen darunter;
- eine eingerückte Gruppe: Gruppen stehen nicht ineinander;
- eine eingerückte Liste ohne Gruppe darüber;
- eine Zeile, die keine Liste dieses Servers ist oder die eine Liste von Listen ist;
- dieselbe Liste zweimal;
- gar keine Liste oder mehr als **40**;
- ein Gruppenname mit mehr als 90 Zeichen;
- eine Nachricht, die selbst mit gekürzten Titeln zu lang wäre: siehe [Bekannte Grenzen](/docs/known-limits/#lists-of-lists).

## Was die Nachricht zeigt

<picture class="screen-steps" data-schermata="lists-message">
  <img alt="Die Liste von Listen Events im Kanal. Unter dem Titel die Gruppe Turniere in Fett, mit einer roten Batterie. Ihre zwei Listen sind darunter eingerückt: Samstagsturnier mit einem leeren Kästchen und Monatsliga mit einer orangen Batterie. Dann Preise und Sponsoren allein, klein und grau, mit einem abgehakten Kästchen, weil sie fertig ist. Jede Liste endet mit einem kleinen ↗. Die letzte Zeile sagt Aktualisiert vor 5 Minuten. Darunter der Balken, zu 40 % gefüllt, und vier blaue Buttons: Activity, Bearbeiten, Aktualisieren und Mehr." />
</picture>

Jede Zeile ist eine Liste: ein Symbol, ihr Titel, dann ein kleiner ↗, der dich zu ihrer Nachricht bringt, auch in einem anderen Kanal. Eine Gruppe ist ihr Name in Fett, mit ihren Listen darunter eingerückt. Die Titel kommen immer von den Listen selbst: Benennst du eine Liste um, folgt die Liste von Listen beim nächsten Neuzeichnen.

Das Symbol zeigt, wie viel von der Liste erledigt ist:

| Erledigt | Symbol |
| :--- | :--- |
| Nichts | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>leeres Kästchen</span> |
| 10–20 % | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> rot |
| 30–40 % | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> orange |
| 50–70 % | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> gelb |
| 80–90 % | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> grün |
| Alles | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>abgehaktes Kästchen</span> |

Das Symbol rundet ab: Eine Liste bei 99 % zeigt 90 %, und eine Liste mit mindestens einer erledigten Aufgabe zeigt mindestens 10 %. Eine Gruppe zählt die Aufgaben ihrer Listen zusammen, deshalb ist ihr Kästchen nur abgehakt, wenn alle fertig sind.

Der Balken unten zählt die erledigten Aufgaben aller Listen gegen ihre Gesamtzahl. Die letzte Zeile sagt, wann die Nachricht gezeichnet wurde, etwa *Aktualisiert vor 5 Minuten*.

## Sie aktualisiert sich nicht von selbst

Im Kanal zeigt eine Liste von Listen die Listen so, wie sie beim Zeichnen waren. Eine Liste, die danach abgehakt, umbenannt oder gelöscht wird, erscheint unverändert, bis jemand **Aktualisieren** drückt. Jede Liste von Listen bei jeder Änderung neu zu zeichnen, würde Anfragen verbrauchen, die Discord für den ganzen Bot begrenzt, über alle seine Server.

In der Activity dagegen aktualisiert sie sich von selbst: siehe [Dort aktualisiert sie sich von selbst](#it-updates-by-itself-there).

Die Nachricht wird auch neu gezeichnet, wenn sie entsteht, wenn jemand **Bearbeiten** speichert und mit **Regenerieren** in `/config lists`. Eine gelöschte Liste verliert ihre Zeile, und eine Gruppe ohne Listen verschwindet.

## Die Buttons

|  | Button | Was er tut |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Öffnet die Liste von Listen in der Activity, um sie durch Ziehen anzuordnen: siehe [In der Activity](#in-the-activity). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Bearbeiten** | Der Titel und die Listen, im selben Formular wie beim Erstellen, mit den Zeilen, die sie jetzt hat. |
| <img class="inline-ic" src="/icons/refresh.png" alt="" /> | **Aktualisieren** | Zeichnet die Nachricht mit den Listen neu, wie sie jetzt sind, Titel und Fortschritt. Er ändert nichts, deshalb kann ihn jeder drücken, der die Nachricht sieht. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Mehr** | Die Anleitung und die News, dann **Entsperren** und **Löschen**, wenn sie passen. |

### Bearbeiten und die Sperre

Solange jemand das Formular von **Bearbeiten** offen hat, sind **Bearbeiten** und **Activity** für die anderen aus, wie unter einer Aufgabenliste. **Aktualisieren** und **Mehr** bleiben an. Wurde das Formular ohne Speichern geschlossen, kann jeder **Bearbeiten** mit **Entsperren** in **Mehr** wieder einschalten.

Hat sich die Liste von Listen inzwischen geändert, speichert TTM dein Formular nicht: Die Nachricht zeigt die Liste von Listen so, wie sie jetzt ist. Öffne **Bearbeiten** noch einmal und mach deine Änderungen von dort aus neu.

Wer im Kanal eine Aufgabenliste bearbeiten darf, darf auch eine Liste von Listen bearbeiten, nach den [Berechtigungen](/docs/configuration/#sync-permissions) des Servers.

### Löschen<img class="inline-ic" src="/icons/delete.png" alt="" />

**Löschen** in **Mehr** fragt nach einer Bestätigung und entfernt dann die Nachricht und die Liste von Listen. Dafür brauchst du *Nachrichten verwalten*, wie bei einer Aufgabenliste. Die gesammelten Listen bleiben unverändert in ihren Kanälen.

Die Nachricht von Hand zu löschen ist nicht dasselbe: Die Liste von Listen bleibt in TTM. [`/config lists`](/docs/config-lists/) kann sie mit **Regenerieren** zurückholen oder sie löschen.

## In der Activity

In der [Activity](/docs/activity/) ordnest du eine Liste von Listen an, ohne zu schreiben: Du ziehst ihre Zeilen an ihren Platz. Dort öffnest du sie, um sie zu ändern; zum Lesen reicht die Nachricht im Kanal.

### Wege hinein

- **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, unter der Liste von Listen — die Activity öffnet sich direkt darauf, im Editor, wenn sie frei ist.
- **Die Startseite des Kanals** — die Listen von Listen haben einen eigenen Teil, **Listen von Listen**, über den Aufgabenlisten, nach Titel, mit ihrem Symbol und den erledigten Aufgaben all ihrer Listen. Tippe auf eine, um sie anzusehen, mit **Bearbeiten** darunter, um sie anzuordnen. Eine, die gerade im Kanal bearbeitet wird, ist zu sehen, öffnet sich aber nicht.
- **Activity beitreten** <img class="inline-ic" src="/icons/activity.png" alt="" />, unter einer Liste von Listen, die jemand gerade anordnet — du kommst hinein und siehst sie gesperrt, bis die Person fertig ist.

Die Activity gehört zu dem Kanal, aus dem sie geöffnet wird, und ihre Startseite zeigt nur die Listen dieses Kanals: Mit einer Liste von Listen siehst du die Listen des ganzen Servers aus einem einzigen Kanal. Siehe [Bekannte Grenzen](/docs/known-limits/#the-activity).

### Eine Person nach der anderen

Wer eine freie Liste von Listen über **Activity** unter ihrer Nachricht öffnet oder **Bearbeiten** drückt, übernimmt sie, und die Seite wird zum Editor. Die anderen sehen ihre Zeilen schreibgeschützt und immer aktuell, darunter *Marco bearbeitet sie gerade*.

Währenddessen behält die Nachricht im Kanal ihre Zeilen und Links, darunter nur **Activity beitreten**, und ihre letzte Zeile sagt *In der Activity in Bearbeitung: Marco*.

Wird die Liste von Listen wieder frei, geht **Bearbeiten** bei allen an, die sie ansehen: Wer zuerst drückt, übernimmt sie. Die Bearbeitung endet mit **Speichern** oder **Abbrechen**, nach 30 Sekunden ohne Berührung (bei 20 kommt eine Warnung) oder wenn die Verbindung abreißt und nicht innerhalb von 30 Sekunden zurückkommt. Wer fertig ist, bleibt auf der Liste von Listen, und **Startseite** <img class="inline-ic" src="/icons/home.png" alt="" /> führt zurück zur Startseite.

Für diese Sperre gibt es kein **Entsperren**: Sie endet von selbst.

### Anordnen

- **Der Titel** ist das Feld oben, bis zu 90 Zeichen.
- **Ziehe** eine Zeile an ihrem Griff links, mit der Maus oder dem Finger. Mit der Tastatur setzt du den Fokus auf den Griff und nimmst ↑ und ↓. Eine Linie zeigt, wo sie landet, eingerückt, wenn die Liste in eine Gruppe kommt. Eine Gruppe nimmt ihre Listen mit. Eine Liste, die du unter dem Namen einer Gruppe loslässt, kommt in die Gruppe; am Ende einer Gruppe ziehst du sie nach links, um sie herauszunehmen.
- **Füge** eine Liste aus **Nicht verwendete Listen** hinzu: neben den Zeilen in einem breiten Fenster, oder auf dem Handy in einem Blatt, das der Button mit einem Blatt und einem Plus öffnet, unten neben **Abbrechen**. Suche nach Titel oder Kanal, dann ziehe die Liste an ihren Platz oder drücke **+**, um sie ans Ende zu setzen.
- Der Button mit einem **Ordner und einem Plus** daneben fügt eine Gruppe hinzu und öffnet ihren Namen. Die beiden bleiben unten mit **Abbrechen** und **Speichern** sichtbar, während die Zeilen scrollen.
- **×** entfernt eine Zeile. Eine Liste kommt zurück zu den nicht verwendeten; eine Gruppe lässt ihre Listen außerhalb der Gruppen.

Hier bricht eine Zeile nie um: Auf einem schmalen Bildschirm endet ein langer Titel mit «…», und der ↗ dahinter bleibt sichtbar. Wie im Kanal bringt dich der ↗ zur Nachricht der Liste, auch in einem anderen Kanal: Discord fragt nach, bevor du die Activity verlässt.

**Speichern** bleibt aus, solange sich nichts geändert hat oder eine Regel nicht erfüllt ist. Es sind die Regeln aus [Wenn nicht gespeichert wird](#when-it-doesnt-save), und eine Gruppe ohne Listen sagt in ihrer Zeile, warum. Beim Speichern zeichnet TTM die Nachricht im Kanal neu.

### Eine auf der Startseite erstellen

**Neue Liste** auf der Startseite des Kanals fragt zuerst nach dem **Listentyp**: **Aufgabenliste** oder **Liste von Listen**. Für eine Liste von Listen bekommst du den Titel und denselben Editor, leer, mit den Listen des Servers darunter. Drücke **Erstellen**: Die Liste von Listen entsteht frei im Kanal der Activity, und die Seite wechselt zu ihr.

### Dort aktualisiert sie sich von selbst

Solange die Activity offen ist, folgen die Zeilen ihren Listen: Symbole und Titel ändern sich, wenn Listen abgehakt oder umbenannt werden, im Editor, schreibgeschützt und auf der Startseite. Die Reihenfolge, die du gewählt hast, ändert sich nie. Eine Liste, die inzwischen gelöscht wurde, verschwindet aus den Zeilen, und der Streifen oben nennt sie.

## In /config lists

Listen von Listen stehen in `/config lists` zuerst, nach Titel, mit **📋 Liste von Listen** neben ihrem Kanal. **Regenerieren** veröffentlicht die Nachricht neu am Ende ihres Kanals, aus TTM gezeichnet, und entfernt die alte, wenn es sie noch gibt. **Löschen** funktioniert wie bei einer Aufgabenliste, allein oder mit anderen. Eine Liste von Listen kann man nicht versiegeln, deshalb überspringt ihr Button **Versiegeln**.

## Wenn die Datenbank nicht erreichbar ist

TTM lehnt es ab, eine Liste von Listen zu erstellen, zu bearbeiten oder zu aktualisieren, und sagt warum: Die Liste von Listen und der Fortschritt ihrer Listen liegen in der Datenbank. Versuch es in ein paar Minuten noch einmal. Die Nachricht bleibt im Kanal, wie sie war.

In der Activity öffnet sich eine Liste von Listen nicht und lässt sich nicht erstellen. Ein schon offener Editor bleibt, wie er ist, ohne Aktualisierungen, und kann nicht speichern, bis die Datenbank wieder da ist.

## Premium

TTM ist **während der Beta komplett freigeschaltet**, deshalb gilt das noch nicht. Nach der Beta kannst du im Free-Tarif keine Liste von Listen erstellen, bearbeiten oder in der Activity öffnen. Die, die du hast, bleiben: Du kannst sie weiter ansehen, ihren Links folgen, sie aktualisieren und löschen.

Eine Liste von Listen belegt keinen Platz deines Tarifs, und eine Liste zu zeigen zählt nicht als Arbeit an ihr: siehe [So funktionieren die drei Plätze](/docs/premium/#how-the-three-places-work).

## Wie es weitergeht

- [`/config lists`](/docs/config-lists/) — eine Liste von Listen zurückholen, deren Nachricht gelöscht wurde.
- [Bekannte Grenzen](/docs/known-limits/#lists-of-lists) — 40 Listen, und Titel, die gekürzt werden, damit sie passen.
