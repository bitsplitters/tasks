---
layout: ../../../layouts/Articolo.astro
invito: true
title: "Como fazer uma lista de tarefas no Discord"
seoTitle: "Como fazer uma lista de tarefas no Discord: 4 jeitos"
description: "Quatro jeitos de manter uma lista de tarefas no Discord (mensagem fixada, canal de fórum, tópicos ou um bot), o que cada um não faz e como escolher."
updated: "Última atualização: 15 de dezembro de 2026"
fonte: 1d5cb891fd2b
---

**O Discord não tem uma lista de tarefas própria.** Você pode mantê-la em uma mensagem fixada, em um canal de fórum com um post por tarefa, em um tópico, ou com um bot que transforma a sua lista em uma lista de verificação compartilhada no canal. Os três primeiros não exigem instalar nada, mas ninguém mais pode marcar uma tarefa, e ninguém recebe lembretes. Um bot faz as duas coisas.

Esta página fica no site do Team Tasks Manager, o bot da opção 4: nós o fazemos, então leia essa parte sabendo quem a escreveu.

## 1. Uma mensagem fixada

Escreva a lista em uma mensagem, uma tarefa por linha, e fixe-a: ela fica a um clique de distância, nas mensagens fixadas do canal.

```
Torneio de sábado
- Reservar os canais de voz
- Preparar as chaves
- Publicar as regras
```

- **Bom para:** uma lista curta que uma só pessoa mantém atualizada, como as regras de um evento ou uma lista de verificação que você raramente muda.
- **O que ela não faz:** só quem escreveu a mensagem pode editá-la, então ninguém mais pode marcar uma tarefa. A formatação do Discord também não tem caixas de seleção: "feito" significa editar o texto, em geral com ~~tachado~~ ou um emoji. Ninguém é avisado quando algo muda, e nada avisa a pessoa que precisa fazer uma tarefa de que ela vence.

## 2. Um canal de fórum, um post por tarefa

Crie um canal de fórum, adicione tags como *A fazer*, *Fazendo* e *Feito*, e abra um post por tarefa. Feche o post quando a tarefa estiver concluída.

- **Bom para:** tarefas que pedem uma discussão cada uma, como relatos de bugs, ideias ou pedidos da sua comunidade.
- **O que ele não faz:** um fórum é uma lista de posts, não uma lista de verificação: você não vê o projeto inteiro em um só lugar, em ordem. Um post tem um autor, mas não tem proprietário nem prazo. O status é uma tag que alguém precisa mudar à mão.

## 3. Um tópico por projeto

Inicie um tópico a partir de uma mensagem e mantenha lá dentro as tarefas do projeto e a conversa sobre elas, fora do canal principal.

- **Bom para:** um projeto pequeno, com poucas pessoas que acompanham o tópico.
- **O que ele não faz:** a lista continua sendo uma mensagem que só o autor pode editar. Um tópico é arquivado sozinho depois de um tempo sem mensagens, e sai com ele da lista de tópicos ativos do canal.

## 4. Um bot de lista de tarefas

Um bot pode publicar a lista como uma mensagem própria e alterá-la para todos. Com o [Team Tasks Manager](/docs/getting-started/):

- **Você escreve a lista uma só vez.** Digite `/criar-lista` e depois as suas tarefas, uma por linha: elas viram uma lista de verificação no canal. Espaços antes do traço fazem uma subtarefa. Já tem a lista em uma mensagem, fixada ou não? Clique com o botão direito nela, abra **Apps** e escolha **Criar lista da mensagem**.
- **Qualquer pessoa pode marcar uma tarefa** no menu sob a lista, e a mensagem se atualiza sozinha. Uma tarefa com proprietário só pode ser marcada por ele, ou por quem tem *Gerenciar mensagens*.
- **Cada tarefa pode ter um proprietário**, uma pessoa ou um cargo, e qualquer pessoa pode assumir uma tarefa que não tem.
- **Os lembretes chegam por DM** ao proprietário da tarefa, no dia e na hora que você escolher: uma vez, ou de forma recorrente com o Premium.
- **A Activity** abre a mesma lista em uma janela dentro do Discord, onde várias pessoas a editam juntas e veem cada mudança ao vivo.

O TTM não lê as suas mensagens do chat e nunca pede Administrador: veja [as permissões que ele pede](/docs/core-concepts/#the-permissions-ttm-asks-for), uma por uma. Ele fala 8 idiomas.

Outros bots também mantêm listas, cada um com a própria ideia do que é uma lista: comparamos os mais usados em [Bots de lista de tarefas do Discord comparados](/compare/discord-to-do-list-bots/).

## Qual escolher

| | Mensagem fixada | Canal de fórum | Tópico | Team Tasks Manager |
|---|---|---|---|---|
| Qualquer pessoa pode marcar uma tarefa | Não: só o autor edita | Em parte: tags, à mão | Não: só o autor edita | Sim |
| A lista inteira em um só lugar | Sim | Não: um post por tarefa | Sim | Sim |
| Quem faz o quê | Não | Não | Não | Sim: uma pessoa ou um cargo |
| Lembretes | Não | Não | Não | Sim, por DM |
| Configuração | Nenhuma | Um canal de fórum | Nenhuma | Convidar o bot |

Se uma só pessoa mantém a lista e ninguém precisa de lembretes, uma mensagem fixada basta. Se a equipe divide o trabalho, a lista precisa ser algo que todos possam alterar: é para isso que serve um bot.

## Experimente em um minuto

Experimente antes de instalar qualquer coisa: [a demonstração](/#two-ways) é a interface de verdade, na nossa página inicial.

1. [Adicione o Team Tasks Manager ao seu servidor](/invite).
2. Digite `/criar-lista` em qualquer canal e aperte **Crie sua lista**.
3. Escreva um título e as suas tarefas, uma por linha, cada uma começando com `-`, e envie.

O passo a passo completo, com lembretes: [Primeiros passos](/docs/getting-started/).

Prefere um vídeo? [O tutorial em vídeo](/videos/to-do-list-in-discord/) mostra os mesmos passos em 84 segundos, incluindo a Activity.
