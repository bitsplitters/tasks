---
title: "L'Activity"
seoTitle: "Une liste de tâches en Activity Discord"
description: "Ouvre une liste dans une fenêtre à l'intérieur de Discord, où ton équipe travaille dessus ensemble et voit chaque changement en direct."
fonte: c9b52f59c44a
---

L'**Activity** ouvre une liste dans une fenêtre à l'intérieur de Discord, sur ordinateur et sur mobile. Plusieurs personnes travaillent dessus en même temps, une seule à la fois sur la même tâche, et voient chaque changement en direct. Quand la dernière personne part, la liste retourne dans son salon avec un récapitulatif de ce qui a changé. Elle parle la langue de ton Discord si TTM la parle, l'anglais sinon.

Cette page parle de l'entrée et de la sortie. Comment tu travailles sur la liste une fois dedans : [Travailler sur une liste dans l'Activity](/docs/activity-list/).

## Quatre façons d'entrer

- **Depuis une liste dans un salon** : appuie sur **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, le premier bouton sous la liste. Cette liste s'ouvre. Voir [Ouvrir une liste dans l'Activity](#open-a-list-in-the-activity).
- **Depuis la barre de messages** : dans un salon textuel, ouvre le **Lanceur d'applications** de Discord, choisis Team Tasks Manager, puis **Lancer**. Voir [L'accueil du salon](#the-home-of-the-channel).
- **Depuis un appel vocal** : appuie sur le bouton Activités de l'appel et choisis Team Tasks Manager.
- **Depuis quelqu'un qui est déjà dedans** : appuie sur **Rejoindre l'Activity** sous la liste, sur **Rejoindre** de Discord dans son profil, ou sur l'invitation que cette personne t'envoie. Voir [Rejoindre les autres](#join-the-others).

Le Lanceur d'applications et l'appel vocal ouvrent l'accueil du salon, avec toutes ses listes : tu y choisis une liste, ou tu en crées une nouvelle.

## Ouvrir une liste dans l'Activity

<picture class="screen-steps" data-schermata="activity-open">
  <img alt="La liste dans le salon, avec le pointeur sur Activity, le premier bouton en dessous. Puis la fenêtre de l'Activity avec la même liste : une case à toucher pour chaque tâche et, sous la liste, ses boutons et le rappel de sortir avec Quitter." />
</picture>

Appuie sur **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, le premier bouton de la [première rangée](/docs/the-task-list/#row-1--acts-on-the-whole-list), dans un salon textuel ou dans le chat d'un salon vocal. Une liste plus ancienne reçoit le bouton la première fois qu'elle change.

Si l'Activity est déjà ouverte dans ce salon, **Activity**, ou **Rejoindre l'Activity**, amène sur la liste la fenêtre que tu as ouverte. Une liste où tu étais seul retourne dans le salon, comme avec **Accueil**.

## Rejoindre les autres

<picture class="screen-steps" data-schermata="activity-join">
  <img alt="La liste dans le salon pendant qu'elle est dans l'Activity : la dernière ligne dit On travaille sur cette liste dans l'Activity, et sous la liste il n'y a que Rejoindre l'Activity, avec le pointeur dessus. Puis la fenêtre de l'Activity avec la même liste." />
</picture>

Tant qu'une liste est dans l'Activity, son message garde un seul bouton, **Rejoindre l'Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, et la dernière ligne dit <img class="inline-ic" src="/icons/activity_blue.png" alt="" /> *On travaille sur cette liste dans l'Activity.* Le **Rejoindre** de Discord, dans le profil d'une personne qui est dedans, marche aussi. Rien ne change la liste depuis le salon pendant ce temps.

Pour faire entrer quelqu'un, appuie sur **Inviter** <img class="inline-ic" src="/icons/invite.png" alt="" />, en haut à droite de l'accueil et de chaque liste. Discord ouvre sa propre fenêtre, où tu choisis des amis ou un salon à qui envoyer l'invitation.

## Ton statut sur Discord

Pendant que tu es dans l'Activity, ton profil Discord affiche Team Tasks Manager avec *Planifie les tâches avec l'équipe*, dans ta langue. Il ne dit rien de la liste, du serveur ni du salon.

Discord te le demande d'abord, dans la fenêtre où tu fais savoir à TTM qui tu es. Si tu refuses, l'Activity te propose une seconde demande, limitée à la confirmation de ton identité : si tu l'acceptes, elle s'ouvre sans cette ligne.

## L'accueil du salon

<picture class="screen-steps" data-schermata="activity-home">
  <img alt="La liste dans l'Activity, avec le pointeur sur Accueil, en haut à gauche. Puis l'accueil du salon, avec #scrims pour titre, News, Inviter et l'engrenage en haut à droite, et Nouvelle liste sous le titre. Sous En ce moment dans l'Activity, Tournoi du samedi avec 0/6 ; sous Dans le salon, Ligue mensuelle avec 3/8 et Lots et sponsors avec sa case cochée et 5/5." />
</picture>

Quand tu pars du **Lanceur d'applications** ou d'un **appel vocal** (voir [Quatre façons d'entrer](#four-ways-in)), TTM ouvre l'accueil du salon, avec le nom du salon pour titre. Les fils, les posts de forum, les salons d'annonces et les salons Stage sont exclus. L'accueil a trois parties :

- **Nouvelle liste**, sous le titre : une liste de tâches ou une [liste de listes](/docs/activity-lists-of-lists/#create-one-from-the-home). Une liste de tâches, c'est un titre et les tâches, écrits comme dans [Crée ta première liste](/docs/getting-started/#2-create-your-first-list), créée ici et déjà dans l'Activity.

  Le récapitulatif qui la suit dans le salon commence par sa création, et peut mentionner les propriétaires de ses tâches : voir [Quand une liste est créée](/docs/configuration/#when-a-list-is-created). Les fichiers s'importent avec `/creer-liste`, dans le salon.
- **En ce moment dans l'Activity** : les listes déjà ouvertes, et qui est en train de les modifier. Touches-en une pour la rejoindre.
- **Dans le salon** : les listes, les plus récentes d'abord. Quand le salon a des listes de listes, cette partie se divise en deux : d'abord **Listes de listes**, par titre, puis **Listes de tâches**. Chaque ligne montre ce qui est fait, avec l'icône au début et les tâches faites à la fin. Touche une liste pour la lire, puis **Emmener dans l'Activity**. Une liste de listes s'ouvre en lecture seule, avec **Modifier** pour l'organiser : voir [Liste de listes dans l'Activity](/docs/activity-lists-of-lists/).

Le bouton **Accueil** <img class="inline-ic" src="/icons/home.png" alt="" />, en haut à gauche de chaque liste, te ramène là.

En haut à droite, ici et dans chaque liste, **News** <img class="inline-ic" src="/icons/news.png" alt="" /> ouvre la dernière nouveauté de TTM. Tant que tu ne l'as pas lue, une lumière dorée traverse l'icône. Avec le réglage « réduire les animations » de l'appareil, la lumière reste immobile. Sous la nouveauté, **Serveur Discord** ouvre notre serveur d'assistance.

## Retour dans le salon

<picture class="screen-steps" data-schermata="activity-exit">
  <img alt="La liste dans l'Activity, avec le pointeur sur Quitter, le dernier bouton de la première rangée. Puis la fenêtre Quitter l'Activity : Une autre personne travaille sur la liste avec toi. Tu peux sortir de ton côté et laisser les autres continuer, ou ramener la liste dans le salon pour tout le monde. Dessous, ce qui reste dans le salon : Cloner, Télécharger, Sceller, Supprimer et l'import depuis un fichier. En bas, Ramener dans le salon pour tous et, en bleu, Partir sans les autres." />
</picture>

**Quitter** ramène la liste quand tu es seul. Avec d'autres personnes, tu choisis :

- **Partir sans les autres** : les autres continuent ;
- **Ramener dans le salon pour tous** : l'Activity se ferme pour tout le monde.

La liste retourne aussi 30 secondes après le départ de la dernière personne, y compris en fermant la fenêtre ou en verrouillant le téléphone. **Quitter** et **Accueil** le font tout de suite.

Ensuite, un **récapitulatif** suit, une ligne par changement avec la personne qui l'a fait : dans le salon comme l'indique ton [Mode de notification](/docs/configuration/#notification-mode), et en entier dans le fil de l'[historique](/docs/configuration/#history-tracking). Il utilise la langue de la personne qui a emmené la liste dans l'Activity.

## Ce qui reste dans le salon

**Cloner**, **Télécharger**, **Sceller**, **Supprimer** et l'import depuis un fichier : voir [Actions sur la liste](/docs/list-actions/).

Un administrateur peut quand même **Supprimer**, **Sceller** ou **Régénérer** une liste dans l'Activity depuis [`/config lists`](/docs/config-lists/). Supprimer la retire aussi pour les personnes qui sont dedans ; Sceller la ramène d'abord dans le salon.

## Tes réglages

<picture class="screen-steps" data-schermata="activity-settings">
  <img alt="La liste dans l'Activity, avec le pointeur sur l'engrenage, en haut à droite. Puis la fenêtre Paramètres. Sous Pour toi, partout, Fuseau horaire est sur le fuseau de Rome, UTC+1, avec Choisi par toi : il vaut aussi dans le salon et sur tous les serveurs, et Retirer mon fuseau à côté. Sous Sur cet appareil, Taille du texte et Thème sont sur Comme Discord, Lignes espacées est désactivé, tout comme Se souvenir de moi sur cet appareil, avec la raison pour laquelle TTM le demande, puis Seulement pour toi, sur cet appareil. En bas, Fermer." />
</picture>

L'engrenage en haut à droite a deux groupes. Sous **Pour toi, partout**, **Fuseau horaire** est ton fuseau horaire, le même que [/my timezone](/docs/my-timezone/) : TTM le propose dans le salon et sur tous les serveurs aussi, et **Retirer mon fuseau** l'oublie.

Sous **Sur cet appareil**, **Taille du texte**, **Thème** et **Lignes espacées**, plus de place pour toucher sur un téléphone, ne s'appliquent qu'à toi, sur cet appareil.

**Se souvenir de moi sur cet appareil** est désactivé tant que tu ne l'actives pas. À chaque ouverture, l'Activity demande à Discord l'autorisation qui confirme ton identité. Si tu actives cette option, l'autorisation est conservée sur ton appareil pendant 7 jours au maximum et l'ouverture est plus rapide : sur un téléphone, environ 1 seconde au lieu de 5. L'Activity te le demande une fois, en bas de l'accueil ou de la liste. Tu peux la désactiver ici à tout moment : l'autorisation enregistrée est supprimée immédiatement.

## Limites et cas particuliers

### Quand la liste ne s'ouvre pas

Si la fenêtre ne se connecte pas en 30 secondes, TTM te prévient et la liste reste dans le salon.

Le bouton suit les règles du reste de la liste, comme les [permissions synchronisées](/docs/configuration/#sync-permissions) dans `/config app`. TTM refuse aussi, dans un message que toi seul peux voir :

- sans la permission Discord *Utiliser les Activités* sur le salon, qu'un administrateur accorde dans les *Permissions* du salon ;
- là où il manque à TTM la permission *Voir le salon* ou *Voir les anciens messages* : son message dit laquelle et comment l'ajouter ;
- tant que la base de données ne répond pas ;
- là où Discord ne propose pas l'Activity dans ta région : la liste continue de marcher dans le salon ;
- quand ton offre n'a plus de place libre : voir [Comment fonctionnent les trois places](/docs/premium/#how-the-three-places-work).

### Dans un salon vocal

Dans le chat d'un salon vocal, **Activity** te connecte aussi à l'appel, car c'est là que Discord ouvre l'Activity. Quand tu quittes l'Activity, tu restes dans l'appel jusqu'à ce que tu te déconnectes.

### Inviter d'autres personnes

Il faut la permission Discord *Créer une invitation* sur le salon : sans elle, TTM te le dit sur le bouton, et t'explique comment un administrateur l'accorde.

### Quelles listes l'accueil montre

L'accueil ne montre que les listes de ce salon, jamais celles des autres : voir [Limites connues](/docs/known-limits/#the-activity).

### Quand la base de données ne répond pas

Aucune liste n'entre dans l'Activity, et l'accueil masque **Nouvelle liste**. Une liste qui y est déjà passe en lecture seule jusqu'au retour de la base de données, et un bandeau propose de la ramener dans le salon.

## Pour aller plus loin

- [Travailler sur une liste dans l'Activity](/docs/activity-list/) : les cases, le panneau d'une tâche, et qui modifie quoi.
- [Liste de listes dans l'Activity](/docs/activity-lists-of-lists/) : organiser une liste de listes en faisant glisser ses lignes.
- [La liste dans le salon](/docs/the-task-list/) : chaque bouton sous la liste, dans le salon.
- [Ce que Premium débloque](/docs/premium/) : les places de ton offre, et ce qu'ajoute l'offre payante.
- [FAQ](/docs/troubleshooting/#in-the-activity) : des réponses rapides aux problèmes les plus courants.
