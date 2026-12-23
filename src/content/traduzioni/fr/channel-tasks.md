---
title: "Modifier une tâche dans le salon"
description: "La deuxième rangée de boutons sous la liste — Wizz, Propriétaire, Tag, Rappel et Webhook — avec leurs formulaires et leurs menus."
fonte: ca162cb41e2e
---

La deuxième rangée sous la liste agit sur **une seule tâche à la fois** : un Wizz à son propriétaire, son propriétaire, ses tags, son rappel et son webhook. Cette page montre où cliquer. Ce que fait chaque fonctionnalité, et ses règles : [Propriétaires et tags](/docs/owners-and-tags/), [Rappels](/docs/reminders/), [Webhooks](/docs/webhooks/).

## La deuxième rangée

<picture class="screen-steps" data-schermata="second-row-colors">
  <img alt="Le menu de cochage et les deux rangées de boutons sous la liste, trois fois. Quand tous les boutons sont gris, le menu indique Cocher une tâche. Quand Rappel, le quatrième bouton de la deuxième rangée, est bleu, il indique Modifier le rappel. Quand Rappel est rouge, il indique Retirer le rappel." />
</picture>

Chaque bouton de la deuxième rangée est un **interrupteur** : le **Wizz** a deux états, les autres trois. Clique dessus pour passer d'une couleur à l'autre, les mêmes que Discord utilise pour ses boutons :

- <span class="c-grey">Gris</span> — désactivé.
- <span class="c-blue">Bleu</span> — actif en mode <span class="c-blue">modification</span>.
- <span class="c-red">Rouge</span> — actif en mode <span class="c-red">suppression</span>. Le **Wizz** n'a pas de rouge : il n'a rien à retirer.

Le déroulement est toujours le même : **passe un bouton en bleu ou en rouge, puis choisis la tâche** dans le [menu de cochage](/docs/the-task-list/#the-check-selector). TTM applique l'action à cette tâche.

Tant qu'un bouton est bleu ou rouge, le menu dit ce qui va se passer, par exemple *Modifier le propriétaire*, *Retirer le rappel* ou *Envoyer un Wizz au propriétaire* ; avec tous les boutons éteints, il dit *Cocher une tâche* : choisis une tâche là pour la cocher ou la décocher.

|  | Bouton | <span class="c-blue">Bleu (modification)</span> | <span class="c-red">Rouge (suppression)</span> |
| :---: | :--- | :--- | :--- |
| <img class="inline-ic" src="/icons/nudge.png" alt="" /> | [**Wizz**](#nudge) | Rappelle tout de suite la tâche à son propriétaire, avec une mention dans le salon. | — |
| <img class="inline-ic" src="/icons/owner.png" alt="" /> | [**Propriétaire**](#owner) | Définit ou change le propriétaire : une personne ou un rôle. Avec [Premium](/docs/premium/), plusieurs personnes aussi. | Retire le propriétaire, et son rappel aussi. |
| <img class="inline-ic" src="/icons/tag.png" alt="" /> | [**Tag**](#tag) | Définit les membres et les rôles à prévenir, plusieurs à la fois. | Retire tous les tags de la tâche. |
| <img class="inline-ic" src="/icons/alertW.png" alt="" /> | [**Rappel**](#reminder) | Ajoute ou modifie un rappel. | Retire le rappel. |
| <img class="inline-ic" src="/icons/api.png" alt="" /> | [**Webhook**](#webhook) <a class="premium-tag" href="/docs/premium/" title="Débloquée pour tous les serveurs pendant la bêta">Premium</a> | Lie un webhook à la tâche. | Retire le webhook de la tâche. |

Après avoir utilisé **Wizz**, **Propriétaire**, **Tag** ou **Rappel**, le bouton redevient gris, ou reste allumé pour la tâche suivante : c'est ton serveur qui décide, avec **Conserver l'état après la sélection** dans le menu **Comportement** de [/config app](/docs/configuration/#keep-the-state-after-a-selection).

## Wizz<img class="inline-ic" src="/icons/nudge.png" alt="" />

<picture class="screen-steps" data-schermata="channel-nudge">
  <img alt="Wizz, le premier bouton de la deuxième rangée, est bleu. Le menu de cochage ouvert au-dessus indique Envoyer un Wizz au propriétaire et ne propose que les deux tâches qui ont un propriétaire : la 3 de Leo et la 4 de Mia. Le pointeur est sur 3 Publier le règlement. Puis le message de TTM dans le salon, qui mentionne @Leo et montre la tâche." />
</picture>

Le **bleu** rappelle tout de suite sa tâche à son propriétaire. Clique sur **Wizz** jusqu'à ce qu'il devienne bleu, puis choisis la tâche dans le menu de cochage, qui ne liste que les tâches avec un propriétaire et pas encore terminées. TTM envoie dans le salon un message qui mentionne le propriétaire, avec le texte de la tâche.

C'est la voie rapide quand un rappel arriverait trop tard et qu'une mention écrite à la main ne dirait pas de quelle tâche tu parles. Cocher puis décocher la tâche pour la faire sonner modifierait la liste et son historique : un Wizz ne change rien dans la tâche.

**Qui est mentionné :** le propriétaire, qu'il s'agisse d'une personne, d'un rôle ou du rôle créé par TTM pour plusieurs personnes. Ton nom dans le message est du texte simple : il n'avertit personne.

**Il n'y a pas de rouge** : un Wizz envoyé ne se reprend pas.

## Propriétaire<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="channel-owner">
  <img alt="Propriétaire, le deuxième bouton de la deuxième rangée, est bleu, et Leo est choisi dans le menu sous les boutons. Le menu de cochage ouvert au-dessus indique Prends ou attribue une tâche : le pointeur est sur 3 Publier le règlement. Puis la liste, où Publier le règlement commence par @Leo, son propriétaire." />
</picture>

**Bleu** affiche un menu sous les boutons, intitulé *Choisis une tâche dans le menu au-dessus pour la prendre, ou choisis à qui la donner*.

**Pour prendre une tâche**, clique sur **Propriétaire** jusqu'à ce qu'il soit bleu, puis choisis la tâche dans le menu de cochage sans désigner personne : elle devient la tienne, et le salon montre qui l'a prise.

**Pour donner une tâche à quelqu'un**, choisis le propriétaire dans le menu, confirme la sélection, puis choisis la tâche. Pour donner une tâche à plusieurs personnes, une fonctionnalité [Premium](/docs/premium/) :

1. Clique sur **Propriétaire** jusqu'à ce qu'il soit bleu.
2. Choisis les personnes.
3. Confirme la sélection : touche **Enregistrer** sur mobile, ou clique en dehors du menu sur ordinateur (voir [Confirmer une sélection : ordinateur et mobile](#confirming-a-selection--desktop-vs-mobile)).
4. Choisis la tâche dans le menu de cochage.
5. TTM crée le rôle (TTM1, TTM2…) et le leur attribue.

**Celui qui reçoit la tâche en est informé.** La notification dans le salon mentionne le nouveau propriétaire, donc Discord le prévient : la personne, ou tous les membres du rôle. Quand tu prends une tâche toi-même, personne n'est mentionné, parce que tu le sais déjà. Avec le [Mode de notification](/docs/configuration/#notification-mode) sur *Notifications désactivées*, aucune notification n'est publiée, comme pour toutes les autres actions.

Ce qu'un propriétaire peut être, et les rôles que TTM crée : [Propriétaires et tags](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).

**Rouge** retire le propriétaire, et son rappel aussi : plus personne ne le recevrait. Si le rappel n'a pas encore été envoyé, TTM te demande d'abord de confirmer.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="channel-tag">
  <img alt="Tag, le troisième bouton de la deuxième rangée, est bleu, et Mia et le rôle Coachs sont choisis dans le menu sous les boutons. Le menu de cochage ouvert au-dessus indique Ajoute-toi ou choisis les tags : le pointeur est sur 4 Diffuser la finale. Puis la liste, où Diffuser la finale se termine par @Coachs et @Mia." />
</picture>

**Bleu** affiche un menu sous les boutons, intitulé *Choisis une tâche dans le menu au-dessus pour t'ajouter à ses tags, ou choisis les tags*.

**Pour t'ajouter aux tags**, clique sur **Tag** jusqu'à ce qu'il soit bleu, puis choisis la tâche dans le menu de cochage sans désigner personne : tu rejoins ses tags, après ceux qu'elle a déjà. Choisis une tâche où tu es déjà et tu en sors : seulement toi, les autres restent. Le salon montre ce que tu as fait sans te mentionner, puisque tu le sais déjà.

**Pour taguer d'autres personnes**, choisis dans le menu jusqu'à 25 membres ou rôles, confirme la sélection (voir [Confirmer une sélection : ordinateur et mobile](#confirming-a-selection--desktop-vs-mobile)), puis choisis la tâche. Choisis *Anna* et *@Devs*, et la tâche est taguée Anna et @Devs, rien d'autre : ton choix **remplace** les tags de la tâche.

**Rouge** retire tous les tags de la tâche.

### Confirmer une sélection : ordinateur et mobile

Les menus **Tag** et **Propriétaire** te laissent en choisir plusieurs à la fois. Ces menus à choix multiple **n'appliquent pas un choix dès que tu le coches** : ils attendent que tu **confirmes** toute la sélection. Les menus à choix unique, comme le menu de cochage, s'appliquent dès que tu choisis. La façon de confirmer dépend de l'appareil :

- **Sur mobile**, un bouton **Enregistrer** apparaît sous le menu ouvert. Touche-le pour appliquer tes choix.
- **Sur ordinateur**, il n'y a **pas de bouton Enregistrer**. **Clique n'importe où en dehors du menu** pour le fermer : fermer le menu applique ta sélection. Si tes tags ne semblent pas s'appliquer, c'est presque toujours la raison.

Cela compte surtout dans l'édition en direct des tags ou du propriétaire : sur ordinateur, chaque clic en dehors du menu enregistre un changement.

## Rappel<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="channel-reminder">
  <img alt="Rappel, le quatrième bouton de la deuxième rangée, est bleu, et le menu de cochage ouvert au-dessus indique Modifier le rappel : le pointeur est sur 4 Diffuser la finale. Puis le formulaire Rappel pour la tâche 4, rempli pour dans dix minutes : jour, mois, année, heure et le fuseau horaire Europe/Rome." />
</picture>

Clique sur **Rappel** <img class="inline-ic" src="/icons/alertW.png" alt="" /> jusqu'à ce qu'il soit **bleu**. Choisis ensuite la tâche dans le menu de cochage : une qui n'est pas encore cochée. TTM ouvre le formulaire **Quand**, intitulé *Rappel pour la tâche …* :

| Champ | Format | Notes |
| :--- | :--- | :--- |
| **Jour** | un nombre (1–31) | prérempli |
| **Mois** | un menu déroulant, dans ta langue | pas d'ambiguïté `jj/mm` à craindre |
| **Année** | un nombre | prérempli |
| **Heure** | `HH:mm`, format 24 heures | p. ex. `15:30` |
| **Fuseau horaire** | un nom de fuseau officiel | prérempli avec *ton* fuseau (tant que tu n'en as pas choisi un avec `/my timezone`, celui de ta langue Discord, ou celui du serveur) |

Tout arrive prérempli avec **dix minutes à partir de maintenant**. Envoie-le, et la tâche affiche l'heure programmée. Tant que le formulaire est ouvert, la liste est verrouillée pour les autres. Qui reçoit le rappel, et le fuseau horaire : voir [Rappels](/docs/reminders/#the-rules).

### Modifier ou retirer

- **Modifier** — passe **Rappel** en bleu et choisis la tâche :
  - si la tâche a déjà un rappel *répété*, ou si les rappels récurrents sont activés, tu arrives sur la carte récapitulative, avec la date et le badge actuels : ne change que ce qu'il faut ;
  - sinon **Quand** s'ouvre, prérempli avec la date actuelle ;
  - la même date et la même récurrence que celles du rappel ne changent rien : TTM te le dit, et n'envoie aucune notification.
- **Retirer** — clique sur **Rappel** jusqu'à ce qu'il soit **rouge** (mode suppression), puis choisis la tâche. Le rappel est retiré.

<div class="callout"><div class="callout-t">Fermer un formulaire, ce n'est pas annuler</div>Un formulaire fermé avec la ✕ laisse la liste verrouillée. Utilise <strong>Annuler</strong> sur la <a href="#the-summary-card">carte récapitulative</a> quand elle est là ; sinon voir <a href="/docs/the-task-list/#when-the-list-is-locked">Quand la liste est verrouillée</a>.</div>

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="channel-webhook">
  <img alt="Webhook, le dernier bouton de la deuxième rangée, est bleu, et le webhook Résultats des scrims est choisi dans le menu sous les boutons. Le menu de cochage ouvert au-dessus indique Associer un webhook : le pointeur est sur 4 Diffuser la finale. Puis la liste, où Diffuser la finale a le webhook Résultats des scrims sur la ligne au-dessus." />
</picture>

Les webhooks sont une fonctionnalité [Premium](/docs/premium/).

Clique sur **Webhook** <img class="inline-ic" src="/icons/api.png" alt="" /> jusqu'à ce qu'il soit **bleu**, choisis le webhook dans le menu qui apparaît, puis choisis la tâche. Dès lors, terminer ou rouvrir cette tâche déclenche l'appel. Clique sur **Webhook** jusqu'à ce qu'il soit **rouge** et choisis la tâche pour retirer le lien.

Les webhooks eux-mêmes se créent avec [/config webhook](/docs/config-webhook/), par celui qui gère le serveur. Dans **Mise à jour groupée**, le webhook d'une tâche s'affiche sous forme de jeton : voir [Les webhooks dans le texte](/docs/writing-a-list/#webhooks-in-the-text).

## Limites et cas particuliers

### Bleu et rouge

- Tant que tu n'as pas choisi une tâche de cette façon au moins une fois, passer **Wizz** ou **Rappel** en bleu ou en rouge t'envoie un message que toi seul peux voir. Il dit quelle tâche choisir et ce que fait un nouvel appui sur le bouton. Dès que tu as choisi une tâche avec un bouton de la deuxième rangée allumé, le message s'arrête, sur tous les serveurs.
- Avec **Propriétaire**, **Tag**, **Rappel** ou **Webhook** en rouge, le menu ne liste que les tâches qui ont quelque chose à retirer : un propriétaire, des tags, un rappel ou un webhook. Une tâche faite uniquement de tags n'est pas listée, puisque sans eux elle n'aurait plus de texte.
- Si aucune tâche n'a rien à retirer, le menu est désactivé et le dit, par exemple *Aucun propriétaire à retirer*, et tu reçois une note sur la façon d'en ajouter un.

### Règles du Wizz

- **Un Wizz toutes les 30 minutes** pour la même personne dans la même liste, quel que soit celui qui l'envoie. S'il est trop tôt, TTM te dit quand tu pourras en envoyer un autre. L'attente protège celui qui reçoit, même quand tu envoies des Wizz pour plusieurs tâches de suite à la même personne.
- **Une tâche à toi** ne reçoit pas de Wizz : TTM te le dit. Un Wizz sert à rappeler quelque chose à quelqu'un d'autre. Si le propriétaire est un rôle dont tu fais partie, le Wizz part.
- **Aucune tâche à rappeler :** le bouton reste gris et tu reçois une note. Un Wizz demande une tâche avec un propriétaire, pas encore terminée.
- **Un rôle que personne ne peut mentionner** dans ce salon n'avertit personne, et TTM te dit comment y remédier. Ce Wizz ne lance pas l'attente de 30 minutes : dès que le rôle peut être mentionné, tu peux en renvoyer un tout de suite.
- **Le message suit le Mode de notification.** Comme les autres notifications, il est nettoyé selon le [Mode de notification](/docs/configuration/#notification-mode), mais pas tant que sa tâche est ouverte : il part quand la tâche est cochée ou supprimée, ou quand la liste est réécrite, par exemple avec Mise à jour groupée. Il part même avec *Notifications désactivées*, car le Wizz est l'action elle-même. Avec l'historique activé, une ligne dans le fil de la liste dit qui a envoyé un Wizz à qui.
- **Qui peut l'utiliser :** celui qui peut utiliser la deuxième rangée, avec les mêmes permissions.

### Règles du propriétaire

Une tâche qui est déjà la tienne, ou qui appartient à quelqu'un d'autre, reste comme elle est, et TTM te dit pourquoi. Pour prendre une tâche à quelqu'un d'autre, choisis-toi dans le menu, confirme la sélection, puis choisis la tâche : remplacer un propriétaire demande un choix explicite.

Avec **Conserver l'état après la sélection** activé, **Propriétaire** reste bleu après que tu as pris une tâche, et le menu reste vide : choisis la tâche suivante pour la prendre aussi.

- Une tâche qui appartient à quelqu'un d'autre charge plutôt son propriétaire dans le menu ; pour un rôle créé par TTM, le menu affiche les personnes à qui il a donné le rôle.
- Chaque changement que tu confirmes s'applique tout de suite à cette tâche.
- Si tu vides le menu, le propriétaire est retiré, et son rappel aussi, comme en mode rouge.

Pour revenir à la prise de tâches, clique sur **Propriétaire** jusqu'à ce qu'il soit de nouveau bleu.

### Règles des tags

- Une tâche porte jusqu'à 25 tags : sur une tâche pleine, TTM te dit qu'il faut d'abord en retirer un.

### Avec l'état conservé — deux modes

Avec **Conserver l'état après la sélection** activé, dans le menu **Comportement** de [/config app](/docs/configuration/#keep-the-state-after-a-selection), le bouton reste bleu après chaque tâche. Ce que fait alors Tag dépend de ce que tu choisis en premier :

- **Les personnes d'abord**, c'est **attribuer**.
- **La tâche d'abord**, avec le menu encore vide, c'est **l'édition en direct**.

Avec l'état conservé, une tâche choisie avec le menu vide ne t'ajoute donc pas : elle ouvre l'édition en direct. Pour t'y ajouter, choisis la tâche, coche ton nom et ferme le menu.

**Attribuer — choisis les personnes, puis la tâche.** Les tags de la tâche deviennent exactement ton choix, comme ci-dessus. Tes choix restent dans le menu : tu peux donc appliquer le même ensemble à la tâche suivante, et à la suivante, sans rechoisir.

**Édition en direct — choisis la tâche, menu vide.** Passe Tag en bleu et choisis la tâche à retaguer, sans désigner personne. Ce n'est pas une erreur : les tags actuels de la tâche se chargent dans le menu, déjà cochés. Tu modifies alors cette tâche directement :

- chaque fois que tu fermes le menu, la tâche se met à jour tout de suite ;
- décoche quelqu'un et il quitte la tâche ; coche quelqu'un et il la rejoint ;
- il n'y a pas d'étape de confirmation, et rien n'est écrasé : tu ajustes l'ensemble existant ;
- décoche tout le monde pour retirer tous les tags.

Si tu choisis une autre tâche, l'édition se déplace là. Éteins Tag (gris) pour terminer : la prochaine activation repart de zéro.

### La carte récapitulative

Avec les [rappels récurrents](/docs/reminders/#repeating-reminders) activés (une fonctionnalité Premium), envoyer **Quand** n'enregistre pas encore. TTM te montre une carte récapitulative privée avec la date comprise, une ligne **Récurrence** et quatre boutons. La ligne dit *aucune* pour un rappel unique, ou affiche le badge de récurrence :

| Bouton | Ce qu'il fait |
| :--- | :--- |
| **Enregistrer** | Stocke le rappel exactement comme la carte l'affiche. Quand tu modifies un rappel existant, il s'active dès que tu changes quelque chose. |
| **Modifier la date** | Rouvre **Quand**, prérempli avec les valeurs actuelles. |
| **Modifier la récurrence** | Ouvre le formulaire de répétition, avec ses trois menus : voir [Les champs de la répétition](/docs/reminders/#the-repetition-fields). Pour un rappel unique, il s'ouvre sur 2 fois, tous les 1 jour. Avec **1 fois**, le rappel reste unique. |
| **Annuler** | Abandonne tout — la liste est déverrouillée. |

<div class="callout"><div class="callout-t">Rien n'est enregistré tant que tu n'appuies pas sur Enregistrer</div>Modifier la date ou la récurrence ne met à jour que la carte. Tu peux les changer autant de fois que nécessaire, et <strong>Annuler</strong> annule vraiment.</div>

Avec les rappels récurrents désactivés, ou sur l'offre Free, la carte n'apparaît que quand tu modifies un rappel **déjà récurrent**, pour qu'il garde ses répétitions : voir [Répéter les rappels](/docs/reminders/#repeating-reminders-and-the-plan). Un nouveau rappel passe directement par **Quand** et est enregistré comme un événement unique.

## Pour aller plus loin

- [La liste dans le salon](/docs/the-task-list/) — le menu de cochage, la première rangée et Autre.
- [Du message à la tâche](/docs/from-a-message/) — un message du chat devient une tâche, ou une nouvelle liste.
- [Travailler sur une liste dans l'Activity](/docs/activity-list/) — les mêmes cinq boutons, dans le panneau d'une tâche.
- [FAQ](/docs/troubleshooting/#in-the-channel) — des réponses rapides aux problèmes les plus courants.
