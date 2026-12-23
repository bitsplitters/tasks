---
title: "Leve suas metas de Ano Novo para além de janeiro"
seoTitle: "Bot de Discord para metas e resoluções de Ano Novo"
name: "Metas de Ano Novo"
description: "Quatro amigos escrevem as metas de 2027 em uma lista só no servidor deles: cada um pega as suas, todo domingo do ano um check-in avisa o grupo e uma meta alcançada se publica sozinha em #conquistas."
highlights: "Uma lista importada de um arquivo, metas pegas e passadas, uma tag para entrar em uma meta, uma meta adicionada a partir de uma mensagem, lembretes todo dia e todo domingo, um webhook para as conquistas."
result: "Quatro amigos conferem as suas metas todo domingo do ano."
intro: |
  A Mia, o Noah, a Priya e o Theo são amigos desde a escola, e o **Night Owls** (as corujas da madrugada) é o servidor deles: é lá que jogam quase toda noite. Todo mês de janeiro eles juram que este é o ano, e em fevereiro ninguém lembra o que jurou. Desta vez a Mia coloca as metas onde eles já conversam, com um aviso todo domingo à noite. Ela começa pela lista desta página, que você também pode <a href="/templates/nossas-metas-para-2027.txt" download>baixar</a> e importar. Esta é a semana de segunda, 28 de dezembro de 2026, a domingo, 3 de janeiro de 2027.
order: 7
weekOf: 2026-12-28
team:
  guild: Night Owls
  zone: America/Los_Angeles
  people:
    - { id: "11879044175621001", name: Mia, username: mia.owl, color: "#eb459e", about: "Criou o servidor. Traz a lista." }
    - { id: "11879044175621002", name: Noah, username: noah.plays, color: "#3ba55c", about: "Acha as passagens mais baratas. Quer aprender violão." }
    - { id: "11879044175621003", name: Priya, username: priya.moves, color: "#f0b232", about: "Quer se mexer mais este ano." }
    - { id: "11879044175621004", name: Theo, username: theo.builds, color: "#5865f2", about: "Tem uma estante pela metade desde março." }
  roles:
    - { id: "11879044175622001", name: Owls, about: "Os quatro.", members: ["11879044175621001", "11879044175621002", "11879044175621003", "11879044175621004"] }
  channels:
    - { id: "11879044175623001", name: metas, about: "Onde a lista fica, e onde eles conversam sobre ela." }
    - { id: "11879044175623002", name: conquistas, about: "Onde uma meta alcançada se publica sozinha." }
list:
  title: Nossas metas para 2027
  channel: "11879044175623001"
  at: 2027-01-01T12:00
  spaced: true
  look: |
    Cada área é um grupo, com uma linha em branco em volta; o check-in fecha o modelo, e a meta do Theo, adicionada a partir da mensagem dele, vem depois. “Cancelar as assinaturas que ninguém usa” está concluída e esmaecida, com **Conquistas** na linha de cima: o webhook que a publicou em #conquistas. O violão e o check-in mostram os lembretes e a frequência com que voltam: todo dia, 30 vezes; a cada 7 dias, 50 vezes. “Ler um livro por mês” é da Mia e termina com os dois amigos que se juntaram a ela.
  text: |
    - [] Saúde
     - [] <@11879044175621003>: Fazer exercício 30 minutos, três vezes por semana
     - [] Mais água, menos refrigerante
     - [] <@11879044175621004>: Dormir antes da meia-noite durante a semana
    - [] Aprender
     - [] <@11879044175621001>: Ler um livro por mês <@11879044175621004> <@11879044175621003>
     - [] <t:1798858800> [0m,1d,29] <@11879044175621002>: Violão, 20 minutos por dia
    - [] Dinheiro
     - [] Guardar um pouco todo mês
     - [X] {{wb=Conquistas}} <@11879044175621002>: Cancelar as assinaturas que ninguém usa
    - [] Juntos
     - [] Uma noite de jogos todo mês
     - [] <@11879044175621002>: Planejar uma viagem com o grupo
     - [] Encontrar todo mundo pessoalmente pelo menos uma vez
    - [] <t:1799035200> [0m,7d,49] <@&11879044175622001>: Check-in de domingo: o que avançou nesta semana?
    - [] {{wb=Conquistas}} <@11879044175621004>: Terminar a estante que comecei em março. Dessa vez, sem desculpas. ([link](https://discord.com/channels/1187904417562000000/11879044175623001/1187904417562399001))
webhooks:
  - name: Conquistas
    service: discord
    trigger: completion
    method: POST
    url: https://discord.com/api/webhooks/<id>/<token>
    headers: "Content-Type: application/json"
    body: |
      {"content": "🎉 **Meta alcançada!**\n{{task}}", "allowed_mentions": {"parse": []}}
    postsAs: { name: Conquistas, channel: "11879044175623002", color: "#f0b232" }
    setup: |
      A Mia abre as configurações de #conquistas e vai em *Integrações → Webhooks → Novo webhook*. Ela o chama de Conquistas e clica em **Copiar URL do webhook**: é a URL acima. A URL é uma senha do canal: quem a tem pode publicar lá, então ela a cola só em `/config webhook`.

      `{{task}}` é a meta com o proprietário na frente, então a mensagem diz de quem é a conquista. `allowed_mentions` com um `parse` vazio quer dizer que a mensagem não avisa ninguém: o nome aparece, e os celulares ficam quietos. O evento é só a conclusão: desmarcar uma meta por engano não publica nada.
settings:
  - setting: Espaço entre grupos
    choice: Ativado
    why: "Cada área é um grupo: uma linha em branco mostra onde Saúde termina e Aprender começa."
  - setting: Tarefas e listas concluídas atenuadas
    choice: Ativado
    why: "Uma meta alcançada esmaece, e o que ainda está aberto se destaca. Em uma lista que dura um ano, é isso que eles mais olham."
  - setting: Lembretes recorrentes
    choice: Recorrentes ativados
    why: "O check-in volta todo domingo, o violão toda noite. Com a configuração desativada, cada lembrete dispara uma vez só."
    premium: true
  - setting: Rastreamento do histórico
    choice: Ao lado de cada lista
    why: "O tópico da lista guarda uma linha para cada meta pega, mudada ou alcançada, com quem fez e quando. Em dezembro, é o diário do ano deles."
week:
  - at: 2026-12-28T21:00
    text: "A Mia baixa a lista desta página e usa `/criar-lista` em #metas, com o arquivo na opção **arquivo**. O TTM cria “Nossas metas para 2027”: quatro áreas com as metas e um check-in de domingo, ainda sem proprietários. Depois ela cria o webhook **Conquistas** para #conquistas com `/config webhook` e escreve embaixo da lista: “Peguem as suas e acrescentem as que quiserem.”"
  - at: 2026-12-28T21:20
    text: "A Priya **pega** “Fazer exercício 30 minutos, três vezes por semana”: clica em **Proprietário** até ficar azul e depois escolhe a meta sem escolher ninguém. O canal diz que ela a pegou e não menciona ninguém: ela já sabe."
    card: { kind: notice, type: claimed, by: "11879044175621003", task: "1.1" }
  - at: 2026-12-29T22:30
    text: "O Theo escreve a própria meta em #metas: “Terminar a estante que comecei em março. Dessa vez, sem desculpas.” Ele abre **Apps** na mensagem e escolhe **Adicionar a uma lista** <img class=\"inline-ic\" src=\"/icons/task.png\" alt=\"\" />: a mensagem vira a última tarefa da lista, com um link de volta para ela. Ele a pega com **Proprietário** e a vincula a Conquistas com **Webhook** <img class=\"inline-ic\" src=\"/icons/api.png\" alt=\"\" />."
  - at: 2026-12-29T22:45
    text: "A Mia pega “Ler um livro por mês”: ela vai escolher os livros. O Theo e a Priya querem entrar e **se marcam**: **Tag** em azul, depois a meta, sem escolher ninguém. Cada clique acrescenta só quem clica. A meta continua sendo da Mia: as tags dizem quem participa, não quem marca."
  - at: 2026-12-30T20:00
    text: "O Noah sempre acha as passagens mais baratas, então a Mia **passa** para ele “Planejar uma viagem com o grupo”: ela o escolhe no menu em **Proprietário** e depois escolhe a meta. A notificação o menciona, então o Discord o avisa."
    card: { kind: notice, type: assigned, by: "11879044175621001", task: "4.2" }
  - at: 2026-12-31T23:20
    text: "Réveillon, em uma chamada de voz. A Mia abre a lista com **Activity** <img class=\"inline-ic\" src=\"/icons/activity.png\" alt=\"\" />, e os outros entram com **Entrar na Activity**. O Noah pega “Cancelar as assinaturas que ninguém usa” e a vincula a Conquistas. Com **Conteúdo** ele transforma “Aprender algo novo, 20 minutos por dia” em “Violão, 20 minutos por dia” e dá a ela um **Lembrete** toda noite às 19h a partir de 1º de janeiro, 30 vezes: ao salvá-lo, ele passa a ser o proprietário. O Theo pega “Dormir antes da meia-noite durante a semana”. Em um servidor chamado Night Owls, ninguém acredita nele."
  - at: 2026-12-31T23:45
    text: "A Mia passa o check-in para @Owls, com um lembrete aos domingos às 20h, a cada 7 dias, 50 vezes: o último vem em 12 de dezembro. À meia-noite eles saem da Activity. A lista volta para #metas com um resumo do que eles mudaram, e o tópico dela registra cada mudança com quem a fez."
  - at: 2027-01-01T11:00
    text: "Dia de Ano Novo. O Noah cancela três serviços de streaming que ninguém assistia e marca “Cancelar as assinaturas que ninguém usa”. Conquistas a publica em #conquistas, com o nome do webhook."
    card: { kind: webhook, webhook: Conquistas, task: "3.2", by: "11879044175621002" }
  - at: 2027-01-01T19:00
    text: "O primeiro lembrete do violão chega ao Noah por mensagem direta. Ele volta toda noite, até 30 de janeiro."
    card: { kind: reminder, task: "2.2" }
  - at: 2027-01-03T20:00
    text: "O primeiro check-in chega em #metas como resposta à lista e menciona @Owls: os quatro são avisados. Embaixo dele, cada um conta o que avançou nesta semana. No próximo domingo ele volta sozinho."
    card: { kind: reminder, task: "5" }
fonte: b47bc4179339
---

## Na próxima vez

Em 31 de dezembro de 2027 os quatro se encontram de novo na Activity e passam o ano em revista. Depois a Mia clica em **Download** <img class="inline-ic" src="/icons/download.png" alt="" /> em **Mais** <img class="inline-ic" src="/icons/other.png" alt="" />: o arquivo guarda as metas, os proprietários, as marcações e os lembretes. Com **Selar** <img class="inline-ic" src="/icons/seal.png" alt="" /> a lista fica em #metas como lembrança de 2027, sem botões: os lembretes dela param, e o lugar dela é liberado. Uma lista selada não pode ser baixada, então o arquivo vem primeiro. Veja [Selar](/docs/list-actions/#seal).

Para 2028 a Mia importa o arquivo com `/criar-lista`. Uma marcação continua marcada, e um lembrete com a data já passada volta sem disparar: ela troca `[X]` por `[]` no arquivo e dá ao check-in uma data nova com **Lembrete**. Veja [Reutilize uma lista em qualquer lugar](/docs/tips/#reuse-a-list-anywhere).

## O que o TTM não faz aqui

O TTM não conta sequências nem desenha gráficos. O lembrete do violão vem toda noite, quer o Noah tenha tocado ou não, e nada registra as noites em que ele tocou. Uma meta está aberta ou alcançada, e o tópico da lista diz quem fez o quê e quando. Para sequências e gráficos existem aplicativos de hábitos: o TTM mantém as metas onde os amigos já conversam.

## Perguntas

### Podemos começar pela lista da Mia?

Sim: <a href="/templates/nossas-metas-para-2027.txt" download>baixe o arquivo</a> e use `/criar-lista` no canal em que quiser a lista, com o arquivo na opção **arquivo**. Ele tem só as metas: sem proprietários, lembretes nem webhooks, que pertencem às pessoas e aos webhooks do Night Owls. É um arquivo de texto: mude as metas antes de importá-lo, ou depois com **Atualização em bloco** <img class="inline-ic" src="/icons/edit.png" alt="" />. Veja [Reutilize uma lista em qualquer lugar](/docs/tips/#reuse-a-list-anywhere).

### Por que o Noah não clica em Feito depois de tocar?

Em um lembrete repetido, a mensagem direta tem só **Feito**, e Feito conclui a tarefa: a série para. O violão é uma meta para todo o mês de janeiro, então, depois de tocar, o Noah deixa a mensagem como está, e o lembrete volta na noite seguinte. Ele clica em Feito em 30 de janeiro. Veja [Feito e Adiar: as exceções](/docs/reminders/#done-and-snooze-the-exceptions).

### Por que o check-in avisa todo mundo e o violão só o Noah?

Um lembrete vai para o proprietário da tarefa. O check-in é de @Owls, então é uma mensagem em #metas que menciona o cargo, e todos os que o têm são avisados. O violão é do Noah, então chega a ele por mensagem direta. Lembretes repetidos são um recurso [Premium](/premium/), desbloqueado para todos os servidores durante a beta. Veja [Lembretes repetidos](/docs/reminders/#repeating-reminders).

### A Priya pode marcar “Ler um livro por mês”?

Não: uma tag diz quem participa, não quem pode marcar. A meta é da Mia, e ela a marca em dezembro. Para dividir uma meta, dê-a a várias pessoas com **Proprietário**: o TTM cria um cargo para elas e o torna o proprietário. Um proprietário de várias pessoas é um recurso [Premium](/premium/), desbloqueado para todos os servidores durante a beta. Veja [Proprietários e tags](/docs/owners-and-tags/).
