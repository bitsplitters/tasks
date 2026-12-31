---
title: "Travailler sur une liste dans l'Activity"
description: "Les cases, la première rangée, le panneau d'une tâche (Wizz, Contenu, Propriétaire, Tag, Rappel et Webhook) et qui modifie quoi."
fonte: 88f79faa58c7
---

Dans l'Activity, la liste est une page à part : une case devant chaque tâche, une rangée de boutons en haut et un panneau pour chaque tâche. Les règles sont celles du salon : propriétaires, réglages du serveur, limites de l'offre. Ce que fait chaque fonctionnalité : [Propriétaires et tags](/docs/owners-and-tags/), [Rappels](/docs/reminders/), [Webhooks](/docs/webhooks/), [Actions sur la liste](/docs/list-actions/).

Sous la liste, une ligne aide ceux qui débutent : *Tu ne sais pas par où commencer ? Touche la case d'une tâche pour la cocher ou son texte pour la modifier.* Elle suit les [Astuces](/docs/configuration/#tips) du serveur, comme dans le salon.

## La première rangée

Ces boutons agissent sur toute la liste.

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guide** | Un court guide de l'Activity, en cinq pages. |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Modifier la liste** | Le titre et toute la liste sous forme de texte : voir [Modifier la liste](#edit-the-list). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Nettoyer la liste** | Retire les tâches terminées : voir [Nettoyer la liste et Tout rouvrir](#clean-the-list-and-reopen-all). |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Tout rouvrir** | Remet à faire les tâches terminées ; **Nouvelle date** déplace leurs rappels. |
| <img class="inline-ic" src="/icons/back.png" alt="" /> | **Quitter** | Ramène la liste dans le salon : voir [Retour dans le salon](/docs/activity/#back-to-the-channel). |

Au-dessus de la rangée, **Accueil** t'emmène à l'[accueil du salon](/docs/activity/#the-home-of-the-channel), **News** <img class="inline-ic" src="/icons/news.png" alt="" /> ouvre la dernière nouveauté de TTM, et l'engrenage ouvre [tes réglages](/docs/activity/#your-settings). Cloner, Télécharger, Sceller et Supprimer ne sont pas ici : ils [restent dans le salon](/docs/activity/#what-stays-in-the-channel).

## Cocher une tâche

**Touche la case** devant une tâche pour la cocher, et touche-la de nouveau pour la rouvrir. Un groupe entraîne ses sous-tâches, et il est coché quand elles le sont toutes, comme dans le salon. Chaque tâche qui change déclenche son [webhook](#webhook), sous-tâches et groupe compris, comme dans le salon.

## Le panneau d'une tâche

<picture class="screen-steps" data-schermata="activity-task-reminder">
  <img alt="La liste dans l'Activity, avec le pointeur sur le texte de la tâche 4, Diffuser la finale. Puis le panneau de cette tâche avec Rappel en bleu : une note indique qu'en enregistrant tu en deviens le propriétaire, puisque la tâche n'en a pas, puis la date et l'heure dans dix minutes, le fuseau horaire de Rome et Enregistrer." />
</picture>

**Touche le texte d'une tâche** pour ouvrir son panneau, intitulé *Choisis ce que tu veux modifier dans la tâche …*. Il a les boutons de la deuxième rangée du salon, **Wizz**, **Propriétaire**, **Tag**, **Rappel** et **Webhook**, et **Contenu**, qui n'existe qu'ici : dans le salon, le texte d'une tâche se change ou se supprime dans **Mise à jour groupée**. Le **Wizz** est un simple toucher, expliqué plus bas ; chacun des autres passe par trois couleurs :

- <span class="c-grey">Gris</span> : éteint.
- <span class="c-blue">Bleu</span> : modifier. Le panneau montre les champs, et **Enregistrer**.
- <span class="c-red">Rouge</span> : supprimer. Le panneau montre **Supprimer**. Sur une tâche où il n'y a rien à supprimer, la phrase en haut le dit, par exemple *Aucun propriétaire à retirer*, et **Supprimer** reste éteint.

Un troisième appui remet le bouton au gris. Rien ne se passe tant que tu ne touches pas **Enregistrer** ou **Supprimer**. Après une action, le panneau reste sur la même tâche, avec les boutons gris, prêt pour la modification suivante. Il se ferme avec **Fermer**, avec un appui en dehors, ou tout seul après 30 secondes sans activité.

Tant que le panneau est ouvert, la tâche est verrouillée pour les autres : voir [Qui modifie quoi](#who-is-editing-what).

## Wizz<img class="inline-ic" src="/icons/nudge.png" alt="" />

**Touche-le** pour rappeler tout de suite sa tâche à son propriétaire : TTM envoie dans le salon de la liste un message qui le mentionne, avec la tâche. Il n'y a pas de deuxième couleur ni rien à enregistrer : le panneau dit *Wizz envoyé*, et la tâche reste comme elle était. Contrairement aux autres modifications, dont les mentions arrivent avec le récapitulatif de fin de session, le Wizz part tout de suite.

## Contenu<img class="inline-ic" src="/icons/task.png" alt="" />

<picture class="screen-steps" data-schermata="activity-content">
  <img alt="Le panneau de la tâche 4, Diffuser la finale, intitulé Choisis ce que tu veux modifier dans la tâche 4, avec le pointeur sur Contenu, le deuxième bouton. Puis Contenu est bleu : Texte de la tâche contient Diffuser la finale, prêt à être modifié. Dessous, une ligne sur la façon de mentionner salons et rôles, puis Fermer et Enregistrer, encore éteint." />
</picture>

**Bleu** affiche le texte de la tâche, pour le changer, avec les salons par leur nom, comme `#general`. Les propriétaires, tags, rappels et webhooks saisis ici sont retirés : ils ont leurs propres boutons. Un propriétaire que TTM ne connaît pas n'est pas enregistré : le message t'envoie vers **Propriétaire**.

**Rouge** supprime la tâche. Supprimer un groupe qui a des sous-tâches te le demande d'abord, comme dans le salon. La dernière tâche d'une liste ne peut pas être supprimée : une liste ne peut pas rester vide. Pour supprimer la liste entière, passe par le salon.

## Propriétaire<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="activity-owner">
  <img alt="Le panneau de la tâche 4, Diffuser la finale, avec le pointeur sur Propriétaire, le troisième bouton. Puis Propriétaire est bleu : la tâche n'a pas de propriétaire, donc Sam (toi) est déjà choisi. Dessous, la recherche parmi les personnes et les rôles, puis Mia sous En ce moment dans l'Activity, à ajouter. Enregistrer est déjà allumé." />
</picture>

**Bleu** affiche une recherche parmi les personnes et les rôles du serveur, avec en premier ceux qui sont dans l'Activity. Touche un nom pour l'ajouter, touche-le de nouveau pour le retirer, puis **Enregistrer**. Retire tous les noms et **Enregistrer** retire le propriétaire, comme le fait **Rouge**.

**Pour prendre une tâche** qui n'a pas de propriétaire, appuie sur **Propriétaire** jusqu'à ce qu'il soit bleu : ton nom est déjà choisi, donc **Enregistrer** te donne la tâche.

Pour la donner à quelqu'un d'autre, touche son nom : il prend la place du tien. Une tâche qui a déjà un propriétaire l'affiche, et ne change que si tu choisis quelqu'un.

Plusieurs personnes sur une tâche demandent Premium : voir [Premium](#premium).

**Rouge** retire le propriétaire, et son rappel aussi : plus personne ne peut le recevoir. Si le rappel n'a pas encore été envoyé, le panneau te demande d'abord de confirmer.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="activity-tag">
  <img alt="La tâche 4, Diffuser la finale, a les tags @Coachs et @Mia ; le pointeur est sur Tag, le quatrième bouton de son panneau. Puis Tag est bleu : @Coachs et Mia sont déjà choisis, Sam (toi) est ajouté après eux. Enregistrer, déjà allumé, t'ajoute donc." />
</picture>

**Bleu** affiche les tags que la tâche a en ce moment, déjà choisis. Ajoute et retire des personnes ou des rôles depuis la recherche, jusqu'à 25, puis **Enregistrer** : la tâche reçoit exactement l'ensemble que tu vois. Il n'y a ni mode d'écrasement ni modification en direct : tu pars toujours des tags actuels.

**Pour t'ajouter aux tags**, appuie sur **Tag** jusqu'à ce qu'il soit bleu : si tu n'es pas parmi les tags, ton nom est déjà ajouté après eux, donc **Enregistrer** t'ajoute. Pour taguer quelqu'un d'autre à la place, touche son nom : il prend la place du tien. Si quelqu'un change les tags pendant que tu regardes, **Enregistrer** t'ajoute quand même aux nouveaux.

Retire-les tous et **Enregistrer** retire tous les tags, comme le fait **Rouge**.

**Rouge** retire tous les tags. Dans les deux cas, une tâche faite seulement de tags les garde, parce que sans eux elle n'aurait plus de texte.

## Rappel<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="activity-reminder">
  <img alt="Le panneau de la tâche 4 avec Rappel en bleu : la note qui dit qu'en enregistrant tu deviens le propriétaire, Date, Heure et le champ Fuseau horaire sur le fuseau de Rome, avec le pointeur dessus. Puis les fuseaux : la recherche, Ville, pays, Europe/Paris ou +5:30, et sous Tes fuseaux horaires Rome, le fuseau de cet appareil et du serveur." />
</picture>

**Bleu** affiche ensemble **Date**, **Heure** et **Fuseau horaire**, et les répétitions quand elles s'appliquent.

- Un **nouveau** rappel part de dix minutes à partir de maintenant, avec **Enregistrer** déjà activé.
- Un rappel **existant** affiche ses valeurs. **Enregistrer** reste éteint tant que tu ne changes rien.

Touche **Fuseau horaire** pour le choisir : cherche par ville, par pays, par un nom comme `Europe/Paris` ou par un décalage comme `+5:30`.

- *Tes fuseaux horaires* liste ceux qui comptent pour toi : celui de cet appareil, le tien, celui du serveur.
- Une ligne sous le champ te dit d'où vient le fuseau : le tien, celui de cet appareil ou celui du serveur, avec **Paramètres** pour choisir le tien. Un autre fuseau ne vaut que pour cette date : voir [Ton fuseau horaire](/docs/reminders/#your-time-zone).
- *Sur cet appareil* affiche le même moment à l'heure de ton appareil, quand le fuseau est différent.

**Rouge** retire le rappel.

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="activity-webhook">
  <img alt="Le panneau de la tâche 4, Diffuser la finale, avec le pointeur sur Webhook, le dernier bouton. Puis Webhook est bleu : les webhooks du serveur par leur nom, chacun avec le moment où il part : Résultats des scrims à l'achèvement, Alertes staff toujours. Aucun n'est encore choisi, donc Enregistrer est éteint." />
</picture>

Les webhooks sont une fonctionnalité [Premium](/docs/premium/).

**Bleu** liste les webhooks du serveur par leur nom, chacun avec le moment où il part : *à l'achèvement*, *à la réouverture* ou *toujours*. L'adresse ne s'affiche jamais. Choisis-en un, puis **Enregistrer**.

**Rouge** retire le webhook de la tâche.

## Modifier la liste<img class="inline-ic" src="/icons/edit.png" alt="" />

<picture class="screen-steps" data-schermata="activity-edit">
  <img alt="La liste où Leo est le propriétaire de la tâche 3 et Sam celui de la tâche 4, qui a un rappel. Le pointeur est sur Modifier la liste, le deuxième bouton de la première rangée. Puis la fenêtre Modifie ta liste d'activités : Titre de la liste contient Tournoi du samedi, Liste des activités toute la liste sous forme de texte, avec @Leo, @Sam et la date du rappel. Sous le texte, la ligne pour quelqu'un de nouveau avec Comment écrire la liste, puis La liste est verrouillée pour les autres jusqu'à ce que tu enregistres ou annules. En bas, Annuler et Enregistrer." />
</picture>

**Modifier la liste** affiche le titre et chaque tâche sous forme de texte, dans le format expliqué dans [Modifier une liste à la main](/docs/writing-a-list/) : le même texte que la **Mise à jour groupée** du salon, lu selon les mêmes règles : personnes, rôles et salons par leur nom, dates de rappel dans ton fuseau horaire.

Une ligne sous le texte explique comment ajouter quelqu'un de nouveau, et renvoie vers [Modifier une liste à la main](/docs/writing-a-list/#people-roles-and-channels-by-name). Change ce qu'il faut et enregistre.

## Nettoyer la liste<img class="inline-ic" src="/icons/clean.png" alt="" /> et Tout rouvrir<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="activity-clean">
  <img alt="La liste avec deux tâches cochées, 1 Réserver les salons vocaux et 2.1 Recueillir les inscriptions. Le pointeur est sur Nettoyer la liste, le troisième bouton de la première rangée. Puis la fenêtre Nettoyer la liste : Retirer les 2 tâches terminées de Tournoi du samedi ? Dessous : Le récapitulatif de fin de session indiquera le nombre de tâches retirées. En bas, Annuler et Nettoyer, en rouge." />
</picture>

**Nettoyer la liste** te demande d'abord de confirmer. Le récapitulatif de fin de session note combien de tâches tu as retirées. Quand aucune tâche n'est terminée, ou quand toutes le sont, il le dit et ne change rien.

<picture class="screen-steps" data-schermata="activity-reopen">
  <img alt="Toutes les tâches de la liste sont cochées et la barre verte est pleine ; Diffuser la finale a aussi un rappel. Le pointeur est sur Tout rouvrir, le quatrième bouton de la première rangée. Puis la fenêtre Tout rouvrir : Rouvrir les 6 tâches terminées de Tournoi du samedi ? Toutes les tâches redeviennent à faire et les webhooks associés seront appelés. Une note explique Nouvelle date, qui déplace aussi les rappels. En bas, Annuler, Nouvelle date et Rouvrir." />
</picture>

**Tout rouvrir** te demande de confirmer à chaque fois. **Nouvelle date**, dans la même fenêtre, déplace les rappels des tâches que tu rouvres. Rouvrir déclenche les webhooks de réouverture des tâches que tu rouvres. Ce que changent les deux actions : [Actions sur la liste](/docs/list-actions/).

## Limites et cas particuliers

### Quand une coche est refusée

Quand un cochage est refusé, une bulle sur la case t'en donne la raison : une tâche qui a un propriétaire ne peut être cochée que par son propriétaire, et par ceux qui ont *Gérer les messages* sur le salon (voir [Qui peut cocher une tâche](/docs/core-concepts/#who-can-tick-a-task)). Sur une tâche que quelqu'un d'autre modifie, la bulle dit qui.

### Qui peut recevoir un Wizz

Il faut une tâche avec un propriétaire, pas encore terminée : sans cela, le panneau le dit et n'envoie rien. Une tâche à toi ne reçoit pas de Wizz, puisqu'il sert à rappeler quelque chose à quelqu'un d'autre : là, le bouton est gris, même quand tu fais partie des personnes d'un rôle créé par TTM. La même personne peut en recevoir un toutes les 30 minutes dans une liste, comme dans le salon : voir [Wizz](/docs/channel-tasks/#nudge).

### Premium

- Une personne ou un rôle suffit sur toutes les offres.
- Plusieurs personnes deviennent un rôle que TTM crée, sur Premium : voir [Les rôles que TTM crée](/docs/owners-and-tags/#the-roles-ttm-creates). Quand il manque quelque chose, **Enregistrer** reste éteint et le panneau dit pourquoi.

Les trois menus de répétition apparaissent sur Premium, avec l'interrupteur des [rappels répétés](/docs/reminders/#repeating-reminders-and-the-plan) activé, ou quand le rappel se répète déjà : voir [Les champs de la répétition](/docs/reminders/#the-repetition-fields).

### Règles des rappels

**Enregistrer** reste éteint pour une date passée, ou à moins de 5 minutes : *La date est déjà passée* te demande d'en choisir une nouvelle.

Une tâche cochée ne peut pas avoir de rappel. Sur une tâche sans propriétaire, le panneau dit qu'en enregistrant, tu en deviens le propriétaire.

### Webhooks qui n'existent plus

Un webhook qui n'existe plus s'affiche en haut, marqué *n'existe plus*, pour que tu en choisisses un autre. Si le serveur n'en a aucun, le panneau dit qu'ils se créent avec [/config webhook](/docs/config-webhook/).

### La liste pendant la modification

La liste est verrouillée pour les autres à partir de son ouverture jusqu'à ce que tu enregistres ou annules : **Annuler**, la ✕ et un appui en dehors la déverrouillent. Elle se ferme toute seule après 30 secondes sans activité. Si le texte ne peut pas être enregistré, les problèmes s'affichent dessous : voir [Quand le texte ne peut pas être enregistré](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Qui modifie quoi

<picture class="screen-steps" data-schermata="activity-lock">
  <img alt="Ce que voient les autres pendant que Sam modifie la tâche 4, Diffuser la finale : sa case est pâlie, et le pointeur est dessus. Puis la bulle blanche sur la case : @Sam est en train de modifier cette tâche : réessaie quand cette personne aura fini." />
</picture>

Deux personnes ne changent jamais la même chose en même temps :

- Ta première modification d'une tâche la verrouille pour les autres. Un appui sur sa case leur dit qui modifie ; les autres tâches restent libres.
- Tant que quelqu'un modifie une tâche, **Modifier la liste**, **Nettoyer la liste** et **Tout rouvrir** attendent, et disent qui ils attendent.
- **Modifier la liste** verrouille toute la liste : les cases reviennent quand c'est fini.

Quand quelqu'un d'autre modifie une tâche, sa ligne s'éclaire en vert un instant : tu vois ainsi ce qui a changé.

Une modification laissée seule pendant 20 secondes demande *Aucune activité détectée : la modification se fermera dans 10 secondes* ; à 30, elle se ferme, et ce qui n'a pas été enregistré est perdu. La lecture n'a pas de limite de temps.

Si quelqu'un change la même chose juste avant que tu enregistres, tu choisis : **Écraser**, qui enregistre ta modification et perd la sienne ; **Recharger**, avec ton texte conservé en dessous pour le copier ; ou **Annuler**.

Tout cela ne vaut que dans l'Activity. Dans le salon, la liste n'est jamais verrouillée : tout le monde continue de l'utiliser, et qui enregistre en second choisit. La comparaison des deux : [Quand deux personnes modifient la même liste](/docs/the-task-list/#when-two-people-edit-the-same-list).

## Et ensuite

- [L'Activity](/docs/activity/) : comment y entrer, l'accueil du salon, et le retour dans le salon.
- [Modifier une tâche dans le salon](/docs/channel-tasks/) : les cinq mêmes boutons, sous la liste dans le salon.
- [FAQ](/docs/troubleshooting/#in-the-activity) : des réponses rapides aux problèmes les plus courants.
