---
title: "Befehlsreferenz"
description: "Jeder Slash-Befehl an einem Ort, mit der Seite, die ihn erklärt: Das meiste von TTM steckt in Buttons, nicht in Befehlen."
fonte: e6a07c1866dc
---

TTM hält Befehle auf ein Minimum: Sobald eine Liste existiert, machst du alles mit Buttons und Menüs. Um einen Befehl auszuführen, tippe `/` in das Nachrichtenfeld und wähle ihn. Du kannst auch den **App-Launcher** in der Nachrichtenleiste öffnen und unter *Apps auf diesem Server* **Team Tasks Manager** wählen.

Ist dein Discord in einer anderen Sprache, sind einige Namen übersetzt: siehe [Befehlsnamen in deiner Sprache](#command-names-in-your-language) ganz unten.

| Befehl | Wofür er da ist | Wo er erklärt wird |
| :--- | :--- | :--- |
| `/liste-erstellen` | Eine Liste oder eine Liste von Listen erstellen, oder eine Liste aus einer Datei neu aufbauen | [Erstelle deine erste Liste](/docs/getting-started/#2-create-your-first-list); seine Optionen [unten](#create-list) |
| `/config` | Die drei Befehle für alle, die sich auf dem Server um TTM kümmern | [/config](/docs/config/) |
| `/config app` | Die Einstellungen des Servers: Benachrichtigungen, Verlauf, Tipps, Erinnerungen, Zeitzone, Berechtigungen | [/config app](/docs/configuration/) |
| `/config lists` | Jede Liste des Servers: mehrere auf einmal regenerieren, versiegeln oder löschen | [/config lists](/docs/config-lists/) |
| `/config webhook` | Einen Webhook erstellen, ansehen, bearbeiten oder löschen | [/config webhook](/docs/config-webhook/) |
| `/my timezone` | Deine Zeitzone, gleich auf allen Servern | [/my timezone](/docs/my-timezone/) |
| `/beta` | Was die Beta für deinen Server bedeutet | [So funktioniert die Beta](/docs/beta/) |
| `/help` | Dein Ausgangspunkt in Discord | [Unten](#help) |
| `/invite` | Eine Karte, um TTM auf einem anderen Server hinzuzufügen | [Unten](#invite) |
| `/news` | Das Neueste zu TTM | [Unten](#news) |
| **Zu einer Liste hinzufügen** | Im Menü einer Nachricht: Die Nachricht wird eine Aufgabe einer Liste | [Von der Nachricht zur Aufgabe](/docs/from-a-message/) |
| **Neue Liste aus Nachricht** | Im Menü einer Nachricht: Die Nachricht wird eine neue Liste | [Von der Nachricht zur Aufgabe](/docs/from-a-message/) |

## `/liste-erstellen`

Um eine Liste von Grund auf zu erstellen, siehe [Erstelle deine erste Liste](/docs/getting-started/#2-create-your-first-list). Dieser Abschnitt handelt von den zwei Optionen des Befehls, die du weglassen kannst: **`typ`** und **`datei`**.

**`typ`** wählt, was entsteht: **Aufgabenliste**, die übliche, oder **Liste von Listen**, eine Nachricht, die die Listen des Servers sammelt. Siehe [Liste von Listen im Kanal](/docs/lists-of-lists/). Eine Liste von Listen kann nicht aus einer Datei kommen, deshalb lehnt TTM **Liste von Listen** zusammen mit `datei` ab.

Mit **`datei`** hängst du die `.txt`-Datei an, die dir **Herunterladen** einer Liste gibt. Sie ist nach der Liste benannt und kann von einem anderen Server stammen. TTM baut die Liste dann aus der Datei neu auf, statt das Formular zum Erstellen zu öffnen.

Die Liste kommt mit ihren Aufgaben und deren Zustand, Besitzern, Tags, Erinnerungen und Webhooks zurück. Wie jede neue Liste braucht sie einen freien Platz in deinem Tarif (siehe [So funktionieren die drei Plätze](/docs/premium/#how-the-three-places-work)).

→ Siehe [Eine Liste überall wiederverwenden](/docs/tips/#reuse-a-list-anywhere).

## `/help`

<picture class="screen-steps" data-schermata="command-help">
  <img alt="Das Panel von /help, das nur du siehst, auf der Startseite: der Titel TEAM TASKS MANAGER, eine Einladung, deinem Team einen Schub zu geben, dann Loslegen, Konfiguration, Premium und Über uns, jeweils mit blauem Symbol und einer Zeile. Ganz unten die neueste Neuigkeit, 2.8.0 — Mit einem Klick anstupsen: Gelesen über dem Titel, darunter der erste Satz und daneben der graue Button News. Unter dem Panel die fünf Buttons mit ihren Symbolen: Startseite ist abgeblendet, weil sie gerade angezeigt wird." />
</picture>

Dieser Befehl ist dein Ausgangspunkt in Discord. Er öffnet ein Panel mit fünf Buttons:

|  | Button | Was er tut |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/home.png" alt="" /> | **Startseite** | Ein Überblick über die App. |
| <img class="inline-ic" src="/icons/start.png" alt="" /> | **Loslegen** | Eine Kurzanleitung mit einem Link zu dieser Dokumentation. |
| <img class="inline-ic" src="/icons/config.png" alt="" /> | **Konfiguration** | Wofür `/config app`, `/config lists` und `/config webhook` da sind. |
| <img class="inline-ic" src="/icons/premium.png" alt="" /> | **Premium** | Wie der bezahlte Tarif nach dem Ende der Beta aussehen wird, mit den Free-Grenzen. |
| <img class="inline-ic" src="/icons/aboutus.png" alt="" /> | **Über uns** | Wer TTM baut. |

Auf der Startseite zeigt ganz unten der Eintrag **News** die neueste Neuigkeit mit Titel und erstem Satz, wenn es eine gibt. Darüber sagt eine Zeile, ob **du** sie gelesen hast, *Ungelesen* oder *Gelesen*, und **News** ist blau und animiert, bis du sie liest, danach grau mit stehendem Symbol. Es ist derselbe Block wie in [Mehr](/docs/the-task-list/#whats-inside-more). Drück darauf, um sie wie mit [`/news`](#news) zu öffnen.

## `/invite`

Zeigt eine Karte, um Team Tasks Manager auf einem anderen Server hinzuzufügen: dieselbe Präsentation wie seine Seite im App-Verzeichnis (was es macht, wie man startet), den Button **Zu Discord hinzufügen**, die Anleitung und den Support-Server.

**Zu Discord hinzufügen** öffnet die Autorisierungsseite von Discord für den Bot, mit denselben Berechtigungen wie https://tasks.bitsplitters.app/invite.

Die Karte ist für alle im Kanal sichtbar, du kannst sie also dort ausführen, wo die Personen sie sehen, die den anderen Server einrichten. Sie liest nichts vom Server und braucht keine Berechtigung.

## `/news`

<picture class="screen-steps" data-schermata="command-news">
  <img alt="Die Nachricht von /news, die nur du siehst, mit der Neuigkeit zu 2.8.0: das Bild der Version, der Titel 2.8.0 — Mit einem Klick anstupsen, darunter das Datum, 1. Dezember 2026, dann der Text in kurzen Abschnitten. Unter dem Text die Buttons Discord-Server und Versionshinweise, mit dem Pfeil der Links, die aus Discord hinausführen. Unter der Nachricht Zurück und Weiter." />
</picture>

Das Neueste zu Team Tasks Manager, in deiner Sprache: was es im Bot Neues gibt und wie du es nutzt. Die Meldung öffnet sich in einer Nachricht, die nur du siehst, mit ihrem Datum unter dem Titel. Du kannst sie auch über **Mehr → News** unter einer Liste öffnen und über das Ende der Startseite von `/help`.

Unter dem Text öffnet **Discord-Server** unseren Support-Server und **Versionshinweise** öffnet diese Version auf der Seite [Versionshinweise](/docs/release-notes/). Gibt es ältere oder neuere Neuigkeiten, führen dich die Buttons **Zurück** und **Weiter** dorthin.

Gehst du zurück, findest du jede Version seit der ersten, 1.0.0, jeweils mit ihrem Erscheinungsdatum. Es funktioniert nur auf Servern und braucht keine Berechtigung.

## Aus einer Nachricht

Zwei Befehle tippt man nicht: Sie stehen im Menü einer Nachricht. Klicke eine Nachricht mit der rechten Maustaste an, oder halte sie auf dem Handy gedrückt, und öffne **Apps**:

- **Zu einer Liste hinzufügen** — die Nachricht wird eine Aufgabe am Ende einer Liste des Kanals, mit einem Link zurück zur Nachricht.
- **Neue Liste aus Nachricht** — die Nachricht füllt das Erstellungsformular von `/liste-erstellen` aus, eine Aufgabe pro Zeile.

→ Siehe [Von der Nachricht zur Aufgabe](/docs/from-a-message/).

## Befehlsnamen in deiner Sprache

Discord zeigt jeden Befehl in der Sprache deiner Discord-App und auf Englisch für eine Sprache, in die TTM nicht übersetzt ist. `/config app`, `/config lists`, `/config webhook` (mit seiner Option `webhook`), `/my timezone`, `/beta`, `/help`, `/invite` und `/news` behalten überall denselben Namen.

| Sprache | `/create-list` | seine Optionen | Optionen von `/config webhook` |
| :--- | :--- | :--- | :--- |
| Englisch und jede andere Sprache | `/create-list` | `type` · `file` | `action` · `trigger` |
| Italiano | `/crea-lista` | `tipo` · `file` | `azione` · `evento` |
| Español | `/crear-lista` | `tipo` · `archivo` | `acción` · `evento` |
| Português (Brasil) | `/criar-lista` | `tipo` · `arquivo` | `ação` · `evento` |
| Français | `/creer-liste` | `type` · `fichier` | `action` · `événement` |
| Deutsch | `/liste-erstellen` | `typ` · `datei` | `aktion` · `ereignis` |
| 日本語 | `/リスト作成` | `種類` · `ファイル` | `操作` · `トリガー` |

Auch die Auswahlmöglichkeiten innerhalb der Optionen (Aufgabenliste, Liste von Listen; ansehen, erstellen, bearbeiten, löschen; Abschluss, Wiedereröffnung) erscheinen in deiner Sprache.

Auch die beiden Befehle im Menü einer Nachricht sind übersetzt:

| Sprache | Zu einer Liste hinzufügen | Neue Liste aus Nachricht |
| :--- | :--- | :--- |
| Englisch und jede andere Sprache | **Add to a list** | **New list from message** |
| Italiano | **Aggiungi a una lista** | **Crea nuova lista da messaggio** |
| Español | **Añadir a una lista** | **Crear lista desde mensaje** |
| Português (Brasil) | **Adicionar a uma lista** | **Criar lista da mensagem** |
| Français | **Ajouter à une liste** | **Créer une liste du message** |
| Deutsch | **Zu einer Liste hinzufügen** | **Neue Liste aus Nachricht** |
| 日本語 | **リストに追加** | **メッセージから新しいリスト** |

## Grenzen und Sonderfälle

### Dateien, die TTM ablehnt

TTM lehnt eine Datei sofort ab, wenn sie keine `.txt` ist oder größer als **64 KB**. Sonst liest TTM die Datei. Passt etwas nicht, erstellt TTM nichts und listet alle Probleme in einer Nachricht auf, jedes mit seiner Zeile oder seiner Aufgabe:

- **Das Format**: Die Datei ist kein UTF-8-Text oder beginnt nicht mit `#!ttm/1`. Der Titel fehlt.

  Eine Zeile ist keine Aufgabe, oder eine Erinnerung ist in Monaten (`M`) oder fehlerhaft geschrieben. Ein Webhook ist mit einer Aufgabe ohne Text verknüpft, die Liste beginnt mit einer Unteraufgabe oder es gibt keine Aufgaben.
- **Die Größe**: Die Liste ist zu lang für eine Nachricht oder hat mehr Aufgaben, als eine Liste fassen kann oder dein Tarif erlaubt.
- **Die Erinnerungen**: Eine Erinnerung hat keinen Besitzer, hat kein Datum und einen Abstand von null oder wiederholt sich öfter, als dein Tarif erlaubt. Eine wiederkehrende Erinnerung wird abgelehnt, wo keine neuen erstellt werden können (siehe [Erinnerungen](/docs/reminders/#repeating-reminders-and-the-plan)). Es würden zu viele Erinnerungen gleichzeitig warten.
- **Dieser Server**: Eine Rolle, ein Kanal oder ein Webhook in der Datei existiert hier nicht, oder ein Benutzer in der Datei ist kein Mitglied.

Erinnerungen, deren Termine alle in der Vergangenheit liegen, sind kein Problem: Sie kommen an ihren Aufgaben zurück und senden nichts mehr.

### Die Zeile für ungelesene Neuigkeiten

Gibt es Neuigkeiten, die noch niemand auf deinem Server gelesen hat, sagt das die letzte Zeile der Panels des Bots, anstelle der üblichen Fußzeile: in `/help` (außer der Startseite), der Anleitung, `/config app` und der Erklärung, die `/liste-erstellen` zeigt. **Mehr** und die Startseite von `/help` haben die Zeile nicht: Die Neuigkeit steht dort schon, mit deinem *Ungelesen* oder *Gelesen*.

Sobald jemand auf dem Server `/news` öffnet, verschwindet die Zeile für alle. Ein Server, der TTM nach einer Neuigkeit hinzufügt, bekommt die Zeile nicht: Die Neuigkeit steht in `/news`.
