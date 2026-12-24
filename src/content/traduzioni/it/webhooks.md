---
title: Webhook
description: "Fai partire una chiamata HTTP quando un task viene completato o riaperto: collega TTM a qualsiasi cosa."
fonte: 1103ecfe9f6f
---

I webhook permettono a un task di parlare con il mondo esterno. Collegane uno a un task: quando quel task viene **completato** o **riaperto**, TTM invia una richiesta HTTP. Può andare a un sistema di CI, a una chat, a un'automazione di fogli di calcolo o a qualsiasi altra cosa che accetti una chiamata.

Chi gestisce il server crea i webhook con [/config webhook](/docs/config-webhook/): l'indirizzo, il metodo, che cosa invia la chiamata. Poi li colleghi ai task con il pulsante **Webhook**.

Su GitHub, [ttm-webhook-recipes](https://github.com/bitsplitters/ttm-webhook-recipes) ha otto ricette pronte, in inglese: GitHub Actions, Slack, n8n, ntfy e altre. Ognuna dice cosa incollare in /config webhook e cosa preparare dall'altra parte. Quella per [n8n](https://github.com/bitsplitters/ttm-webhook-recipes/tree/production/recipes/n8n) ha anche un workflow completo da importare: ogni lunedì scrive in un canale chi ha completato che cosa negli ultimi sette giorni.

I webhook sono una funzione [Premium](/docs/premium/).

<div class="howto" id="how-to-do-it"><div class="howto-t">Come si fa</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/channel-tasks/#webhook"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />Nel canale</span><span class="howto-d">Webhook, nella seconda riga sotto la lista: scegli il webhook, poi il task.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#webhook"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />Nell'Activity</span><span class="howto-d">Webhook, nel pannello di un task: i webhook del server per nome.</span></a></div></div>

## Associare un webhook a un task

<picture class="screen-steps" data-schermata="channel-webhook">
  <img alt="Webhook, l'ultimo pulsante della seconda riga, è blu. Nel menu sotto i pulsanti è scelto il webhook Risultati scrim. Il menu di spunta aperto sopra dice Collega webhook: il puntatore è su 4 Trasmettere la finale. Poi la lista, dove Trasmettere la finale ha il webhook Risultati scrim nella riga sopra." />
</picture>

Un webhook nuovo non è ancora collegato a niente. Lo colleghi a un task con **Webhook** <img class="inline-ic" src="/icons/api.png" alt="" />: in blu per collegarlo, in rosso per rimuoverlo.

Da quel momento, completare o riaprire quel task fa partire la chiamata.

## Quando parte un webhook

Un webhook parte quando il suo task viene **completato o riaperto**, con una spunta o con **Riapri tutti**. Nel canale spunti con il menu di spunta, il menu a tendina sotto la lista. Nell'Activity spunti la casella del task.

- **Ogni task che cambia** fa partire il suo webhook: quello che hai scelto e quelli che cambiano con lui. Sono i subtask spuntati a cascata o un gruppo completato dal suo ultimo subtask. Un subtask già spuntato non cambia, quindi non parte.
- **Riapri tutti** fa partire i webhook di riapertura dei task che riapre.

## Quando un webhook fallisce

<picture class="screen-steps" data-schermata="webhook-failed">
  <img alt="L'avviso che TTM scrive nel canale della lista, con la barra gialla: il webhook Risultati scrim non è stato eseguito per il task 4, Trasmettere la finale. Sotto Errore riscontrato c'è la causa in una frase: l'indirizzo non esiste sul server (HTTP 404), controlla l'URL. Poi l'avviso dice che la lista è aggiornata ma il sistema esterno non è stato avvisato. In fondo invita a controllare la configurazione con /config webhook." />
</picture>

Se la chiamata non raggiunge la destinazione, TTM scrive un avviso nel canale della lista. Nomina il webhook e il task, poi spiega l'errore in una frase. Dice anche che cosa controllare: l'indirizzo, gli header, il metodo o il server che stai chiamando.

## Il webhook nel testo

Il collegamento sta nel task stesso, come token riservato `{{wb=…}}`. Lo vedi in **Aggiornamento in blocco** e in **Modifica la lista**: vedi [I webhook nel testo](/docs/writing-a-list/#webhooks-in-the-text).

Il testo di un task può portare anche delle **variabili libere**: scrivi `{{chiave=valore}}` in un punto qualsiasi e il webhook può usare `{{chiave}}`. Così un solo webhook può inviare valori diversi per ogni task. Vedi [Token](/docs/config-webhook/#tokens).

## Limiti e casi particolari

### Che cosa parte e che cosa no

- Le chiamate escono **una dopo l'altra**, nell'ordine della lista. L'intera spunta conta come **un solo click**, qualunque sia il numero di task che cambia.
- **Aggiornamento in blocco** e **Modifica la lista** cambiano molti task insieme e **non** fanno partire nessun webhook.

### Liste in uso e piano

- **La lista deve essere in uso**, cioè occupare uno dei posti del tuo piano: vedi [Come funzionano i tre posti](/docs/premium/#how-the-three-places-work).

Una lista creata durante la beta fa eccezione: i suoi task si possono comunque spuntare senza contare nel limite delle tre liste. Finché la lista non diventa una delle tre in uso, i loro webhook restano muti: TTM te lo dice in privato.

### Gli avvisi

Quando lo stesso webhook è su più task che cambiano insieme, ricevi un solo avviso e non uno per task.

Se le notifiche sono spente sul server o TTM non può scrivere in quel canale, l'avviso raggiunge solo chi ha spuntato il task. Nell'Activity l'avviso raggiunge chi ha spuntato il task, in un fumetto sulla sua casella.

### La form Contenuto

La form **Contenuto** del pannello del task nell'Activity non mostra il token e ne rimuove uno che scrivi lì, avvisandoti.
