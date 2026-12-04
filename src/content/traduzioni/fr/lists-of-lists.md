---
title: Liste de listes
description: "Un message qui rassemble des listes de tâches du serveur, même d'autres salons, avec l'avancement de chacune."
fonte: 6f4fe16893bc
---

Une équipe qui a beaucoup de listes finit par les perdre de vue : chacune vit dans son salon, et personne ne voit l'ensemble. Une **liste de listes** est un message qui les rassemble, seules ou en groupes, avec l'avancement de chacune. Chaque ligne t'amène à sa liste en un clic.

C'est une fonction Premium : voir [Premium](#premium) en bas de page.

## En créer une

Lance `/creer-liste` et mets son option **`type`** sur **Liste de listes**. Le formulaire s'ouvre tout de suite, avec trois champs :

- **Titre** — jusqu'à 90 caractères, comme pour une liste de tâches.
- **La liste de listes** — les listes qu'elle montre, dans l'ordre. Il est vide au départ.
- **Listes inutilisées** — les listes de tâches du serveur qui n'y sont pas encore. D'abord celles du salon, puis les autres, de la plus récemment modifiée à la plus ancienne. Une liste d'un autre salon porte le nom du salon après son titre.

Déplace les lignes que tu veux de **Listes inutilisées** vers **La liste de listes**, puis envoie : la liste de listes apparaît dans le salon. **Listes inutilisées** n'est jamais enregistré : c'est seulement là que tu prends les lignes.

## Comment s'écrivent les lignes

- **Une liste** s'écrit `- [Backend](📋4)`. Le nombre après 📋 est le numéro de la liste dans le serveur. Le texte entre crochets n'est là que pour que tu le lises : à l'enregistrement, TTM écrit le vrai titre.
- **Une liste par son lien.** Colle le lien du message d'une liste : clic droit sur le message, puis *Copier le lien du message*. Il marche seul ou dans un lien markdown, avec ou sans `- ` devant.
- **Un groupe** est une ligne sans lien, avec ou sans `- ` devant, de 90 caractères au plus. Les listes en retrait sous lui en font partie.
- **Le retrait** est un espace ou une tabulation en début de ligne, comme pour les [sous-tâches](/docs/writing-a-list/#tasks-and-subtasks).
- **Les lignes vides** sont ignorées.

```
Sprint 12
  - [Backend](📋4)
  - [Frontend](📋5)
- [Idées](📋7)
```

Ici, **Sprint 12** est un groupe de deux listes, et **Idées** est une liste seule. Quand le serveur a plus de listes que **Listes inutilisées** ne peut en contenir, sa dernière ligne dit combien il en manque : ajoute-les par leur lien. Une même liste peut être dans plusieurs listes de listes.

### Quand rien n'est enregistré

TTM n'enregistre rien et indique chaque problème avec sa ligne. Le message te rend ton texte, avec les lignes fautives marquées, pour que tu ne le perdes pas :

- un groupe sans listes en dessous ;
- un groupe en retrait : les groupes ne vont pas les uns dans les autres ;
- une liste en retrait sans groupe au-dessus ;
- une ligne qui n'est pas une liste de ce serveur, ou qui est une liste de listes ;
- la même liste deux fois ;
- aucune liste, ou plus de **40** ;
- un nom de groupe de plus de 90 caractères ;
- un message trop long même avec les titres raccourcis : voir [Limites connues](/docs/known-limits/#lists-of-lists).

## Ce que montre le message

Chaque ligne est une liste : une icône, puis son titre, qui t'amène à son message, même dans un autre salon. Un groupe est son nom en gras, avec ses listes en retrait en dessous. Les titres viennent toujours des listes elles-mêmes : renomme une liste, et la liste de listes suit au prochain dessin.

L'icône montre ce qui est fait dans la liste :

| Fait | Icône |
| :--- | :--- |
| Rien | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>case vide</span> |
| 10–20 % | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> rouge |
| 30–40 % | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> orange |
| 50–70 % | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> jaune |
| 80–90 % | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> vert |
| Tout | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>case cochée</span> |

L'icône arrondit vers le bas : une liste à 99 % montre 90 %, et une liste avec au moins une tâche faite montre au moins 10 %. Un groupe additionne les tâches de ses listes, donc sa case n'est cochée que quand elles sont toutes terminées.

La barre du bas compte les tâches faites de toutes les listes par rapport à leur total. La dernière ligne dit quand le message a été dessiné, par exemple *Mise à jour il y a 5 minutes*.

## Elle ne se met pas à jour toute seule

Dans le salon, une liste de listes montre les listes telles qu'elles étaient quand elle a été dessinée. Une liste cochée, renommée ou supprimée ensuite apparaît telle qu'elle était, jusqu'à ce que quelqu'un appuie sur **Actualiser**. Redessiner chaque liste de listes à chaque changement dépenserait des requêtes que Discord limite pour tout le bot, sur tous ses serveurs.

Le message est aussi redessiné à sa création, quand quelqu'un enregistre **Modifier**, et avec **Régénérer** dans `/config lists`. Une liste supprimée perd sa ligne, et un groupe resté sans listes disparaît.

## Les boutons

- **Modifier** <img class="inline-ic" src="/icons/edit.png" alt="" /> — le titre et les listes, dans le même formulaire qu'à la création, avec les lignes qu'elle contient maintenant.
- **Actualiser** <img class="inline-ic" src="/icons/refresh.png" alt="" /> — redessine le message avec les listes telles qu'elles sont maintenant, titres et avancement. Il ne change rien, donc toute personne qui voit le message peut appuyer dessus.
- **Autre** <img class="inline-ic" src="/icons/other.png" alt="" /> — le Guide et les nouveautés, puis **Déverrouiller la liste de listes** et **Supprimer la liste de listes** quand ils s'appliquent.

### Modifier et le verrou

Tant que quelqu'un a le formulaire de **Modifier** ouvert, **Modifier** est éteint pour les autres, comme sous une liste de tâches. **Actualiser** et **Autre** restent allumés. Si le formulaire a été fermé sans enregistrer, n'importe qui peut rallumer **Modifier** avec **Déverrouiller la liste de listes**, dans **Autre**.

Si la liste de listes a changé entre-temps, TTM n'enregistre pas ton formulaire : le message montre la liste de listes telle qu'elle est maintenant. Rouvre **Modifier** et refais tes changements à partir de là.

Qui peut modifier une liste de tâches dans le salon peut aussi modifier une liste de listes, selon les [permissions](/docs/configuration/#sync-permissions) du serveur.

### Supprimer

**Supprimer la liste de listes**, dans **Autre**, demande une confirmation, puis retire le message et la liste de listes. Il faut *Gérer les messages*, comme pour une liste de tâches. Les listes qu'elle contient restent telles quelles, dans leurs salons.

Supprimer le message à la main, ce n'est pas pareil : la liste de listes reste dans TTM. [`/config lists`](/docs/config-lists/) peut la faire revenir avec **Régénérer**, ou la supprimer.

## Dans /config lists

Les listes de listes viennent en premier dans `/config lists`, par titre, avec **📋 liste de listes** à côté de leur salon. **Régénérer** republie le message en bas de son salon, dessiné depuis TTM, et retire l'ancien s'il existe encore. **Supprimer** marche comme pour une liste de tâches, seule ou avec d'autres. Une liste de listes ne se scelle pas, donc son bouton saute **Sceller**.

## Si la base de données est injoignable

TTM refuse de créer, modifier ou actualiser une liste de listes, et dit pourquoi : la liste de listes et l'avancement de ses listes sont dans la base de données. Réessaie dans quelques minutes. Le message reste dans le salon tel qu'il était.

## Premium

TTM est **entièrement débloqué pendant la bêta**, donc cela ne s'applique pas encore. Après la bêta, avec l'offre Free, tu ne peux ni créer ni modifier une liste de listes. Celles que tu as restent : tu peux toujours les regarder, suivre leurs liens, les actualiser et les supprimer.

Une liste de listes n'occupe aucune place de ton offre, et montrer une liste ne compte pas comme travailler dessus : voir [Comment fonctionnent les trois places](/docs/premium/#how-the-three-places-work).

## Où aller ensuite

- [`/config lists`](/docs/config-lists/) — faire revenir une liste de listes dont le message a été supprimé.
- [Limites connues](/docs/known-limits/#lists-of-lists) — 40 listes, et des titres raccourcis pour qu'ils tiennent.
