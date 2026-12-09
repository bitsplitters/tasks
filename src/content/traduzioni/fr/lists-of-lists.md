---
title: Liste de listes
description: "Un message qui rassemble des listes de tâches du serveur, même d'autres salons, avec l'avancement de chacune."
fonte: 1bd5205f1833
---

Une équipe qui a beaucoup de listes finit par les perdre de vue : chacune vit dans son salon, et personne ne voit l'ensemble. Une **liste de listes** est un message qui les rassemble, seules ou en groupes, avec l'avancement de chacune. Chaque ligne t'amène à sa liste en un clic. Dans l'[Activity](#in-the-activity), tu l'organises en faisant glisser les lignes.

C'est une fonction Premium : voir [Premium](#premium) en bas de page.

## En créer une

<picture class="screen-steps" data-schermata="lists-create">
  <img alt="Le champ de message de Discord avec /creer-liste et l'option type à remplir. Au-dessus, la description de l'option, Quoi créer : une liste de tâches, celle de toujours, ou une liste de listes, puis ses deux valeurs, Liste de tâches et Liste de listes. Le pointeur est sur Liste de listes. Puis, avec la commande envoyée, le formulaire Nouvelle liste de listes tel qu'il s'ouvre : Titre, vide, avec l'indication Par exemple : Projet Alpha ; les règles des lignes ; La liste de listes, vide ; Listes inutilisées, qui n'est pas enregistré, avec les listes du serveur. D'abord les trois du salon, Tournoi du samedi, Ligue mensuelle et Lots et sponsors, puis Liste de test et Brouillon, avec · #staff après le titre. Chaque ligne est une liste avec son numéro après 📋, comme - [Ligue mensuelle](📋2)." />
</picture>

Lance `/creer-liste` et mets son option **`type`** sur **Liste de listes**. Le formulaire s'ouvre tout de suite, avec trois champs :

- **Titre** — jusqu'à 90 caractères, comme pour une liste de tâches.
- **La liste de listes** — les listes qu'elle montre, dans l'ordre. Il est vide au départ.
- **Listes inutilisées** — les listes de tâches du serveur qui n'y sont pas encore. D'abord celles du salon, puis les autres, de la plus récemment modifiée à la plus ancienne. Une liste d'un autre salon porte le nom du salon après son titre.

Déplace les lignes que tu veux de **Listes inutilisées** vers **La liste de listes**, puis envoie : la liste de listes apparaît dans le salon. **Listes inutilisées** n'est jamais enregistré : c'est seulement là que tu prends les lignes.

Tu peux aussi en créer une dans l'Activity, sans rien écrire : voir [En créer une depuis l'accueil](#create-one-from-the-home).

## Comment s'écrivent les lignes

- **Une liste** s'écrit `- [Backend](📋4)`. Le nombre après 📋 est le numéro de la liste dans le serveur. Le texte entre crochets n'est là que pour que tu le lises : à l'enregistrement, TTM écrit le vrai titre.
- **Une liste par son lien.** Colle le lien du message d'une liste : clic droit sur le message, puis *Copier le lien du message*. Il marche seul ou dans un lien markdown, avec ou sans `- ` devant.
- **Un groupe** est une ligne sans lien, avec ou sans `- ` devant, de 90 caractères au plus. Les listes en retrait sous lui en font partie.
- **Le retrait** est un espace ou une tabulation en début de ligne, comme pour les [sous-tâches](/docs/writing-a-list/#tasks-and-subtasks).
- **Les lignes vides** sont ignorées.

```
Sprint 12
  - [Backend](📋4)
  - [Frontend](📋5)
- [Idées](📋7)
```

Ici, **Sprint 12** est un groupe de deux listes, et **Idées** est une liste seule. Quand le serveur a plus de listes que **Listes inutilisées** ne peut en contenir, sa dernière ligne dit combien il en manque : ajoute-les par leur lien. Une même liste peut être dans plusieurs listes de listes.

### Quand rien n'est enregistré

TTM n'enregistre rien et indique chaque problème avec sa ligne. Le message te rend ton texte, avec les lignes fautives marquées, pour que tu ne le perdes pas :

- un groupe sans listes en dessous ;
- un groupe en retrait : les groupes ne vont pas les uns dans les autres ;
- une liste en retrait sans groupe au-dessus ;
- une ligne qui n'est pas une liste de ce serveur, ou qui est une liste de listes ;
- la même liste deux fois ;
- aucune liste, ou plus de **40** ;
- un nom de groupe de plus de 90 caractères ;
- un message trop long même avec les titres raccourcis : voir [Limites connues](/docs/known-limits/#lists-of-lists).

## Ce que montre le message

<picture class="screen-steps" data-schermata="lists-message">
  <img alt="La liste de listes Événements dans le salon. Sous le titre, le groupe Tournois en gras, avec une batterie rouge. Ses deux listes sont en retrait en dessous : Tournoi du samedi avec une case vide et Ligue mensuelle avec une batterie orange. Puis Lots et sponsors seule, petite et grise, avec une case cochée, parce qu'elle est terminée. Chaque liste finit par une petite ↗. La dernière ligne dit Mise à jour il y a 5 minutes. En dessous, la barre remplie à 40 % et quatre boutons bleus : Activity, Modifier, Actualiser et Autre." />
</picture>

Chaque ligne est une liste : une icône, son titre, puis une petite ↗ qui t'amène à son message, même dans un autre salon. Un groupe est son nom en gras, avec ses listes en retrait en dessous. Les titres viennent toujours des listes elles-mêmes : renomme une liste, et la liste de listes suit au prochain dessin.

L'icône montre ce qui est fait dans la liste :

| Fait | Icône |
| :--- | :--- |
| Rien | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>case vide</span> |
| 10–20 % | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> rouge |
| 30–40 % | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> orange |
| 50–70 % | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> jaune |
| 80–90 % | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> vert |
| Tout | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>case cochée</span> |

L'icône arrondit vers le bas : une liste à 99 % montre 90 %, et une liste avec au moins une tâche faite montre au moins 10 %. Un groupe additionne les tâches de ses listes, donc sa case n'est cochée que quand elles sont toutes terminées.

La barre du bas compte les tâches faites de toutes les listes par rapport à leur total. La dernière ligne dit quand le message a été dessiné, par exemple *Mise à jour il y a 5 minutes*.

## Elle ne se met pas à jour toute seule

Dans le salon, une liste de listes montre les listes telles qu'elles étaient quand elle a été dessinée. Une liste cochée, renommée ou supprimée ensuite apparaît telle qu'elle était, jusqu'à ce que quelqu'un appuie sur **Actualiser**. Redessiner chaque liste de listes à chaque changement dépenserait des requêtes que Discord limite pour tout le bot, sur tous ses serveurs.

Dans l'Activity, en revanche, elle se met à jour toute seule : voir [Là, elle se met à jour toute seule](#it-updates-by-itself-there).

Le message est aussi redessiné à sa création, quand quelqu'un enregistre **Modifier**, et avec **Régénérer** dans `/config lists`. Une liste supprimée perd sa ligne, et un groupe resté sans listes disparaît.

## Les boutons

|  | Bouton | Ce qu'il fait |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Ouvre la liste de listes dans l'Activity, pour l'organiser en faisant glisser les lignes : voir [Dans l'Activity](#in-the-activity). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Modifier** | Le titre et les listes, dans le même formulaire qu'à la création, avec les lignes qu'elle contient maintenant. |
| <img class="inline-ic" src="/icons/refresh.png" alt="" /> | **Actualiser** | Redessine le message avec les listes telles qu'elles sont maintenant, titres et avancement. Il ne change rien, donc toute personne qui voit le message peut appuyer dessus. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Autre** | Le Guide et les nouveautés, puis **Déverrouiller** et **Supprimer** quand ils s'appliquent. |

### Modifier et le verrou

Tant que quelqu'un a le formulaire de **Modifier** ouvert, **Modifier** et **Activity** sont éteints pour les autres, comme sous une liste de tâches. **Actualiser** et **Autre** restent allumés. Si le formulaire a été fermé sans enregistrer, n'importe qui peut rallumer **Modifier** avec **Déverrouiller**, dans **Autre**.

Si la liste de listes a changé entre-temps, TTM n'enregistre pas ton formulaire : le message montre la liste de listes telle qu'elle est maintenant. Rouvre **Modifier** et refais tes changements à partir de là.

Qui peut modifier une liste de tâches dans le salon peut aussi modifier une liste de listes, selon les [permissions](/docs/configuration/#sync-permissions) du serveur.

### Supprimer<img class="inline-ic" src="/icons/delete.png" alt="" />

**Supprimer**, dans **Autre**, demande une confirmation, puis retire le message et la liste de listes. Il faut *Gérer les messages*, comme pour une liste de tâches. Les listes rassemblées restent intactes dans leurs salons.

Supprimer le message à la main, ce n'est pas pareil : la liste de listes reste dans TTM. [`/config lists`](/docs/config-lists/) peut la faire revenir avec **Régénérer**, ou la supprimer.

## Dans l'Activity

L'[Activity](/docs/activity/) est l'endroit où tu organises une liste de listes sans rien écrire : tu fais glisser ses lignes à leur place. Tu l'ouvres là pour la changer ; pour la lire, le message du salon suffit.

### Comment entrer

- **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, sous la liste de listes — l'Activity s'ouvre directement dessus, dans l'éditeur si elle est libre.
- **L'accueil du salon** — les listes de listes ont leur propre partie, **Listes de listes**, au-dessus des listes de tâches, par titre, avec leur icône et les tâches faites de toutes leurs listes. Touches-en une pour la voir, avec **Modifier** dessous pour commencer à l'organiser. Une liste de listes en cours de modification dans le salon s'affiche, mais ne s'ouvre pas.
- **Rejoindre l'Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, sous une liste de listes que quelqu'un est en train d'organiser — tu entres et tu la vois verrouillée jusqu'à ce que cette personne ait fini.

L'Activity appartient au salon depuis lequel elle s'ouvre, et son accueil ne montre que les listes de ce salon : la liste de listes est le moyen de voir les listes de tout le serveur depuis un seul salon. Voir [Limites connues](/docs/known-limits/#the-activity).

### Une personne à la fois

Qui ouvre une liste de listes libre depuis **Activity** sous son message, ou appuie sur **Modifier**, la prend, et la page devient l'éditeur. Les autres voient ses lignes en lecture seule, toujours à jour, avec *En cours de modification par Marco* dessous.

Pendant ce temps, le message du salon garde ses lignes et ses liens, avec seulement **Rejoindre l'Activity** dessous, et sa dernière ligne dit *En cours de modification dans l'Activity : Marco*.

Quand la liste de listes est de nouveau libre, **Modifier** s'allume pour tous ceux qui la regardent : le premier qui appuie dessus la prend. Le tour se termine avec **Enregistrer** ou **Annuler**, après 30 secondes sans toucher à rien (un avertissement arrive à 20), ou quand la connexion tombe et ne revient pas dans les 30 secondes. Qui a fini reste sur la liste de listes, et **Accueil** <img class="inline-ic" src="/icons/home.png" alt="" /> ramène à l'accueil.

Ce verrou n'a pas de **Déverrouiller** : il se lève tout seul.

### L'organiser

- **Le titre** est le champ en haut, jusqu'à 90 caractères.
- **Fais glisser** une ligne par sa poignée, à gauche, avec la souris ou le doigt. Au clavier, mets le focus sur la poignée et utilise ↑ et ↓. Un trait montre où elle arrive, en retrait quand la liste entre dans un groupe. Un groupe emmène ses listes avec lui. Une liste lâchée sous le nom d'un groupe entre dans le groupe ; à la fin d'un groupe, déplace-la vers la gauche pour l'en sortir.
- **Ajoute** une liste depuis **Listes inutilisées** : à côté des lignes dans une fenêtre large, ou sur téléphone dans un panneau ouvert par le bouton avec une feuille et un plus, en bas à côté d'**Annuler**. Cherche par titre ou par salon, puis fais glisser la liste à sa place, ou appuie sur **+** pour la mettre à la fin.
- Le bouton avec un **dossier et un plus**, à côté, ajoute un groupe et ouvre son nom. Les deux restent visibles en bas avec **Annuler** et **Enregistrer** pendant que les lignes défilent.
- **×** retire une ligne. Une liste retourne parmi les inutilisées ; un groupe laisse ses listes hors des groupes.

Ici, une ligne ne se coupe jamais en deux : sur un écran étroit, un titre long se termine par «…», et la ↗ qui le suit reste visible. Comme dans le salon, la ↗ t'amène au message de la liste, même dans un autre salon : Discord demande confirmation avant de quitter l'Activity.

**Enregistrer** reste éteint tant que rien n'a changé ou qu'une règle n'est pas respectée. Les règles sont celles de [Quand rien n'est enregistré](#when-it-doesnt-save), et un groupe sans listes dit pourquoi sur sa ligne. Quand tu enregistres, TTM redessine le message dans le salon.

### En créer une depuis l'accueil

**Nouvelle liste**, dans l'accueil du salon, demande d'abord le **Type de liste** : **Liste de tâches** ou **Liste de listes**. Pour une liste de listes, tu as le titre et le même éditeur, vide, avec les listes du serveur dessous. Appuie sur **Créer** : la liste de listes naît libre dans le salon de l'Activity, et la page passe dessus.

### Là, elle se met à jour toute seule

Tant que l'Activity est ouverte, les lignes suivent leurs listes : icônes et titres changent quand les listes sont cochées ou renommées, dans l'éditeur, en lecture seule et dans l'accueil. L'ordre que tu as choisi ne change jamais. Une liste supprimée entre-temps sort des lignes, et le bandeau en haut la nomme.

## Dans /config lists

Les listes de listes viennent en premier dans `/config lists`, par titre, avec **📋 liste de listes** à côté de leur salon. **Régénérer** republie le message en bas de son salon, dessiné depuis TTM, et retire l'ancien s'il existe encore. **Supprimer** marche comme pour une liste de tâches, seule ou avec d'autres. Une liste de listes ne se scelle pas, donc son bouton saute **Sceller**.

## Si la base de données est injoignable

TTM refuse de créer, modifier ou actualiser une liste de listes, et dit pourquoi : la liste de listes et l'avancement de ses listes sont dans la base de données. Réessaie dans quelques minutes. Le message reste dans le salon tel qu'il était.

Dans l'Activity, une liste de listes ne s'ouvre pas et ne peut pas être créée. Un éditeur déjà ouvert reste tel quel, sans mises à jour, et ne peut pas enregistrer tant que la base de données n'est pas revenue.

## Premium

TTM est **entièrement débloqué pendant la bêta**, donc cela ne s'applique pas encore. Après la bêta, avec l'offre Free, tu ne peux ni créer ni modifier une liste de listes, ni l'ouvrir dans l'Activity. Celles que tu as restent : tu peux toujours les regarder, suivre leurs liens, les actualiser et les supprimer.

Une liste de listes n'occupe aucune place de ton offre, et montrer une liste ne compte pas comme travailler dessus : voir [Comment fonctionnent les trois places](/docs/premium/#how-the-three-places-work).

## Où aller ensuite

- [`/config lists`](/docs/config-lists/) — faire revenir une liste de listes dont le message a été supprimé.
- [Limites connues](/docs/known-limits/#lists-of-lists) — 40 listes, et des titres raccourcis pour qu'ils tiennent.
