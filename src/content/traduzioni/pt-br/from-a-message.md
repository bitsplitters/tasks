---
title: Da mensagem à tarefa
description: "Transforme uma mensagem em uma tarefa de uma lista, ou em uma lista nova, pelo menu Apps da mensagem."
fonte: ce7e75e5ef64
---

Os planos costumam começar no chat: alguém escreve o que precisa ser feito e a mensagem some para cima. O TTM transforma essa mensagem em uma tarefa, ou em uma lista inteira, sem copiar à mão. Clique com o botão direito na mensagem, ou mantenha-a pressionada no celular, e abra **Apps**: lá você encontra **Adicionar a uma lista** e **Criar lista da mensagem**.

Os dois funcionam com qualquer mensagem de texto, sua ou de outra pessoa. A mensagem fica como está: o TTM não reage nem responde a ela.

## Adicionar a uma lista

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/pt-br/from-message-add-mobile.png" width="454" height="682" />
  <img src="/screens/pt-br/from-message-add-desktop.png" width="877" height="458" loading="lazy" alt="A mensagem da Mia no Discord com o menu aberto: Apps está destacado e, no menu ao lado, o ponteiro está em Adicionar a uma lista. Depois, a notificação do TTM no canal, Mia: adicionei uma tarefa a partir de uma mensagem. Embaixo, com a Mia como autora, a tarefa nova: 5 Não esqueçam de pedir pizza para a final (link)." />
</picture>

A mensagem vira uma tarefa no fim de uma lista do canal, com um link de volta para a mensagem.

Com **uma só lista** no canal, a tarefa entra direto nela. Com **mais listas**, o TTM pergunta em qual: o menu as mostra da mais recentemente alterada para a mais antiga, cada uma com quantas tarefas estão feitas. A notificação no canal avisa, como nas outras ações em uma lista.

**Só as listas deste canal.** As listas de outros canais não aparecem. A tarefa fica perto da conversa de onde nasce: quem lê a lista encontra a mensagem no mesmo canal. Outro canal também pode ter permissões próprias, com listas que você não pode ver ou usar.

A tarefa é o texto da mensagem:

- **Em uma linha.** As quebras de linha viram espaços.
- **Com um link de volta.** A tarefa termina com *(link)*: clique para abrir a mensagem. Em **Atualização em bloco** aparece `[link](🔗1)`, como qualquer outro [link](/docs/writing-a-list/#links-and-emoji-by-name).
- **Como foi escrita.** Um `@nome` digitado à mão, um `#` ou uma data continuam sendo texto: a tarefa fica sem proprietário e sem lembrete. As menções reais de pessoas e cargos viram [tags](/docs/owners-and-tags/#tags) e ninguém é avisado.
- **Datas do Discord por extenso.** Uma data do Discord na mensagem, como `<t:1765213200:F>`, vira uma data escrita no seu fuso horário, para não desaparecer.
- **Até 1000 caracteres**, o máximo de uma tarefa, link incluído. Uma mensagem mais longa é encurtada com «…» e uma mensagem que só você vê avisa.

A tarefa não tem proprietário nem lembrete: adicione-os pela [segunda linha](/docs/channel-tasks/#the-second-row) sob a lista. A [notificação](/docs/configuration/#notification-mode) sai como em qualquer alteração da lista. Com a timeline ligada, uma linha no tópico da lista diz quem adicionou uma tarefa a partir de uma mensagem.

### Quando não adiciona

O TTM diz por quê, em uma mensagem que só você vê:

- **Não há nenhuma lista no canal.** Crie uma com `/criar-lista`, ou use **Criar lista da mensagem**. Em um tópico nunca há uma: as listas não vivem em tópicos.
- **A mensagem não tem texto**, só uma imagem, um embed ou um sticker.
- **A mensagem é uma lista do TTM.** Uma lista não pode virar uma tarefa.
- **A lista está cheia**: não há espaço para outra tarefa.
- **Outra pessoa está editando a lista.** Tente de novo quando ela terminar.
- **A lista está aberta na Activity.** Adicione a tarefa lá, ou tente mais tarde.
- **A lista não existe mais**: foi excluída ou selada depois que o menu a mostrou.
- **O menu expirou.** Ele vale 15 minutos: use **Adicionar a uma lista** de novo na mensagem.
- **Você não pode usar o TTM neste canal**, pelas [permissões](/docs/configuration/#sync-permissions) do servidor.

## Criar lista da mensagem

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/pt-br/from-message-new-mobile.png" width="454" height="939" />
  <img src="/screens/pt-br/from-message-new-desktop.png" width="877" height="546" loading="lazy" alt="A mensagem do Leo no Discord, um título e uma lista com uma subtarefa, com o menu aberto: Apps está destacado e o ponteiro está em Criar lista da mensagem. Depois, o formulário Crie sua lista de atividades, preenchido com a mensagem: o título Torneio de sábado e uma tarefa por linha, a subtarefa recuada e o link de volta para a mensagem na primeira tarefa." />
</picture>

A mensagem vira uma lista nova, uma tarefa por linha.

O formulário de criação do `/criar-lista` abre, preenchido com a mensagem. Corrija o que precisar e envie: a lista aparece no canal, como com o `/criar-lista`. O formulário abre na hora, mesmo que o seu servidor mostre antes a explicação: o texto já está lá.

Como o formulário é preenchido:

- **O título.** Se a mensagem tem várias linhas e a primeira não é um item de lista, a primeira linha vira o título, sem os dois-pontos no fim. Caso contrário o título fica vazio: escreva um, o formulário exige. Um título com mais de 90 caracteres é encurtado.
- **As tarefas.** Cada outra linha que não esteja vazia vira uma tarefa. Os marcadores `*` e `•` e os números `1.` e `1)` viram um hífen `-`; uma linha sem ele ganha um.
- **As subtarefas.** Um item recuado vira subtarefa do de cima, como em [Tarefas e subtarefas](/docs/writing-a-list/#tasks-and-subtasks). A primeira tarefa não pode ser uma subtarefa.
- **Títulos e citações** perdem o seu sinal. As linhas vazias somem.
- **As menções** de pessoas e cargos viram tags. Uma menção seguida de dois-pontos no início de uma linha, como `@Ava: reservar a sala`, faz dessa pessoa o [proprietário](/docs/writing-a-list/#owners-the-mention-with-a-colon): confira no formulário antes de salvar.
- **O link de volta** para a mensagem fecha a primeira tarefa.

O texto para na última linha inteira que cabe nos 4000 caracteres do formulário. Os outros limites de uma lista, 50 tarefas e o tamanho de uma mensagem, são conferidos ao salvar, com as mensagens de sempre.

### Quando o formulário não abre

- **A mensagem não tem texto.**
- **A mensagem é uma lista do TTM.** Para copiá-la, use **Clonar lista** em **Mais**.
- **A mensagem está em um tópico.** As listas vivem em canais de texto e no chat dos canais de voz.
- **Você não pode usar o `/criar-lista` neste canal**, pelas [permissões](/docs/configuration/#sync-permissions) do servidor. Quem gerencia o servidor também pode limitar os dois comandos em *Configurações do servidor → Integrações*.

## Para onde ir depois

- [Editar uma lista à mão](/docs/writing-a-list/) — o que o texto de uma lista pode conter.
- [Editar uma tarefa no canal](/docs/channel-tasks/) — proprietário, tags e lembrete para a tarefa nova.
