---
title: "Trabalhando em uma lista na Activity"
description: "As caixas, a primeira linha, o painel de uma tarefa (Chamar a atenção, Conteúdo, Proprietário, Tag, Lembrete e Webhook) e quem está editando o quê."
fonte: 88f79faa58c7
---

Dentro da Activity, a lista é uma página própria: uma caixa na frente de cada tarefa, uma linha de botões no alto e um painel para cada tarefa. As regras são as do canal: proprietários, configurações do servidor, limites do plano. O que cada recurso faz: [Proprietários e tags](/docs/owners-and-tags/), [Lembretes](/docs/reminders/), [Webhooks](/docs/webhooks/), [Ações da lista](/docs/list-actions/).

Embaixo da lista, uma linha ajuda quem é novo: *Não sabe por onde começar? Toque na caixa de uma tarefa para marcá-la ou no texto dela para editá-la.* Ela segue as [Dicas](/docs/configuration/#tips) do servidor, como no canal.

## A primeira linha

Esses botões agem sobre a lista inteira.

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guia** | Um guia curto da Activity, em cinco páginas. |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Editar a lista** | O título e a lista inteira como texto: veja [Editar a lista](#edit-the-list). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Limpar a lista** | Remove as tarefas concluídas: veja [Limpar a lista e Reabrir tudo](#clean-the-list-and-reopen-all). |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reabrir tudo** | Devolve as tarefas concluídas para pendentes; **Nova data** move os lembretes delas. |
| <img class="inline-ic" src="/icons/back.png" alt="" /> | **Sair** | Leva a lista de volta ao canal: veja [De volta ao canal](/docs/activity/#back-to-the-channel). |

Acima da linha, **Início** leva você ao [início do canal](/docs/activity/#the-home-of-the-channel), **News** <img class="inline-ic" src="/icons/news.png" alt="" /> abre a última novidade do TTM, e a engrenagem abre [as suas configurações](/docs/activity/#your-settings). Clonar, Download, Selar e Excluir não estão aqui: eles [ficam no canal](/docs/activity/#what-stays-in-the-channel).

## Marcar uma tarefa

**Toque na caixa** na frente de uma tarefa para marcá-la e toque de novo para reabri-la. Um grupo leva as subtarefas junto e fica marcado quando todas estão, como no canal. Cada tarefa que muda dispara o seu [webhook](#webhook), subtarefas e grupo incluídos, como no canal.

## O painel de uma tarefa

<picture class="screen-steps" data-schermata="activity-task-reminder">
  <img alt="A lista na Activity, com o ponteiro no texto da tarefa 4, Transmitir a final. Depois o painel dessa tarefa com Lembrete em azul: um aviso de que ao salvar você vira o proprietário, já que a tarefa não tem um, a data e a hora daqui a dez minutos, o fuso horário de Roma e Salvar." />
</picture>

**Toque no texto de uma tarefa** para abrir o painel dela, com o título *Escolha o que alterar na tarefa …*. Ele tem os botões da segunda linha do canal, **Chamar a atenção**, **Proprietário**, **Tag**, **Lembrete** e **Webhook**, e **Conteúdo**, que só existe aqui: no canal, o texto de uma tarefa se muda ou se exclui em **Atualização em bloco**. **Chamar a atenção** é um toque, explicado abaixo; cada um dos outros alterna entre três cores:

- <span class="c-grey">Cinza</span> — desligado.
- <span class="c-blue">Azul</span> — alterar: o painel mostra os campos e **Salvar**.
- <span class="c-red">Vermelho</span> — excluir: o painel mostra **Excluir**. Em uma tarefa sem nada para excluir, a frase no alto avisa, por exemplo *Nenhum proprietário para remover*, e **Excluir** continua desligado.

Um terceiro toque deixa o botão cinza de novo. Nada acontece até você tocar em **Salvar** ou **Excluir**. Depois de uma ação, o painel continua na mesma tarefa, com os botões cinza, pronto para a próxima alteração. Ele fecha com **Fechar**, com um toque fora dele ou sozinho, depois de 30 segundos sem atividade.

Enquanto o painel está aberto, a tarefa fica bloqueada para os outros: veja [Quem está editando o quê](#who-is-editing-what).

## Chamar a atenção<img class="inline-ic" src="/icons/nudge.png" alt="" />

**Toque nele** para lembrar na hora o proprietário da tarefa: o TTM envia no canal da lista uma mensagem que o menciona, com a tarefa. Não há uma segunda cor nem nada para salvar: o painel diz *Chamada de atenção enviada*, e a tarefa fica como estava. Diferente das outras alterações, cujas menções chegam com o resumo no fim da sessão, a chamada de atenção sai na hora.

## Conteúdo<img class="inline-ic" src="/icons/task.png" alt="" />

<picture class="screen-steps" data-schermata="activity-content">
  <img alt="O painel da tarefa 4, Transmitir a final, com o título Escolha o que alterar na tarefa 4 e o ponteiro em Conteúdo, o segundo botão. Depois Conteúdo fica azul: Texto da tarefa contém Transmitir a final, pronto para alterar. Embaixo, uma linha sobre como mencionar canais e cargos, depois Fechar e Salvar, ainda desligado." />
</picture>

**Azul** mostra o texto da tarefa, para alterá-lo, com os canais pelo nome, como `#general`. Proprietários, tags, lembretes e webhooks digitados ali são removidos: eles têm botões próprios. Um proprietário que o TTM não conhece não é salvo: a mensagem leva você até **Proprietário**.

**Vermelho** exclui a tarefa. Excluir um grupo com subtarefas pergunta antes, como no canal. A última tarefa de uma lista não pode ser excluída: uma lista não pode ficar vazia. Para excluir a lista inteira, use o canal.

## Proprietário<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="activity-owner">
  <img alt="O painel da tarefa 4, Transmitir a final, com o ponteiro em Proprietário, o terceiro botão. Depois Proprietário fica azul: a tarefa não tem proprietário, então Sam (você) já está escolhido. Embaixo, a busca de pessoas e cargos, depois Mia em Agora na Activity, para adicionar. Salvar já está ligado." />
</picture>

**Azul** mostra uma busca entre as pessoas e os cargos do servidor, com quem está na Activity em primeiro lugar. Toque em um nome para adicioná-lo, toque de novo para removê-lo e depois em **Salvar**. Remova todos os nomes e **Salvar** remove o proprietário, como faz o **Vermelho**.

**Para pegar uma tarefa** sem proprietário, pressione **Proprietário** até ficar azul: o seu nome já está escolhido, então **Salvar** deixa a tarefa com você.

Para dá-la a outra pessoa, toque no nome dela: ele toma o lugar do seu. Uma tarefa que já tem proprietário o mostra, e só muda se você escolher alguém.

Várias pessoas em uma tarefa exigem o Premium: veja [Premium](#premium).

**Vermelho** remove o proprietário, e o lembrete dele também: não sobra ninguém para recebê-lo. Se o lembrete ainda não disparou, o painel pede que você confirme antes.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="activity-tag">
  <img alt="A tarefa 4, Transmitir a final, tem as tags @Treinadores e @Mia; o ponteiro está em Tag, o quarto botão do painel dela. Depois Tag fica azul: @Treinadores e Mia já estão escolhidos, Sam (você) está adicionado depois deles. Então Salvar, já ligado, adiciona você." />
</picture>

**Azul** mostra as tags que a tarefa tem agora, já escolhidas. Adicione e remova pessoas ou cargos pela busca, até 25, e depois **Salvar**: a tarefa fica exatamente com o conjunto que você vê. Não há modo de sobrescrita nem edição ao vivo: você sempre parte das tags atuais.

**Para se adicionar às tags**, pressione **Tag** até ficar azul: se você não está entre as tags, o seu nome já está adicionado depois delas, então **Salvar** adiciona você. Para pôr a tag de outra pessoa, toque no nome dela: ele toma o lugar do seu. Se alguém mudar as tags enquanto você olha, **Salvar** adiciona você às tags novas mesmo assim.

Remova todas e **Salvar** remove todas as tags, como faz o **Vermelho**.

**Vermelho** remove todas as tags. De qualquer modo, uma tarefa feita só de tags as mantém, porque sem elas ficaria sem texto.

## Lembrete<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="activity-reminder">
  <img alt="O painel da tarefa 4 com Lembrete em azul: o aviso de que ao salvar você vira o proprietário, Data, Hora e o campo Fuso horário com o fuso de Roma, com o ponteiro em cima. Depois os fusos: a busca, Cidade, país, America/Sao_Paulo ou +5:30, e em Seus fusos horários Roma, o fuso deste dispositivo e do servidor." />
</picture>

**Azul** mostra **Data**, **Hora** e **Fuso horário** juntos, e as repetições quando se aplicam.

- Um lembrete **novo** começa dez minutos a partir de agora, com **Salvar** já ligado.
- Um lembrete **existente** mostra os valores dele. **Salvar** continua desligado até você mudar algo.

Toque em **Fuso horário** para escolhê-lo: pesquise por cidade, país, um nome como `Europe/Rome` ou um deslocamento como `+5:30`.

- *Seus fusos horários* lista os que importam para você: o deste dispositivo, o seu, o do servidor.
- Uma linha embaixo do campo diz de onde vem o fuso: o seu, o deste dispositivo ou o do servidor, com **Configurações** para escolher o seu. Um fuso diferente vale só para aquela data: veja [Seu fuso horário](/docs/reminders/#your-time-zone).
- *Neste dispositivo* mostra o mesmo momento na hora do seu dispositivo, quando o fuso é diferente.

**Vermelho** remove o lembrete.

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="activity-webhook">
  <img alt="O painel da tarefa 4, Transmitir a final, com o ponteiro em Webhook, o último botão. Depois Webhook fica azul: os webhooks do servidor pelo nome, cada um com o momento em que dispara: Resultados dos treinos na conclusão, Alertas da equipe técnica sempre. Nenhum está escolhido ainda, então Salvar está desligado." />
</picture>

Os webhooks são um recurso [Premium](/docs/premium/).

**Azul** lista os webhooks do servidor pelo nome, cada um com o momento em que dispara: *na conclusão*, *na reabertura* ou *sempre*. O endereço nunca aparece. Escolha um e depois **Salvar**.

**Vermelho** remove o webhook da tarefa.

## Editar a lista<img class="inline-ic" src="/icons/edit.png" alt="" />

<picture class="screen-steps" data-schermata="activity-edit">
  <img alt="A lista em que Leo é o proprietário da tarefa 3 e Sam o da tarefa 4, que tem um lembrete. O ponteiro está em Editar a lista, o segundo botão da primeira linha. Depois a janela Edite sua lista de atividades: em Título da lista está Torneio de sábado, em Lista de atividades a lista inteira como texto, com @Leo, @Sam e a data do lembrete. Embaixo do texto, a linha para alguém novo com Como escrever a lista, depois A lista fica bloqueada para os outros até você salvar ou cancelar. No fim, Cancelar e Salvar." />
</picture>

**Editar a lista** mostra o título e cada tarefa como texto, no formato explicado em [Editando uma lista à mão](/docs/writing-a-list/): o mesmo texto da **Atualização em bloco** do canal, lido pelas mesmas regras: pessoas, cargos e canais pelo nome, datas dos lembretes no seu fuso horário.

Uma linha embaixo do texto diz como adicionar alguém novo e leva a [Editando uma lista à mão](/docs/writing-a-list/#people-roles-and-channels-by-name). Altere o que precisar e salve.

## Limpar a lista<img class="inline-ic" src="/icons/clean.png" alt="" /> e Reabrir tudo<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="activity-clean">
  <img alt="A lista com duas tarefas marcadas, 1 Reservar os canais de voz e 2.1 Coletar as inscrições. O ponteiro está em Limpar a lista, o terceiro botão da primeira linha. Depois a janela Limpar a lista: Remover as 2 tarefas concluídas de Torneio de sábado? Embaixo: O resumo do fim da sessão vai mostrar o número de tarefas removidas. No fim, Cancelar e Limpar, em vermelho." />
</picture>

**Limpar a lista** pede que você confirme antes. O resumo no fim da sessão registra quantas tarefas você removeu. Sem nenhuma tarefa concluída, ou com todas concluídas, ela avisa e não muda nada.

<picture class="screen-steps" data-schermata="activity-reopen">
  <img alt="Todas as tarefas da lista estão marcadas e a barra verde está cheia; Transmitir a final também tem um lembrete. O ponteiro está em Reabrir tudo, o quarto botão da primeira linha. Depois a janela Reabrir tudo: Reabrir as 6 tarefas concluídas de Torneio de sábado? Todas as tarefas voltam a ficar pendentes e os webhooks associados serão chamados. Uma nota explica Nova data, que também move os lembretes. No fim, Cancelar, Nova data e Reabrir." />
</picture>

**Reabrir tudo** pede confirmação toda vez. **Nova data**, na mesma janela, move os lembretes das tarefas que você reabre. Reabrir dispara os webhooks de reabertura das tarefas que você reabre. O que as duas ações alteram: [Ações da lista](/docs/list-actions/).

## Limites e casos particulares

### Quando uma marcação é recusada

Quando uma marcação é recusada, um balão na caixa diz por quê: uma tarefa com proprietário só pode ser marcada por ele e por quem tem *Gerenciar mensagens* no canal (veja [Quem pode marcar uma tarefa](/docs/core-concepts/#who-can-tick-a-task)). Em uma tarefa que outra pessoa está editando, o balão diz quem.

### Quem pode ser chamado

Ela precisa de uma tarefa com proprietário que ainda não esteja concluída: sem isso, o painel avisa e não envia nada. Uma tarefa sua não recebe a chamada, porque ela serve para lembrar algo a outra pessoa: ali o botão fica cinza, também quando você está entre as pessoas de um cargo criado pelo TTM. A mesma pessoa pode receber uma chamada de atenção a cada 30 minutos em uma lista, como no canal: veja [Chamar a atenção](/docs/channel-tasks/#nudge).

### Premium

- Uma pessoa ou um cargo basta em todos os planos.
- Várias pessoas viram um cargo que o TTM cria, no Premium: veja [Os cargos que o TTM cria](/docs/owners-and-tags/#the-roles-ttm-creates). Quando algo falta, **Salvar** continua desligado e o painel diz por quê.

Os três menus de repetição aparecem no Premium, com a opção de [lembretes repetidos](/docs/reminders/#repeating-reminders-and-the-plan) ativada, ou quando o lembrete já se repete: veja [Os campos da repetição](/docs/reminders/#the-repetition-fields).

### Regras dos lembretes

**Salvar** continua desligado para uma data que já passou ou que está a menos de 5 minutos: *A data já passou* diz para escolher uma nova.

Uma tarefa marcada não pode ter lembrete. Em uma tarefa sem proprietário, o painel avisa que salvar torna você o proprietário dela.

### Webhooks que não existem mais

Um webhook que não existe mais aparece no alto, marcado como *não existe mais*, para você escolher outro. Se o servidor não tem nenhum, o painel avisa que eles são criados com [/config webhook](/docs/config-webhook/).

### A lista enquanto você a edita

A lista fica bloqueada para os outros desde o momento em que abre até você salvar ou cancelar: **Cancelar**, o ✕ e um toque fora a desbloqueiam. Ela fecha sozinha depois de 30 segundos sem atividade. Se o texto não pode ser salvo, os problemas aparecem embaixo dele: veja [Quando o texto não pode ser salvo](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Quem está editando o quê

<picture class="screen-steps" data-schermata="activity-lock">
  <img alt="O que os outros veem enquanto Sam edita a tarefa 4, Transmitir a final: a caixa dela está esmaecida, e o ponteiro está em cima. Depois o balão branco na caixa: @Sam está editando esta tarefa agora: tente de novo quando terminar." />
</picture>

Duas pessoas nunca alteram a mesma coisa ao mesmo tempo:

- Sua primeira alteração em uma tarefa a bloqueia para os outros. Um toque na caixa avisa quem está editando; as outras tarefas continuam livres.
- Enquanto alguém altera uma tarefa, **Editar a lista**, **Limpar a lista** e **Reabrir tudo** esperam e dizem por quem esperam.
- **Editar a lista** bloqueia a lista inteira: as caixas voltam quando terminar.

Quando outra pessoa altera uma tarefa, a linha dela se ilumina em verde por um momento, e assim você vê o que mudou.

Uma edição deixada parada por 20 segundos pergunta *Nenhuma atividade detectada: a edição será fechada em 10 segundos*; aos 30 ela fecha, e o que não foi salvo se perde. A leitura não tem limite de tempo.

Se alguém altera a mesma coisa logo antes de você salvar, você escolhe: **Sobrescrever**, que salva a sua alteração e perde a da outra pessoa; **Recarregar**, com o seu texto mantido abaixo para você copiar; ou **Cancelar**.

Tudo isso vale só na Activity. No canal a lista nunca é bloqueada: todos continuam usando a lista, e quem salva em segundo lugar escolhe. Os dois lugares comparados: [Quando duas pessoas editam a mesma lista](/docs/the-task-list/#when-two-people-edit-the-same-list).

## Para onde ir depois

- [A Activity](/docs/activity/) — como entrar, o início do canal e a volta ao canal.
- [Editando uma tarefa no canal](/docs/channel-tasks/) — os mesmos cinco botões, embaixo da lista no canal.
- [FAQ](/docs/troubleshooting/#in-the-activity) — respostas rápidas para os problemas mais comuns.
