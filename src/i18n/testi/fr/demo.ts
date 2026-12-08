// Les textes de la démo de la home et des vidéos en français : les mêmes clés que src/i18n/testi/en/demo.ts. Ceux du
// bot sont dans src/components/home/demo/testi/.
export const fonte = '076360bfccf0';

export const testi = {
  // Ce que font les boutons, dans les infobulles : la première ligne du salon
  'tooltip.activity': 'Ouvre la liste dans une fenêtre à l’intérieur de Discord pour y travailler ensemble.',
  'tooltip.bulk': 'Modifie le titre et toutes les tâches d’un coup.',
  'tooltip.clean': 'Fait disparaître les tâches terminées.',
  'tooltip.reopen': 'Remet à faire toutes les tâches terminées.',
  'tooltip.more': 'La dernière nouveauté et le guide de chaque bouton, puis cloner, télécharger, sceller ou supprimer la liste.',
  // La deuxième ligne et le panneau de l'Activity
  'tooltip.nudge': 'Rappelle sa tâche à son propriétaire : un message dans le salon le mentionne, la liste ne change pas.',
  'tooltip.content': 'Modifier ou supprimer une tâche.',
  'tooltip.owner': 'Donne un propriétaire à une tâche : une personne, un rôle, ou plusieurs personnes.',
  'tooltip.tag': 'Choisis qui est prévenu quand la tâche est terminée.',
  'tooltip.reminder': 'Définis quand le propriétaire reçoit un rappel.',
  'tooltip.webhook': 'Préviens tes autres systèmes quand la tâche est cochée ou rouverte.',
  'tooltip.colori': 'Le bleu modifie, le rouge supprime.',
  // L'Activity
  'tooltip.guide': 'Ce que fait chaque bouton.',
  'tooltip.exit': 'Quitte l’Activity. La dernière personne à partir renvoie la liste dans le salon, avec un résumé.',
  'tooltip.home': 'Voir les autres listes de ce salon.',
  'tooltip.invite': 'Fais entrer quelqu\'un dans l\'Activity : Discord ouvre sa fenêtre pour choisir qui.',
  'tooltip.people.nome': 'Personnes ici',
  'tooltip.people': 'Qui travaille sur la liste en ce moment.',
  'tooltip.settings': 'Ton thème et la taille du texte, rien que pour toi.',
  'tooltip.news': 'La dernière nouveauté de TTM. La comète tourne jusqu\'à ce que tu la lises.',

  // Le client Discord dans cette langue
  'discord.annulla': 'Annuler',
  'discord.invia': 'Envoyer',
  'discord.chiudi': 'Fermer',
  'discord.obbligatorio': 'Ce champ est obligatoire.',
  'discord.almeno': 'Doit contenir au moins {n} caractères.',
  'discord.togli': 'Retirer {nome}',
  'discord.nessuno': 'Aucun résultat trouvé',
  'discord.soloTu': 'Toi seul peux voir ça',
  'discord.dismiss': 'Ignorer le message',
  'discord.scrivi': 'Envoyer un message dans #{nome}',
  'discord.app': 'Applications',
  // From a message: il messaggio di Mia che diventa un task
  'messaggio.aggiungi': "N'oubliez pas de commander les pizzas pour la finale",

  'avviso': 'À titre d’illustration uniquement : cette démo ne reproduit pas entièrement le fonctionnement de TTM.',

  // La voce News del pannello More: il titolo e la prima frase di una news d'esempio, sul Trillo (2.8.0)
  'news.titolo': '2.8.0 — Un Wizz en un clic',
  'news.frase': '🤔 Une tâche attendait quelqu\'un, et pour le lui rappeler il fallait écrire dans le chat et montrer la liste…',
  'news.corpo': '> 🤔 **Une tâche attendait quelqu\'un, et pour le lui rappeler il fallait écrire dans le chat et montrer la liste.**\n\nDésormais, un clic suffit.\n\n### 📳 Wizz\nDans le salon, appuie sur **Wizz** sous une liste jusqu\'à ce qu\'il soit bleu, puis choisis une tâche qui a un propriétaire. Dans l\'Activity, appuie sur **Wizz** dans le panneau d\'une tâche qui a un propriétaire. TTM mentionne le propriétaire dans le salon, avec la tâche.\nUn Wizz toutes les 30 minutes pour la même personne dans une liste, et le nettoyage des notifications le laisse en place jusqu\'à ce que la tâche soit faite.\n👉 **Envoie-en un maintenant :** donne un propriétaire à une tâche et appuie sur **Wizz**.\n\n### ✏️ Contenu\n**Dans le salon**, il laisse sa place au **Wizz** : depuis que **Mise à jour groupée** montre les noms, les dates, les liens et les emojis sous une forme lisible, modifier une tâche à la fois depuis le salon était devenu presque redondant. Nous avons préféré donner sa place au **Wizz**, qui selon nous comble un manque : pour modifier ou supprimer une tâche dans le salon, utilise **Mise à jour groupée**.\n**Dans l\'Activity**, il reste : le panneau de la tâche a **Contenu** à côté de **Wizz**.\n\n### 🔗 Des formes plus courtes\nDans **Mise à jour groupée**, les liens se lisent `[texte](🔗1)` et les emojis du serveur `:nom:` ; ils reviennent entiers à l\'enregistrement.\n\n### 📰 Les news\n**Autre** s\'ouvre sur **Infos** : la dernière nouveauté avec son bouton **News**, puis le **Guide** ; les **Actions** suivent. L\'accueil de `/help` montre aussi la nouveauté.\nQuand une nouveauté sort, **Autre** sous les listes s\'illumine jusqu\'à ce que quelqu\'un l\'ouvre, et **News** reste animé jusqu\'à ce que tu la lises. Dans l\'Activity, la nouveauté a son propre bouton **News** en haut à droite, qui s\'illumine jusqu\'à ce que tu la lises.\nTu préfères un **Autre** immobile ? Désactive **Notification des nouveautés** dans `/config app`.\n\n-# **Autre** ou **News** s\'est illuminé pour t\'amener ici ? C\'est le nouveau signal : c\'est la première nouveauté qui l\'utilise.',
  // L'Activity, il Trillo partito dal pannello del task
  'nudgeSent': 'Wizz envoyé',

  // La liste de la démo et des vidéos, avec les noms du serveur
  'lista.titolo': 'Roster et scrims — semaine 12',
  'lista.task.1': 'Confirmer le roster à cinq pour les scrims de samedi',
  'lista.task.2': 'Caler les scrims contre Nova Collective',
  'lista.task.2.1': 'Couper les trois teamfights pour la review',
  'lista.task.3': 'Review du VOD : rotations mid, game 3',
  'lista.task.4': 'Publier le visuel du jour de match',
  'lista.webhook.risultati': 'Résultats des scrims',
  'lista.webhook.staff': 'Alertes staff',
  'lista.ruolo': 'Coachs',
};
