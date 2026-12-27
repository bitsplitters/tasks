---
title: "Ações da lista"
description: "Limpar, Reabrir tudo, Clonar, Download, Selar e Excluir: o que cada uma faz com a lista inteira e onde encontrá-la."
fonte: 01f9198307dc
---

Estas ações agem sobre a **lista inteira**, nunca sobre uma única tarefa. Duas existem nos dois lugares; as outras, só no canal.

|  | Ação | No canal | Na Activity |
| :---: | :--- | :---: | :---: |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | [**Limpar**](#clean) | sim | sim |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | [**Reabrir tudo**](#reopen-all) | sim | sim |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | [**Clonar**](#clone) | sim | — |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | [**Download**](#download) | sim | — |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | [**Selar**](#seal) | sim, e em `/config lists` | só em `/config lists` |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | [**Excluir**](#delete) | sim, e em `/config lists` | só em `/config lists` |

<div class="howto" id="how-to-do-it"><div class="howto-t">Como fazer</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/the-task-list/#row-1--acts-on-the-whole-list"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />No canal</span><span class="howto-d">A primeira linha sob a lista, e Mais para Clonar, Download, Selar e Excluir.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#the-first-row"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />Na Activity</span><span class="howto-d">Limpar a lista e Reabrir tudo, no alto da lista.</span></a></div></div>

## Limpar<img class="inline-ic" src="/icons/clean.png" alt="" />

<picture class="screen-steps" data-schermata="action-clean">
  <img alt="A lista com duas tarefas marcadas, 1 Reservar os canais de voz e 2.1 Coletar as inscrições. O ponteiro está em Limpar lista, o terceiro botão sob a lista. Depois a janela de confirmação, Limpar a lista: Removo as 2 tarefas concluídas de Torneio de sábado?" />
</picture>

**Limpar lista** remove todas as tarefas concluídas, subtarefas incluídas, e renumera as tarefas que ficam. Um grupo não concluído fica, mesmo quando algumas das subtarefas dele saem.

Primeiro, uma confirmação diz quantas tarefas vão sair e o que sai com elas. Elas saem **para sempre**, com os lembretes e as tags, se tiverem.

## Reabrir tudo<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="action-reopen">
  <img alt="Todas as tarefas da lista estão marcadas e a barra verde está cheia; Transmitir a final também tem um lembrete. O ponteiro está em Reabrir tudo, o quarto botão sob a lista. Depois a pergunta que só você vê: Reabro as 6 tarefas concluídas de Torneio de sábado? Embaixo, três botões: Reabrir; Nova data, que também move os lembretes; Cancelar." />
</picture>

**Reabrir tudo** devolve para pendente toda tarefa concluída. Texto, proprietários, tags e lembretes continuam como estão.

Primeiro, o bot pede que você escolha:

- **Reabrir** — reabre todas as tarefas agora.
- **Nova data** — reabre e move os lembretes das tarefas que você reabre. O primeiro desses lembretes no calendário vai para a data que você escolher, com pelo menos 5 minutos a partir de agora. Os outros mantêm a mesma distância dele.

  Os lembretes das tarefas ainda pendentes continuam como estão. Esta escolha só aparece quando uma tarefa que você reabre tem lembrete.
- **Cancelar** — deixa a lista como está.

## Clonar<img class="inline-ic" src="/icons/clone.png" alt="" />

<picture class="screen-steps" data-schermata="action-clone">
  <img alt="O ponteiro em Clonar, a primeira das Ações no painel que Mais abre. Depois a mensagem que só você vê. Cópia da lista Torneio de sábado: escolha o canal e depois pressione o botão com o nome dele. Duas linhas pequenas explicam os ícones: caixa vazia, cópia sem marcações; caixa marcada, cópia com as marcações; sino, cópia com os lembretes, a partir da data que você escolher; sino vazio, sem eles. Embaixo, o menu pergunta Em qual canal você quer recriar esta lista? Depois três botões: o que clona, desligado até você escolher um canal; a caixa das marcações, vazia; o sino dos lembretes, ligado. Assim o clone começa com todas as tarefas a fazer e mantém os lembretes." />
</picture>

**Clonar** copia a lista em outro canal, como uma lista nova. Em uma mensagem que só você vê, você escolhe:

- o canal: canais de texto e canais de voz;
- se o clone mantém as marcações;
- se ele mantém os lembretes.

Só no canal.

## Download<img class="inline-ic" src="/icons/download.png" alt="" />

<picture class="screen-steps" data-schermata="action-download">
  <img alt="O ponteiro em Download, o botão com a seta para baixo entre as Ações. Depois a mensagem que só você pode ver, com o arquivo Torneio de sábado.txt e uma prévia das primeiras linhas. O texto embaixo diz que você pode importar a lista de novo com /criar-lista." />
</picture>

**Download** entrega um arquivo `.txt` da lista, escrito como explicado em [Editando uma lista à mão](/docs/writing-a-list/) e enviado **só para você**. O arquivo mantém os códigos do Discord no lugar dos nomes: veja [Os códigos por trás dos nomes](/docs/writing-a-list/#the-codes-behind-the-names).

Guarde-o como backup, ou reconstrua a lista a partir dele com `/criar-lista`, até em outro servidor: veja [Reutilize uma lista em qualquer lugar](/docs/tips/#reuse-a-list-anywhere).

Só no canal.

## Selar<img class="inline-ic" src="/icons/seal.png" alt="" />

<picture class="screen-steps" data-schermata="action-seal">
  <img alt="O ponteiro em Selar, o botão verde entre as Ações. Depois a lista concluída, com todas as tarefas marcadas, sem botões nem menus e marcada como Lista selada embaixo." />
</picture>

**Selar** mantém no canal uma lista concluída como registro, marcada como *Lista selada*, sem botões nem menus. Os lembretes dela param e ela libera uma [vaga do seu plano](/docs/premium/#how-the-three-places-work). O que fica e o que sai: [Selar](/docs/config-lists/#seal).

Selar não pode ser desfeito, e o bot pede que você confirme antes. Se você pode querer reutilizar a lista, faça o download dela antes de selar.

## Excluir<img class="inline-ic" src="/icons/delete.png" alt="" />

<picture class="screen-steps" data-schermata="action-delete">
  <img alt="O ponteiro em Excluir, o botão vermelho, a última das Ações. Depois o recibo curto que toma o lugar da lista no canal, com o nome de Sam: excluí a lista Torneio de sábado." />
</picture>

**Excluir** remove a lista **definitivamente**, com as tarefas, os proprietários, as tags e os lembretes dela. A mensagem é removida e, no lugar dela, aparece no canal um recibo curto.

Excluir não pode ser desfeito, e o bot pede que você confirme antes.

<div class="callout"><div class="callout-t">Por que excluir em vez de apagar a mensagem?</div>Se você apagar a mensagem à mão, os dados da lista ficam e os lembretes dela continuam chegando. <strong>Excluir lista</strong> leva os lembretes junto. Se a mensagem já sumiu, <a href="/docs/config-lists/"><code>/config lists</code></a> permite limpar o que sobrou ou trazer a lista de volta.</div>

## Limites e casos particulares

### Limpar e Reabrir tudo: casos particulares

- No canal, se a configuração do seu servidor permitir, a notificação no canal da lista ou no tópico dela mostra as tarefas removidas: veja [Modo de notificação](/docs/configuration/#notification-mode). Na Activity, elas vão para o resumo no fim da sessão.
- **Nenhuma tarefa concluída**: não há nada a remover, e o bot avisa na hora.
- **Todas as tarefas concluídas**: Limpar recusa, porque uma lista não pode ficar vazia. Desmarque pelo menos uma tarefa, ou remova a lista inteira com [Excluir](#delete), no canal.
- Se nenhuma tarefa estiver concluída, o bot avisa que não há nada a reabrir.
- Reabrir dispara os **webhooks de reabertura** das tarefas que reabre e ignora os proprietários: quem pode editar a lista pode reabri-la.

### Clonar: casos particulares

- Um clone em um canal de voz só tem o histórico se o seu servidor escolheu um canal do histórico: veja [Canais de voz](/docs/known-limits/#voice-channels).
- Um clone recebe lembretes novos, então um lembrete recorrente pode ser recusado: veja [Lembretes repetidos](/docs/reminders/#repeating-reminders-and-the-plan).
- O clone publica a própria notificação no canal novo e pode mencionar os proprietários das tarefas dele: veja [Quando uma lista é criada](/docs/configuration/#when-a-list-is-created). O canal da lista original recebe a notificação de sempre sobre o clone, sem menções.
- Um clone é uma lista nova: precisa de uma vaga livre e não pode ter mais tarefas do que o seu plano permite. Veja [O que o Premium desbloqueia](/docs/premium/).

### Download: o tamanho

Uma mensagem do Discord tem limite de 2000 caracteres, então o Download nunca publica a lista como texto: é sempre um arquivo.

### Selar e Excluir: as permissões

- No canal, em **Mais**, selar exige *Gerenciar mensagens* no canal. Em [`/config lists`](/docs/config-lists/) valem as permissões de `/config`, e um admin pode selar até uma lista que está na Activity: ela volta antes para o canal.
- As permissões de Excluir são as mesmas de [Selar](#seal).
- Em `/config lists`, excluir uma lista que está na Activity a remove também para quem está lá dentro.
