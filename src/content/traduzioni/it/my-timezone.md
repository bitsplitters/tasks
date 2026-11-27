---
title: /my timezone
description: "Il tuo fuso orario, scelto una volta sola: TTM te lo propone ogni volta che scegli una data, in ogni server, nel canale e nell'Activity."
fonte: 8d55c466992e
---

Ogni volta che scegli una data per un promemoria, TTM ti propone un fuso orario. Con `/my timezone` scegli il **tuo** una volta sola e TTM te lo propone in ogni server, nel canale e nell'Activity.

Così ognuno nel team ragiona nel proprio orario locale. Il comando funziona solo nei server, non richiede permessi e il suo pannello lo vedi solo tu.

## Il pannello

`/my timezone` mostra il tuo fuso attuale e da dove viene:

- **scelto da te**, con **Scegli**;
- **la lingua del tuo Discord**, come `Europe/Rome` per l'italiano;
- **il server**, quando la tua lingua è parlata in più fusi, come l'inglese (US).

## Scegliere il tuo fuso

**Scegli** apre una form. Incolla il nome ufficiale del tuo fuso, come `Europe/Rome`.

Per trovarlo, apri la **[mappa dei fusi orari](https://timezones.bitsplitters.app)**, seleziona la tua zona e copia il valore.

Da quel momento TTM ti propone il tuo fuso ogni volta che scegli una data. Un fuso diverso in un promemoria vale solo per quella data: il tuo resta.

**Togli il mio fuso** dimentica la tua scelta: TTM torna a proporre il fuso che usa [finché non scegli](#until-you-choose).

## Finché non scegli

TTM non cambia il tuo fuso da solo: un fuso diverso in un promemoria vale solo per quella data.

Nei campi della data, il canale propone il fuso della lingua del tuo Discord e l'Activity quello del tuo dispositivo. Una lingua parlata in più fusi prende il fuso del server: vedi [Fuso orario](/docs/configuration/#time-zone) in `/config app`. La riga sotto il campo ti dice da dove viene il fuso e come impostare il tuo.

Nel testo di una lista, una data senza fuso si legge nel fuso della lingua del tuo Discord, o in quello del server, nel canale come nell'Activity: il fuso del dispositivo non conta. Vedi [Promemoria nel testo](/docs/writing-a-list/#reminders-in-the-text).

## Nell'Activity

L'ingranaggio in alto a destra ha la stessa scelta: **Fuso orario**, sotto **Per te, ovunque**. Lì puoi anche cercare il tuo fuso per città o paese. Vedi [Le tue impostazioni](/docs/activity/#your-settings).
