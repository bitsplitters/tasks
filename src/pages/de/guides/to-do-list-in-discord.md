---
layout: ../../../layouts/Articolo.astro
invito: true
title: "To-do-Liste in Discord erstellen"
seoTitle: "To-do-Liste in Discord erstellen: 4 Wege"
description: "Vier Wege, eine To-do-Liste auf einem Discord-Server zu führen: angeheftete Nachricht, Forumkanal, Thread oder Bot. Was jeder nicht kann und wie du wählst."
updated: "Zuletzt aktualisiert: 15. Dezember 2026"
fonte: 1d5cb891fd2b
---

**Discord hat keine eingebaute To-do-Liste.** Du kannst eine in einer angehefteten Nachricht führen, in einem Forumkanal mit einem Beitrag pro Aufgabe, in einem Thread oder mit einem Bot, der deine Liste in eine gemeinsame Checkliste im Kanal verwandelt. Die ersten drei brauchen keine Installation, aber niemand sonst kann eine Aufgabe abhaken, und niemand wird erinnert. Ein Bot kann beides.

Diese Seite steht auf der Website von Team Tasks Manager, dem Bot in Option 4: Wir entwickeln ihn, lies diesen Teil also in dem Wissen, wer ihn geschrieben hat.

## 1. Eine angeheftete Nachricht

Schreibe die Liste in eine Nachricht, eine Aufgabe pro Zeile, und hefte sie an: Sie bleibt einen Klick entfernt bei den angehefteten Nachrichten des Kanals.

```
Samstagsturnier
- Die Sprachkanäle buchen
- Die Turnierbäume vorbereiten
- Die Regeln posten
```

- **Gut für:** eine kurze Liste, die eine Person aktuell hält, etwa die Regeln eines Events oder eine Checkliste, die du selten änderst.
- **Was sie nicht kann:** Nur wer die Nachricht geschrieben hat, kann sie bearbeiten, also kann niemand sonst eine Aufgabe abhaken. Auch die Formatierung von Discord kennt keine Kontrollkästchen: „Erledigt“ heißt, den Text zu bearbeiten, meist mit ~~Durchstreichen~~ oder einem Emoji. Niemand erfährt, wenn sich etwas ändert, und nichts sagt der Person, die eine Aufgabe erledigen muss, dass sie fällig ist.

## 2. Ein Forumkanal, ein Beitrag pro Aufgabe

Erstelle einen Forumkanal, füge Tags wie *Zu erledigen*, *In Arbeit* und *Erledigt* hinzu und öffne einen Beitrag pro Aufgabe. Schließe den Beitrag, wenn die Aufgabe erledigt ist.

- **Gut für:** Aufgaben, die jeweils eine Diskussion brauchen, etwa Fehlermeldungen, Ideen oder Wünsche aus deiner Community.
- **Was er nicht kann:** Ein Forum ist eine Liste von Beiträgen, keine Checkliste: Du siehst nicht das ganze Projekt an einem Ort, der Reihe nach. Ein Beitrag hat einen Autor, aber keinen Besitzer und keine Frist. Der Status ist ein Tag, den jemand von Hand ändern muss.

## 3. Ein Thread pro Projekt

Starte einen Thread aus einer Nachricht und halte die Aufgaben des Projekts und das Gespräch darüber dort, abseits des Hauptkanals.

- **Gut für:** ein kleines Projekt mit wenigen Leuten, die dem Thread folgen.
- **Was er nicht kann:** Die Liste ist immer noch eine Nachricht, die nur ihr Autor bearbeiten kann. Ein Thread archiviert sich nach einer Weile ohne Nachrichten selbst und verschwindet damit aus der Liste der aktiven Threads des Kanals.

## 4. Ein To-do-Listen-Bot

Ein Bot kann die Liste als eigene Nachricht posten und sie für alle ändern. Mit [Team Tasks Manager](/docs/getting-started/):

- **Du schreibst die Liste einmal.** Tippe `/liste-erstellen`, dann deine Aufgaben, eine pro Zeile: Sie werden zu einer Checkliste im Kanal. Leerzeichen vor dem Strich machen eine Unteraufgabe. Hast du die Liste schon in einer Nachricht, angeheftet oder nicht? Klicke sie mit der rechten Maustaste an, öffne **Apps** und wähle **Neue Liste aus Nachricht**.
- **Alle können eine Aufgabe abhaken**, über das Menü unter der Liste, und die Nachricht aktualisiert sich selbst. Eine Aufgabe mit Besitzer kann nur ihr Besitzer abhaken oder wer *Nachrichten verwalten* hat.
- **Jede Aufgabe kann einen Besitzer haben**, eine Person oder eine Rolle, und alle können eine Aufgabe übernehmen, die keinen hat.
- **Erinnerungen kommen per DM** beim Besitzer der Aufgabe an, an dem Tag und zu der Uhrzeit, die du wählst: einmal oder, mit Premium, wiederholt.
- **Die Activity** öffnet dieselbe Liste in einem Fenster innerhalb von Discord, wo mehrere Leute sie gemeinsam bearbeiten und jede Änderung live sehen.

TTM liest deine Chatnachrichten nicht und verlangt nie Administrator: [die Berechtigungen, um die es bittet](/docs/core-concepts/#the-permissions-ttm-asks-for), eine nach der anderen. Es spricht 8 Sprachen.

Auch andere Bots führen Listen, jeder mit seiner eigenen Vorstellung davon, was eine Liste ist: Wir haben die am häufigsten genutzten in [Discord-To-do-Listen-Bots im Vergleich](/compare/discord-to-do-list-bots/) verglichen.

## Welchen Weg du wählst

| | Angeheftete Nachricht | Forumkanal | Thread | Team Tasks Manager |
|---|---|---|---|---|
| Alle können eine Aufgabe abhaken | Nein: nur der Autor bearbeitet | Teilweise: Tags, von Hand | Nein: nur der Autor bearbeitet | Ja |
| Die ganze Liste an einem Ort | Ja | Nein: ein Beitrag pro Aufgabe | Ja | Ja |
| Wer was macht | Nein | Nein | Nein | Ja: eine Person oder eine Rolle |
| Erinnerungen | Nein | Nein | Nein | Ja, per DM |
| Einrichtung | Keine | Ein Forumkanal | Keine | Den Bot einladen |

Wenn eine Person die Liste führt und niemand erinnert werden muss, reicht eine angeheftete Nachricht. Wenn das Team die Arbeit teilt, muss die Liste etwas sein, das alle ändern können: Dafür ist ein Bot da.

## In einer Minute ausprobieren

Probier es aus, bevor du etwas installierst: [Die Demo](/#two-ways) ist die echte Oberfläche, direkt auf unserer Startseite.

1. [Füge Team Tasks Manager deinem Server hinzu](/invite).
2. Tippe `/liste-erstellen` in einem beliebigen Kanal und drücke **Erstelle deine Liste**.
3. Schreibe einen Titel und deine Aufgaben, eine pro Zeile, jede beginnt mit `-`, und sende das Formular ab.

Die ganze Anleitung, mit Erinnerungen: [Loslegen](/docs/getting-started/).

Lieber ein Video? [Das Video-Tutorial](/videos/to-do-list-in-discord/) zeigt dieselben Schritte in 84 Sekunden, die Activity inklusive.
