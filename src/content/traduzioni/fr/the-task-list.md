---
title: "La liste dans le salon"
seoTitle: "Bot Discord de checklist : la liste de tâches partagée"
description: "Le message de la liste dans un salon Discord : le menu de cochage, la première rangée de boutons, Autre, et ce qui se passe quand deux personnes la modifient en même temps."
fonte: 00081eadf92f
---

Dès qu'une liste existe, TTM affiche en dessous un **menu de cochage** et **deux rangées de boutons**. Presque rien ici ne demande une commande : tu cliques, c'est tout. La première rangée agit sur toute la liste, et elle est expliquée ici. La deuxième rangée agit sur une seule tâche : voir [Modifier une tâche dans le salon](/docs/channel-tasks/).

<picture class="screen-steps" data-schermata="list-map">
  <img alt="La liste Tournoi du samedi dans Discord, avec quatre repères numérotés à gauche. 1 regroupe la ligne d'aide sous les tâches et la barre de progression, 2 pointe vers le menu de cochage, Cocher une tâche, 3 vers la première rangée de boutons, d'Activity à Autre, et 4 vers la deuxième rangée, de Wizz à Webhook." />
</picture>

1. [Sous la liste](#under-the-list) — la ligne d'aide et la barre de progression.
2. [Le menu de cochage](#the-check-selector) — coche une tâche ou choisis celle sur laquelle agit un bouton.
3. [Rangée 1](#row-1--acts-on-the-whole-list) — agit sur toute la liste, [Autre](#whats-inside-more) compris.
4. [Rangée 2](#row-2--acts-on-a-single-task) — agit sur une seule tâche.

## Sous la liste

La liste se termine par une fine **barre de progression** : la part de cases cochées, tâches et sous-tâches confondues, par pas de 5 %. Elle bouge dès qu'une case est cochée, et elle n'est pleine que quand toutes les cases le sont. Une liste scellée la garde, et elle montre où en était la liste à la fin.

Au-dessus de la barre, une petite ligne aide qui débute : *Tu ne sais pas à quoi servent les boutons ? Autre → Guide*. **Guide**, dans [Autre](#whats-inside-more), explique chaque bouton sans quitter Discord. Si ton équipe n'en a pas besoin, masque les **Astuces** dans [/config app](/docs/configuration/#tips) : la ligne disparaît, la barre reste.

Tant que la liste est dans l'[Activity](/docs/activity/), la ligne le dit, et **Rejoindre l'Activity** est le seul bouton sous la liste.

## Le menu de cochage

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="Le menu de cochage sous la liste, Cocher une tâche, est ouvert : le pointeur est sur 1 Réserver les salons vocaux. Puis la liste avec cette tâche cochée et grisée, et la barre verte qui commence à se remplir." />
</picture>

Au-dessus des boutons se trouve le **menu de cochage** : le menu déroulant qui indique *Cocher une tâche*. Utilise-le pour :

1. **Marquer des tâches comme terminées ou à faire** : coche une tâche pour la terminer, décoche-la pour la rouvrir. Sa case affiche <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> ou <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Choisir la tâche sur laquelle agit un bouton actif** (voir [la deuxième rangée](/docs/channel-tasks/#the-second-row)).

Cocher ou décocher un groupe fait la même chose à ses sous-tâches. Terminer toutes ses sous-tâches termine le groupe.

<div class="callout"><div class="callout-t">Garde les boutons de tâche éteints</div>Pour cocher ou décocher des tâches, <strong>chaque bouton de la deuxième rangée doit être éteint</strong>. Si un bouton de tâche est actif (bleu ou rouge), choisir une tâche applique cette action au lieu de la cocher.</div>

## Rangée 1 : agit sur toute la liste

Ces boutons ne touchent jamais une seule tâche : ils agissent sur la **liste entière**. Ce que fait chaque action, aux deux endroits : [Actions sur la liste](/docs/list-actions/).

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Ouvre la liste dans l'Activity, une fenêtre dans Discord où vous travaillez dessus ensemble. Voir [L'Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Mise à jour<br>groupée** | Modifie le titre et toute la liste sous forme de texte, dans un seul formulaire. Pour le propriétaire, les tags, le rappel ou le webhook d'une seule tâche, utilise la [deuxième rangée](#row-2--acts-on-a-single-task).
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Nettoyer la liste** | Retire toutes les tâches terminées, après une confirmation. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Tout rouvrir** | Remet à faire toutes les tâches terminées. Tu peux aussi déplacer leurs rappels à une nouvelle date. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Autre** | Ouvre un panneau avec les actions dont tu as moins souvent besoin, en trois sections : **News**, le **Guide** dans Discord et **Actions** (cloner, télécharger, sceller ou supprimer la liste). Tant que le serveur a une nouveauté non ouverte, **Autre** est animé. |

### Mise à jour groupée<img class="inline-ic" src="/icons/edit.png" alt="" />

**Mise à jour groupée** ouvre un formulaire avec le titre et toute la liste sous forme de texte : une ligne par tâche, dans le format expliqué dans [Modifier une liste à la main](/docs/writing-a-list/). Change ce qu'il faut et envoie.

- Les personnes, les rôles et les salons s'affichent par leur nom, et les dates de rappel dans ton fuseau horaire.
- Une ligne sous le texte explique comment ajouter quelqu'un de nouveau : voir [Personnes, rôles et salons par leur nom](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Tant que le formulaire est ouvert, tous les autres continuent d'utiliser la liste : voir [Quand deux personnes modifient la même liste](#when-two-people-edit-the-same-list).

Si le texte ne peut pas être enregistré, TTM te le montre de nouveau avec chaque problème : voir [Quand le texte ne peut pas être enregistré](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Nettoyer la liste<img class="inline-ic" src="/icons/clean.png" alt="" />

Une fenêtre de confirmation te dit combien de tâches vont partir, et ce qui part avec elles. Envoie-la pour confirmer, ou ferme la fenêtre pour annuler. Ce que Nettoyer retire et ce qu'il garde : [Nettoyer](/docs/list-actions/#clean).

### Tout rouvrir<img class="inline-ic" src="/icons/reopen.png" alt="" />

Le bot te pose la question dans un message que toi seul peux voir : **Rouvrir**, **Nouvelle date** ou **Annuler**. **Nouvelle date** ouvre la fenêtre **Quand**, la même qu'un [rappel](/docs/channel-tasks/#reminder) : choisis la date à laquelle se déplace le premier rappel. Ce que change Tout rouvrir : [Tout rouvrir](/docs/list-actions/#reopen-all).

### Ce qu'il y a dans Autre<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="Le pointeur sur Autre, le dernier bouton de la première rangée. Puis le panneau que toi seul peux voir, en trois sections : News, avec la dernière nouveauté, déjà lue ; Guide ; et Actions sur la liste Tournoi du samedi, avec Cloner, Télécharger, Sceller et Supprimer, chacune avec ce qu'elle fait et son bouton." />
</picture>

Discord autorise cinq boutons par rangée, donc les actions dont tu as moins souvent besoin se trouvent dans un panneau que toi seul peux voir. Il a trois sections, **News**, **Guide** et **Actions**, et n'affiche que les entrées que tu peux utiliser :

**News** et **Guide**

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | La dernière nouveauté de TTM. <span class="c-blue">Bleu</span> et animé jusqu'à ce que tu la lises, puis <span class="c-grey">gris</span>. La même que dans [`/news`](/docs/commands/#news). |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guide** | Le guide rapide dans Discord, avec un lien vers cette documentation. |

**Actions**

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Cloner** | Copie la liste dans un autre salon. Voir [Options de clonage](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Télécharger** | Un fichier `.txt` de la liste, envoyé **à toi seul**. Voir [Télécharger](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Sceller** | Garde dans le salon une liste terminée comme compte rendu, sans boutons ni menus. Voir [Sceller](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Supprimer** | Supprime la liste **définitivement**. Voir [Supprimer](/docs/list-actions/#delete). |

**Sceller** et **Supprimer** demandent *Gérer les messages* sur le salon : la même permission qui te permet de supprimer à la main le message de la liste.

Sans elle, ces deux entrées ne sont pas là. Guide, Cloner et Télécharger sont là pour tout le monde, et News aussi, tant qu'il y a une nouveauté.

### Options de clonage<img class="inline-ic" src="/icons/clone.png" alt="" />

**Cloner**, dans **Autre**, ouvre un message que toi seul peux voir. Pendant ce temps, la liste garde ses boutons, pour toi et pour tous les autres. Dans le message, tu choisis :

- **Le salon**, dans le menu : salons textuels et salons vocaux. Dès que tu en choisis un, le premier bouton <img class="inline-ic" src="/icons/clone.png" alt="" /> s'allume et prend son nom. Appuie dessus pour y cloner la liste.
- **Les cases cochées**, avec la case <img class="inline-ic" src="/icons/ce_white.png" alt="" /> : garde-les dans le clone, ou non.
- **Les rappels**, avec la cloche <img class="inline-ic" src="/icons/alertW.png" alt="" /> : garde-les dans le clone, ou non. La cloche n'est là que si la liste a des rappels.

Avec les [astuces](/docs/configuration/#tips) activées, deux petites lignes du message expliquent la case et la cloche.

Ce que garde un clone, et les limites de ton offre : [Cloner](/docs/list-actions/#clone).

## Rangée 2 : agit sur une seule tâche

La deuxième rangée a cinq boutons (Wizz, Propriétaire, Tag, Rappel et Webhook). Propriétaire, Tag, Rappel et Webhook sont des interrupteurs à trois états : éteint, modifier ou supprimer ; le Wizz n'a que éteint et allumé. Allume-en un, puis choisis la tâche. Pour changer ou supprimer le texte d'une tâche, utilise **Mise à jour groupée** (première rangée). Chaque bouton, ses formulaires et ses menus : [Modifier une tâche dans le salon](/docs/channel-tasks/).

## Quand deux personnes modifient la même liste

Cela fonctionne différemment aux deux endroits. **Dans le salon, la liste n'est jamais verrouillée** : tout le monde continue de l'utiliser pendant que tu la modifies. **Dans l'Activity, une seule personne à la fois** modifie une tâche, et les autres attendent leur tour.

|  | Dans le salon | Dans l'Activity |
| :--- | :--- | :--- |
| **Pendant que quelqu'un modifie** | Les autres continuent d'utiliser toute la liste : cases, menus et boutons. | Cette tâche est verrouillée pour les autres, et toute la liste pendant **Modifier la liste**. Ils voient qui modifie. |
| **Deux personnes sur la même tâche** | Les deux peuvent la modifier. Qui enregistre en second choisit ce qui reste. | La seconde attend que la première ait fini. |
| **Comment se lève le verrou** | Il n'y a pas de verrou. | Tout seul : quand cette personne enregistre ou annule, après 30 secondes sans toucher à rien, ou quand elle part. |

La raison tient au fonctionnement de Discord. Il ne dit pas au bot quand quelqu'un ferme un formulaire sans l'envoyer. Dans le salon, un verrou resterait donc en place pour tout le monde. L'Activity est une page à part : elle dit à TTM quand quelqu'un s'arrête ou s'en va.

### Dans le salon

Pendant que tu écris dans **Mise à jour groupée**, ou que tu choisis la date d'un rappel, les autres continuent de travailler sur la liste. Quand tu enregistres **Mise à jour groupée**, TTM réunit les deux : ton texte, et les cases, propriétaires, tags, rappels et webhooks qui ont changé entre-temps.

Il ne te demande de choisir que s'il ne peut pas garder les deux, parce que quelqu'un a modifié une tâche que tu as modifiée aussi, ou a ajouté, retiré ou réécrit des tâches. Rien n'est encore enregistré à ce moment-là : un message que toi seul peux voir dit qui a mis à jour la liste, te montre le texte que tu avais écrit et propose trois choix :

- **Écraser** : enregistre ton texte. Les mises à jour faites entre-temps sont perdues.
- **Recharger** : rouvre **Mise à jour groupée** avec la liste mise à jour. Ton texte reste dans le message, pour que tu le copies.
- **Annuler** : garde la liste telle qu'elle est, avec les mises à jour.

### Dans l'Activity

Dès ta première modification, une tâche est à toi jusqu'à ce que tu enregistres ou annules, et les autres apprennent qui la modifie. Ce qui attend, et combien de temps : [Qui modifie quoi](/docs/activity-list/#who-is-editing-what).

## Limites et cas particuliers

### Cocher des tâches

- Une liste de plus de 25 tâches a deux menus : chacun affiche aussi la position de sa dernière tâche, par exemple *Cocher une tâche · ...25*.
- Une tâche qui a un propriétaire ne peut être cochée que par son propriétaire, et par ceux qui ont *Gérer les messages* sur le salon : voir [Qui peut cocher une tâche](/docs/core-concepts/#who-can-tick-a-task). Un refus n'arrive qu'à la personne qui a choisi la tâche.

### Le panneau Autre

- Le pied de page du panneau n'affiche pas la ligne sur les nouveautés non lues : la nouveauté est déjà en haut.
- Le bouton **Autre** sous la liste s'anime aussi, tant que le serveur a une nouveauté que personne n'a ouverte. Dès que quelqu'un du serveur l'ouvre, le bouton s'arrête, mais seulement à la prochaine action sur chaque liste : d'ici là, une liste garde son animation. Si tu préfères **Autre** toujours immobile, désactive [Notification des nouveautés](/docs/configuration/#news-notification) dans `/config app` : la nouveauté reste en haut du panneau.

### Quand la liste change pendant que tu la modifies

- TTM garde les mises à jour des autres sans rien demander seulement s'ils ont laissé le titre et le texte des tâches tels quels. Si quelqu'un a ajouté, retiré, déplacé ou réécrit une tâche, par exemple avec **Nettoyer la liste** ou depuis un message, il te pose la question.
- Le message nomme la dernière personne qui a mis à jour la liste. Quand TTM ne le sait pas, par exemple parce qu'il a redémarré entre-temps, il dit seulement que la liste a été mise à jour.
- Si la liste est scellée, supprimée ou emmenée dans l'Activity pendant que tu écris, rien n'est enregistré. Le bot te le dit et te rend le texte que tu avais écrit.
- Un rappel suit sa tâche : si d'autres tâches sont ajoutées ou retirées pendant que tu choisis la date, il va quand même à celle que tu avais choisie. Si cette tâche a été terminée ou retirée, ou si son rappel a changé, le tien n'est pas enregistré et TTM te dit pourquoi.
- Si la liste est scellée avant que tu confirmes **Nettoyer la liste** ou **Tout rouvrir**, rien ne change, et TTM te le dit.

## Et ensuite

- [Modifier une tâche dans le salon](/docs/channel-tasks/) : la deuxième rangée, avec le Wizz, le propriétaire, les tags, le rappel et le webhook.
- [L'Activity](/docs/activity/) : travaillez ensemble sur une liste, dans une fenêtre à l'intérieur de Discord.
- [Modifier une liste à la main](/docs/writing-a-list/) : mentions, propriétaires, liens et rappels dans le texte de Mise à jour groupée.
- [/config app](/docs/configuration/) : contrôle les notifications, l'historique et les permissions.
- [FAQ](/docs/troubleshooting/#in-the-channel) : des réponses rapides aux problèmes les plus courants.
