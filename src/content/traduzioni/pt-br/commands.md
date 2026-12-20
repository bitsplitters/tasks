---
title: "Referência de comandos"
description: "Todos os slash commands em um só lugar, com a página que explica cada um — a maior parte do TTM vive em botões, não em comandos."
fonte: e6a07c1866dc
---

O TTM mantém os comandos no mínimo: depois que uma lista existe, você faz tudo com botões e menus. Para executar um comando, digite `/` na caixa de mensagem e escolha-o. Você também pode abrir o **Iniciador de apps** na barra de mensagens e escolher **Team Tasks Manager** em *Apps neste servidor*.

Se o seu Discord está em outro idioma, alguns nomes são traduzidos: veja [Nomes dos comandos no seu idioma](#command-names-in-your-language) no fim.

| Comando | Para que serve | Onde é explicado |
| :--- | :--- | :--- |
| `/criar-lista` | Criar uma lista ou uma lista de listas, ou reconstruir uma lista a partir de um arquivo | [Crie sua primeira lista](/docs/getting-started/#2-create-your-first-list); as opções, [abaixo](#create-list) |
| `/config` | Os três comandos de quem cuida do TTM no servidor | [/config](/docs/config/) |
| `/config app` | As configurações do servidor: notificações, histórico, dicas, lembretes, fuso horário, permissões | [/config app](/docs/configuration/) |
| `/config lists` | Todas as listas do servidor: regenerar, selar ou excluir várias de uma vez | [/config lists](/docs/config-lists/) |
| `/config webhook` | Criar, ver, editar ou excluir um webhook | [/config webhook](/docs/config-webhook/) |
| `/my timezone` | Seu fuso horário, o mesmo em todos os servidores | [/my timezone](/docs/my-timezone/) |
| `/beta` | O que a beta significa para o seu servidor | [Como a beta funciona](/docs/beta/) |
| `/help` | Seu ponto de partida dentro do Discord | [Abaixo](#help) |
| `/invite` | Um cartão para adicionar o TTM a outro servidor | [Abaixo](#invite) |
| `/news` | As últimas novidades do TTM | [Abaixo](#news) |
| **Adicionar a uma lista** | No menu de uma mensagem: a mensagem vira uma tarefa de uma lista | [Da mensagem à tarefa](/docs/from-a-message/) |
| **Criar lista da mensagem** | No menu de uma mensagem: a mensagem vira uma lista nova | [Da mensagem à tarefa](/docs/from-a-message/) |

## `/criar-lista`

Para criar uma lista do zero, veja [Crie sua primeira lista](/docs/getting-started/#2-create-your-first-list). Esta seção trata das duas opções do comando, que você pode deixar de fora: **`tipo`** e **`arquivo`**.

**`tipo`** escolhe o que criar: **Lista de tarefas**, a de sempre, ou **Lista de listas**, uma mensagem que reúne as listas do servidor. Veja [Lista de listas no canal](/docs/lists-of-lists/). Uma lista de listas não pode vir de um arquivo, então o TTM recusa **Lista de listas** junto com `arquivo`.

Com **`arquivo`**, anexe o arquivo `.txt` que o **Download** de uma lista entrega. Ele leva o nome da lista e pode vir de outro servidor. O TTM então reconstrói a lista a partir do arquivo, em vez de abrir o formulário de criação.

A lista volta com as tarefas e o estado delas, proprietários, tags, lembretes e webhooks. Como qualquer lista nova, ela precisa de uma vaga livre no seu plano (veja [Como funcionam as três vagas](/docs/premium/#how-the-three-places-work)).

→ Veja [Reutilize uma lista em qualquer lugar](/docs/tips/#reuse-a-list-anywhere).

## `/help`

<picture class="screen-steps" data-schermata="command-help">
  <img alt="O painel do /help, que só você vê, no início: o título TEAM TASKS MANAGER, um convite para dar um impulso à sua equipe, depois Começar, Configuração, Premium e Quem somos, cada um com seu ícone azul e uma linha. No fim, a última novidade, 2.8.0 — Chame a atenção com um clique: Lida acima do título, a primeira frase embaixo e, ao lado, o botão News cinza. Sob o painel, os cinco botões com seus ícones: Início está esmaecido, porque é a tela em exibição." />
</picture>

Este comando é o seu ponto de partida dentro do Discord. Ele abre um painel com cinco botões:

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/home.png" alt="" /> | **Início** | Uma visão geral do app. |
| <img class="inline-ic" src="/icons/start.png" alt="" /> | **Começar** | Um início rápido, com um link para esta documentação. |
| <img class="inline-ic" src="/icons/config.png" alt="" /> | **Configuração** | Para que servem `/config app`, `/config lists` e `/config webhook`. |
| <img class="inline-ic" src="/icons/premium.png" alt="" /> | **Premium** | Como será o plano pago quando a beta terminar, limites do Free incluídos. |
| <img class="inline-ic" src="/icons/aboutus.png" alt="" /> | **Quem somos** | Quem faz o TTM. |

No início, no fim da tela, a opção **News** mostra a última novidade, com o título e a primeira frase, quando há uma. Acima, uma linha diz se **você** já leu, *Não lida* ou *Lida*, e **News** fica azul e animado até você ler, cinza com o ícone parado depois. É o mesmo bloco de [Mais](/docs/the-task-list/#whats-inside-more). Pressione-a para abrir como em [`/news`](#news).

## `/invite`

Mostra um cartão para adicionar o Team Tasks Manager a outro servidor: a mesma apresentação da página dele no App Directory (o que ele faz, como começar), o botão **Adicionar ao Discord**, o guia e o servidor de suporte.

**Adicionar ao Discord** abre a página de autorização do Discord para o bot, com as mesmas permissões de https://tasks.bitsplitters.app/invite.

O cartão é visível para todos no canal, então você pode executá-lo onde as pessoas que vão configurar o outro servidor possam vê-lo. Ele não lê nada do servidor e não precisa de permissão.

## `/news`

<picture class="screen-steps" data-schermata="command-news">
  <img alt="A mensagem do /news, que só você vê, com a novidade da 2.8.0: a imagem da versão, o título 2.8.0 — Chame a atenção com um clique, a data embaixo, 1 de dezembro de 2026, depois o texto em seções curtas. Sob o texto, os botões Servidor do Discord e Notas de versão, com a seta dos links que saem do Discord. Sob a mensagem, Anterior e Próxima." />
</picture>

As últimas novidades do Team Tasks Manager, no seu idioma: o que há de novo no bot e como usá-lo. A novidade abre em uma mensagem que só você vê, com a data sob o título. Você também pode abri-la em **Mais → News**, sob uma lista, e no fim do início do `/help`.

Sob o texto, **Servidor do Discord** abre o nosso servidor de suporte e **Notas de versão** abre essa versão na página de [Notas de versão](/docs/release-notes/). Quando há novidades mais antigas ou mais novas, os botões **Anterior** e **Próxima** levam você até elas.

Voltando, você encontra todas as versões desde a primeira, a 1.0.0, cada uma com o dia em que saiu. Funciona só em servidores e não precisa de permissão.

## A partir de uma mensagem

Dois comandos não se digitam: ficam no menu de uma mensagem. Clique com o botão direito em uma mensagem, ou mantenha-a pressionada no celular, e abra **Apps**:

- **Adicionar a uma lista** — a mensagem vira uma tarefa no fim de uma lista do canal, com um link de volta para a mensagem.
- **Criar lista da mensagem** — a mensagem preenche o formulário de criação do `/criar-lista`, uma tarefa por linha.

→ Veja [Da mensagem à tarefa](/docs/from-a-message/).

## Nomes dos comandos no seu idioma

O Discord mostra cada comando no idioma do seu app do Discord, e em inglês para um idioma em que o TTM não está traduzido. `/config app`, `/config lists`, `/config webhook` (com a opção `webhook`), `/my timezone`, `/beta`, `/help`, `/invite` e `/news` têm o mesmo nome em todo lugar.

| Idioma | `/create-list` | as opções | opções de `/config webhook` |
| :--- | :--- | :--- | :--- |
| Inglês, e qualquer outro idioma | `/create-list` | `type` · `file` | `action` · `trigger` |
| Italiano | `/crea-lista` | `tipo` · `file` | `azione` · `evento` |
| Español | `/crear-lista` | `tipo` · `archivo` | `acción` · `evento` |
| Português (Brasil) | `/criar-lista` | `tipo` · `arquivo` | `ação` · `evento` |
| Français | `/creer-liste` | `type` · `fichier` | `action` · `événement` |
| Deutsch | `/liste-erstellen` | `typ` · `datei` | `aktion` · `ereignis` |
| 日本語 | `/リスト作成` | `種類` · `ファイル` | `操作` · `トリガー` |

As escolhas dentro das opções — lista de tarefas, lista de listas; ver, criar, editar, excluir; conclusão, reabertura — também aparecem no seu idioma.

Os dois comandos do menu de uma mensagem também são traduzidos:

| Idioma | Adicionar a uma lista | Criar lista da mensagem |
| :--- | :--- | :--- |
| Inglês e qualquer outro idioma | **Add to a list** | **New list from message** |
| Italiano | **Aggiungi a una lista** | **Crea nuova lista da messaggio** |
| Español | **Añadir a una lista** | **Crear lista desde mensaje** |
| Português (Brasil) | **Adicionar a uma lista** | **Criar lista da mensagem** |
| Français | **Ajouter à une liste** | **Créer une liste du message** |
| Deutsch | **Zu einer Liste hinzufügen** | **Neue Liste aus Nachricht** |
| 日本語 | **リストに追加** | **メッセージから新しいリスト** |

## Limites e casos particulares

### Arquivos que o TTM recusa

O TTM recusa um arquivo na hora se ele não for um `.txt` ou for maior que **64 KB**. Caso contrário, o TTM lê o arquivo. Se algo não se encaixar, o TTM não cria nada e lista todos os problemas em uma mensagem, cada um com a linha ou a tarefa correspondente:

- **O formato** — o arquivo não é texto UTF-8, ou não começa com `#!ttm/1`. O título está faltando.

  Uma linha não é uma tarefa, ou um lembrete está escrito em meses (`M`) ou escrito errado. Um webhook está vinculado a uma tarefa sem texto, a lista começa com uma subtarefa, ou não há tarefas.
- **O tamanho** — a lista é longa demais para uma mensagem, ou tem mais tarefas do que uma lista comporta ou do que o seu plano permite.
- **Os lembretes** — um lembrete não tem proprietário, não tem data e tem distância zero, ou se repete mais vezes do que o seu plano permite. Um lembrete recorrente é recusado onde não é possível criar novos (veja [Lembretes](/docs/reminders/#repeating-reminders-and-the-plan)). Lembretes demais estariam aguardando ao mesmo tempo.
- **Este servidor** — um cargo, um canal ou um webhook do arquivo não existe aqui, ou um usuário do arquivo não é membro.

Lembretes cujos avisos estão todos no passado não são um problema: eles voltam nas tarefas deles e não enviam mais nada.

### A linha de novidades não lidas

Quando há uma novidade que ninguém no seu servidor leu ainda, a última linha dos painéis do bot avisa, no lugar do rodapé de sempre: no `/help` (menos o início), no Guia, no `/config app` e na explicação que o `/criar-lista` mostra. **Mais** e o início do `/help` não têm a linha: a novidade já está lá, com o seu *Não lida* ou *Lida*.

Assim que alguém no servidor abre o `/news`, a linha some para todos. Um servidor que adiciona o TTM depois de uma novidade não recebe a linha: a novidade está no `/news`.
