---
title: "Pour commencer"
seoTitle: "Ajouter un bot de liste de tâches à ton serveur Discord"
description: "Invite Team Tasks Manager sur ton serveur Discord, crée une to-do list avec /creer-liste, puis coche une tâche et définis un rappel, dans le salon ou dans l'Activity."
fonte: dcd21329dd58
---

Team Tasks Manager (TTM) permet à ton équipe de partager et de gérer ses tâches **sans quitter Discord**. Cette page t'emmène de zéro à une liste qui marche : tu la crées, tu coches une tâche, tu définis un rappel.

<div class="callout"><div class="callout-t">Pendant la bêta, toutes les fonctionnalités sont débloquées</div>Toutes les fonctionnalités sont débloquées, pour chaque serveur. Quand ces pages parlent de l'offre Free ou de Premium, cela ne vaut qu'après la bêta : voir <a href="/docs/beta/">Comment fonctionne la bêta</a>.</div>

## 1. Invite le bot

<p><a class="btn" href="/invite">Ajouter à Discord</a></p>

Ce bouton invite Team Tasks Manager sur ton serveur. Garde les permissions qu'il demande : TTM en a besoin pour publier les listes, faire partir les rappels et tenir l'historique. Si tu en décoches une, le bot te dit exactement laquelle manque quand il en a besoin. À quoi sert chaque permission : [Les permissions que TTM demande](/docs/core-concepts/#the-permissions-ttm-asks-for).

## 2. Crée ta première liste

<picture class="screen-steps" data-schermata="create-list-command">
  <img alt="Le menu des commandes de Discord, ouvert en tapant / dans la zone de message : sous Team Tasks Manager, le pointeur est sur /creer-liste, Crée et gère une nouvelle liste de tâches. Puis la réponse de TTM : Comment écrire ta liste, avec une liste d'exemple, une invitation à essayer l'Activity et un renvoi au Tutoriel et à Autre → Guide, puis deux boutons, Crée ta liste et Tutoriel." />
</picture>

Tape `/` dans la zone de message et choisis la commande, ou commence à taper son nom :

```
/creer-liste
```

Si ton Discord est dans une autre langue, la commande a un nom traduit : en anglais, c'est `/create-list`. Tous les noms sont dans la [Référence des commandes](/docs/commands/#command-names-in-your-language).

TTM répond avec une courte explication de la façon d'écrire une liste et un bouton **Crée ta liste**.

<picture class="screen-steps" data-schermata="create-list-form">
  <img alt="Le bas de la réponse de TTM, avec le pointeur sur Crée ta liste. Puis le formulaire Crée ta liste d'activités, rempli avec l'exemple ci-dessous : le titre Tournoi du samedi et une tâche par ligne, chacune commençant par un tiret, avec Recueillir les inscriptions et Répartir les équipes en retrait, comme sous-tâches de Préparer les tableaux." />
</picture>

Clique dessus : un formulaire s'ouvre avec deux champs, le **titre de la liste** et la **liste des activités**. Écris une activité par ligne, chacune commençant par un tiret `-`. Par exemple, avec le titre *Tournoi du samedi* :

```
- Réserver les salons vocaux
- Préparer les tableaux
  - Recueillir les inscriptions
  - Répartir les équipes
- Publier le règlement
- Diffuser la finale
```

Les règles :

- **Une ligne qui commence par `-` est une tâche.**
- **Des espaces avant le tiret en font une sous-tâche** de la tâche au-dessus. Une tâche avec des sous-tâches devient un **groupe**.
- Le titre peut faire jusqu'à **90 caractères**, la liste environ **4000 caractères** et **50 tâches**, sous-tâches comprises : voir [Limites connues](/docs/known-limits/).

Tu as déjà la liste dans un message ? Fais un clic droit dessus, ouvre **Applications** et choisis **Créer une liste du message** : le formulaire s'ouvre déjà rempli. Voir [Du message à la tâche](/docs/from-a-message/).

Envoie le formulaire, et la liste apparaît dans le salon. Voici la même liste après quelques étapes. La première tâche est cochée, *Préparer les tableaux* a un propriétaire et *Diffuser la finale* a un rappel.

<picture class="screen">
  <source media="(max-width: 640px)" srcset="/screens/fr/list-mobile.png" width="795" height="1063" />
  <img src="/screens/fr/list-desktop.png" width="529" height="418" loading="lazy" alt="La liste Tournoi du samedi dans Discord : six tâches numérotées avec des cases. La première est cochée et grisée ; Préparer les tableaux a deux sous-tâches et un propriétaire ; Diffuser la finale a un propriétaire et une date de rappel. Sous les tâches, une petite ligne renvoie à Autre, au Guide et à la documentation complète, et une barre verte montre l'avancement. Sous la liste se trouvent le menu déroulant, Cocher une tâche, et deux rangées de boutons." />
</picture>

Tu préfères apprendre en faisant ? À côté de **Crée ta liste**, il y a un bouton **Tutoriel** : il transforme l'explication en une liste d'essai de sept leçons dans ta langue, et t'envoie le Guide dans un message que toi seul peux voir.

Fais les leçons dans l'ordre : chacune nomme un bouton avec son icône et te demande de faire quelque chose avec lui, du simple cochage jusqu'à l'ouverture dans l'Activity.

La liste d'essai est une liste normale : quand tu as fini, supprime-la depuis **Autre** → **Supprimer**.

Maintenant, choisis où travailler dessus. La liste est la même dans les deux endroits, et elle est [à un seul endroit à la fois](/docs/core-concepts/#one-list-two-places).

## <img class="place-ic" src="/icons/posto-canale.svg" alt="" />3. Dans le salon

### Cocher une tâche

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="Le menu de cochage sous la liste, Cocher une tâche, est ouvert : le pointeur est sur 1 Réserver les salons vocaux. Puis la liste avec cette tâche cochée et grisée, et la barre verte qui commence à se remplir." />
</picture>

Sous la liste, il y a le **menu de cochage**, un menu déroulant qui indique *Cocher une tâche*, et deux rangées de boutons. Ouvre le menu et choisis une tâche : sa case passe de <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> à <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />, et la liste se met à jour pour tout le monde. Choisis-la de nouveau pour la rouvrir.

Cocher un groupe coche aussi ses sous-tâches. Selon tes [réglages](/docs/configuration/), TTM peut aussi publier une courte notification sous la liste et enregistrer le changement dans un fil de timeline.

<div class="callout"><div class="callout-t">Tu n'arrives pas à cocher une tâche ?</div>Chaque bouton de la deuxième rangée doit être <strong>éteint</strong> : si l'un est bleu ou rouge, choisir une tâche applique l'action de ce bouton à la place. Et une tâche qui a un propriétaire ne peut être cochée que par son propriétaire, et par toute personne qui a <em>Gérer les messages</em> sur le salon.</div>

### Définir un rappel

<picture class="screen-steps" data-schermata="channel-reminder">
  <img alt="Rappel, le quatrième bouton de la deuxième rangée, est bleu, et le menu de cochage ouvert au-dessus indique Modifier le rappel : le pointeur est sur 4 Diffuser la finale. Puis le formulaire Rappel pour la tâche 4, rempli pour dans dix minutes : jour, mois, année, heure et le fuseau horaire Europe/Rome." />
</picture>

Sur la deuxième rangée :

1. Clique une fois sur **Rappel** <img class="inline-ic" src="/icons/alertW.png" alt="" />, le quatrième bouton : il devient **bleu**.
2. Choisis une tâche **pas encore cochée**. Un formulaire intitulé *Rappel pour la tâche …* s'ouvre, rempli avec dix minutes à partir de maintenant.
3. Envoie-le tel quel. Si ton serveur a activé les rappels récurrents, une carte récapitulative suit : appuie sur **Enregistrer**.

La tâche affiche l'heure, et le rappel arrive une seule fois. Le fuseau horaire du dernier champ est celui de ta langue Discord, ou celui du serveur : change-le si le tien est différent, et définis-le avec [/my timezone](/docs/my-timezone/) pour qu'il te soit toujours proposé.

**Tu as fermé le formulaire avec ✕ ?** La liste reste verrouillée : ouvre **Autre** sous la liste et appuie sur **Déverrouiller**. Voir [Quand la liste est verrouillée](/docs/the-task-list/#when-the-list-is-locked).

Tous les boutons sous la liste : [La liste dans le salon](/docs/the-task-list/) et [Modifier une tâche dans le salon](/docs/channel-tasks/).

## <img class="place-ic is-activity" src="/icons/activity.png" alt="" />4. Dans l'Activity

<picture class="screen-steps" data-schermata="activity-open">
  <img alt="La liste dans le salon, avec le pointeur sur Activity, le premier bouton en dessous. Puis la fenêtre de l'Activity avec la même liste : une case à toucher pour chaque tâche, les deux personnes dans la liste en haut et, sous la liste, ses boutons et le rappel de sortir avec Quitter." />
</picture>

Dans l'Activity, tu travailles sur la liste dans une fenêtre à l'intérieur de Discord, avec des cases et des panneaux à la place des menus. Appuie sur **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, le premier bouton sous la liste. Les autres personnes du salon peuvent t'y rejoindre. Tu peux aussi partir du Lanceur d'applications de Discord ou d'un appel vocal : voir [Quatre façons d'entrer](/docs/activity/#four-ways-in).

### Cocher une tâche

Touche la case d'une tâche. La liste se met à jour pour tout le monde dans la fenêtre, et un groupe coche aussi ses sous-tâches.

### Définir un rappel

<picture class="screen-steps" data-schermata="activity-task-reminder">
  <img alt="La liste dans l'Activity, avec le pointeur sur le texte de la tâche 4, Diffuser la finale. Puis le panneau de cette tâche avec Rappel en bleu : une note indique qu'en enregistrant tu en deviens le propriétaire, puisque la tâche n'en a pas, puis la date et l'heure dans dix minutes, le fuseau horaire de Rome et Enregistrer." />
</picture>

Touche le texte d'une tâche pas encore cochée : son panneau s'ouvre. Touche une fois **Rappel** <img class="inline-ic" src="/icons/alertW.png" alt="" /> : il devient **bleu**, et la date, l'heure et le fuseau horaire apparaissent, réglés sur dix minutes à partir de maintenant dans le fuseau horaire de ton appareil. Touche **Enregistrer**.

Quand tu as fini, appuie sur **Quitter** : la liste retourne dans le salon, avec un récapitulatif de ce qui a changé.

Tout ce qu'il y a dans la fenêtre : [L'Activity](/docs/activity/) et [Travailler sur une liste dans l'Activity](/docs/activity-list/).

## Bon à savoir avant le premier rappel

- **Le rappel va au propriétaire de la tâche**, par message privé si le propriétaire est une personne.
- **Si la tâche n'a pas encore de propriétaire, tu le deviens**, donc le rappel t'arrive : voir [Les règles](/docs/reminders/#the-rules).
- **Rien n'est arrivé ?** Autorise les messages privés des membres du serveur : voir [Rappels par message privé](/docs/known-limits/#reminders-by-direct-message).

## Prochaines étapes

- [Concepts de base](/docs/core-concepts/) : une liste à deux endroits, propriétaires, tags, groupes et permissions.
- [Propriétaires et tags](/docs/owners-and-tags/) : donne une tâche à une personne, à un rôle ou à plusieurs personnes, et tague qui prévenir.
- [Rappels](/docs/reminders/) : qui les reçoit, fuseaux horaires, rappels récurrents.
- [Trucs et astuces](/docs/tips/) : de petites habitudes qui font gagner du temps, comme réutiliser une liste sur un autre serveur.
- [/config app](/docs/configuration/) : notifications, astuces, fuseau horaire et plus encore.
- [FAQ](/docs/troubleshooting/) : des réponses rapides aux problèmes les plus courants.
