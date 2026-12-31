---
title: "Notes de version"
description: "Les nouveautés de Team Tasks Manager, de la plus récente à la plus ancienne."
fonte: 4b355d7998bb
---

Tous les changements que tu vois dans Discord sont listés ici, du plus récent au plus ancien. Chaque entrée renvoie vers la page qui l'explique.

## 2.13.3 — Des messages qui disent ce qui ne va pas

Released 2026-12-31

- **[Une tâche trop longue a son propre message](/docs/writing-a-list/#title-and-list-size)** — une tâche peut faire jusqu'à 1000 caractères, tags compris. Quand l'une d'elles est plus longue, TTM te dit maintenant laquelle, sa longueur et comment elle commence. Avant, il disait que toute la liste était trop longue.
- **[Fait et Reporter, quand la liste n'est plus dans le salon](/docs/reminders/#done-and-snooze-the-exceptions)** — si quelqu'un a supprimé le message de la liste, le rappel dans tes messages privés te le dit maintenant et t'explique comment la remettre. Avant, tu ne voyais qu'une erreur interne.
- **[L'Activity, là où TTM ne peut pas lire le salon](/docs/activity/#when-the-list-doesnt-open)** — quand il manque à TTM *Voir le salon* ou *Voir les anciens messages*, **Activity** te dit maintenant quelle permission ajouter et comment. Avant, l'Activity s'ouvrait et s'arrêtait sur une erreur interne.
- **[L'Activity explique pourquoi elle a besoin de ton autorisation](/docs/activity/#your-status-on-discord)** — si tu refuses la demande de Discord, un écran te dit maintenant à quoi sert l'autorisation et ce que tu partages avec TTM. De là, tu peux accepter une seconde demande, limitée à la confirmation de ton identité. Avant, Discord reposait aussitôt la question et un second refus menait à une erreur générique.
- **[Les permissions ont le nom que tu lis dans Discord](/docs/core-concepts/#the-permissions-ttm-asks-for)** — en allemand, français, espagnol et portugais, certaines permissions avaient un autre nom dans les messages de TTM : elles étaient difficiles à trouver dans les paramètres de Discord.

## 2.13.2 — Une liste de listes s'ouvre en lecture

Released 2026-12-30

- **[Ouvrir une liste de listes dans l'Activity ne la réserve pas](/docs/activity-lists-of-lists/#who-is-editing)** — **Activity**, sous une liste de listes dans le salon, l'ouvre maintenant en lecture seule, avec **Modifier** en dessous. Avant, on arrivait directement dans l'éditeur : pendant que tu la lisais seulement, personne d'autre ne pouvait la modifier.
- **[TTM nomme le salon qu'il ne voit pas](/docs/troubleshooting/#the-bot-says-a-permission-is-missing)** — quand il lui manque *Voir le salon*, par exemple dans le salon où tu veux cloner une liste, son message nomme maintenant ce salon. Avant, il l'appelait *#hidden*.

## 2.13.1 — L'Activity demande avant de se souvenir de toi

Released 2026-12-29

- **[Se souvenir de moi sur cet appareil](/docs/activity/#your-settings)** — l'accès que Discord donne à TTM ne reste sur ton appareil que si tu l'actives. L'Activity s'ouvre alors plus vite : sur un téléphone, en 1 seconde environ au lieu de 5. L'Activity te le demande une fois, et tu peux changer d'avis dans ses paramètres. Avant, l'accès était gardé 7 jours sans te le demander.
- **[Une liste masquée revient avec un bouton](/docs/troubleshooting/#the-list-is-gone-and-only-its-buttons-are-left)** — le **×** que Discord affiche sur le message masque le contenu de la liste pour tout le monde, et il ne reste que ses boutons. Maintenant, quel que soit le bouton sur lequel tu appuies, TTM te dit ce qui s'est passé. Si tu as *Gérer les messages* sur le salon, tu trouves aussi **Régénérer**, qui publie à nouveau la liste en bas du salon. Avant, rien ne te disait comment la récupérer. Pareil pour les listes de listes.

## 2.13.0 — Dans le salon, la liste n'est plus verrouillée

Released 2026-12-28

- **[La liste reste allumée pendant que quelqu'un la modifie](/docs/the-task-list/#when-two-people-edit-the-same-list)** — dans le salon, **Mise à jour groupée**, un rappel et **Cloner** ne verrouillent plus la liste : tout le monde continue de cocher des tâches et d'utiliser tous les boutons. Quand tu enregistres **Mise à jour groupée**, les cases, propriétaires, tags, rappels et webhooks qui ont changé entre-temps restent, avec ton texte. Avant, la liste s'éteignait pour tout le monde jusqu'à ce que quelqu'un enregistre ou appuie sur **Déverrouiller**.
- **[Tu choisis seulement quand deux modifications se contredisent](/docs/the-task-list/#in-the-channel)** — si quelqu'un a modifié une tâche que tu as modifiée aussi, ou a ajouté, retiré ou réécrit des tâches, TTM dit qui a mis à jour la liste et demande : **Écraser**, **Recharger** ou **Annuler**.
- **[Cloner s'ouvre dans un message rien que pour toi](/docs/the-task-list/#clone-options)** — le salon, les cases et les rappels du clone sont dans un message que toi seul peux voir. Avant, ils prenaient la place des boutons de la liste, pour tout le monde. Le message montre comment sera le clone et change à chaque clic.
- **[Un rappel suit sa tâche](/docs/the-task-list/#when-the-list-changes-while-you-edit-it)** — si des tâches sont ajoutées ou retirées pendant que tu choisis la date, le rappel va quand même à celle que tu avais choisie.
- **[L'Activity n'attend plus le salon](/docs/the-task-list/#in-the-activity)** — tu peux y emmener une liste même pendant que quelqu'un la modifie dans le salon. Là, une tâche n'est toujours modifiée que par une personne à la fois, et les autres voient qui c'est.
- **[Pareil pour les listes de listes](/docs/lists-of-lists/#editing-and-deleting)** — dans le salon, deux personnes peuvent ouvrir **Modifier** en même temps. Si la liste de listes a changé entre-temps, TTM n'enregistre pas, te rend ton texte et la montre telle qu'elle est maintenant.
- **[Autre a trois sections](/docs/the-task-list/#whats-inside-more)** — **News**, **Guide** et **Actions**. **Déverrouiller** a disparu, parce qu'il n'y a plus rien à déverrouiller.
- **[Les listes restées verrouillées se rallument](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — une liste qu'une version précédente a laissée verrouillée retrouve ses boutons dès que quelqu'un ouvre **Autre**, ou à son premier changement.
- **[Les cases écrites comme sur GitHub marchent aussi](/docs/writing-a-list/#tasks-and-subtasks)** — `- [ ]` est maintenant une tâche à faire, comme `- []`. Avant, les crochets restaient dans le texte de la tâche.

## 2.12.1 — Rappels, Wizz et tâches à partir d'un message, corrigés

Released 2026-12-26

- **[Un rappel n'écrase plus la modification de quelqu'un d'autre](/docs/channel-tasks/#reminder)** — si la tâche est terminée pendant que tu choisis la date, ou si quelqu'un ajoute, change ou retire le rappel de cette tâche, le tien n'est pas enregistré et TTM te dit ce qui a changé. Avant, le tien remplaçait celui de l'autre, ou restait sur une tâche terminée, où il ne sonne jamais.
- **[Le Wizz montre comment donner un propriétaire à une tâche](/docs/channel-tasks/#nudge-rules)** — quand la liste n'a aucune tâche à rappeler, le message de TTM te donne les étapes, avec le bouton à cliquer.
- **[Le Wizz dans l'Activity, quand personne n'est averti](/docs/channel-tasks/#nudge-rules)** — si le propriétaire est un rôle que personne ne peut mentionner dans ce salon, le panneau dit maintenant que personne n'a été averti, et comment y remédier. Avant, il disait seulement *Wizz envoyé*.
- **[Ajouter à une liste, sans les signes des titres et des citations](/docs/from-a-message/#add-to-a-list)** — le `#` d'un titre, le `>` d'une citation et le `-#` d'un petit texte ne finissent plus dans la tâche. **Créer une liste du message** retire maintenant aussi le dernier.

## 2.11.0 — TTM parle maintenant japonais

Released 2026-12-21

- **[Japonais](/docs/commands/#command-names-in-your-language)** — si ton Discord est en japonais, TTM l'est aussi : commandes, boutons, messages et Activity, sans rien à régler. La commande pour créer une liste est `/リスト作成`.

## 2.10.1 — L'Activity et le salon, corrigés

Released 2026-12-18

- **[L'Activity ouverte va à la liste](/docs/activity/#open-a-list-in-the-activity)** — quand l'Activity est déjà ouverte dans le salon, **Activity** sous une liste, ou **Rejoindre l'Activity**, amène ta fenêtre sur cette liste. Avant, rien ne changeait, et au bout de 30 secondes TTM disait ne pas encore voir l'Activity.
- **[Là où Discord ne propose pas l'Activity](/docs/activity/#when-the-list-doesnt-open)** — le message de TTM t'arrive même quand Discord perd la première réponse : avant, tu ne voyais que l'erreur de Discord sur une interaction échouée.
- **[Deux comptes dans un même navigateur](/docs/activity/#open-a-list-in-the-activity)** — dans l'Activity, chaque compte entre en tant que lui-même. Avec deux comptes Discord du même serveur dans le même navigateur, le second entrait comme le premier et enregistrait en son nom.
- **[Le Wizz dans l'Activity, sur ta propre tâche](/docs/activity-list/#who-can-be-nudged)** — le bouton est gris sur une tâche à toi, même quand tu fais partie des personnes d'un rôle créé par TTM. Avant, il semblait actif et seul le bot refusait.
- **[Le Wizz avec l'état conservé](/docs/channel-tasks/#nudge)** — avec [Conserver l'état après la sélection](/docs/configuration/#keep-the-state-after-a-selection) activé, **Wizz** reste bleu après chaque Wizz : tu peux tout de suite en envoyer un à quelqu'un d'autre.
- **[Un rôle que personne ne peut mentionner](/docs/channel-tasks/#nudge-rules)** — un Wizz à ce rôle ne lance plus l'attente de 30 minutes : dès que le rôle peut être mentionné, tu peux lui en renvoyer un tout de suite.
- **[Une liste ne se vide jamais par erreur](/docs/the-task-list/#bulk-update)** — **Mise à jour groupée** enregistrée sans aucune tâche donne un avertissement, te rend ce que tu avais écrit et déverrouille la liste. Avant, la liste était enregistrée vide : tu recevais une erreur interne, puis chaque coche échouait. Pour supprimer une liste, utilise **Autre → Supprimer**. Dans `/creer-liste` aussi, une liste demande au moins une tâche.
- **[Le second Envoyer enregistre](/docs/the-task-list/#bulk-update)** — quand Discord laisse ouvert le formulaire de **Mise à jour groupée** après **Envoyer**, parce que la première réponse est arrivée en retard, un second **Envoyer** enregistre. Avant, TTM disait que le formulaire était trop ancien.
- **[Les formulaires s'ouvrent à neuf](/docs/list-actions/#clone)** — **Cloner**, la nouvelle date de **Tout rouvrir** et le formulaire du rappel montrent à chaque fois les valeurs de TTM. Discord remettait ce que tu avais tapé dans un formulaire fermé avec **Annuler**.
- **Titres avec une mention** — une liste avec `@everyone`, `@here` ou une mention dans son titre garde son lien dans les notifications, dans l'historique et dans `/config lists`. Avant, la ligne montrait les crochets et l'adresse.
- **[Un nouveau webhook garde son nom](/docs/config-webhook/#creating-a-webhook)** — quand tu crées un webhook avec `/config webhook`, les suggestions proposent le nom que tu as tapé : Entrée ne le remplace plus par un webhook existant.
- **[Le Tutoriel finit par une leçon que tu peux faire](/docs/getting-started/#2-create-your-first-list)** — sans *Gérer les messages*, la dernière leçon t'invite à écrire ta propre liste, au lieu de te demander de supprimer la liste d'entraînement depuis **Autre**, où seuls ceux qui ont la permission voient **Supprimer**.

## 2.10.0 — Toutes tes listes en un coup d'œil

Released 2026-12-14

- **[Liste de listes](/docs/lists-of-lists/)** (Premium) — un seul message rassemble des listes de tâches du serveur, même d'autres salons, seules ou en groupes. Lance `/creer-liste` avec **`type`** sur **Liste de listes**, puis déplace les listes que tu veux de **Listes inutilisées** vers **La liste de listes**. Chaque ligne montre l'avancement de sa liste, du rouge au vert, et sa ↗ t'amène à la liste en un clic. Une liste terminée devient petite et grise, comme une tâche terminée. **Actualiser** redessine le message avec les listes telles qu'elles sont maintenant ; **Modifier** la change, une seule personne à la fois.
- **[Liste de listes dans l'Activity](/docs/activity-lists-of-lists/)** — **Activity**, sous le message, l'ouvre dans l'Activity, où tu l'organises sans rien écrire : tu fais glisser ses lignes à leur place. Là, elle se met à jour toute seule pendant que ses listes changent. **Nouvelle liste**, dans l'accueil du salon, en crée une de zéro, et l'accueil montre les listes de listes dans une partie à elles, au-dessus des listes de tâches.
- **[Listes de listes dans /config lists](/docs/lists-of-lists/#in-config-lists)** — elles viennent en premier, par titre. **Régénérer** republie le message en bas de son salon ; **Supprimer** marche comme pour une liste de tâches.
- **[L'historique dans un salon au choix](/docs/configuration/#history-tracking)** — dans `/config app`, **Suivi de l'historique** a une nouvelle option, **Dans un salon au choix** : les fils de l'historique de toutes les listes vont dans le salon que tu choisis, et les listes des salons vocaux ont enfin le leur. Chaque liste s'y déplace à sa prochaine action, avec un lien vers son fil précédent. Qui voit ce salon voit l'historique de toutes les listes : choisis-en un que seules les bonnes personnes voient.
- **[Serveur Discord dans la nouveauté de l'Activity](/docs/activity/#the-home-of-the-channel)** — la fenêtre de la nouveauté dans l'Activity a **Serveur Discord** en bas à gauche, le même bouton que sous la nouveauté de `/news` : il ouvre notre serveur d'assistance.

## 2.9.0 — D'un message à une tâche

Released 2026-12-09

- **[Ajouter à une liste](/docs/from-a-message/#add-to-a-list)** — fais un clic droit sur un message, ou appuie longuement dessus sur ton téléphone, ouvre **Applications** et choisis **Ajouter à une liste** : le message devient une tâche au bas d'une liste du salon, avec un lien de retour. S'il y a plusieurs listes dans le salon, TTM demande laquelle.
- **[Créer une liste du message](/docs/from-a-message/#new-list-from-message)** — depuis le même menu, le formulaire de création de `/creer-liste` s'ouvre, rempli avec le message : la première ligne devient le titre, les autres des tâches, les éléments en retrait des sous-tâches. Corrige ce qu'il faut, puis enregistre.
- **[Fait et Reporter dans le rappel](/docs/reminders/#done-and-snooze-in-the-direct-message)** — le message privé d'un rappel a **Fait**, qui termine la tâche comme quand tu la coches dans le salon, et **Reporter…**, qui décale le rappel de 15 minutes, 1 heure, 3 heures ou 1 jour. Un rappel répété n'a que **Fait**, qui arrête la série ; un rappel à un rôle ne change pas.
- **[L'Activity s'ouvre plus vite](/docs/activity/#open-a-list-in-the-activity)** — dès la deuxième fois sur le même appareil, l'Activity réutilise pendant 7 jours ta connexion Discord de la fois précédente. La liste apparaît tout de suite, sans attendre le message du salon : sur téléphone, environ une seconde au lieu de cinq. Les noms que TTM ne connaît pas arrivent un instant après.

## 2.8.0 — Un Wizz en un clic

Released 2026-12-01

- **[Wizz](/docs/channel-tasks/#nudge)** — la deuxième rangée commence par **Wizz**, à la place de **Contenu**. Clique dessus jusqu'à ce qu'il devienne bleu, puis choisis une tâche qui a un propriétaire : TTM publie dans le salon un message qui mentionne le propriétaire, avec la tâche. Un Wizz toutes les 30 minutes pour la même personne dans une liste ; le nettoyage des notifications laisse le message en place jusqu'à ce que la tâche soit cochée ou supprimée.
- **[Le Wizz dans l'Activity](/docs/activity-list/#nudge)** — le panneau de la tâche a aussi **Wizz**, actif quand la tâche a un propriétaire autre que toi et n'est pas terminée. Le message part dans le salon de la liste, avec la même attente de 30 minutes.
- **[Contenu quitte le salon](/docs/the-task-list/#bulk-update)** — pour modifier ou supprimer une tâche dans le salon, utilise **Mise à jour groupée** ; dans l'Activity, **Contenu** reste. Sur une liste publiée avant la 2.8.0, l'ancien bouton redessine la nouvelle rangée et t'indique où aller. Le tutoriel et le Guide utilisent aussi **Mise à jour groupée**.
- **[Liens et emojis par leur nom](/docs/writing-a-list/#links-and-emoji-by-name)** — dans **Mise à jour groupée**, dans **Modifier la liste** et dans **Contenu** de l'Activity, un lien se lit `[texte](🔗1)` et un emoji du serveur `:nom:` ; à l'enregistrement, ils redeviennent l'adresse et le code. Une liste avec beaucoup de liens qui n'entrait pas dans le formulaire s'ouvre et s'enregistre maintenant.
- **[Autre en deux sections](/docs/the-task-list/#whats-inside-more)** — **Autre** s'ouvre sur **Infos** : la dernière nouveauté, avec son titre et sa première phrase, puis le **Guide**. Les **Actions** suivent : Déverrouiller, Cloner, Télécharger, Sceller et Supprimer. **News** ouvre la nouveauté dans un nouveau message, et le panneau reste.
- **Des nouveautés que tu ne rates pas** — quand une nouveauté sort, **Autre** sous les listes s'illumine jusqu'à ce que quelqu'un du serveur l'ouvre. Dans le panneau, une ligne dit si tu l'as lue : **News** est bleu et animé jusqu'à ce que tu la lises, gris ensuite. L'accueil de `/help` montre la même nouveauté en bas. Dans l'Activity, la nouveauté a son propre bouton **News** en haut à droite, avec une comète autour jusqu'à ce que tu la lises. Pour garder **Autre** immobile, désactive [Notification des nouveautés](/docs/configuration/#news-notification) dans `/config app`.

### Bugs corrigés

- **[Les dates Discord ne disparaissent plus](/docs/writing-a-list/#links-and-emoji-by-name)** — une date Discord collée dans le texte d'une tâche, par exemple `<t:1765213200:F>`, devient la date écrite avec le fuseau de la personne qui enregistre, au lieu de disparaître. C'est pareil dans un fichier importé avec `/creer-liste`.

## 2.7.0 — T'ajouter aux tags en un clic

Released 2026-11-27

- **[T'ajouter aux tags en un clic](/docs/channel-tasks/#tag)** — dans le salon, clique sur **Tag** jusqu'à ce qu'il soit bleu, puis choisis une tâche sans désigner personne : tu rejoins ses tags, après ceux qu'elle a déjà. Choisis une tâche où tu es déjà et tu en sors : seulement toi, les autres restent. Avant, le menu vide était refusé. Le salon montre ce que tu as fait sans te mentionner. Avec [Conserver l'état après la sélection](/docs/configuration/#keep-the-state-after-a-selection) activé, une tâche choisie avec le menu vide charge ses tags dans le menu, comme avant.
- **[Dans l'Activity, Tag t'ajoute](/docs/activity-list/#tag)** — appuie sur **Tag** sur une tâche où tu n'es pas parmi les tags : ton nom est déjà ajouté après eux, donc **Enregistrer** t'ajoute. Pour taguer quelqu'un d'autre à la place, touche son nom : il prend la place du tien. Si quelqu'un change les tags pendant que tu regardes, **Enregistrer** t'ajoute quand même aux nouveaux.
- **[Demander qui est dispo](/docs/tips/#ask-whos-in)** — écris une question comme une tâche, par exemple *Qui est dispo pour un 1v1 ce soir ?*, et ajoute-toi à ses tags. La personne dispo coche la tâche, et la notification te mentionne.

## 2.6.1 — Le guide dans ta langue

Released 2026-11-26

- **Le guide dans ta langue** — les liens des messages de TTM ouvrent le site dans la langue dans laquelle TTM te parle. En italien, allemand, français, espagnol ou portugais, le guide, ces notes de version et les pages Beta et Premium s'ouvrent dans cette langue, quelle que soit la langue de ton navigateur.
- **[Les anciennes notifications partent aussi](/docs/configuration/#notification-mode)** — quand le mode de notification supprime les notifications, celles de plus de 14 jours partent maintenant aussi. Discord refusait de les supprimer en masse, alors elles restaient dans le salon : TTM les retire maintenant quelques-unes à la fois, à chaque nouvelle notification.
- **[Les anciens fichiers s'importent à nouveau](/docs/commands/#create-list)** — un fichier de **Télécharger** d'une liste créée avant le 4 octobre 2026, avec un titre de plus de 90 caractères, ne bloque plus `/creer-liste` : TTM raccourcit le titre à 90 caractères. Quand un salon du fichier est un post de forum archivé, le message te dit de le rouvrir.
- **[`@nom:` au milieu d'une tâche reste du texte](/docs/writing-a-list/#owners-the-mention-with-a-colon)** — un nom suivi des deux-points ne désigne le propriétaire qu'au début de la tâche. Ailleurs, il reste tel que tu l'as écrit : personne ne devient propriétaire par erreur. Pour mentionner quelqu'un à cet endroit, laisse une espace avant les deux-points : `@Ava :`.

## 2.6.0 — Ton fuseau horaire, partout

Released 2026-11-24

- **[Choisis ton fuseau horaire une seule fois](/docs/my-timezone/)** — **/my timezone**, sur n'importe quel serveur, affiche ton fuseau horaire et d'où il vient. **Choisir** définit le tien, et TTM te le propose sur tous les serveurs, dans le salon et dans l'Activity. **Retirer mon fuseau** te ramène à celui qui est proposé.
- **[Un autre fuseau ne vaut que pour cette date](/docs/my-timezone/)** — le fuseau que tu laisses dans un rappel ne devient plus le tien, et TTM oublie ceux qu'il avait appris ainsi : il ne te propose le tien qu'une fois que tu l'as choisi. Sous le fuseau horaire de **Quand**, une ligne te dit d'où vient le fuseau et comment choisir le tien.
- **[Dans l'Activity aussi](/docs/activity/#your-settings)** — l'engrenage affiche ton fuseau horaire sous **Pour toi, partout**, le même que dans `/my timezone`. Sous le fuseau horaire d'un rappel, la ligne y renvoie.

## 2.5.0 — Des noms à la place des codes

Released 2026-11-23

- **[Personnes, rôles et salons par leur nom](/docs/writing-a-list/#people-roles-and-channels-by-name)** — **Mise à jour groupée** affiche `@Ava`, `@Modérateurs` et `#général` au lieu des codes de Discord, et le formulaire **Contenu** affiche les salons par leur nom. Écris `@` et un nom pour chaque rôle et chaque salon, et pour toute personne déjà dans la liste. Ajoute une nouvelle personne avec **Propriétaire** ou **Tag**, ou écris son code. Un nom que TTM ne connaît pas reste du texte, sauf pour un propriétaire : dans ce cas TTM te le dit et n'enregistre rien.
- **[Le contenu, c'est seulement le texte](/docs/activity-list/#content)** — le formulaire **Contenu** n'affiche plus les tags de la tâche, comme dans l'Activity : ils restent sur la tâche, et **Tag** les modifie. Un tag écrit dans le formulaire est retiré, et TTM te le dit.
- **[Des dates de rappel lisibles](/docs/writing-a-list/#reminders-in-the-text)** — dans le texte d'une liste, la date d'un rappel s'écrit `2026-12-08 18:00`, dans ton fuseau horaire, au lieu d'un code. Change-la et enregistre : le rappel se déplace. Pour garder une heure qu'on t'a donnée dans son fuseau, écris le fuseau après : `2026-12-08 18:00 America/New_York`.
- **[Le guide à un clic](/docs/writing-a-list/#people-roles-and-channels-by-name)** — sous le texte de **Mise à jour groupée** et de `/creer-liste`, une ligne explique comment ajouter une nouvelle personne et renvoie vers le guide. Quand un nom ou une date ne peut pas être enregistré, le message renvoie vers la partie du guide qui l'explique.
- **[Dans l'Activity aussi](/docs/activity-list/#edit-the-list)** — **Modifier la liste** affiche les noms et les dates dans ton fuseau horaire. Sous le texte, **Modifier la liste** et **Nouvelle liste** ont la même ligne, avec le lien vers le guide. Les liens s'ouvrent maintenant, dans le texte d'une tâche et dans les messages : Discord te demande d'abord si tu veux en sortir.
- **[Les codes fonctionnent toujours](/docs/writing-a-list/#the-codes-behind-the-names)** — un code que tu écris ou colles est enregistré tel quel, et le fichier de **Télécharger** garde les codes : les anciens fichiers s'importent donc sans changement.

## 2.4.1 — Webhooks et dates, corrigés

Released 2026-11-21

- **[Webhooks avec des guillemets dans le texte](/docs/config-webhook/#tokens)** — une tâche, une variable ou un nom avec des guillemets, une barre oblique inverse ou un saut de ligne ne casse plus le corps de l'appel : TTM échappe la valeur, et le service reçoit un JSON valide.
- **[Tous les formats `@time` définissent le rappel](/docs/writing-a-list/#reminders-in-the-text)** — les dates aux styles `s` et `S` de Discord, la date courte avec l'heure, comptent maintenant comme la date du rappel. `S` est le premier format du menu `@time` : jusqu'ici TTM ne le voyait pas, donc le rappel était calculé à partir du moment où tu enregistrais, et la date restait dans le texte.

## 2.4.0 — La deuxième rangée te montre le chemin

Released 2026-11-20

- **[Le rouge n'affiche que ce que tu peux retirer](/docs/channel-tasks/#the-second-row)** — avec **Propriétaire**, **Tag**, **Rappel** ou **Webhook** en rouge, le menu des tâches ne liste que les tâches qui ont un propriétaire, des tags, un rappel ou un webhook à retirer. Si aucune n'en a, le menu est désactivé et le dit, par exemple *Aucun propriétaire à retirer*, et tu reçois une note sur ce qu'il faut faire à la place.
- **[L'Activity le dit aussi](/docs/activity-list/#the-panel-of-a-task)** — en mode rouge, le panneau d'une tâche qui n'a rien à retirer le dit en haut, et **Supprimer** reste désactivé.
- **[Contenu et Rappel te disent la suite](/docs/channel-tasks/#the-second-row)** — appuie sur **Contenu** ou **Rappel** et un message que toi seul peux voir dit quelle tâche choisir dans le menu au-dessus des boutons, avec un bouton qui te ramène à la liste. Il s'arrête dès que tu as choisi une tâche de cette façon, sur n'importe quel serveur.

## 2.3.0 — Les nouvelles listes s'annoncent

Released 2026-11-19

- **[Une nouvelle liste s'annonce](/docs/configuration/#when-a-list-is-created)** — créer, importer ou cloner une liste publie une notification en dessous, avec un lien vers la liste. Elle mentionne les propriétaires des tâches, donc Discord les prévient. Avec le suivi de l'historique activé, le fil commence par la liste.
- **[Une explication par liste](/docs/configuration/#tips)** — avec les astuces activées, la première notification d'une nouvelle liste explique une seule fois pourquoi TTM publie des notifications et où les configurer.
- **[`/config app` dans un nouvel ordre](/docs/configuration/)** — les **Astuces** viennent en premier, avec un bouton vert ou gris. **Comportement** réunit les notifications push lisibles, la conservation de l'état après la sélection et la nouvelle option **Mentionner les propriétaires dans les nouvelles listes**, activée par défaut. Les rappels récurrents affichent l'emoji Premium.
- **[Chaque tâche qui change déclenche son webhook](/docs/webhooks/#when-a-webhook-fires)** — coche la dernière sous-tâche et le groupe est terminé lui aussi : maintenant les deux déclenchent leurs webhooks. Coche un groupe et ses sous-tâches déclenchent les leurs. Les appels partent dans l'ordre de la liste, et tout le cochage compte comme un seul clic.
- **[Tout rouvrir déclenche les webhooks de réouverture](/docs/webhooks/#when-a-webhook-fires)** — pour les tâches qu'il rouvre, dans le salon et dans l'Activity.
- **[Un seul avertissement par webhook](/docs/webhooks/#when-a-webhook-fails)** — quand le même webhook est sur plusieurs tâches qui changent ensemble et que l'appel échoue, tu reçois un seul avertissement.
- **[Les rappels partent de ton fuseau horaire](/docs/reminders/#your-time-zone)** — tant que tu n'as pas choisi de fuseau horaire, le formulaire **Quand** propose celui de ta langue Discord : `America/Sao_Paulo` en portugais du Brésil, `Europe/Rome` en italien. Les rappels que tu écris dans le texte d'une liste l'utilisent aussi, dans le salon et dans l'Activity. Une langue parlée dans plusieurs fuseaux, comme l'anglais (US), garde celui du serveur.
- **[Inviter depuis l'Activity](/docs/activity/#join-the-others)** — **Inviter**, en haut à droite de l'accueil et de chaque liste, ouvre la fenêtre de Discord pour inviter des amis ou envoyer l'invitation dans un salon.
- **[Ton statut Discord affiche l'Activity](/docs/activity/#your-status-on-discord)** — tant que tu es dedans, ton profil dit *Planifie les tâches avec l'équipe*, dans ta langue, et rien sur la liste. Discord te le demande d'abord : si tu refuses, l'Activity s'ouvre quand même.

## 2.2.0 — Prendre une tâche

Released 2026-11-18

- **[Prends une tâche toi-même](/docs/channel-tasks/#owner)** — clique sur **Propriétaire** jusqu'à ce qu'il soit bleu, puis choisis une tâche sans désigner personne : elle est à toi, et le salon montre qui l'a prise. Une tâche qui a déjà un propriétaire reste comme elle est : pour le remplacer, choisis-toi d'abord dans le menu. Avec **Conserver l'état après la sélection**, prends une tâche après l'autre sans recliquer sur **Propriétaire**.
- **[Prends une tâche dans l'Activity](/docs/activity-list/#owner)** — sur une tâche sans propriétaire, **Propriétaire** s'ouvre avec ton nom déjà choisi : **Enregistrer** la rend à toi.
- **[Celui qui reçoit une tâche en est informé](/docs/channel-tasks/#owner)** — donne une tâche à quelqu'un d'autre, ou à un rôle, et la notification dans le salon le mentionne, donc Discord le prévient. Quand tu prends une tâche toi-même, personne n'est mentionné.

## 2.1.0 — Les news dans le bot

Released 2026-11-17

- **[`/news`](/docs/commands/#news)** — les dernières nouvelles de Team Tasks Manager, dans ta langue, dans un message que toi seul peux voir. Sous chaque nouveauté, **Serveur Discord** ouvre notre serveur d'assistance et **Notes de version** ouvre cette version sur cette page. Les boutons **Précédente** et **Suivante** vont vers les nouveautés plus anciennes et plus récentes.
- **[Chaque version dans `/news`](/docs/commands/#news)** — à partir de la 1.0.0, chacune avec son jour de sortie : reviens en arrière avec **Précédente**.
- **[Une ligne pour les nouveautés que personne n'a lues](/docs/commands/#news)** — quand il y a une nouveauté que personne sur ton serveur n'a encore ouverte, la dernière ligne des panneaux du bot le dit jusqu'à ce que quelqu'un ouvre `/news` : elle disparaît alors pour tout le monde sur le serveur.

## 2.0.1 — Le mode Activity dans le Tutoriel

Released 2026-11-16

- **[Une leçon sur le mode Activity](/docs/getting-started/#2-create-your-first-list)** — la liste d'entraînement du Tutoriel compte sept leçons : avant la dernière, coche une tâche en mode Activity, plus fluide et libéré des limites des salons textuels.

## 2.0.0 — L'Activity

Released 2026-11-15

- **[L'Activity](/docs/activity/)** — une liste s'ouvre dans une fenêtre à l'intérieur de Discord, sur ordinateur et sur mobile. Plusieurs personnes y travaillent en même temps, et chacun voit chaque changement en direct. Quand la dernière personne part, la liste retourne dans son salon, avec un résumé des changements.
- **[Un nouveau premier bouton](/docs/activity/#open-a-list-in-the-activity)** — **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" /> emmène la liste dans l'Activity, dans les salons textuels et dans le chat des salons vocaux. Il faut la permission Discord *Utiliser les Activités* sur le salon. Une liste déjà présente dans tes salons l'obtient à son prochain changement.
- **[Cloner la liste est dans Autre](/docs/the-task-list/#whats-inside-more)** — au-dessus de **Télécharger**, et là même quand la liste est verrouillée. Le Guide le dit aussi.
- **[Quand une liste est dans l'Activity](/docs/activity/#join-the-others)** — son message dans le salon n'a que **Rejoindre l'Activity**, et la liste ne peut pas y être modifiée.
- **[Lancer](/docs/activity/#the-home-of-the-channel)** — le **Lanceur d'applications** de Discord, ou le bouton des Activités d'un appel vocal, ouvre les listes du salon. Rejoins-en une, emmène-en une autre dans l'Activity, ou crée-en une nouvelle.
- **[`/config lists`](/docs/activity/#what-stays-in-the-channel)** — une liste dans l'Activity est marquée *dans l'Activity*. **Supprimer** la retire pour tout le monde, et **Sceller** la ramène d'abord dans le salon.
- **[L'offre Founder](/premium/#founder)** — pour une durée limitée avant la fin de la bêta, chaque serveur peut débloquer le badge Founder ; les 5 000 premiers Founders à acheter (1 000 depuis le 22 novembre 2026) obtiennent l'offre annuelle à 20 € au lieu de 36 €, hors TVA.
- **Rappels de rôle par message privé** — quand le bot ne peut pas écrire dans le salon de la liste, l'avis qui accompagne le rappel est dans la langue de la personne qui a choisi les membres du rôle.

## 1.5.0 — La récurrence depuis des menus

Released 2026-11-07

- **[Choisis la récurrence dans des menus](/docs/reminders/#the-repetition-fields)** — **Modifier la récurrence** ouvre un formulaire avec trois menus au lieu de deux champs à écrire : **Combien de fois, au total**, **Intervalle** et **Unité** (minutes, heures ou jours). Pas d'intervalle à écrire et pas de format à rater : pour quatre rappels, tu choisis 4.
- **[Le badge compte chaque rappel](/docs/reminders/#reading-a-reminder-on-the-task)** — sur la ligne de la tâche, `↻1d ×4` veut maintenant dire quatre rappels, un par jour, le premier compris. Avant, `×` comptait les répétitions après le premier. Une liste écrite avant cette version affiche l'ancien nombre jusqu'à ce que quelqu'un la modifie.
- **[Jusqu'à 50 fois au total](/docs/known-limits/#reminders)** — en Premium, un rappel arrive au plus 50 fois, le premier compris, et un rappel qui en avait déjà plus les garde. Dans **Mise à jour groupée**, le triplet compte toujours les répétitions après le premier : 49 au maximum.

## 1.4.0 — Tutoriel, listes dans les salons vocaux

Released 2026-11-05

- **[Un tutoriel pour ta première liste](/docs/getting-started/#2-create-your-first-list)** — l'explication affichée par `/creer-liste` a un bouton **Tutoriel** à côté de **Crée ta liste**. Il transforme l'explication en une liste d'entraînement de six leçons, dans ta langue, et t'envoie le Guide, le même que dans **Autre** → **Guide**, dans un message que toi seul peux voir. La liste d'entraînement est une liste normale : supprime-la depuis **Autre** quand tu as fini. Le bouton apparaît avec les astuces activées, et la carte de bienvenue et `/help` y renvoient.
- **[Les emoji des boutons ont des noms courts](/docs/writing-a-list/#button-emoji)** — dans **Mise à jour groupée**, dans le formulaire du texte d'une tâche et dans le fichier de Télécharger, l'emoji d'un bouton de la liste, comme ceux des leçons du Tutoriel, s'affiche sous la forme `:owner:`, `:reminder:`, `:content:` et `:more:` au lieu d'un long code. Écris un de ces noms dans une tâche et la liste affiche l'emoji.
- **[Des listes dans les salons vocaux](/docs/known-limits/#voice-channels)** — `/creer-liste` fonctionne dans le chat d'un salon vocal, et **Cloner la liste** propose aussi les salons vocaux. Une liste là-bas fait tout ce qu'elle fait dans un salon textuel, sauf l'historique, parce que Discord n'autorise pas les fils dans les salons vocaux : celui qui en crée une reçoit un court message qui l'explique. Dans un salon vocal, TTM a besoin de *Se connecter* à la place des deux permissions de l'historique.

## 1.3.0 — De l'espace autour des groupes

Released 2026-11-03

- **Espace autour des groupes** — une nouvelle option de `/config app` : désactive-la et tes listes perdent les lignes vides au-dessus et en dessous des tâches qui ont des sous-tâches, pour une liste plus compacte. Activée par défaut : voir [Espace autour des groupes](/docs/configuration/#space-around-groups).
- **[L'apparence des listes est un seul menu déroulant](/docs/configuration/#list-appearance)** — **Astuces**, **Tâches terminées estompées** et **Espace autour des groupes** sont maintenant des options du même menu déroulant de `/config app` : coche celles que tu veux activer.
- **[Le Guide dit comment cocher une tâche](/docs/the-task-list/#the-check-selector)** — sa première page et la page des boutons de tâche le disent maintenant en gras : pour cocher ou décocher une tâche, tous les boutons de la deuxième rangée doivent être éteints.
- **[Une liste verrouillée dit qui la modifie](/docs/the-task-list/#when-two-people-edit-the-same-list)** — pendant que quelqu'un modifie la liste, sa dernière ligne dit qui, et comment la déverrouiller si elle reste verrouillée : **Autre → Déverrouiller la liste**. Elle prend la place de la ligne d'astuces et s'affiche même avec les astuces masquées.

## 1.2.1 — Cocher une tâche

Released 2026-11-01

- **[Le menu des tâches dit *Cocher une tâche](/docs/channel-tasks/#the-second-row)*** — quand tous les boutons de tâche sont gris, le menu au-dessus des boutons dit à quoi il sert, au lieu d'afficher le titre de la liste.
- **[Les formulaires qui verrouillent la liste disent comment la déverrouiller](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — **Mise à jour groupée** et le formulaire du texte d'une tâche se terminent par une ligne : les fermer avec **Annuler** ou la ✕ laisse la liste verrouillée, et **Autre → Déverrouiller la liste** la déverrouille.

## 1.2.0 — Astuces, barre de progression, liste terminée

Released 2026-11-01

- **[Le menu des tâches te dit la suite](/docs/channel-tasks/#the-second-row)** — tant qu'un bouton de tâche est bleu ou rouge, le menu au-dessus des boutons affiche l'action, comme *Modifier la tâche* ou *Supprimer la tâche* : choisis la tâche là. Avec tous les boutons gris, il affiche de nouveau le titre de la liste.
- **Des astuces sous chaque liste** — une petite dernière ligne renvoie vers **Guide**, dans **Autre**, et vers ce site. Le réglage de la légende de `/config app` s'appelle maintenant **Astuces**, et désactive à la fois la ligne et l'explication affichée par `/creer-liste` : voir [Astuces](/docs/configuration/#tips).
- **Une barre de progression** — une fine barre verte en bas de chaque liste, par paliers de 5 %. Elle n'est pleine que quand toutes les cases sont cochées, et une liste scellée la garde : voir [Sous la liste](/docs/the-task-list/#under-the-list).
- **Liste terminée** — le cochage qui termine une liste le dit dans sa notification et dans le fil de l'historique : voir [Mode de notification](/docs/configuration/#notification-mode).
- **Le Guide** dit quoi faire après avoir appuyé sur un bouton de tâche : choisir la tâche dans le menu.
- **Autre** commence par **Guide** et **Télécharger**, puis **Sceller la liste** et **Supprimer la liste**. Sur une liste verrouillée, **Déverrouiller la liste** reste en haut : voir [Ce qu'il y a dans Autre](/docs/the-task-list/#whats-inside-more).

## 1.1.0 — Carte d'invitation, message de bienvenue, astuces dans le statut

Released 2026-10-26

- **`/invite`** — une carte publique avec le logo, ce que fait le bot et comment commencer (la même présentation que sa page de l'App Directory) et trois boutons : l'ajouter à un autre serveur (la page d'autorisation de Discord, directement depuis le bot), le guide, le serveur d'assistance. Même nom dans toutes les langues : voir [Commandes](/docs/commands/).
- **Une carte de bienvenue à la première arrivée** — une seule fois dans la vie d'un serveur, dans son salon système : ce que fait le bot, trois étapes pour commencer avec `/creer-liste` et `/config app`, quelles permissions il demande et pourquoi : voir [Concepts de base](/docs/core-concepts/#the-permissions-ttm-asks-for). Jamais en message privé. Rien n'est envoyé si le serveur n'a pas de salon système, s'il y masque les messages d'arrivée, ou si le bot ne peut pas y écrire.
- **`/help` dit qui voit les commandes de configuration** — la page Configuration dit maintenant que Discord ne montre les trois sous-commandes `/config` qu'à ceux qui ont *Gérer le serveur*, et où un administrateur peut changer cela.
- **`/config app` te dit quand le fuseau horaire est encore celui par défaut** — une ligne sous le fuseau actuel, jusqu'à ce que tu choisisses celui de ton équipe.
- **Des astuces dans le statut du bot** — la ligne sous le nom du bot change toutes les dix minutes.
- **Le panneau Autre** se termine par le pied de page, comme toutes les autres pages.

## 1.0.1 — Traductions relues

Released 2026-10-24

- **Espagnol, portugais, français et allemand, relus en entier** — un mot pour chaque fonctionnalité, un ton unique partout, et les noms des permissions tels que Discord les affiche. L'espagnol d'Amérique latine dit maintenant *tú*, pas *vos*.
- **Options de `/config webhook` avec des accents** dans les langues qui en ont, comme *acción*, *événement* ou *löschen* : voir [/config webhook](/docs/config-webhook/).

## 1.0.0 — Première version publique

Released 2026-10-23

La première version de Team Tasks Manager par **bitsplitters**. Ce qu'elle apporte :

### Listes

- **Des listes de tâches partagées** — tu écris une liste en texte simple, avec des tâches, des sous-tâches et des groupes de tâches : voir [Pour commencer](/docs/getting-started/#2-create-your-first-list).
- **[Le panneau de boutons](/docs/the-task-list/)** — une rangée agit sur toute la liste, une rangée de boutons à trois états sur une seule tâche.
- **Nettoyer la liste** retire les tâches terminées, après une confirmation qui te dit combien elles sont et ce qui part avec elles : voir [Nettoyer la liste](/docs/the-task-list/#clean-list).
- **Tout rouvrir** remet toutes les tâches terminées à faire, et peut déplacer les rappels à une nouvelle date : voir [Tout rouvrir](/docs/the-task-list/#reopen-all).
- **Sceller la liste** garde une liste terminée dans le salon comme compte rendu, sans boutons, et **Supprimer la liste** la retire définitivement : voir [Ce qu'il y a dans Autre](/docs/the-task-list/#whats-inside-more).
- **Déverrouiller la liste** — une liste restée verrouillée, parce que quelqu'un a fermé un formulaire avec la ✕, se déverrouille depuis **Autre** : voir [Quand deux personnes modifient la même liste](/docs/the-task-list/#when-two-people-edit-the-same-list).
- **Propriétaires** — le propriétaire d'une tâche peut être une personne, un rôle, ou plusieurs personnes qui partagent un rôle que TTM crée (Premium) : voir [Propriétaires et tags](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).
- **[Seul le propriétaire coche une tâche](/docs/core-concepts/#who-can-tick-a-task)** — ou un membre du rôle propriétaire, ou celui qui a *Gérer les messages* sur le salon.
- **[Toutes les erreurs d'une mise à jour groupée d'un coup](/docs/writing-a-list/#when-the-text-cant-be-saved)** — quand une mise à jour groupée ne peut pas être enregistrée, un seul message liste tous les problèmes.
- **`/config lists`** affiche toutes les listes du serveur, et en régénère, en scelle ou en supprime plusieurs à la fois : voir [/config lists](/docs/config-lists/).

### Téléchargement et import

- **Télécharger** t'envoie la liste sous forme de fichier `.txt`, dans un message que toi seul peux voir : voir [Ce qu'il y a dans Autre](/docs/the-task-list/#whats-inside-more).
- **Importer une liste depuis un fichier** — l'option `file` de `/creer-liste` reconstruit une liste à partir de ce fichier, même sur un autre serveur : voir [`/creer-liste`](/docs/commands/#create-list).

### Rappels

- **Les rappels** arrivent au propriétaire de la tâche à la bonne minute. Une personne reçoit un message privé, un rôle une mention dans le salon de la liste : voir [Rappels](/docs/reminders/).
- **Les rappels récurrents** (Premium) ajoutent un intervalle et des répétitions, et un serveur les active dans `/config app` : voir [Rappels répétés](/docs/reminders/#repeating-reminders).
- **Enregistrer seulement ce qui a changé** — sur la carte récapitulative d'un rappel existant, **Enregistrer** s'active dès que tu changes quelque chose. Un rappel enregistré sans changement n'envoie aucune notification : voir [Modifier ou retirer](/docs/channel-tasks/#editing-or-removing).
- **Les rappels restent jusqu'à ce que tu les retires** — TTM ne retire jamais un rappel de lui-même. Un rappel dont toutes les alertes sont passées reste sur sa tâche. Un rappel sans propriétaire ou sans date, ou qui ne peut pas être lu, bloque l'enregistrement, et le message nomme la tâche à corriger : voir [Lire un rappel sur la tâche](/docs/reminders/#reading-a-reminder-on-the-task). Retirer le propriétaire d'une tâche dont le rappel n'a pas encore été envoyé demande une confirmation, parce que le rappel part avec lui.

### Offres, configuration et webhooks

- **L'offre Free et Premium** — après la bêta, l'offre Free a des limites et Premium les lève : voir [Ce que Premium débloque](/docs/premium/). Ce que tu construis pendant la bêta : voir [Comment fonctionne la bêta](/docs/beta/).
- **Configuration** — `/config app` règle les notifications, l'historique, les rappels, le fuseau horaire et les permissions du serveur : voir [/config app](/docs/configuration/).
- **Les webhooks** (Premium) envoient une requête HTTP que tu définis quand une tâche est terminée ou rouverte. Ils acceptent des jetons `{{ }}`, et seulement des adresses `https` publiques : voir [/config webhook](/docs/config-webhook/).
- **Prévenu là où ça compte** — quand TTM ne peut pas publier dans le salon d'une liste, il le dit en privé à la personne qui a agi. Un webhook en échec reçoit aussi un avertissement : voir [Le bot dit qu'une permission manque](/docs/troubleshooting/#the-bot-says-a-permission-is-missing) et [Quand un webhook échoue](/docs/webhooks/#when-a-webhook-fails).
- **Interface localisée** — les textes du bot et certains noms de commandes apparaissent dans ta langue : voir [Noms des commandes dans ta langue](/docs/commands/#command-names-in-your-language). Ce site fonctionne avec la traduction de ton navigateur.

---

<div class="callout"><div class="callout-t">Bientôt</div>Une vue des tâches réservée au propriétaire et un tableau de bord de progression arrivent. Cette page suivra chaque étape.</div>
