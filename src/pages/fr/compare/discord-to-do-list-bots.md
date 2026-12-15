---
layout: ../../../layouts/Articolo.astro
title: "Les bots Discord de to-do list comparés"
seoTitle: "Meilleurs bots Discord de to-do list comparés (2026)"
description: "Un comparatif honnête des bots Discord de to-do list et de tâches : Team Tasks Manager, Todo Bot, To-Do List Bot, Task Manager et Apollo, avec les sources."
updated: "Par l'équipe qui développe Team Tasks Manager. Dernière vérification : 15 décembre 2026."
fonte: c1cf76ed2479
---

Nous développons Team Tasks Manager (TTM), donc nous ne sommes pas neutres. Nous avons écrit cette page pour qu'elle soit utile quand même : elle indique où les autres bots sont le meilleur choix, et chaque affirmation sur un autre bot a une source publique et une date.

## La réponse courte

Pour une checklist partagée qui vit dans un salon, avec des propriétaires, des rappels et une fenêtre en direct dans Discord (une Activity), TTM est fait pour ça. Pour une liste rapide avec le moins de configuration possible, Todo Bot ou To-Do List Bot suffit. Pour un vrai tableau de projet dans Discord, regarde Task Manager. Pour des événements avec inscriptions, utilise Apollo : c'est un bot de calendrier, pas un bot de tâches.

## Tableau comparatif

Comment lire le tableau :

- **Oui :** les pages publiques du bot le disent.
- **Non précisé :** ses pages n'en parlent pas, ce qui ne prouve pas que la fonction n'existe pas.
- **Non vérifié :** nous n'avons pas cherché.

| Fonction | TTM | Todo Bot | To-Do List Bot | Task Manager | Apollo |
|---|---|---|---|---|---|
| Liste de tâches partagée dans un salon | Oui | Oui | Oui | Oui, sous forme de tableau | Non précisé |
| Liste personnelle | Non | En partie : fonctionne en messages privés | Oui | Non précisé | Non précisé |
| Assigner une tâche à une personne ou à un rôle | Oui | Oui | Oui | Oui, à des membres | Non précisé |
| Plusieurs propriétaires pour une tâche | Oui, avec Premium | Oui (équipes) | Non précisé | Non précisé | Non précisé |
| Sous-tâches et groupes de tâches | Oui | Non précisé | Non précisé | Projets et jalons | Non précisé |
| Rappels sur une tâche | Oui, par message privé | Non précisé | Non précisé | Oui, pour les échéances | Oui, pour les événements |
| Rappels récurrents | Premium | Non précisé | Non précisé | Tâches récurrentes | Oui, pour les événements |
| Fenêtre dans Discord (Activity) | Oui | Non | Non | Non | Non vérifié |
| Calendrier, inscriptions, RSVP | Non | Non précisé | Non précisé | Non précisé | Oui |
| Colonnes de type kanban | Non | Non précisé | Non précisé | Oui, aussi sur un tableau web | Non précisé |
| Webhook quand une tâche change | Premium | Non précisé | Non précisé | Non précisé | Non précisé |
| Langues de l'interface | 7 | Anglais | Plusieurs | 20+ | Non précisé |
| Lit le texte des messages ou la liste des membres | Non | Non | Liste des membres | Liste des membres | Non vérifié |

D'où viennent les données :

- **TTM :** notre documentation.
- **Les autres bots :** leurs propres pages, lues le 15 décembre 2026 ([todo-bot.com](https://www.todo-bot.com/), la page de To-Do List Bot sur [app.xernerx.com](https://app.xernerx.com/bots/todo), la page de Task Manager sur [top.gg](https://top.gg/bot/602460094940184587), [apollo.fyi](https://apollo.fyi/)).
- **Activity et liste des membres :** les indicateurs que chaque app déclare à Discord, tels que les montrait [discord.watch](https://discord.watch/) le 18 novembre 2026.
- **Langue de Todo Bot et sa limite de 13 tâches :** nos notes du 17 novembre 2026, non relues.

Les limites de TTM selon l'offre sont indiquées sur ses pages [Premium](/premium/) et [Limites connues](/docs/known-limits/).

## Facilité d'utilisation

Apollo n'apparaît pas ici : il organise des événements et n'a pas de listes de tâches.

| | TTM | Todo Bot | To-Do List Bot | Task Manager |
|---|---|---|---|---|
| Commandes pour créer et utiliser une liste | Une : `/creer-liste` | Une : `/list` | `/list` et `/item`, avec 12 sous-commandes | `/task`, avec 23 sous-commandes |
| Cocher une tâche | Tu la choisis dans le menu sous la liste | Un clic sur la liste | `/item status` | `/task status` |
| Ajouter des tâches à une liste | **Mise à jour groupée** : un formulaire avec une ligne par tâche ; ou **Ajouter à une liste** sur un message | **Add new item** sur la liste | `/item add`, ou **Add to List** sur un message | `/task create` |
| Noms des commandes dans ta langue | Oui : `/creer-liste` en six langues | Non précisé | Non précisé ; les réponses suivent ta langue | Non précisé ; le bot parle 20+ langues |

TTM et Todo Bot fonctionnent de la même façon : une commande crée la liste, puis l'équipe clique sur la liste elle-même. To-Do List Bot et Task Manager fonctionnent par commandes : il y a plus à apprendre, et tout se fait en tapant. Task Manager affiche aussi les tâches sur un tableau web, en dehors de Discord.

D'où viennent les données :

- **Commandes :** les cinq plus utilisées que montre la page de chaque app dans l'App Directory de Discord ([TTM](https://discord.com/discovery/applications/1531611457152618516), [Todo Bot](https://discord.com/discovery/applications/1344124592616247409), [To-Do List Bot](https://discord.com/discovery/applications/782105629572464652), [Task Manager](https://discord.com/discovery/applications/602460094940184587)), lues le 15 décembre 2026.
- **Façon de cocher ou d'ajouter une tâche :** [todo-bot.com](https://www.todo-bot.com/), [app.xernerx.com](https://app.xernerx.com/bots/todo) et la page de Task Manager sur [top.gg](https://top.gg/bot/602460094940184587), lues le même jour.
- **TTM :** [La liste dans le salon](/docs/the-task-list/) et [Référence des commandes](/docs/commands/#command-names-in-your-language).

## Choisis TTM si…

- la liste doit être dans un salon où tout le monde la voit, et se mettre à jour quand quelqu'un coche une case ;
- après `/creer-liste`, l'équipe travaille avec des clics et n'a aucune commande à apprendre ;
- les tâches ont besoin d'un propriétaire, et le propriétaire doit recevoir un rappel à une heure précise, avec Fait et Reporter dans le message ;
- tu veux ouvrir la liste dans une fenêtre à l'intérieur de Discord et y travailler en direct avec ton équipe (l'Activity) ;
- tu veux des tâches avec des sous-tâches, des clones d'une liste dans plusieurs salons, ou une liste exportée dans un fichier ;
- tu préfères un bot sans intents privilégiés : TTM ne lit ni les messages du chat ni la liste des membres ;
- ton équipe ne parle pas d'abord anglais : le bot et l'Activity existent en sept langues.

TTM n'est pas le meilleur choix si tu veux une liste personnelle dans tes messages privés, un calendrier d'événements ou un tableau kanban. Une liste contient au plus 50 tâches, sous-tâches comprises, et 4000 caractères ([Limites connues](/docs/known-limits/)) : les très gros backlogs sont mieux ailleurs.

## Choisis Todo Bot si…

- tu veux le démarrage le plus simple : une seule commande `/list` ;
- tu veux assigner une liste entière ou des éléments isolés à des utilisateurs, des rôles ou des équipes, et voir qui a terminé quoi ;
- tu veux aussi l'utiliser en messages privés.

Todo Bot en fait moins : son site ne mentionne pas de rappels, et nos notes de novembre 2026 ont relevé une limite de 13 tâches par liste et une seule langue.

## Choisis To-Do List Bot si…

- tu veux à la fois une liste personnelle qui te suit d'un serveur à l'autre et des listes pour le serveur ;
- tu dois assigner des éléments à des personnes, avec un bot qui s'adapte à ta langue ou à celle de ton serveur.

Sa page publique indique le réordonnancement et les priorités comme « bientôt disponibles » et ne mentionne ni rappels ni dates d'échéance.

## Choisis Task Manager si…

- tu as besoin d'un tableau de projet dans Discord : colonnes, échéances avec rappels, tâches récurrentes, commentaires et fichiers, projets et jalons ;
- tu veux aussi tes tâches sur un tableau Kanban web, en dehors de Discord ;
- ton équipe est à l'aise avec un jeu de commandes plus large.

C'est plus que ce que TTM offre pour le travail de projet.

## Choisis Apollo si…

- tu organises des événements : inscriptions, listes d'attente, événements récurrents, rappels d'événements, synchronisation avec Google Agenda.

Le site d'Apollo ne mentionne pas de listes de tâches.

## À regarder aussi

KanbanCord apporte des tableaux kanban dans Discord, pour les équipes qui pensent en colonnes plutôt qu'en checklists. Il est open source.

## Comment nous avons comparé

- Nous avons lu le site public, la documentation ou la page d'annuaire de chaque bot le 15 décembre 2026, sans connexion et sans données privées. Quand une page ne dit rien d'une fonction, le tableau indique « Non précisé », pas « Non ».
- Les faits que nous n'avons pas relus sont signalés, avec la date de nos notes précédentes.
- Nous avons retenu les bots que l'on rencontre quand on cherche des bots de to-do list et de tâches dans Discord, plus un bot de calendrier pour montrer où s'arrête un bot de tâches.
- Les nombres de serveurs sont laissés de côté : les annuaires montrent des installations, pas de l'usage.
- Nous mettons cette page à jour quand un bot change, et nous la retirons quand elle devient trop ancienne. Tu as repéré une erreur ? [Dis-le-nous](/docs/community/) et nous la corrigerons.

Tu débutes avec les listes dans Discord ? Commence par [comment faire une to-do list dans Discord](/guides/to-do-list-in-discord/). Tu veux essayer TTM ? [Ajoute-le à ton serveur](/invite) ou lis [Pour commencer](/docs/getting-started/).
