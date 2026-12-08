// Os textos da demo da home em português do Brasil: as chaves de src/i18n/testi/en/demo.ts. `fonte` é a impressão
// digital do inglês traduzido (npm run traduzioni -- --firma).
export const fonte = '076360bfccf0';

export const testi = {
  // O que os botões fazem, nos tooltips: a primeira linha do canal
  'tooltip.activity': 'Abre a lista em uma janela dentro do Discord para vocês trabalharem nela juntos.',
  'tooltip.bulk': 'Edita o título e todas as tarefas de uma vez.',
  'tooltip.clean': 'Tira da lista as tarefas concluídas.',
  'tooltip.reopen': 'Devolve todas as tarefas concluídas para pendentes.',
  'tooltip.more': 'A última novidade e o guia de todos os botões; depois clonar, baixar, selar ou excluir a lista.',
  // A segunda linha e o painel da Activity
  'tooltip.nudge': 'Lembre a tarefa ao proprietário dela: uma mensagem no canal o menciona e a lista não muda.',
  'tooltip.content': 'Edita ou exclui uma tarefa.',
  'tooltip.owner': 'Dá um proprietário a uma tarefa: uma pessoa, um cargo ou várias pessoas.',
  'tooltip.tag': 'Escolhe quem fica sabendo quando a tarefa é concluída.',
  'tooltip.reminder': 'Define quando o proprietário é lembrado.',
  'tooltip.webhook': 'Avisa os seus outros sistemas quando a tarefa é marcada ou reaberta.',
  'tooltip.colori': 'Azul edita, vermelho exclui.',
  // A Activity
  'tooltip.guide': 'O que cada botão faz.',
  'tooltip.exit': 'Sai da Activity. Quem sai por último devolve a lista ao canal, com um resumo.',
  'tooltip.home': 'Veja as outras listas deste canal.',
  'tooltip.invite': 'Traga alguém para a Activity: o Discord abre a janela dele para escolher quem.',
  'tooltip.people.nome': 'Pessoas aqui',
  'tooltip.people': 'Quem está trabalhando na lista agora.',
  'tooltip.settings': 'Seu tema e o tamanho do texto, só para você.',
  'tooltip.news': 'A última novidade do TTM. O cometa gira até você ler.',

  // O cliente do Discord neste idioma
  'discord.annulla': 'Cancelar',
  'discord.invia': 'Enviar',
  'discord.chiudi': 'Fechar',
  'discord.obbligatorio': 'Este campo é obrigatório.',
  'discord.almeno': 'Precisa ter pelo menos {n} caracteres.',
  'discord.togli': 'Remover {nome}',
  'discord.nessuno': 'Nenhum resultado encontrado',
  'discord.soloTu': 'Somente você pode ver isso',
  'discord.dismiss': 'Dispensar mensagem',
  'discord.scrivi': 'Conversar em #{nome}',
  'discord.app': 'Apps',
  // From a message: il messaggio di Mia che diventa un task
  'messaggio.aggiungi': 'Não esqueçam de pedir pizza para a final',

  'avviso': 'Apenas ilustrativo: esta demo não reproduz por completo o funcionamento do TTM.',

  // La voce News del pannello More: il titolo e la prima frase di una news d'esempio, sul Trillo (2.8.0)
  'news.titolo': '2.8.0 — Chame a atenção com um clique',
  'news.frase': '🤔 Uma tarefa esperava alguém, e para lembrar a pessoa você tinha que escrever no chat e apontar a lista…',
  'news.corpo': '> 🤔 **Uma tarefa esperava alguém, e para lembrar a pessoa você tinha que escrever no chat e apontar a lista.**\n\nAgora basta um clique.\n\n### 📳 Chamar a atenção\nNo canal, aperte **Chamar a atenção** sob uma lista até ficar azul e escolha uma tarefa com proprietário. Na Activity, aperte **Chamar a atenção** no painel de uma tarefa com proprietário. O TTM menciona o proprietário no canal, com a tarefa.\nUma chamada a cada 30 minutos para a mesma pessoa em uma lista, e a limpeza das notificações a deixa lá até a tarefa ser feita.\n👉 **Mande uma agora:** dê um proprietário a uma tarefa e aperte **Chamar a atenção**.\n\n### ✏️ Conteúdo\n**No canal** ele dá lugar ao **Chamar a atenção**: desde que a **Atualização em bloco** mostra nomes, datas, links e emojis de forma legível, mudar uma tarefa por vez pelo canal tinha virado quase redundante. Preferimos dar o lugar dele ao **Chamar a atenção**, que achamos que preenche uma lacuna: para mudar ou excluir uma tarefa no canal, use **Atualização em bloco**.\n**Na Activity** ele continua: o painel da tarefa tem **Conteúdo** ao lado de **Chamar a atenção**.\n\n### 🔗 Formas mais curtas\nNa **Atualização em bloco**, os links aparecem como `[texto](🔗1)` e os emojis do servidor como `:nome:`; voltam inteiros quando você salva.\n\n### 📰 As novidades\n**Mais** abre com **Info**: a última novidade com o botão **News**, depois o **Guia**; em seguida vêm as **Ações**. A página inicial do `/help` também mostra a novidade.\nQuando sai uma novidade, **Mais** sob as listas se acende até alguém abri-la, e **News** fica animado até você ler. Na Activity a novidade tem o próprio botão **News** no canto superior direito, que se acende até você ler.\nPrefere **Mais** parado? Desligue **Aviso de novidades** em `/config app`.\n\n-# **Mais** ou **News** se acendeu para trazer você aqui? É o sinal novo: esta é a primeira novidade que o usa.',
  // L'Activity, il Trillo partito dal pannello del task
  'nudgeSent': 'Chamada de atenção enviada',

  // A lista da demo e dos vídeos, com os nomes do servidor
  'lista.titolo': 'Elenco e treinos — semana 12',
  'lista.task.1': 'Confirmar o elenco de cinco para o treino de sábado',
  'lista.task.2': 'Marcar o treino contra a Nova Collective',
  'lista.task.2.1': 'Recortar as três lutas para a revisão',
  'lista.task.3': 'Revisão do VOD: rotações do meio, jogo 3',
  'lista.task.4': 'Publicar a arte do dia da partida',
  'lista.webhook.risultati': 'Resultados dos treinos',
  'lista.webhook.staff': 'Alertas da equipe técnica',
  'lista.ruolo': 'Treinadores',
};
