---
layout: ../../../layouts/Articolo.astro
title: "Bots de lista de tarefas do Discord comparados"
seoTitle: "Melhores bots de lista de tarefas do Discord (2026)"
description: "Uma comparação honesta de bots do Discord para listas de tarefas: Team Tasks Manager, Todo Bot, To-Do List Bot, Task Manager e Apollo, com as fontes."
updated: "Pela equipe que faz o Team Tasks Manager. Última verificação: 15 de dezembro de 2026."
fonte: c1cf76ed2479
---

Nós fazemos o Team Tasks Manager (TTM), então não somos neutros. Escrevemos esta página para ser útil mesmo assim: ela diz onde outros bots são a melhor escolha, e cada afirmação sobre outro bot tem uma fonte pública e uma data.

## A resposta curta

Para uma lista compartilhada que fica em um canal, com proprietários, lembretes e uma janela ao vivo dentro do Discord (uma Activity), o TTM foi feito para isso. Para uma lista rápida e com o mínimo de configuração, o Todo Bot ou o To-Do List Bot bastam. Para um quadro de projeto completo dentro do Discord, veja o Task Manager. Para eventos com inscrições, use o Apollo: ele é um bot de calendário, não de tarefas.

## Tabela comparativa

Como ler a tabela:

- **Sim:** as páginas públicas do próprio bot dizem isso.
- **Não informado:** elas não mencionam, o que não prova que falta.
- **Não verificado:** não pesquisamos.

| Recurso | TTM | Todo Bot | To-Do List Bot | Task Manager | Apollo |
|---|---|---|---|---|---|
| Lista de tarefas compartilhada em um canal | Sim | Sim | Sim | Sim, como quadro | Não informado |
| Lista pessoal | Não | Em parte: funciona em DMs | Sim | Não informado | Não informado |
| Atribuir uma tarefa a uma pessoa ou a um cargo | Sim | Sim | Sim | Sim, a membros | Não informado |
| Vários proprietários em uma tarefa | Sim, no Premium | Sim (equipes) | Não informado | Não informado | Não informado |
| Subtarefas e grupos de tarefas | Sim | Não informado | Não informado | Projetos e marcos | Não informado |
| Lembretes em uma tarefa | Sim, por mensagem direta | Não informado | Não informado | Sim, para prazos | Sim, para eventos |
| Lembretes recorrentes | Premium | Não informado | Não informado | Tarefas recorrentes | Sim, para eventos |
| Janela dentro do Discord (Activity) | Sim | Não | Não | Não | Não verificado |
| Calendário, inscrições, RSVP | Não | Não informado | Não informado | Não informado | Sim |
| Colunas no estilo kanban | Não | Não informado | Não informado | Sim, também em um quadro na web | Não informado |
| Webhook quando uma tarefa muda | Premium | Não informado | Não informado | Não informado | Não informado |
| Idiomas da interface | 7 | Inglês | Vários | Mais de 20 | Não informado |
| Lê o texto das mensagens ou a lista de membros | Não | Não | Lista de membros | Lista de membros | Não verificado |

De onde vêm os dados:

- **TTM:** a nossa documentação.
- **Os outros bots:** as páginas deles, lidas em 15 de dezembro de 2026 ([todo-bot.com](https://www.todo-bot.com/), a página do To-Do List Bot em [app.xernerx.com](https://app.xernerx.com/bots/todo), a do Task Manager no [top.gg](https://top.gg/bot/602460094940184587) e [apollo.fyi](https://apollo.fyi/)).
- **Activity e lista de membros:** as flags que cada app declara ao Discord, como mostrado pelo [discord.watch](https://discord.watch/) em 18 de novembro de 2026.
- **Idioma único e limite de 13 tarefas do Todo Bot:** as nossas anotações de 17 de novembro de 2026, que não foram relidas.

O TTM tem limites de plano, listados nas páginas [Premium](/premium/) e [Limites conhecidos](/docs/known-limits/).

## Facilidade de uso

O Apollo fica de fora aqui: ele planeja eventos e não tem listas de tarefas.

| | TTM | Todo Bot | To-Do List Bot | Task Manager |
|---|---|---|---|---|
| Comandos para criar e usar uma lista | Um: `/criar-lista` | Um: `/list` | `/list` e `/item`, com 12 subcomandos | `/task`, com 23 subcomandos |
| Marcar uma tarefa | Você a escolhe no seletor sob a lista | Um clique na lista | `/item status` | `/task status` |
| Adicionar tarefas a uma lista | **Atualização em bloco**: um formulário com uma linha por tarefa; ou **Adicionar a uma lista** em uma mensagem | **Add new item** na lista | `/item add`, ou **Add to List** em uma mensagem | `/task create` |
| Nomes dos comandos no seu idioma | Sim: `/criar-lista` em seis idiomas | Não informado | Não informado; as respostas seguem o seu idioma | Não informado; o bot fala mais de 20 idiomas |

O TTM e o Todo Bot funcionam do mesmo jeito: um comando cria a lista e depois a equipe clica na própria lista. O To-Do List Bot e o Task Manager funcionam por comandos: há mais a aprender e tudo se faz digitando. O Task Manager também mostra as tarefas em um quadro na web, fora do Discord.

De onde vêm os dados:

- **Comandos:** os cinco mais usados que a página de cada app mostra no App Directory do Discord ([TTM](https://discord.com/discovery/applications/1531611457152618516), [Todo Bot](https://discord.com/discovery/applications/1344124592616247409), [To-Do List Bot](https://discord.com/discovery/applications/782105629572464652), [Task Manager](https://discord.com/discovery/applications/602460094940184587)), lidos em 15 de dezembro de 2026.
- **Como uma tarefa é marcada ou adicionada:** [todo-bot.com](https://www.todo-bot.com/), [app.xernerx.com](https://app.xernerx.com/bots/todo) e a página do Task Manager no [top.gg](https://top.gg/bot/602460094940184587), lidas no mesmo dia.
- **TTM:** [A lista no canal](/docs/the-task-list/) e a [Referência de comandos](/docs/commands/#command-names-in-your-language).

## Escolha o TTM se…

- a lista deve ficar em um canal onde todos a veem, e se atualizar quando alguém marca uma caixa;
- depois de `/criar-lista`, a equipe trabalha com cliques e não tem comandos para aprender;
- as tarefas precisam de um proprietário, e o proprietário deve receber um lembrete em um horário definido, com Feito e Adiar na mensagem;
- você quer abrir a lista em uma janela dentro do Discord e trabalhar nela ao vivo com a equipe (a Activity);
- você quer tarefas com subtarefas, clones de uma lista entre canais ou uma lista exportada para um arquivo;
- você prefere um bot sem intents privilegiadas: o TTM não lê as mensagens do chat nem a lista de membros;
- a sua equipe não fala inglês em primeiro lugar: o bot e a Activity vêm em sete idiomas.

O TTM não é a melhor escolha se você quer uma lista pessoal nas suas DMs, um calendário de eventos ou um quadro kanban. Uma lista tem no máximo 50 tarefas, subtarefas incluídas, e 4000 caracteres ([Limites conhecidos](/docs/known-limits/)), então backlogs muito grandes pertencem a outro lugar.

## Escolha o Todo Bot se…

- você quer o começo mais simples: um só comando, `/list`;
- você quer atribuir uma lista inteira ou itens avulsos a usuários, cargos ou equipes, e ver quem concluiu o quê;
- você quer usá-lo também em mensagens diretas.

O Todo Bot faz menos: o site dele não menciona lembretes, e as nossas anotações de novembro de 2026 encontraram um limite de 13 tarefas por lista e um só idioma.

## Escolha o To-Do List Bot se…

- você quer ao mesmo tempo uma lista pessoal que o acompanha entre servidores e listas para o servidor;
- você precisa atribuir itens a pessoas, em um bot que se adapta ao seu idioma ou ao do seu servidor.

A página pública dele lista reordenação e prioridades como "em breve" e não menciona lembretes nem prazos.

## Escolha o Task Manager se…

- você precisa de um quadro de projeto dentro do Discord: colunas, prazos com lembretes, tarefas recorrentes, comentários e arquivos, projetos e marcos;
- você também quer as suas tarefas em um quadro Kanban na web, fora do Discord;
- a equipe se sente à vontade com um conjunto maior de comandos.

Isso é mais do que o TTM oferece para trabalho de projeto.

## Escolha o Apollo se…

- você planeja eventos: inscrições, listas de espera, eventos recorrentes, lembretes de evento, sincronização com o Google Agenda.

O site do Apollo não menciona listas de tarefas.

## Também vale uma olhada

O KanbanCord traz quadros kanban para o Discord, para equipes que pensam em colunas e não em listas de verificação. Ele é de código aberto.

## Como comparamos

- Lemos o site público, a documentação ou a página de diretório de cada bot em 15 de dezembro de 2026, sem logins e sem dados privados. Quando uma página não diz nada sobre um recurso, a tabela diz "Não informado", e não "Não".
- Os fatos que não relemos estão marcados, com a data das nossas anotações anteriores.
- Escolhemos os bots que as pessoas encontram ao pesquisar bots de lista de tarefas no Discord, mais um bot de calendário para mostrar onde um bot de tarefas termina.
- Deixamos de fora o número de servidores: os diretórios mostram instalações, não uso.
- Atualizamos esta página quando um bot muda, e a retiramos quando ela fica velha. Viu um erro? [Conte para nós](/docs/community/) e vamos corrigir.

Novo em listas no Discord? Comece por [como fazer uma lista de tarefas no Discord](/guides/to-do-list-in-discord/). Quer experimentar o TTM? [Adicione-o ao seu servidor](/invite) ou leia [Primeiros passos](/docs/getting-started/).
