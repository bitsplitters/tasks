---
title: "La liste dans le salon"
description: "Le message de la liste dans un salon Discord : le menu de cochage, la première rangée de boutons, Autre, et ce qui se passe pendant que quelqu'un la modifie."
fonte: 58730ff4c878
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

Tant que la liste est verrouillée, la même ligne dit qui la modifie et comment la déverrouiller, même avec les Astuces masquées : voir [Quand la liste est verrouillée](#when-the-list-is-locked).

Tant que la liste est dans l'[Activity](/docs/activity/), la ligne le dit, et **Rejoindre l'Activity** est le seul bouton sous la liste.

## Le menu de cochage

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="Le menu de cochage sous la liste, Cocher une tâche, est ouvert : le pointeur est sur 1 Réserver les salons vocaux. Puis la liste avec cette tâche cochée et grisée, et la barre verte qui commence à se remplir." />
</picture>

Au-dessus des boutons se trouve le **menu de cochage** : le menu déroulant qui indique *Cocher une tâche*. Une liste de plus de 25 tâches a deux menus : chacun affiche aussi la position de sa dernière tâche, par exemple *Cocher une tâche · ...25*. Utilise-le pour :

1. **Marquer des tâches comme terminées ou à faire** : coche une tâche pour la terminer, décoche-la pour la rouvrir. Sa case affiche <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> ou <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Choisir la tâche sur laquelle agit un bouton actif** (voir [la deuxième rangée](/docs/channel-tasks/#the-second-row)).

Cocher ou décocher un groupe fait la même chose à ses sous-tâches. Terminer toutes ses sous-tâches termine le groupe. Une tâche qui a un propriétaire ne peut être cochée que par son propriétaire, et par ceux qui ont *Gérer les messages* sur le salon : voir [Qui peut cocher une tâche](/docs/core-concepts/#who-can-tick-a-task). Un refus n'arrive qu'à la personne qui a choisi la tâche.

<div class="callout"><div class="callout-t">Garde les boutons de tâche éteints</div>Pour cocher ou décocher des tâches, <strong>chaque bouton de la deuxième rangée doit être éteint</strong>. Si un bouton de tâche est actif (bleu ou rouge), choisir une tâche applique cette action au lieu de la cocher.</div>

## Rangée 1 : agit sur toute la liste

Ces boutons ne touchent jamais une seule tâche : ils agissent sur la **liste entière**. Ce que fait chaque action, aux deux endroits : [Actions sur la liste](/docs/list-actions/).

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Ouvre la liste dans l'Activity, une fenêtre dans Discord où vous travaillez dessus ensemble. Voir [L'Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Mise à jour<br>groupée** | Modifie le titre et toute la liste sous forme de texte, dans un seul formulaire. Pour le propriétaire, les tags, le rappel ou le webhook d'une seule tâche, utilise la [deuxième rangée](#row-2--acts-on-a-single-task). Voir [Mise à jour groupée](#bulk-update). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Nettoyer la liste** | Retire toutes les tâches terminées, après une confirmation. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Tout rouvrir** | Remet à faire toutes les tâches terminées. Tu peux aussi déplacer leurs rappels à une nouvelle date. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Autre** | Ouvre un panneau avec les actions dont tu as moins souvent besoin, en deux sections : **Infos** (la dernière nouveauté et le guide dans Discord) et **Actions** (cloner, télécharger, sceller ou supprimer la liste). Quand la liste est verrouillée, c'est ici que tu la déverrouilles. Tant que le serveur a une nouveauté non ouverte, **Autre** est animé : voir [Ce qu'il y a dans Autre](#whats-inside-more). |

### Mise à jour groupée<img class="inline-ic" src="/icons/edit.png" alt="" />

**Mise à jour groupée** ouvre un formulaire avec le titre et toute la liste sous forme de texte : une ligne par tâche, dans le format expliqué dans [Modifier une liste à la main](/docs/writing-a-list/). Change ce qu'il faut et envoie.

- Les personnes, les rôles et les salons s'affichent par leur nom, et les dates de rappel dans ton fuseau horaire.
- Une ligne sous le texte explique comment ajouter quelqu'un de nouveau : voir [Personnes, rôles et salons par leur nom](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Tant que le formulaire est ouvert, la liste est verrouillée pour tous les autres : voir [Quand la liste est verrouillée](#when-the-list-is-locked).

Si la liste a changé pendant que tu la modifiais, TTM te demande quoi faire avant d'enregistrer : voir [Quand la liste change pendant que tu la modifies](#when-the-list-changes-while-you-edit-it). Si le texte ne peut pas être enregistré, TTM te le montre de nouveau avec chaque problème : voir [Quand le texte ne peut pas être enregistré](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Nettoyer la liste<img class="inline-ic" src="/icons/clean.png" alt="" />

Une fenêtre de confirmation te dit combien de tâches vont partir, et ce qui part avec elles. Envoie-la pour confirmer, ou ferme la fenêtre pour annuler. Ce que Nettoyer retire et ce qu'il garde : [Nettoyer](/docs/list-actions/#clean).

### Tout rouvrir<img class="inline-ic" src="/icons/reopen.png" alt="" />

Le bot te pose la question dans un message que toi seul peux voir : **Rouvrir**, **Nouvelle date** ou **Annuler**. **Nouvelle date** ouvre la fenêtre **Quand**, la même qu'un [rappel](/docs/channel-tasks/#reminder) : choisis la date à laquelle se déplace le premier rappel. Ce que change Tout rouvrir : [Tout rouvrir](/docs/list-actions/#reopen-all).

Si quelqu'un verrouille ou scelle la liste avant que tu confirmes, rien ne change : voir [Quand la liste est verrouillée](#when-the-list-is-locked).

### Ce qu'il y a dans Autre<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="Le pointeur sur Autre, le dernier bouton de la première rangée. Puis le panneau que toi seul peux voir : Infos, avec la dernière nouveauté, déjà lue, et le Guide ; Actions sur la liste Tournoi du samedi, avec Cloner, Télécharger, Sceller et Supprimer, chacune avec ce qu'elle fait et son bouton." />
</picture>

Discord autorise cinq boutons par rangée, donc les actions dont tu as moins souvent besoin se trouvent dans un panneau que toi seul peux voir. Il a deux sections, **Infos** d'abord, puis **Actions**, et n'affiche que les entrées que tu peux utiliser :

**Infos**

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | La dernière nouveauté de TTM, tout en haut. Une ligne dit si **tu** l'as lue, *Non lue* ou *Lue*, et dessous viennent le titre en gras et la première phrase du texte, suivie de «…». Quand il n'y a pas de nouveauté, l'entrée n'est pas là. **News** est <span class="c-blue">bleu</span> et animé jusqu'à ce que tu lises la nouveauté, puis <span class="c-grey">gris</span> avec l'icône immobile. Appuie dessus pour la lire dans un message que toi seul peux voir, comme avec [`/news`](/docs/commands/#news) : elle compte alors comme lue pour toi, et le serveur n'en est plus averti (voir [Notification des nouveautés](/docs/configuration/#news-notification)). La nouveauté suivante te remet à *Non lue*. |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guide** | Le guide rapide dans Discord, avec un lien vers cette documentation. |

**Actions**

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/unlock.png" alt="" /> | **Déverrouiller** | Seulement quand la liste est verrouillée. Il montre qui la modifie et réactive les boutons de la liste pour tout le monde. Voir [Quand la liste est verrouillée](#when-the-list-is-locked). |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Cloner** | Clone la liste dans un autre salon, même quand elle est verrouillée. Voir [Options de clonage](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Télécharger** | Un fichier `.txt` de la liste, envoyé **à toi seul**. Voir [Télécharger](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Sceller** | Garde dans le salon une liste terminée comme compte rendu, sans boutons ni menus. Voir [Sceller](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Supprimer** | Supprime la liste **définitivement**. Voir [Supprimer](/docs/list-actions/#delete). |

Le pied de page du panneau n'affiche pas la ligne sur les nouveautés non lues : la nouveauté est déjà en haut.

Le bouton **Autre** sous la liste s'anime aussi, tant que le serveur a une nouveauté que personne n'a ouverte. Dès que quelqu'un du serveur l'ouvre, le bouton s'arrête, mais seulement à la prochaine action sur chaque liste : d'ici là, une liste garde son animation. Si tu préfères **Autre** toujours immobile, désactive [Notification des nouveautés](/docs/configuration/#news-notification) dans `/config app` : la nouveauté reste en haut du panneau.

Sceller et supprimer sont irréversibles, et le bot te demande de confirmer d'abord. Les deux demandent *Gérer les messages* sur le salon : la même permission qui te permet de supprimer à la main le message de la liste.

Sans elle, ces deux entrées ne sont pas là. Guide, Cloner la liste et Télécharger sont là pour tout le monde, et Déverrouiller la liste aussi quand la liste est verrouillée. News est là pour tout le monde aussi, tant qu'il y a une nouveauté.

Tant que la liste est verrouillée, Sceller la liste et Supprimer la liste ne sont pas là. La personne qui modifie enregistrerait sur une liste qui n'existe plus.

### Options de clonage<img class="inline-ic" src="/icons/clone.png" alt="" />

Quand tu appuies sur **Cloner** dans **Autre**, les commandes de clonage remplacent la première rangée sous la liste, et le panneau te renvoie vers la liste :

- **Créer la liste** : lance le clonage dans le salon choisi dans le menu déroulant.
- **Option de sélection** : garde les cases cochées dans le clone, ou non.
- **Option de rappel** : garde les rappels dans le clone, ou non.
- **Quitter** : revient au panneau de la liste tel qu'il était. Si quelqu'un modifiait la liste, elle reste verrouillée.

Le menu déroulant propose les salons textuels et les salons vocaux. Ce que garde un clone, et les limites de ton offre : [Cloner](/docs/list-actions/#clone).

## Rangée 2 : agit sur une seule tâche

La deuxième rangée a cinq boutons (Wizz, Propriétaire, Tag, Rappel et Webhook). Propriétaire, Tag, Rappel et Webhook sont des interrupteurs à trois états : éteint, modifier ou supprimer ; le Wizz n'a que éteint et allumé. Allume-en un, puis choisis la tâche. Pour changer ou supprimer le texte d'une tâche, utilise **Mise à jour groupée** (première rangée). Chaque bouton, ses formulaires et ses menus : [Modifier une tâche dans le salon](/docs/channel-tasks/).

## Quand la liste est verrouillée

<picture class="screen-steps" data-schermata="list-locked">
  <img alt="La liste Tournoi du samedi pendant que Sam la modifie, telle que tous les autres la voient. Sa dernière ligne, à la place de celle des Astuces, dit : 🔒 @Sam modifie la liste. Elle est restée verrouillée ? Autre → Déverrouiller. Sous la liste, le menu de cochage et tous les boutons sauf Autre sont atténués." />
</picture>

TTM verrouille la liste pendant que quelqu'un la modifie :

- dans **Mise à jour groupée** ;
- dans le formulaire du texte d'une tâche ;
- dans un formulaire de rappel.

Pour tous les autres, ceci est désactivé : le menu de cochage, le bouton Activity, **Mise à jour groupée**, **Nettoyer la liste**, **Tout rouvrir** et les boutons de tâche. **Autre** reste actif, avec **Cloner** dedans. **Autre** montre qui modifie, et une liste verrouillée ne peut pas être scellée ni supprimée depuis là.

La dernière ligne de la liste le dit aussi : *🔒 @nom modifie la liste. Elle est restée verrouillée ? Autre → Déverrouiller*. Elle prend la place de la ligne des Astuces, et elle s'affiche même quand ton serveur masque les Astuces.

La mention montre le nom et ne prévient personne. Quand la liste est déverrouillée, la ligne des Astuces revient, si ton serveur l'affiche.

Verrouiller la liste désactive aussi **Propriétaire**, **Tag** et **Webhook** si l'un d'eux était actif : rouvre-le depuis son bouton quand tu en as besoin.

Enregistrer le formulaire déverrouille la liste. Le fermer avec **Annuler** ou avec la ✕ ne le fait pas, parce que Discord ne le dit pas au bot : **Mise à jour groupée** et le formulaire du texte d'une tâche le disent dans leur dernière ligne. N'importe qui peut alors déverrouiller la liste : ouvre **Autre** et appuie sur **Déverrouiller** <img class="inline-ic" src="/icons/unlock.png" alt="" />.

Un administrateur peut quand même sceller, supprimer ou régénérer une liste verrouillée depuis [`/config lists`](/docs/config-lists/). Si cela arrive pendant que tu modifies, ta modification n'est pas enregistrée. Le bot te le dit et te rend le texte que tu avais écrit.

### Quand la liste change pendant que tu la modifies

Quelqu'un a peut-être commencé une action avant que tu verrouilles la liste : un rappel, ou le texte d'une tâche. Quand cette personne a fini, sa modification s'applique, mais la liste reste verrouillée pour toi. **Autre** dit alors qui l'a mise à jour entre-temps.

Quand tu enregistres **Mise à jour groupée**, TTM vérifie que la liste est toujours celle que tu avais ouverte. Si elle a changé, rien n'est encore enregistré. Un message que toi seul peux voir le dit, te montre le texte que tu avais écrit et propose trois choix :

- **Écraser** : enregistre ton texte. Les mises à jour faites entre-temps sont perdues.
- **Recharger** : rouvre **Mise à jour groupée** avec la liste mise à jour. Ton texte reste dans le message, pour que tu le copies.
- **Annuler** : garde la liste telle qu'elle est, avec les mises à jour, et la déverrouille.

Si la liste est verrouillée ou scellée avant que tu confirmes Nettoyer ou Rouvrir, rien ne change. Le bot te le dit : *Cette liste ne peut pas être modifiée pour le moment*.

## Et ensuite

- [Modifier une tâche dans le salon](/docs/channel-tasks/) : la deuxième rangée, avec le Wizz, le propriétaire, les tags, le rappel et le webhook.
- [L'Activity](/docs/activity/) : travaillez ensemble sur une liste, dans une fenêtre à l'intérieur de Discord.
- [Modifier une liste à la main](/docs/writing-a-list/) : mentions, propriétaires, liens et rappels dans le texte de Mise à jour groupée.
- [/config app](/docs/configuration/) : contrôle les notifications, l'historique et les permissions.
- [FAQ](/docs/troubleshooting/#in-the-channel) : des réponses rapides aux problèmes les plus courants.
