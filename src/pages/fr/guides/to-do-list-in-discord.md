---
layout: ../../../layouts/Articolo.astro
invito: true
title: "Comment faire une to-do list dans Discord"
seoTitle: "Faire une to-do list dans Discord : 4 méthodes"
description: "Quatre façons de tenir une to-do list dans Discord (message épinglé, salon de forum, fil ou bot), ce que chacune ne sait pas faire, et comment choisir."
updated: "Dernière mise à jour : 15 décembre 2026"
fonte: 1d5cb891fd2b
---

**Discord n'a pas de to-do list intégrée.** Tu peux en tenir une dans un message épinglé, dans un salon de forum avec un post par tâche, dans un fil, ou avec un bot qui transforme ta liste en checklist partagée dans le salon. Les trois premières méthodes ne demandent rien à installer, mais personne d'autre ne peut cocher une tâche, et personne ne reçoit de rappel. Un bot sait faire les deux.

Cette page est sur le site de Team Tasks Manager, le bot de l'option 4 : nous le développons, alors lis cette partie en sachant qui l'a écrite.

## 1. Un message épinglé

Écris la liste dans un message, une tâche par ligne, et épingle-le : il reste à un clic dans les messages épinglés du salon.

```
Tournoi de samedi
- Réserver les salons vocaux
- Préparer les tableaux
- Publier le règlement
```

- **Utile pour :** une liste courte qu'une seule personne tient à jour, comme le règlement d'un événement ou une checklist que tu modifies rarement.
- **Ce qu'elle ne sait pas faire :** seule la personne qui a écrit le message peut le modifier, donc personne d'autre ne peut cocher une tâche. La mise en forme de Discord n'a pas de cases à cocher non plus : « fait » veut dire modifier le texte, en général avec du ~~texte barré~~ ou un émoji. Personne n'est prévenu quand quelque chose change, et rien ne dit à la personne qui doit faire une tâche qu'elle arrive à échéance.

## 2. Un salon de forum, un post par tâche

Crée un salon de forum, ajoute des tags comme *À faire*, *En cours* et *Terminé*, et ouvre un post par tâche. Ferme le post quand la tâche est terminée.

- **Utile pour :** des tâches qui demandent chacune une discussion, comme des rapports de bugs, des idées ou des demandes de ta communauté.
- **Ce qu'il ne sait pas faire :** un forum est une liste de posts, pas une checklist : tu ne peux pas voir tout le projet au même endroit, dans l'ordre. Un post a un auteur mais pas de propriétaire, et pas d'échéance. Le statut est un tag que quelqu'un doit changer à la main.

## 3. Un fil par projet

Crée un fil à partir d'un message et garde-y les tâches du projet et les discussions qui vont avec, hors du salon principal.

- **Utile pour :** un petit projet avec quelques personnes qui suivent le fil.
- **Ce qu'il ne sait pas faire :** la liste reste un message que seul son auteur peut modifier. Un fil s'archive tout seul au bout d'un moment sans messages, et il sort avec lui de la liste des fils actifs du salon.

## 4. Un bot de to-do list

Un bot peut publier la liste dans son propre message et la modifier pour tout le monde. Avec [Team Tasks Manager](/docs/getting-started/) :

- **Tu écris la liste une seule fois.** Tape `/creer-liste`, puis tes tâches, une par ligne : elles deviennent une checklist dans le salon. Des espaces avant un tiret créent une sous-tâche. Tu as déjà la liste dans un message, épinglé ou non ? Fais un clic droit dessus, ouvre **Applications** et choisis **Créer une liste du message**.
- **N'importe qui peut cocher une tâche** depuis le menu sous la liste, et le message se met à jour tout seul. Une tâche qui a un propriétaire ne peut être cochée que par lui, ou par quiconque a *Gérer les messages*.
- **Chaque tâche peut avoir un propriétaire**, une personne ou un rôle, et n'importe qui peut prendre une tâche qui n'en a pas.
- **Les rappels arrivent par message privé** au propriétaire de la tâche, au jour et à l'heure que tu choisis : une fois, ou en répétition avec Premium.
- **L'Activity** ouvre la même liste dans une fenêtre à l'intérieur de Discord, où plusieurs personnes la modifient ensemble et voient chaque changement en direct.

TTM ne lit pas tes messages du chat et ne demande jamais Administrateur : voici [les permissions qu'il demande](/docs/core-concepts/#the-permissions-ttm-asks-for), une par une. Il existe en 8 langues.

D'autres bots tiennent aussi des listes, chacun avec sa propre idée de ce qu'est une liste : nous avons comparé les plus utilisés dans [Les bots Discord de to-do list comparés](/compare/discord-to-do-list-bots/).

## Laquelle choisir

| | Message épinglé | Salon de forum | Fil | Team Tasks Manager |
|---|---|---|---|---|
| N'importe qui peut cocher une tâche | Non : seul l'auteur modifie | En partie : tags, à la main | Non : seul l'auteur modifie | Oui |
| Toute la liste au même endroit | Oui | Non : un post par tâche | Oui | Oui |
| Qui fait quoi | Non | Non | Non | Oui : une personne ou un rôle |
| Rappels | Non | Non | Non | Oui, par message privé |
| Mise en place | Aucune | Un salon de forum | Aucune | Inviter le bot |

Si une seule personne tient la liste et que personne n'a besoin de rappels, un message épinglé suffit. Si l'équipe se partage le travail, la liste doit être quelque chose que tout le monde peut modifier : c'est à ça que sert un bot.

## Essaie en une minute

Essaie avant d'installer quoi que ce soit : [la démo](/#two-ways) est la vraie interface, sur notre page d'accueil.

1. [Ajoute Team Tasks Manager à ton serveur](/invite).
2. Tape `/creer-liste` dans n'importe quel salon et appuie sur **Crée ta liste**.
3. Écris un titre et tes tâches, une par ligne, chacune commençant par `-`, puis valide.

Le pas à pas complet, avec les rappels : [Pour commencer](/docs/getting-started/).

Tu préfères une vidéo ? [Le tutoriel vidéo](/videos/to-do-list-in-discord/) montre les mêmes étapes en 84 secondes, y compris l'Activity.
