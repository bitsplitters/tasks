---
title: "Actions sur la liste"
description: "Nettoyer, Tout rouvrir, Cloner, Télécharger, Sceller et Supprimer : ce que chacune fait à la liste entière, et où la trouver."
fonte: 01f9198307dc
---

Ces actions agissent sur la **liste entière**, jamais sur une seule tâche. Deux existent aux deux endroits ; les autres seulement dans le salon.

|  | Action | Dans le salon | Dans l'Activity |
| :---: | :--- | :---: | :---: |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | [**Nettoyer**](#clean) | oui | oui |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | [**Tout rouvrir**](#reopen-all) | oui | oui |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | [**Cloner**](#clone) | oui | — |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | [**Télécharger**](#download) | oui | — |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | [**Sceller**](#seal) | oui, et dans `/config lists` | seulement depuis `/config lists` |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | [**Supprimer**](#delete) | oui, et dans `/config lists` | seulement depuis `/config lists` |

<div class="howto" id="how-to-do-it"><div class="howto-t">Comment faire</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/the-task-list/#row-1--acts-on-the-whole-list"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />Dans le salon</span><span class="howto-d">La première rangée sous la liste, et Autre pour Cloner, Télécharger, Sceller et Supprimer.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#the-first-row"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />Dans l'Activity</span><span class="howto-d">Nettoyer la liste et Tout rouvrir, en haut de la liste.</span></a></div></div>

## Nettoyer<img class="inline-ic" src="/icons/clean.png" alt="" />

<picture class="screen-steps" data-schermata="action-clean">
  <img alt="La liste avec deux tâches cochées, 1 Réserver les salons vocaux et 2.1 Recueillir les inscriptions. Le pointeur est sur Nettoyer la liste, le troisième bouton sous la liste. Puis la fenêtre de confirmation, Nettoyer la liste : Enlever les 2 tâches terminées de Tournoi du samedi ?" />
</picture>

**Nettoyer la liste** enlève toutes les tâches terminées, sous-tâches comprises, et renumérote les tâches qui restent. Un groupe non terminé reste, même quand certaines de ses sous-tâches partent.

D'abord, une confirmation te dit combien de tâches vont partir, et ce qui part avec elles. Elles partent **pour de bon**, avec leurs rappels et leurs tags, si elles en ont.

## Tout rouvrir<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="action-reopen">
  <img alt="Toutes les tâches de la liste sont cochées et la barre verte est pleine ; Diffuser la finale a aussi un rappel. Le pointeur est sur Tout rouvrir, le quatrième bouton sous la liste. Puis la question que toi seul peux voir : Rouvrir les 6 tâches terminées de Tournoi du samedi ? Dessous, trois boutons : Rouvrir ; Nouvelle date, qui déplace aussi les rappels ; Annuler." />
</picture>

**Tout rouvrir** remet à faire toutes les tâches terminées. Le texte, les propriétaires, les tags et les rappels restent comme ils sont.

D'abord, le bot te demande de choisir :

- **Rouvrir** — rouvre toutes les tâches tout de suite.
- **Nouvelle date** — rouvre, et déplace les rappels des tâches que tu rouvres. Le premier de ces rappels au calendrier passe à la date que tu choisis, au moins 5 minutes à partir de maintenant. Les autres gardent le même écart avec lui.

  Les rappels des tâches encore à faire restent comme ils sont. Ce choix apparaît seulement quand une tâche que tu rouvres a un rappel.
- **Annuler** — laisse la liste telle quelle.

## Cloner<img class="inline-ic" src="/icons/clone.png" alt="" />

<picture class="screen-steps" data-schermata="action-clone">
  <img alt="Le pointeur sur Cloner, la première des Actions dans le panneau qu'ouvre Autre. Puis le message que toi seul peux voir. Copie de la liste Tournoi du samedi : choisis le salon, puis appuie sur le bouton qui porte son nom. Deux petites lignes expliquent les icônes : case vide, copie sans case cochée ; case cochée, copie avec les cases cochées ; cloche, copie avec les rappels, à partir d'une date que tu choisis ; cloche vide, sans rappels. Dessous, le menu demande Dans quel salon veux-tu recréer cette liste ? Puis trois boutons : celui qui clone, éteint tant que tu n'as pas choisi de salon ; la case des coches, vide ; la cloche des rappels, allumée. Le clone repart donc avec toutes les tâches à faire et garde les rappels." />
</picture>

**Cloner** copie la liste dans un autre salon, comme une nouvelle liste. Dans un message que toi seul peux voir, tu choisis :

- le salon : salons textuels et salons vocaux ;
- si le clone garde les cases cochées ;
- s'il garde les rappels.

Seulement dans le salon.

## Télécharger<img class="inline-ic" src="/icons/download.png" alt="" />

<picture class="screen-steps" data-schermata="action-download">
  <img alt="Le pointeur sur Télécharger, le bouton avec la flèche vers le bas parmi les Actions. Puis le message que toi seul peux voir, avec le fichier Tournoi du samedi.txt et un aperçu de ses premières lignes. Le texte en dessous dit que tu peux importer de nouveau la liste avec /creer-liste." />
</picture>

**Télécharger** te donne un fichier `.txt` de la liste, écrit comme expliqué dans [Modifier une liste à la main](/docs/writing-a-list/) et envoyé **à toi seul**. Le fichier garde les codes de Discord à la place des noms : voir [Les codes derrière les noms](/docs/writing-a-list/#the-codes-behind-the-names).

Garde-le comme sauvegarde, ou reconstruis la liste à partir de lui avec `/creer-liste`, même sur un autre serveur : voir [Réutiliser une liste partout](/docs/tips/#reuse-a-list-anywhere).

Seulement dans le salon.

## Sceller<img class="inline-ic" src="/icons/seal.png" alt="" />

<picture class="screen-steps" data-schermata="action-seal">
  <img alt="Le pointeur sur Sceller, le bouton vert parmi les Actions. Puis la liste terminée, toutes ses tâches cochées, sans boutons ni menus, marquée Liste scellée en bas." />
</picture>

**Sceller** garde dans le salon une liste terminée comme compte rendu, marquée *Liste scellée*, sans boutons ni menus. Ses rappels s'arrêtent, et elle libère une [place de ton offre](/docs/premium/#how-the-three-places-work). Ce qui reste et ce qui part : [Sceller](/docs/config-lists/#seal).

Sceller ne s'annule pas, et le bot te demande d'abord de confirmer. Si tu penses réutiliser la liste, télécharge-la avant de la sceller.

## Supprimer<img class="inline-ic" src="/icons/delete.png" alt="" />

<picture class="screen-steps" data-schermata="action-delete">
  <img alt="Le pointeur sur Supprimer, le bouton rouge, la dernière des Actions. Puis le bref reçu qui prend la place de la liste dans le salon, avec le nom de Sam : j'ai supprimé la liste Tournoi du samedi." />
</picture>

**Supprimer** retire la liste **définitivement**, avec ses tâches, propriétaires, tags et rappels. Le message est retiré, et un bref reçu prend sa place dans le salon.

Supprimer ne s'annule pas, et le bot te demande d'abord de confirmer.

<div class="callout"><div class="callout-t">Pourquoi supprimer plutôt que retirer le message ?</div>Si tu supprimes le message à la main, les données de la liste restent, et ses rappels continuent d'arriver. <strong>Supprimer la liste</strong> emporte aussi les rappels. Si un message n'existe déjà plus, <a href="/docs/config-lists/"><code>/config lists</code></a> te permet de faire le ménage, ou de ramener la liste.</div>

## Limites et cas particuliers

### Nettoyer et Tout rouvrir : cas particuliers

- Dans le salon, si la configuration de ton serveur le permet, la notification dans le salon de la liste ou dans son fil montre les tâches enlevées : voir [Mode de notification](/docs/configuration/#notification-mode). Dans l'Activity, elles finissent dans le résumé à la fin de la session.
- **Aucune tâche terminée** : il n'y a rien à enlever, et le bot te le dit tout de suite.
- **Toutes les tâches terminées** : Nettoyer refuse, car une liste ne peut pas être vide. Décoche au moins une tâche, ou supprime la liste entière avec [Supprimer](#delete), dans le salon.
- Si aucune tâche n'est terminée, le bot dit qu'il n'y a rien à rouvrir.
- Rouvrir déclenche les **webhooks de réouverture** des tâches qu'il rouvre, et ignore les propriétaires : toute personne qui peut modifier la liste peut la rouvrir.

### Cloner : cas particuliers

- Un clone dans un salon vocal n'a un historique que si ton serveur a choisi un salon de l'historique : voir [Salons vocaux](/docs/known-limits/#voice-channels).
- Un clone reçoit de nouveaux rappels, donc un rappel récurrent peut être refusé : voir [Rappels répétés](/docs/reminders/#repeating-reminders-and-the-plan).
- Le clone publie sa propre notification dans le nouveau salon, et peut mentionner les propriétaires de ses tâches : voir [Quand une liste est créée](/docs/configuration/#when-a-list-is-created). Le salon de la liste d'origine reçoit la notification habituelle du clone, sans mentions.
- Un clone est une nouvelle liste : il lui faut une place libre, et il ne peut pas avoir plus de tâches que ton offre ne le permet. Voir [Ce que Premium débloque](/docs/premium/).

### Télécharger : la taille

Un message Discord est limité à 2000 caractères, donc Télécharger ne publie jamais la liste en texte : c'est toujours un fichier.

### Sceller et Supprimer : les permissions

- Dans le salon, depuis **Autre**, sceller demande *Gérer les messages* sur le salon. Depuis [`/config lists`](/docs/config-lists/), ce sont les permissions de `/config` qui comptent, et un administrateur peut sceller même une liste dans l'Activity : elle revient d'abord dans le salon.
- Les permissions de Supprimer sont les mêmes que pour [Sceller](#seal).
- Depuis `/config lists`, supprimer une liste dans l'Activity la retire aussi pour les personnes qui y sont.
