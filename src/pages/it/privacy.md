---
layout: ../../layouts/Legal.astro
title: "Informativa sulla privacy"
description: "Quali dati raccoglie il bot Discord Team Tasks Manager, perché e come vengono trattati."
updated: "Ultimo aggiornamento: 31 dicembre 2026"
fonte: f49b720a07ad
---

Questa Informativa sulla privacy spiega quali dati raccoglie il bot **Team Tasks Manager** («TTM») e come li trattiamo. Si applica all'uso del bot su Discord, Activity compresa (vedi [L'Activity](#lactivity)), al nostro server community su Discord (vedi [Il nostro server community](#il-nostro-server-community)) e ai nostri siti web (vedi [I nostri siti web](#i-nostri-siti-web)). Per i tuoi diritti ai sensi della normativa UE sulla protezione dei dati, consulta anche la nostra [pagina GDPR](/it/gdpr/).

## Chi siamo

Il titolare del trattamento è **bitsplitters** — Alessandro Vurro, Via di Dragone 478/B, 00126 Roma (RM), Italia. P. IVA 18349651002, posta elettronica certificata (PEC): alessandro.vurro@pec.it. Contatto: **info@bitsplitters.app**.

## Cosa raccogliamo

TTM conserva solo ciò che serve per far funzionare le liste di task nel tuo server:

- **Identificativi Discord** — ID di server (guild), canali e messaggi; ID di utenti e ruoli quando assegni un proprietario, aggiungi un tag o configuri i permessi.
- **Contenuto dei task che crei** — titoli delle liste e testo dei task, titoli delle tue liste di liste ed etichette dei loro gruppi, compreso tutto ciò che vi scrivi (menzioni, link, note).
- **Promemoria** — date, intervalli, ripetizioni e il fuso orario impostato per il server.
- **Il tuo fuso orario personale** — il fuso orario che scegli con `/my timezone` o con l'ingranaggio dell'[Activity](#lactivity). È associato al tuo ID utente Discord e viene riutilizzato da un server all'altro. Un fuso diverso scelto per una data non viene salvato; **Togli il mio fuso** lo cancella.
- **Il tuo canale di messaggi diretti** — quando sei il proprietario di un task, i suoi promemoria ti arrivano per messaggio diretto, quindi il bot conserva l'ID del suo canale di messaggi diretti con te, per recapitarli con una sola richiesta a Discord. Se non accetti messaggi diretti, conserva anche il momento fino al quale non riprovare (sei ore dopo il tentativo non riuscito). Entrambi sono associati al tuo ID utente Discord, come il fuso orario; i messaggi in sé non vengono conservati.
- **Se hai imparato la seconda riga** — quando premi **Contenuto** o **Promemoria** sotto una lista, il bot ti manda un breve aiuto col passo successivo, finché non scegli per la prima volta un task dal menu della lista con uno dei due acceso. Da lì l'aiuto non torna più, in nessun server: per questo il bot conserva il tuo ID utente Discord e il momento in cui l'hai fatto, nient'altro.
- **Quali news hai letto** — quando apri una news, il bot da allora in poi te la mostra come letta, in ogni server: per questo conserva il tuo ID utente Discord, l'ID dell'ultima news che hai aperto e il momento in cui l'hai fatto, nient'altro. Una news più recente torna a mostrarsi da leggere.
- **Ruoli creati da TTM** — quando un task viene assegnato a più persone, TTM crea un ruolo e ne conserva l'ID, il nome che gli ha dato, gli ID utente delle persone a cui l'ha assegnato, chi l'ha richiesto, quando e in quale lingua del bot: per mostrare quelle persone quando il task viene modificato, per eliminare il ruolo quando nessuna lista lo usa più e, quanto alla lingua, per scrivere l'avviso che accompagna un promemoria mandato a quelle persone in privato quando TTM non può scrivere nel canale della lista.
- **Configurazione** — impostazioni di ciascun server come la modalità di notifica, la registrazione della cronologia, l'opzione push e il fuso orario.
- **Webhook** — il metodo HTTP, l'URL, gli header e il body che definisci e la loro associazione ai task.
- **Log delle attività** — registrazioni delle azioni eseguite sulle liste (chi ha fatto cosa e quando), quando la registrazione della cronologia è attiva.
- **L'Activity** — quando apri una lista nell'Activity, la finestra di TTM dentro Discord: chi sei, una chiave per la finestra e una registrazione delle modifiche finché il loro riepilogo non è inviato. Vedi [L'Activity](#lactivity).
- **Statistiche d'uso aggregate** — contatori per server: quante volte si usa ogni funzione e quando è stata usata l'ultima volta. Inoltre, ogni giorno, i totali di liste, task, promemoria e webhook e il numero di membri del server. Infine, per ogni lingua dell'app Discord, quante interazioni, persone e server ci sono stati quel giorno: per contare una volta sola ogni persona e ogni server, TTM ne tiene gli ID solo in memoria, per quel giorno; salva soltanto i totali. Nessuna di queste statistiche registra chi ha fatto cosa.

## Cosa NON raccogliamo

- **Non** leggiamo né conserviamo i tuoi normali messaggi Discord, né i tuoi messaggi diretti. Il bot non usa nessuno degli accessi privilegiati di Discord: né il contenuto dei messaggi, né l'elenco dei membri, né la presenza. L'unica eccezione è un messaggio che qualcuno sceglie apposta, con **Aggiungi a una lista** o **Crea nuova lista da messaggio** nel suo menu *App*: Discord allora consegna quel messaggio al bot, chiunque l'abbia scritto, e TTM ne conserva il testo in una lista, con un link al messaggio.
- **Non** raccogliamo indirizzi email, password o dati di pagamento tramite il bot. Se ci scrivi per email, usiamo il tuo indirizzo solo per risponderti.

## Perché li usiamo

Trattiamo questi dati esclusivamente per **fornire il servizio**: mostrare e aggiornare le tue liste, inviare promemoria e notifiche, eseguire i webhook che configuri, mantenere e migliorare il bot (tramite statistiche aggregate). Fornire questi dati non è un obbligo di legge, ma senza di essi il bot non può funzionare: senza gli identificativi Discord e il contenuto delle liste, TTM non ha niente da mostrarti né da ricordarti.

## Condivisione

**Non** vendiamo i tuoi dati. I dati sono trattati dal nostro fornitore di infrastruttura **OVHcloud**, che ospita il bot e il suo database in **Francia (UE)**, in qualità di responsabile del trattamento per nostro conto. Il bot funziona inoltre sulla piattaforma **Discord**, quindi il tuo utilizzo è soggetto all'[Informativa sulla privacy di Discord](https://discord.com/privacy). Discord ha sede negli Stati Uniti: vedi [Trasferimenti internazionali](/it/gdpr/#trasferimenti-internazionali). **Cloudflare**, che ha sede anch'essa negli Stati Uniti, ospita la pagina dell'[Activity](#lactivity) e ne porta il collegamento al bot. Quando usi i webhook, TTM invia i dati che hai configurato agli **endpoint di terze parti che scegli tu** — quei servizi sono al di fuori del nostro controllo.

**Segnalazioni di errore.** Quando qualcosa non va come previsto, il bot invia una segnalazione a un canale privato del nostro server Discord, visibile solo a noi. Una segnalazione contiene gli ID del server e degli utenti coinvolti e i dettagli tecnici del guasto. Può contenere un frammento di ciò che si stava elaborando, come un pezzo di un task. Eliminiamo queste segnalazioni una volta risolto il guasto e comunque entro 12 mesi.

**Email.** Quello che scrivi ai nostri indirizzi su bitsplitters.app arriva in una casella ospitata da **OVHcloud** in **Francia (UE)**, in qualità di responsabile del trattamento per nostro conto, dove lo leggiamo per risponderti. Usiamo il tuo indirizzo e il tuo messaggio solo per risponderti e per seguire la stessa richiesta: per adempiere a un obbligo di legge quando eserciti i tuoi diritti o segnali contenuti illegali (articolo 6, paragrafo 1, lettera c, del GDPR), come parte del servizio quando ci scrivi a proposito del servizio (articolo 6, paragrafo 1, lettera b, del GDPR), altrimenti per il nostro legittimo interesse a risponderti (articolo 6, paragrafo 1, lettera f, del GDPR).

## Conservazione

I dati sono conservati finché il bot è presente e in uso nel tuo server.

**Quando il bot viene rimosso da un server** eliminiamo i suoi contenuti e dati operativi: le liste di task e i loro task, le liste di liste, i tag, i promemoria e gli eventi di promemoria programmati, i webhook e le loro azioni, la cronologia delle attività, le registrazioni delle modifiche fatte nell'Activity e i record dei ruoli creati da TTM — i ruoli stessi restano nel server, che da quel momento li gestisce.

**Ciò che conserviamo** è il minimo necessario per far funzionare il servizio e misurarne l'adozione: l'ID del server insieme alle impostazioni configurate per esso, l'ultimo numero di membri noto, le date in cui il bot è entrato e uscito, le impostazioni dei permessi dei comandi, i record degli abbonamenti ove applicabile e contatori d'uso non identificativi. **Non viene conservato alcun contenuto dei task.**

**Statistiche d'uso** — i contatori per server e i totali giornalieri per server vengono eliminati automaticamente dopo **13 mesi**, che il bot sia ancora lì o no: bastano a confrontare un mese con lo stesso dell'anno prima. I totali giornalieri per lingua non sono legati a nessun server né persona, quindi restano.

**Log operativi** — per diagnosticare i guasti, il bot scrive log tecnici sul server su cui è in esecuzione. Al livello di log usato in produzione questi **non** contengono il testo dei tuoi task né i titoli delle tue liste; possono contenere identificativi Discord, per esempio l'ID dell'utente coinvolto in un errore, e il nome di un server da cui il bot è uscito. I log vengono eliminati automaticamente dopo **30 giorni**.

**Backup** — eseguiamo ogni ora un backup cifrato del database, per ripristinare il servizio dopo un guasto. I backup sono conservati per **14 giorni**, nell'UE. I dati che elimini, o che eliminiamo quando il bot lascia un server, possono quindi sopravvivere in un backup fino a 14 giorni; poi spariscono per sempre. Un backup si usa solo per ripristinare il servizio.

**Email** — conserviamo le email che ci mandi, con le nostre risposte, per **12 mesi** dall'ultima risposta, per poter seguire la stessa richiesta; prima, se ce lo chiedi.

**Il tuo fuso orario personale, il tuo canale di messaggi diretti, la seconda riga e le news che hai letto** — il fuso orario che scegli (puoi cancellarlo tu con **Togli il mio fuso**), l'ID del tuo canale di messaggi diretti con il bot (insieme, se non accetti messaggi diretti, al momento fino al quale non riprovare), il ricordo che hai imparato la seconda riga e quello dell'ultima news che hai aperto sono associati al tuo ID utente Discord e non sono legati a un singolo server, quindi rimuovere il bot da un server non li elimina. Scrivi a **info@bitsplitters.app** indicando il tuo ID utente Discord e li elimineremo. Cancellare il ricordo della seconda riga fa solo tornare l'aiuto. Cancellare quello delle news fa solo tornare la news da leggere.

**L'Activity** — la chiave della sua finestra vale 24 ore: la sua impronta viene eliminata entro un'ora dalla scadenza. La registrazione delle modifiche fatte lì viene eliminata quando la lista torna nel canale. Vedi [L'Activity](#lactivity).

**Puoi eliminare da solo una singola lista**, senza chiederlo a noi: il pulsante **Elimina lista** nel pannello *Altro* della lista (**Delete list** e *More* con Discord in inglese), oppure `/config lists` quando il messaggio della lista non c'è più. L'eliminazione è immediata e definitiva: porta con sé i task, i proprietari, i tag, i promemoria e la cronologia delle attività della lista.

Anche **Sigilla lista** (**Seal list**), nello stesso pannello, rimuove i dati della lista da TTM, ma lascia il suo messaggio nel canale e il suo thread della cronologia dov'è (accanto alla lista, o nel canale della cronologia del server), come normali messaggi Discord, sotto il controllo del tuo server. Restano anche i ruoli che TTM ha creato per quella lista, ma TTM li dimentica.

**Un ruolo creato da TTM** viene dimenticato — il suo record e le persone a cui era stato assegnato — una volta che nessuna lista lo usa più, come proprietario o come tag: se il ruolo è ancora come TTM lo ha lasciato (lo stesso nome, nessun permesso, lo stesso numero di membri), TTM lo elimina anche dal server; altrimenti lo lascia al tuo server. TTM dimentica inoltre i ruoli di una lista quando la sigilli e tutti quanti quando il bot viene rimosso dal server.

Puoi richiedere la cancellazione in qualsiasi momento (vedi [GDPR](/it/gdpr/)); possiamo anche eliminare i dati prima.

## L'Activity

L'[Activity](/docs/activity/) apre una lista in una finestra dentro Discord. Oltre a ciò che il bot tratta già:

- **L'accesso.** Quando la apri, fai sapere a TTM chi sei, tramite Discord. Discord gli dà il profilo di base del tuo account — il tuo ID utente, nome e avatar, la lingua della tua app Discord e alcuni dettagli dell'account, come i tuoi badge e il tipo di Nitro — mai la tua email. TTM conserva solo il tuo ID utente e usa la lingua per i testi della finestra e per i totali giornalieri per lingua (vedi [Cosa raccogliamo](#cosa-raccogliamo)); non conserva il resto, né l'accesso che Discord gli concede: lo tiene la finestra, sul tuo dispositivo e solo se glielo chiedi, come spiegato sotto.
- **Il tuo stato su Discord.** Nella stessa finestra Discord chiede se TTM può anche mostrare sul tuo profilo che sei nell'Activity. Se acconsenti, TTM manda a Discord una riga, *Pianifica i task con il team* nella tua lingua, che vedono i tuoi amici e i membri dei tuoi server finché ci sei. Non dice niente della lista, del server o del canale. TTM non conserva niente per mostrarla. Se rifiuti, l'Activity ti propone una seconda richiesta, limitata alla conferma della tua identità: se la accetti, si apre senza la riga. Il rifiuto viene memorizzato sul tuo dispositivo, così alle aperture successive Discord non ti chiede più di mostrare la riga sul profilo.
- **La chiave della finestra.** TTM dà alla finestra una chiave che vale 24 ore, così che si ricolleghi da sola dopo un riavvio del bot. Della chiave TTM conserva solo un'impronta, con il tuo ID utente, il server e il canale per cui vale, quando è stata creata e quando scade. Le impronte scadute vengono eliminate entro un'ora.
- **Le modifiche.** Mentre una lista è nell'Activity, TTM registra ogni modifica per scrivere il riepilogo che arriva nel canale quando la lista vi torna: chi l'ha fatta e quando, il numero e il testo del task e, secondo la modifica, i proprietari, i tag o le persone menzionate (come ID Discord), la data di un promemoria o di **Riapri tutti**, il nome di un webhook, il testo dei task tolti da **Pulisci la lista**. Queste registrazioni vengono eliminate quando la lista torna nel canale: appena il riepilogo è inviato, oppure subito se non si può inviare, per esempio perché il canale non c'è più. Resta una riga senza dati personali — quale lista, la lingua del riepilogo, quando si è aperta, quando si è chiusa e perché — che se ne va con la lista.
- **Chi c'è.** Chi è nell'Activity e chi sta modificando cosa restano solo in memoria, finché la lista è lì. Per mostrare i nomi, TTM tiene in memoria per dieci minuti quelli che riceve da Discord — delle persone nell'Activity e, con **Proprietario** e **Tag**, dei membri il cui nome corrisponde a ciò che scrivi — per non chiederli di nuovo. Non li conserva.
- **La pagina e il suo collegamento.** La finestra è una pagina ospitata da **Cloudflare, Inc.** (Stati Uniti), in qualità di responsabile del trattamento per nostro conto, che Discord carica attraverso il proprio proxy. Cloudflare porta anche il collegamento fra la finestra e il bot fino al nostro server. Ciò che si scambiano, come la lista e le sue modifiche, passa dal proxy di Discord e dalla rete di Cloudflare, cifrato in ogni tratto: ciascuno dei due lo decifra per instradarlo, come fanno i servizi di questo tipo. Come i nostri siti web, la pagina non usa cookie; a differenza loro, non carica statistiche delle visite. Nel tuo browser tiene le tue impostazioni della pagina — dimensione del testo, tema, righe distanziate e se ricordarti — che restano sul tuo dispositivo e non arrivano a TTM. Se rifiuti la riga sul profilo, conserva nel browser anche questa scelta. Tiene anche la chiave della finestra, nella memoria di sessione che il browser svuota quando chiudi Discord, per non rifare l'accesso quando Discord la ricarica: **Esci** la cancella subito. Solo se attivi **Ricordami su questo dispositivo**, spento finché non lo accendi tu, tiene anche, nella memoria locale del browser sul tuo dispositivo e per un massimo di 7 giorni, l'accesso che Discord le dà quando entri, perché l'apertura dopo sia più veloce: la finestra lo manda a TTM, che lo usa solo per chiedere a Discord chi sei e non lo conserva. **Esci** non lo cancella; spegnere **Ricordami su questo dispositivo**, nelle impostazioni della finestra, lo cancella subito. Puoi anche revocarlo quando vuoi nelle impostazioni di Discord, in **App autorizzate**: la volta dopo Discord ti chiede di nuovo il consenso. Quando compare la prima lista o la home, la finestra dice anche a TTM quanto è durato ogni passo dell'apertura, in millisecondi, il tipo di accesso e se usi il computer o il telefono, senza identificativi: TTM li somma agli altri e tiene solo i totali, per vedere dove si aspetta. Mentre si apre, la finestra segnala anche il passo a cui è arrivata e gli eventuali errori di Discord, con gli ID del server, del canale e della finestra, non il tuo: finiscono nei [log operativi](#conservazione), eliminati dopo 30 giorni. Come qualsiasi server web, Cloudflare registra dati tecnici di ogni richiesta e di ogni collegamento, per la sicurezza e per far funzionare il servizio. Vedi l'[informativa sulla privacy di Cloudflare](https://www.cloudflare.com/it-it/privacypolicy/).
- **Base giuridica.** L'esecuzione del servizio che richiedi quando apri una lista nell'Activity (articolo 6, paragrafo 1, lettera b, del GDPR). Per l'accesso tenuto sul tuo dispositivo con **Ricordami su questo dispositivo**, il tuo consenso (articolo 6, paragrafo 1, lettera a, del GDPR): lo revochi spegnendolo.

## Il nostro server community

Gestiamo un server Discord per gli utenti di TTM ([come entrare](/docs/community/)). Entrarci è facoltativo ed è distinto dall'uso del bot: il bot non ne ha bisogno.

- **Cosa vediamo.** Come in qualsiasi server Discord, i suoi amministratori e moderatori possono vedere il tuo nome utente Discord, l'avatar e il profilo come appaiono nel server, i ruoli che vi hai e i messaggi che pubblichi nei suoi canali. Non li copiamo da nessun'altra parte, salvo le trascrizioni dei ticket descritte qui sotto.
- **Moderazione, ruoli e ticket.** Il server usa **MEE6**, un bot Discord di terze parti, per assegnare ruoli (per esempio il ruolo di membro quando entri), per aiutare nella moderazione e per gestire i ticket. MEE6 tratta i dati che gli servono a questi scopi in base alla [propria informativa sulla privacy](https://mee6.xyz/privacy.html).
- **Ticket.** Le candidature ad ambassador, le proposte di collaborazione e le richieste di supporto che hanno bisogno di riservatezza passano dai ticket: un canale privato visibile solo a te e allo staff. Quando un ticket viene eliminato, MEE6 ne fa una **trascrizione** — una copia dei messaggi di quel ticket, con i nomi e gli ID Discord di chi li ha scritti — così da poter dare seguito alla stessa richiesta. MEE6 la conserva sul proprio sito (si apre solo dopo l'accesso con Discord) e ne pubblica il link in un canale che vede solo lo staff. Quel link e ogni copia che abbiamo scaricato li eliminiamo entro **12 mesi**, o prima se ce lo chiedi. Per quanto tempo MEE6 conservi la sua copia lo decide MEE6: se vuoi che la elimini, scrivicelo e lo chiederemo a MEE6.
- **Base giuridica.** Il nostro legittimo interesse a gestire uno spazio di supporto e di discussione per il bot, a esaminare le candidature e le proposte che riceviamo lì e a mantenerlo sicuro (articolo 6, paragrafo 1, lettera f, del GDPR).

Discord resta il fornitore della piattaforma: ciò che raccoglie è disciplinato dall'[Informativa sulla privacy di Discord](https://discord.com/privacy).

## I nostri siti web

I nostri siti web — bitsplitters.app, tasks.bitsplitters.app e timezones.bitsplitters.app — non usano cookie. tasks.bitsplitters.app ricorda nel tuo browser il tema e la lingua che scegli, per riproporteli alla visita successiva: queste scelte restano sul tuo dispositivo e non ci arrivano mai. Quando fai clic su una voce del suo menu, il browser ricorda anche dov'era quella voce, solo finché non si è aperta la pagina dopo, perché il menu resti al suo posto. Gli altri due siti non salvano nulla nel tuo browser.

- **Hosting.** Sono ospitati su **GitHub Pages**, un servizio di GitHub, Inc. (Stati Uniti). Come qualsiasi server web, GitHub registra dati tecnici di ogni visita, compreso il tuo indirizzo IP, per la sicurezza e per far funzionare il servizio. Vedi l'[Informativa sulla privacy di GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **Statistiche delle visite.** Per contare le visite e sapere quali siti ci mandano lettori, le nostre pagine caricano uno script di **Cloudflare Web Analytics**, un servizio di Cloudflare, Inc. (Stati Uniti). Per ogni pagina vista registra la pagina, il sito da cui arrivi, il paese, il browser, il sistema operativo, il tipo di dispositivo e quanto ci ha messo la pagina a caricarsi. Non usa cookie, non salva nulla nel tuo browser e non ti identifica: noi vediamo solo totali, mai i singoli visitatori. Cloudflare riceve il tuo indirizzo IP con la richiesta, come qualsiasi server web, ma non lo usa per riconoscerti. Vedi l'[informativa sulla privacy di Cloudflare](https://www.cloudflare.com/it-it/privacypolicy/).
- **La mappa dei fusi orari.** La mappa di timezones.bitsplitters.app carica le sue immagini dai server di **OpenStreetMap**, che ricevono quindi il tuo indirizzo IP. Vedi l'[informativa sulla privacy della OpenStreetMap Foundation](https://osmfoundation.org/wiki/Privacy_Policy).
- **Base giuridica.** Il nostro legittimo interesse a pubblicare la documentazione e gli strumenti che accompagnano il bot e a sapere in forma aggregata quante persone li leggono e da dove arrivano (articolo 6, paragrafo 1, lettera f, del GDPR).

## Sicurezza

Adottiamo misure tecniche e organizzative ragionevoli per proteggere i dati. Nessun metodo di trasmissione o di conservazione è completamente sicuro, quindi non possiamo garantire una sicurezza assoluta.

## Minori

TTM non è destinato a chi non ha raggiunto l'età minima richiesta da Discord.

## Modifiche

Possiamo aggiornare questa informativa; la data di «Ultimo aggiornamento» corrisponde alla versione più recente.

## Contatti

**info@bitsplitters.app**
