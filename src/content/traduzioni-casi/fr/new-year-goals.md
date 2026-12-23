---
title: Tiens tes résolutions du Nouvel An au-delà de janvier
seoTitle: Suivi d'objectifs sur Discord pour les bonnes résolutions
name: Objectifs du Nouvel An
description: "Quatre amis écrivent leurs objectifs 2027 dans une seule liste sur leur serveur : chacun prend les siens, chaque dimanche de l'année un rappel les invite à faire le point et un objectif atteint se publie tout seul dans #victoires."
highlights: "Une liste importée depuis un fichier, des objectifs pris et donnés, un tag pour rejoindre un objectif, un objectif ajouté depuis un message, des rappels chaque jour et chaque dimanche, un webhook pour les victoires."
result: "Quatre amis font le point sur leurs objectifs chaque dimanche de l'année."
intro: |
  Mia, Noah, Priya et Theo sont amis depuis l'école et **Night Owls** (les oiseaux de nuit) est leur serveur : ils y jouent presque tous les soirs. Chaque janvier ils jurent que cette année sera la bonne et en février personne ne se souvient de ce qu'il a juré. Cette fois, Mia met les objectifs là où ils parlent déjà, avec un ping chaque dimanche soir. Elle part de la liste de cette page, que tu peux <a href="/templates/nos-objectifs-2027.txt" download>télécharger</a> et importer aussi. Voici la semaine du lundi 28 décembre 2026 au dimanche 3 janvier 2027.
order: 7
weekOf: 2026-12-28
team:
  guild: Night Owls
  zone: America/Los_Angeles
  people:
    - { id: "11879044175621001", name: Mia, username: mia.owl, color: "#eb459e", about: "Elle a lancé le serveur. Elle apporte la liste." }
    - { id: "11879044175621002", name: Noah, username: noah.plays, color: "#3ba55c", about: "Il trouve les vols les moins chers. Il veut apprendre la guitare." }
    - { id: "11879044175621003", name: Priya, username: priya.moves, color: "#f0b232", about: "Elle veut bouger plus cette année." }
    - { id: "11879044175621004", name: Theo, username: theo.builds, color: "#5865f2", about: "Il a une étagère à moitié montée depuis mars." }
  roles:
    - { id: "11879044175622001", name: Owls, about: "Eux quatre.", members: ["11879044175621001", "11879044175621002", "11879044175621003", "11879044175621004"] }
  channels:
    - { id: "11879044175623001", name: objectifs, about: "Là où vit la liste et où ils en parlent." }
    - { id: "11879044175623002", name: victoires, about: "Là où un objectif atteint se publie tout seul." }
list:
  title: Nos objectifs 2027
  channel: "11879044175623001"
  at: 2027-01-01T12:00
  spaced: true
  look: |
    Chaque domaine est un groupe, avec une ligne vide autour ; le point du dimanche clôt le modèle et l'objectif de Theo, ajouté depuis son message, vient après. « Résilier les abonnements que personne n'utilise » est fait et estompé, avec **Victoires** sur la ligne au-dessus : le webhook qui l'a publié dans #victoires. La guitare et le point du dimanche montrent leurs rappels et leur fréquence : chaque jour, 30 fois ; tous les 7 jours, 50 fois. « Lire un livre par mois » est à Mia et finit avec les deux amis qui s'y sont joints.
  text: |
    - [] Santé
     - [] <@11879044175621003>: Bouger 30 minutes, trois fois par semaine
     - [] Plus d'eau, moins de sodas
     - [] <@11879044175621004>: Au lit avant minuit en semaine
    - [] Apprendre
     - [] <@11879044175621001>: Lire un livre par mois <@11879044175621004> <@11879044175621003>
     - [] <t:1798858800> [0m,1d,29] <@11879044175621002>: Guitare, 20 minutes par jour
    - [] Argent
     - [] Mettre un peu de côté chaque mois
     - [X] {{wb=Victoires}} <@11879044175621002>: Résilier les abonnements que personne n'utilise
    - [] Ensemble
     - [] Une soirée jeux chaque mois
     - [] <@11879044175621002>: Organiser un voyage en groupe
     - [] Se voir en vrai au moins une fois
    - [] <t:1799035200> [0m,7d,49] <@&11879044175622001>: Le point du dimanche : qu'est-ce qui a avancé cette semaine ?
    - [] {{wb=Victoires}} <@11879044175621004>: Finir l'étagère que j'ai commencée en mars. Pas d'excuses cette fois. ([link](https://discord.com/channels/1187904417562000000/11879044175623001/1187904417562399001))
webhooks:
  - name: Victoires
    service: discord
    trigger: completion
    method: POST
    url: https://discord.com/api/webhooks/<id>/<token>
    headers: "Content-Type: application/json"
    body: |
      {"content": "🎉 **Objectif atteint !**\n{{task}}", "allowed_mentions": {"parse": []}}
    postsAs: { name: Victoires, channel: "11879044175623002", color: "#f0b232" }
    setup: |
      Mia ouvre les paramètres de #victoires, puis *Intégrations → Webhooks → Nouveau webhook*. Elle le nomme Victoires et appuie sur **Copier l'URL du webhook** : c'est l'URL ci-dessus. L'URL est un mot de passe pour le salon : toute personne qui l'a peut y publier, donc elle la colle seulement dans `/config webhook`.

      `{{task}}` est l'objectif avec son propriétaire devant, donc le message dit à qui est la victoire. `allowed_mentions` avec un `parse` vide signifie que le message ne mentionne personne : le nom s'affiche et les téléphones restent muets. L'événement est seulement l'achèvement : décocher un objectif par erreur ne publie rien.
settings:
  - setting: Espace autour des groupes
    choice: Activé
    why: "Chaque domaine est un groupe : une ligne vide montre où finit Santé et où commence Apprendre."
  - setting: Tâches et listes terminées estompées
    choice: Activé
    why: "Un objectif atteint s'efface et ce qui reste ouvert ressort. Sur une liste qui dure un an, c'est presque tout ce qu'ils regardent."
  - setting: Rappels récurrents
    choice: Récurrents activés
    why: "Le point revient chaque dimanche, la guitare chaque soir. Avec le réglage désactivé, chaque rappel ne se déclenche qu'une fois."
    premium: true
  - setting: Suivi de l'historique
    choice: À côté de chaque liste
    why: "Le fil de la liste garde une ligne pour chaque objectif pris, changé ou atteint, avec la personne et l'heure. En décembre, c'est le journal de leur année."
week:
  - at: 2026-12-28T21:00
    text: "Mia télécharge la liste de cette page et lance `/creer-liste` dans #objectifs, avec le fichier dans son option **fichier**. TTM crée « Nos objectifs 2027 » : quatre domaines avec leurs objectifs et un point du dimanche, sans propriétaires pour l'instant. Puis elle crée le webhook **Victoires** pour #victoires avec `/config webhook` et écrit sous la liste : « Prenez les vôtres et ajoutez-en d'autres. »"
  - at: 2026-12-28T21:20
    text: "Priya **prend** « Bouger 30 minutes, trois fois par semaine » : elle appuie sur **Propriétaire** jusqu'à ce qu'il devienne bleu, puis choisit l'objectif sans choisir personne. Le salon dit qu'elle l'a pris et ne mentionne personne : elle le sait déjà."
    card: { kind: notice, type: claimed, by: "11879044175621003", task: "1.1" }
  - at: 2026-12-29T22:30
    text: "Theo écrit son propre objectif dans #objectifs : « Finir l'étagère que j'ai commencée en mars. Pas d'excuses cette fois. » Il ouvre **Applications** sur son message et choisit **Ajouter à une liste** <img class=\"inline-ic\" src=\"/icons/task.png\" alt=\"\" /> : le message devient la dernière tâche de la liste, avec un lien pour y revenir. Il le prend avec **Propriétaire** et l'associe à Victoires avec **Webhook** <img class=\"inline-ic\" src=\"/icons/api.png\" alt=\"\" />."
  - at: 2026-12-29T22:45
    text: "Mia prend « Lire un livre par mois » : c'est elle qui choisira les livres. Theo et Priya veulent en être et **se taguent** : **Tag** bleu, puis l'objectif, sans choisir personne. Chaque clic ajoute seulement la personne qui clique. L'objectif reste à Mia : les tags disent qui en est, pas qui le coche."
  - at: 2026-12-30T20:00
    text: "Noah trouve toujours les vols les moins chers, donc Mia lui **donne** « Organiser un voyage en groupe » : elle le choisit dans le menu sous **Propriétaire**, puis choisit l'objectif. La notification le mentionne, donc Discord le prévient."
    card: { kind: notice, type: assigned, by: "11879044175621001", task: "4.2" }
  - at: 2026-12-31T23:20
    text: "Le soir du réveillon, en appel vocal. Mia ouvre la liste avec **Activity** <img class=\"inline-ic\" src=\"/icons/activity.png\" alt=\"\" /> et les autres la rejoignent avec **Rejoindre l'Activity**. Noah prend « Résilier les abonnements que personne n'utilise » et l'associe à Victoires. Avec **Contenu**, il transforme « Apprendre quelque chose de nouveau, 20 minutes par jour » en « Guitare, 20 minutes par jour » et lui donne un **Rappel** chaque soir à 19 h à partir du 1er janvier, 30 fois : en l'enregistrant, il en devient le propriétaire. Theo prend « Au lit avant minuit en semaine ». Sur un serveur qui s'appelle Night Owls, personne n'y croit."
  - at: 2026-12-31T23:45
    text: "Mia donne le point à @Owls, avec un rappel le dimanche à 20 h, tous les 7 jours, 50 fois : le dernier arrive le 12 décembre. À minuit, ils quittent l'Activity. La liste retourne dans #objectifs avec un résumé de ce qu'ils ont changé et son fil enregistre chaque changement avec la personne qui l'a fait."
  - at: 2027-01-01T11:00
    text: "Jour de l'An. Noah résilie trois services de streaming que personne ne regardait et coche « Résilier les abonnements que personne n'utilise ». Victoires le publie dans #victoires, sous le nom du webhook."
    card: { kind: webhook, webhook: Victoires, task: "3.2", by: "11879044175621002" }
  - at: 2027-01-01T19:00
    text: "Le premier rappel de guitare arrive à Noah par message privé. Il revient chaque soir, jusqu'au 30 janvier."
    card: { kind: reminder, task: "2.2" }
  - at: 2027-01-03T20:00
    text: "Le premier point arrive dans #objectifs en réponse à la liste et mentionne @Owls : les quatre sont prévenus. En dessous, chacun dit ce qui a avancé cette semaine. Dimanche prochain, il revient tout seul."
    card: { kind: reminder, task: "5" }
fonte: b47bc4179339
---

## La prochaine fois

Le 31 décembre 2027, les quatre se retrouvent dans l'Activity et passent l'année en revue. Puis Mia appuie sur **Télécharger** <img class="inline-ic" src="/icons/download.png" alt="" /> dans **Autre** <img class="inline-ic" src="/icons/other.png" alt="" /> : le fichier garde les objectifs, les propriétaires, les cases cochées et les rappels. Avec **Sceller** <img class="inline-ic" src="/icons/seal.png" alt="" />, la liste reste dans #objectifs comme souvenir de 2027, sans boutons : ses rappels s'arrêtent et sa place se libère. Une liste scellée ne peut pas être téléchargée, donc le fichier passe en premier. Voir [Sceller](/docs/list-actions/#seal).

Pour 2028, Mia importe le fichier avec `/creer-liste`. Une case cochée reste cochée et un rappel dont la date est passée revient sans se déclencher : elle change `[X]` en `[]` dans le fichier et donne au point une nouvelle date avec **Rappel**. Voir [Réutiliser une liste partout](/docs/tips/#reuse-a-list-anywhere).

## Ce que TTM ne fait pas ici

TTM ne compte pas les séries et ne dessine pas de graphiques. Le rappel de guitare arrive chaque soir, que Noah ait joué ou non. Rien n'enregistre les soirs où il l'a fait. Un objectif est ouvert ou atteint et le fil de la liste dit qui a fait quoi et quand. Pour les séries et les graphiques, il y a des applications de suivi d'habitudes : TTM garde les objectifs là où les amis parlent déjà.

## Questions

### Peut-on partir de la liste de Mia ?

Oui : <a href="/templates/nos-objectifs-2027.txt" download>télécharge-la</a>, puis lance `/creer-liste` dans le salon où tu la veux, avec le fichier dans son option **fichier**. Elle ne contient que les objectifs : pas de propriétaires, de rappels ni de webhooks, qui appartiennent aux personnes et aux webhooks de Night Owls. C'est un fichier texte : change les objectifs avant de l'importer, ou plus tard avec **Mise à jour groupée** <img class="inline-ic" src="/icons/edit.png" alt="" />. Voir [Réutiliser une liste partout](/docs/tips/#reuse-a-list-anywhere).

### Pourquoi Noah n'appuie-t-il pas sur Fait après avoir joué ?

Sur un rappel répété, le message privé n'a que **Fait** et Fait termine la tâche : la série s'arrête. La guitare est un objectif pour tout janvier, donc après avoir joué Noah laisse le message tel quel et le rappel revient le soir suivant. Il appuiera sur Fait le 30 janvier. Voir [Fait et Reporter : les exceptions](/docs/reminders/#done-and-snooze-the-exceptions).

### Pourquoi le point prévient-il tout le monde et la guitare seulement Noah ?

Un rappel va au propriétaire de sa tâche. Le point appartient à @Owls, donc c'est un message dans #objectifs qui mentionne le rôle : toutes les personnes qui l'ont sont prévenues. La guitare est à Noah, donc elle lui arrive par message privé. Les rappels répétés sont une fonctionnalité [Premium](/premium/), débloquée pour chaque serveur pendant la bêta. Voir [Rappels répétés](/docs/reminders/#repeating-reminders).

### Priya peut-elle cocher « Lire un livre par mois » ?

Non : un tag dit qui en est, pas qui peut cocher. L'objectif est à Mia et elle le coche en décembre. Pour partager un objectif, donne-le à plusieurs personnes avec **Propriétaire** : TTM crée un rôle pour elles et en fait le propriétaire. Un propriétaire de plusieurs personnes est une fonctionnalité [Premium](/premium/), débloquée pour chaque serveur pendant la bêta. Voir [Propriétaires et tags](/docs/owners-and-tags/).
