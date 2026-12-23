---
title: Halte deine Neujahrsvorsätze über den Januar hinaus durch
seoTitle: Discord-Ziele-Tracker für Neujahrsvorsätze
name: Neujahrsziele
description: "Vier Freunde schreiben ihre Ziele für 2027 in eine Liste auf ihrem Server: Jeder übernimmt seine eigenen, ein Check-in erinnert sie das ganze Jahr über jeden Sonntag und ein erreichtes Ziel postet sich selbst in #erfolge."
highlights: "Eine Liste aus einer Datei, übernommene und vergebene Ziele, ein Tag, um bei einem Ziel mitzumachen, ein Ziel aus einer Nachricht, Erinnerungen jeden Tag und jeden Sonntag, ein Webhook für die Erfolge."
result: "Vier Freunde schauen das ganze Jahr jeden Sonntag auf ihre Ziele."
intro: |
  Mia, Noah, Priya und Theo sind seit der Schule befreundet und **Night Owls** ist ihr Server: Dort spielen sie fast jeden Abend. Jeden Januar schwören sie, dass dies das Jahr wird, und im Februar weiß keiner mehr, was er geschworen hat. Diesmal legt Mia die Ziele dorthin, wo sie sowieso reden, mit einer Erinnerung jeden Sonntagabend. Sie beginnt mit der Liste dieser Seite, die du <a href="/templates/unsere-ziele-2027.txt" download>herunterladen</a> und ebenfalls importieren kannst. Das ist die Woche von Montag, 28. Dezember 2026, bis Sonntag, 3. Januar 2027.
order: 7
weekOf: 2026-12-28
team:
  guild: Night Owls
  zone: America/Los_Angeles
  people:
    - { id: "11879044175621001", name: Mia, username: mia.owl, color: "#eb459e", about: "Hat den Server gegründet. Sie bringt die Liste mit." }
    - { id: "11879044175621002", name: Noah, username: noah.plays, color: "#3ba55c", about: "Findet die günstigsten Flüge. Will Gitarre lernen." }
    - { id: "11879044175621003", name: Priya, username: priya.moves, color: "#f0b232", about: "Will sich dieses Jahr mehr bewegen." }
    - { id: "11879044175621004", name: Theo, username: theo.builds, color: "#5865f2", about: "Hat seit März ein halb gebautes Bücherregal." }
  roles:
    - { id: "11879044175622001", name: Owls, about: "Alle vier.", members: ["11879044175621001", "11879044175621002", "11879044175621003", "11879044175621004"] }
  channels:
    - { id: "11879044175623001", name: ziele, about: "Wo die Liste lebt und wo sie darüber reden." }
    - { id: "11879044175623002", name: erfolge, about: "Wo sich ein erreichtes Ziel von selbst postet." }
list:
  title: Unsere Ziele 2027
  channel: "11879044175623001"
  at: 2027-01-01T12:00
  spaced: true
  look: |
    Jeder Bereich ist eine Gruppe, mit einer Leerzeile drumherum. Der Check-in schließt die Vorlage ab und Theos Ziel, aus seiner Nachricht hinzugefügt, kommt danach. „Abos kündigen, die niemand nutzt“ ist erledigt und verblasst, mit **Erfolge** in der Zeile darüber: der Webhook, der es in #erfolge gepostet hat. Die Gitarre und der Check-in zeigen ihre Erinnerungen und wie oft sie wiederkommen: jeden Tag, 30-mal; alle 7 Tage, 50-mal. „Ein Buch pro Monat lesen“ gehört Mia und endet mit den zwei Freunden, die mitmachen.
  text: |
    - [] Gesundheit
     - [] <@11879044175621003>: 30 Minuten Bewegung, dreimal pro Woche
     - [] Mehr Wasser, weniger Limo
     - [] <@11879044175621004>: Unter der Woche vor Mitternacht ins Bett
    - [] Lernen
     - [] <@11879044175621001>: Ein Buch pro Monat lesen <@11879044175621004> <@11879044175621003>
     - [] <t:1798858800> [0m,1d,29] <@11879044175621002>: Gitarre, 20 Minuten am Tag
    - [] Geld
     - [] Jeden Monat etwas zurücklegen
     - [X] {{wb=Erfolge}} <@11879044175621002>: Abos kündigen, die niemand nutzt
    - [] Zusammen
     - [] Jeden Monat ein Spieleabend
     - [] <@11879044175621002>: Eine Reise mit der Gruppe planen
     - [] Uns mindestens einmal persönlich treffen
    - [] <t:1799035200> [0m,7d,49] <@&11879044175622001>: Check-in am Sonntag: Was ist diese Woche vorangekommen?
    - [] {{wb=Erfolge}} <@11879044175621004>: Das Bücherregal fertig bauen, das ich im März angefangen habe. Diesmal keine Ausreden. ([link](https://discord.com/channels/1187904417562000000/11879044175623001/1187904417562399001))
webhooks:
  - name: Erfolge
    service: discord
    trigger: completion
    method: POST
    url: https://discord.com/api/webhooks/<id>/<token>
    headers: "Content-Type: application/json"
    body: |
      {"content": "🎉 **Ziel erreicht!**\n{{task}}", "allowed_mentions": {"parse": []}}
    postsAs: { name: Erfolge, channel: "11879044175623002", color: "#f0b232" }
    setup: |
      Mia öffnet die Einstellungen von #erfolge, dann *Integrationen → Webhooks → Neuer Webhook*. Sie nennt ihn Erfolge und drückt **Webhook-URL kopieren**: Das ist die URL oben. Die URL ist wie ein Passwort für den Kanal: Wer sie hat, kann dort posten, also fügt sie sie nur in `/config webhook` ein.

      `{{task}}` ist das Ziel mit seinem Besitzer davor, die Nachricht sagt also, wessen Erfolg es ist. `allowed_mentions` mit leerem `parse` bedeutet, dass die Nachricht niemanden anpingt: Der Name steht da und die Handys bleiben still. Das Ereignis ist nur der Abschluss: Wer den Haken aus Versehen wieder entfernt, löst keinen Post aus.
settings:
  - setting: Abstand um Gruppen
    choice: An
    why: "Jeder Bereich ist eine Gruppe: Eine Leerzeile zeigt, wo Gesundheit endet und Lernen beginnt."
  - setting: Erledigte Aufgaben und Listen abgedunkelt
    choice: An
    why: "Ein erreichtes Ziel verblasst und was noch offen ist, sticht heraus. Auf einer Liste, die ein Jahr hält, ist das fast alles, worauf sie schauen."
  - setting: Wiederkehrende Erinnerungen
    choice: Wiederkehrend ein
    why: "Der Check-in kommt jeden Sonntag wieder, die Gitarre jeden Abend. Ist die Einstellung aus, löst jede Erinnerung nur einmal aus."
    premium: true
  - setting: Verlaufsverfolgung
    choice: Neben jeder Liste
    why: "Der Thread der Liste hält für jedes übernommene, geänderte oder erreichte Ziel eine Zeile fest: wer es war und wann. Im Dezember ist er das Tagebuch ihres Jahres."
week:
  - at: 2026-12-28T21:00
    text: "Mia lädt die Liste dieser Seite herunter und führt `/liste-erstellen` in #ziele aus, mit der Datei in der Option **datei**. TTM erstellt „Unsere Ziele 2027“: vier Bereiche mit ihren Zielen und einen Check-in am Sonntag, noch ohne Besitzer. Dann erstellt sie mit `/config webhook` den Webhook **Erfolge** für #erfolge und schreibt unter die Liste: „Nehmt euch eure und fügt eigene hinzu.“"
  - at: 2026-12-28T21:20
    text: "Priya **übernimmt** „30 Minuten Bewegung, dreimal pro Woche“: Sie drückt **Besitzer**, bis es blau wird, und wählt dann das Ziel, ohne jemanden zu wählen. Der Kanal sagt, dass sie es übernommen hat, und erwähnt niemanden: Sie weiß es schon."
    card: { kind: notice, type: claimed, by: "11879044175621003", task: "1.1" }
  - at: 2026-12-29T22:30
    text: "Theo schreibt sein eigenes Ziel in #ziele: „Das Bücherregal fertig bauen, das ich im März angefangen habe. Diesmal keine Ausreden.“ Er öffnet **Apps** an seiner Nachricht und wählt **Zu einer Liste hinzufügen** <img class=\"inline-ic\" src=\"/icons/task.png\" alt=\"\" />: Die Nachricht wird die letzte Aufgabe der Liste, mit einem Link zurück zu ihr. Er übernimmt sie mit **Besitzer** und verknüpft sie über **Webhook** <img class=\"inline-ic\" src=\"/icons/api.png\" alt=\"\" /> mit Erfolge."
  - at: 2026-12-29T22:45
    text: "Mia übernimmt „Ein Buch pro Monat lesen“: Sie wählt die Bücher aus. Theo und Priya wollen mitmachen und **taggen sich selbst**: **Tag** blau, dann das Ziel, ohne jemanden zu wählen. Jeder Klick fügt nur den hinzu, der klickt. Das Ziel bleibt Mias: Tags sagen, wer dabei ist, nicht, wer es abhakt."
  - at: 2026-12-30T20:00
    text: "Noah findet immer die günstigsten Flüge, also **gibt** Mia ihm „Eine Reise mit der Gruppe planen“: Sie wählt ihn im Menü unter **Besitzer** und dann das Ziel. Die Benachrichtigung erwähnt ihn, also gibt Discord ihm Bescheid."
    card: { kind: notice, type: assigned, by: "11879044175621001", task: "4.2" }
  - at: 2026-12-31T23:20
    text: "Silvester, in einem Sprachanruf. Mia öffnet die Liste mit **Activity** <img class=\"inline-ic\" src=\"/icons/activity.png\" alt=\"\" /> und die anderen kommen mit **Activity beitreten** dazu. Noah übernimmt „Abos kündigen, die niemand nutzt“ und verknüpft es mit Erfolge. Mit **Inhalt** macht er aus „Etwas Neues lernen, 20 Minuten am Tag“ „Gitarre, 20 Minuten am Tag“ und gibt ihm eine **Erinnerung** jeden Abend um 19 Uhr ab dem 1. Januar, 30-mal: Das Speichern macht ihn zum Besitzer. Theo übernimmt „Unter der Woche vor Mitternacht ins Bett“. Auf einem Server namens Night Owls, den Nachteulen, glaubt ihm das keiner."
  - at: 2026-12-31T23:45
    text: "Mia gibt den Check-in an @Owls, mit einer Erinnerung sonntags um 20 Uhr, alle 7 Tage, 50-mal: Die letzte kommt am 12. Dezember. Um Mitternacht verlassen sie die Activity. Die Liste geht mit einer Zusammenfassung dessen, was sie geändert haben, zurück nach #ziele und ihr Thread hält fest, wer was geändert hat."
  - at: 2027-01-01T11:00
    text: "Neujahrstag. Noah kündigt drei Streamingdienste, die keiner geschaut hat, und hakt „Abos kündigen, die niemand nutzt“ ab. Erfolge postet es in #erfolge, unter dem Namen des Webhooks."
    card: { kind: webhook, webhook: Erfolge, task: "3.2", by: "11879044175621002" }
  - at: 2027-01-01T19:00
    text: "Die erste Gitarren-Erinnerung erreicht Noah per Direktnachricht. Sie kommt jeden Abend wieder, bis zum 30. Januar."
    card: { kind: reminder, task: "2.2" }
  - at: 2027-01-03T20:00
    text: "Der erste Check-in kommt als Antwort auf die Liste in #ziele an und erwähnt @Owls: Alle vier werden benachrichtigt. Darunter sagt jeder, was diese Woche vorangekommen ist. Nächsten Sonntag kommt er von selbst wieder."
    card: { kind: reminder, task: "5" }
fonte: b47bc4179339
---

## Beim nächsten Mal

Am 31. Dezember 2027 treffen sich die vier wieder in der Activity und gehen das Jahr durch. Dann drückt Mia **Herunterladen** <img class="inline-ic" src="/icons/download.png" alt="" /> unter **Mehr** <img class="inline-ic" src="/icons/other.png" alt="" />: Die Datei behält die Ziele, die Besitzer, die Haken und die Erinnerungen. Mit **Versiegeln** <img class="inline-ic" src="/icons/seal.png" alt="" /> bleibt die Liste als Rückblick auf 2027 in #ziele, ohne Buttons: Ihre Erinnerungen enden und ihr Platz wird frei. Eine versiegelte Liste lässt sich nicht herunterladen, die Datei kommt also zuerst. Siehe [Versiegeln](/docs/list-actions/#seal).

Für 2028 importiert Mia die Datei mit `/liste-erstellen`. Ein Haken bleibt ein Haken und eine Erinnerung, deren Datum vorbei ist, kommt zurück, ohne auszulösen: Sie ändert in der Datei `[X]` in `[]` und gibt dem Check-in mit **Erinnerung** ein neues Datum. Siehe [Eine Liste überall wiederverwenden](/docs/tips/#reuse-a-list-anywhere).

## Was TTM hier nicht macht

TTM zählt keine Serien und zeichnet keine Diagramme. Die Gitarren-Erinnerung kommt jeden Abend, ob Noah gespielt hat oder nicht, und nichts hält fest, an welchen Abenden er es getan hat. Ein Ziel ist offen oder erreicht und der Thread der Liste sagt, wer was wann gemacht hat. Für Serien und Grafiken gibt es Gewohnheits-Apps: TTM hält die Ziele dort fest, wo die Freunde sowieso reden.

## Fragen

### Können wir mit Mias Liste anfangen?

Ja: <a href="/templates/unsere-ziele-2027.txt" download>Lade sie herunter</a> und führe dann `/liste-erstellen` in dem Kanal aus, in dem du sie haben willst, mit der Datei in der Option **datei**. Sie enthält nur die Ziele: keine Besitzer, Erinnerungen oder Webhooks, die zu den Leuten und den Webhooks von Night Owls gehören. Es ist eine Textdatei: Ändere die Ziele vor dem Import oder später mit der **Sammelbearbeitung** <img class="inline-ic" src="/icons/edit.png" alt="" />. Siehe [Eine Liste überall wiederverwenden](/docs/tips/#reuse-a-list-anywhere).

### Warum drückt Noah nach dem Üben nicht Erledigt?

Bei einer wiederkehrenden Erinnerung hat die Direktnachricht nur **Erledigt** und Erledigt schließt die Aufgabe ab: Die Serie endet. Die Gitarre ist ein Ziel für den ganzen Januar, also lässt Noah die Nachricht nach dem Üben, wie sie ist, und die Erinnerung kommt am nächsten Abend wieder. Am 30. Januar drückt er Erledigt. Siehe [Erledigt und Verschieben: die Ausnahmen](/docs/reminders/#done-and-snooze-the-exceptions).

### Warum erinnert der Check-in alle und die Gitarre nur Noah?

Eine Erinnerung geht an den Besitzer ihrer Aufgabe. Der Check-in gehört @Owls, also ist er eine Nachricht in #ziele, die die Rolle erwähnt, und alle darin werden benachrichtigt. Die Gitarre gehört Noah, also erreicht sie ihn per Direktnachricht. Wiederkehrende Erinnerungen sind eine [Premium](/premium/)-Funktion, während der Beta für jeden Server freigeschaltet. Siehe [Wiederkehrende Erinnerungen](/docs/reminders/#repeating-reminders).

### Kann Priya „Ein Buch pro Monat lesen“ abhaken?

Nein: Ein Tag sagt, wer dabei ist, nicht, wer abhaken darf. Das Ziel gehört Mia und sie hakt es im Dezember ab. Um ein Ziel zu teilen, gib es mit **Besitzer** an mehrere Personen: TTM erstellt eine Rolle für sie und macht sie zum Besitzer. Ein Besitzer aus mehreren Personen ist eine [Premium](/premium/)-Funktion, während der Beta für jeden Server freigeschaltet. Siehe [Besitzer und Tags](/docs/owners-and-tags/).
