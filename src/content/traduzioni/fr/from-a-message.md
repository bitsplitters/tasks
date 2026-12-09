---
title: Du message à la tâche
description: "Transforme un message en tâche d'une liste, ou en nouvelle liste, depuis le menu Applications du message."
fonte: ce7e75e5ef64
---

Les plans naissent souvent dans le chat : quelqu'un écrit ce qu'il y a à faire et le message disparaît vers le haut. TTM transforme ce message en tâche, ou en liste entière, sans le recopier à la main. Fais un clic droit sur le message, ou appuie longuement dessus sur ton téléphone, puis ouvre **Applications** : tu y trouves **Ajouter à une liste** et **Créer une liste du message**.

Les deux fonctionnent avec n'importe quel message contenant du texte, le tien ou celui d'un autre. Le message reste tel quel : TTM n'y réagit pas et n'y répond pas.

## Ajouter à une liste

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/fr/from-message-add-mobile.png" width="474" height="660" />
  <img src="/screens/fr/from-message-add-desktop.png" width="930" height="458" loading="lazy" alt="Le message de Mia dans Discord avec son menu ouvert : Applications est en surbrillance et, dans le menu à côté, le pointeur est sur Ajouter à une liste. Puis la notification de TTM dans le salon, Mia : j'ai ajouté une tâche à partir d'un message. En dessous, avec Mia comme autrice, la nouvelle tâche : 5 N'oubliez pas de commander les pizzas pour la finale (link)." />
</picture>

Le message devient une tâche au bas d'une liste du salon, avec un lien de retour vers le message.

Avec **une seule liste** dans le salon, la tâche y va directement. Avec **plusieurs listes**, TTM demande laquelle : le menu les montre de la plus récemment modifiée à la plus ancienne, chacune avec le nombre de tâches terminées. La notification dans le salon le dit, comme pour les autres actions sur une liste.

**Seulement les listes de ce salon.** Les listes des autres salons n'apparaissent pas. La tâche reste à côté de la conversation d'où elle vient : qui lit la liste retrouve le message dans le même salon. Un autre salon peut aussi avoir ses propres permissions, avec des listes que tu ne peux pas voir ou utiliser.

La tâche est le texte du message :

- **Sur une seule ligne.** Les sauts de ligne deviennent des espaces.
- **Avec un lien de retour.** La tâche se termine par *(link)* : clique dessus pour ouvrir le message. Dans **Mise à jour groupée**, on lit `[link](🔗1)`, comme tout autre [lien](/docs/writing-a-list/#links-and-emoji-by-name).
- **Comme elle a été écrite.** Un `@nom` tapé à la main, un `#` ou une date restent du texte : la tâche n'a ni propriétaire ni rappel. Les vraies mentions de personnes et de rôles deviennent des [tags](/docs/owners-and-tags/#tags) et personne n'est prévenu.
- **Les dates Discord écrites en clair.** Une date Discord dans le message, comme `<t:1765213200:F>`, devient une date écrite dans ton fuseau horaire, pour ne pas disparaître.
- **Jusqu'à 1000 caractères**, le maximum d'une tâche, lien compris. Un message plus long est raccourci avec «…» et un message que toi seul vois te le dit.

La tâche n'a ni propriétaire ni rappel : ajoute-les avec la [deuxième rangée](/docs/channel-tasks/#the-second-row) sous la liste. La [notification](/docs/configuration/#notification-mode) part comme pour toute modification de la liste. Avec la timeline allumée, une ligne dans le fil de la liste dit qui a ajouté une tâche depuis un message.

### Quand rien n'est ajouté

TTM te dit pourquoi, dans un message que toi seul vois :

- **Il n'y a aucune liste dans le salon.** Crée-en une avec `/creer-liste`, ou utilise **Créer une liste du message**. Dans un fil, il n'y en a jamais : les listes ne vivent pas dans les fils.
- **Le message n'a pas de texte**, seulement une image, un embed ou un sticker.
- **Le message est une liste TTM.** Une liste ne peut pas devenir une tâche.
- **La liste est pleine** : il n'y a plus de place pour une autre tâche.
- **Quelqu'un d'autre modifie la liste.** Réessaie quand il a fini.
- **La liste est ouverte dans l'Activity.** Ajoute la tâche là-bas, ou réessaie plus tard.
- **La liste n'existe plus** : elle a été supprimée ou scellée après que le menu l'a montrée.
- **Le menu a expiré.** Il dure 15 minutes : utilise de nouveau **Ajouter à une liste** sur le message.
- **Tu ne peux pas utiliser TTM dans ce salon**, à cause des [permissions](/docs/configuration/#sync-permissions) du serveur.

## Créer une liste du message

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/fr/from-message-new-mobile.png" width="454" height="939" />
  <img src="/screens/fr/from-message-new-desktop.png" width="894" height="546" loading="lazy" alt="Le message de Leo dans Discord, un titre et une liste avec une sous-tâche, avec son menu ouvert : Applications est en surbrillance et le pointeur est sur Créer une liste du message. Puis le formulaire Crée ta liste d'activités, rempli avec le message : le titre Tournoi du samedi et une tâche par ligne, la sous-tâche en retrait et le lien de retour vers le message sur la première tâche." />
</picture>

Le message devient une nouvelle liste, une tâche par ligne.

Le formulaire de création de `/creer-liste` s'ouvre, rempli avec le message. Corrige ce qu'il faut et envoie : la liste apparaît dans le salon, comme avec `/creer-liste`. Le formulaire s'ouvre tout de suite, même si ton serveur montre d'abord l'explication : le texte y est déjà.

Comment le formulaire est rempli :

- **Le titre.** Si le message a plusieurs lignes et que la première n'est pas un élément de liste, la première ligne devient le titre, sans les deux-points à la fin. Sinon le titre est vide : écris-en un, le formulaire l'exige. Un titre de plus de 90 caractères est raccourci.
- **Les tâches.** Chaque autre ligne non vide devient une tâche. Les puces `*` et `•` et les numéros `1.` et `1)` deviennent un tiret `-` ; une ligne qui n'en a pas en reçoit un.
- **Les sous-tâches.** Un élément en retrait devient une sous-tâche de celui du dessus, comme dans [Tâches et sous-tâches](/docs/writing-a-list/#tasks-and-subtasks). La première tâche ne peut pas être une sous-tâche.
- **Les titres et les citations** perdent leur signe. Les lignes vides disparaissent.
- **Les mentions** de personnes et de rôles deviennent des tags. Une mention suivie de deux-points en début de ligne, comme `@Ava : réserver la salle`, fait de cette personne le [propriétaire](/docs/writing-a-list/#owners-the-mention-with-a-colon) : vérifie-le dans le formulaire avant d'enregistrer.
- **Le lien de retour** vers le message termine la première tâche.

Le texte s'arrête à la dernière ligne entière qui tient dans les 4000 caractères du formulaire. Les autres limites d'une liste, 50 tâches et la longueur d'un message, sont vérifiées à l'enregistrement, avec leurs messages habituels.

### Quand le formulaire ne s'ouvre pas

- **Le message n'a pas de texte.**
- **Le message est une liste TTM.** Pour la copier, utilise **Cloner la liste** dans **Autre**.
- **Le message est dans un fil.** Les listes vivent dans les salons textuels et dans le chat des salons vocaux.
- **Tu ne peux pas utiliser `/creer-liste` dans ce salon**, à cause des [permissions](/docs/configuration/#sync-permissions) du serveur. Qui gère le serveur peut aussi limiter les deux commandes dans *Paramètres du serveur → Intégrations*.

## Où aller ensuite

- [Modifier une liste à la main](/docs/writing-a-list/) — ce que le texte d'une liste peut contenir.
- [Modifier une tâche dans le salon](/docs/channel-tasks/) — propriétaire, tags et rappel pour la nouvelle tâche.
