---
title: "A lista no canal"
description: "A mensagem da lista em um canal do Discord: o seletor de marcação, a primeira linha de botões, Mais e o que acontece enquanto alguém a edita."
fonte: 58730ff4c878
---

Quando uma lista existe, o TTM mostra um **seletor de marcação** e **duas linhas de botões** embaixo dela. Quase nada aqui precisa de um comando: basta clicar. A primeira linha age sobre a lista inteira e é explicada aqui. A segunda age sobre uma única tarefa: veja [Editando uma tarefa no canal](/docs/channel-tasks/).

<picture class="screen-steps" data-schermata="list-map">
  <img alt="A lista Torneio de sábado no Discord, com quatro marcas numeradas à esquerda. O 1 agrupa a linha de ajuda sob as tarefas e a barra de progresso, o 2 aponta para o seletor de marcação, Marcar tarefa, o 3 para a primeira linha de botões, de Activity a Mais, e o 4 para a segunda linha, de Chamar a atenção a Webhook." />
</picture>

1. [Embaixo da lista](#under-the-list) — a linha de ajuda e a barra de progresso.
2. [O seletor de marcação](#the-check-selector) — marque uma tarefa ou escolha aquela em que um botão age.
3. [Linha 1](#row-1--acts-on-the-whole-list) — age sobre a lista inteira, incluindo [Mais](#whats-inside-more).
4. [Linha 2](#row-2--acts-on-a-single-task) — age sobre uma única tarefa.

## Embaixo da lista

A lista termina com uma **barra de progresso** fina: a parcela de caixas marcadas, tarefas e subtarefas juntas, em passos de 5%. Ela se move assim que uma caixa é marcada e só fica cheia quando todas estão. Uma lista selada a mantém, mostrando onde a lista parou.

Acima da barra, uma linha pequena ajuda quem é novo: *Não sabe o que os botões fazem? Mais → Guia*. **Guia**, em [Mais](#whats-inside-more), explica cada botão sem sair do Discord. Se a sua equipe não precisa dela, oculte as **Dicas** em [/config app](/docs/configuration/#tips): a linha some e a barra fica.

Enquanto a lista está bloqueada, a mesma linha diz quem a está editando e como desbloqueá-la, mesmo com as Dicas ocultas: veja [Quando a lista está bloqueada](#when-the-list-is-locked).

Enquanto a lista está na [Activity](/docs/activity/), a linha avisa, e **Entrar na Activity** é o único botão embaixo da lista.

## O seletor de marcação

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="O seletor de marcação sob a lista, Marcar tarefa, está aberto: o ponteiro está em 1 Reservar os canais de voz. Depois a lista com essa tarefa marcada e acinzentada, e a barra verde que começa a encher." />
</picture>

Acima dos botões fica o **seletor de marcação**: o menu suspenso que diz *Marcar tarefa*. Uma lista com mais de 25 tarefas tem dois menus: cada um mostra também a posição da última tarefa dele, por exemplo *Marcar tarefa · ...25*. Use-o para:

1. **Marcar tarefas como concluídas ou pendentes**: marque uma tarefa para concluí-la e desmarque para reabri-la. A caixa dela mostra <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> ou <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Escolher a tarefa sobre a qual um botão ativo age** (veja [a segunda linha](/docs/channel-tasks/#the-second-row)).

Marcar ou desmarcar um grupo faz o mesmo com as subtarefas dele. Concluir todas as subtarefas conclui o grupo. Uma tarefa com proprietário só pode ser marcada por ele e por quem tem *Gerenciar mensagens* no canal: veja [Quem pode marcar uma tarefa](/docs/core-concepts/#who-can-tick-a-task). Uma recusa chega só a quem escolheu a tarefa.

<div class="callout"><div class="callout-t">Mantenha os botões das tarefas desligados</div>Para marcar ou desmarcar tarefas, <strong>todos os botões da segunda linha precisam estar desligados</strong>. Se algum botão de tarefa estiver ativo (azul ou vermelho), escolher uma tarefa aplica essa ação em vez de marcá-la.</div>

## Linha 1: age sobre a lista inteira

Esses botões nunca tocam em uma única tarefa: eles agem sobre a **lista inteira**. O que cada ação faz, nos dois lugares: [Ações da lista](/docs/list-actions/).

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Abre a lista na Activity, uma janela dentro do Discord onde vocês trabalham nela juntos. Veja [A Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Atualização<br>em bloco** | Edita o título e a lista inteira como texto, em um só formulário. Para o proprietário, as tags, o lembrete ou o webhook de uma única tarefa, use a [segunda linha](#row-2--acts-on-a-single-task). Veja [Atualização em bloco](#bulk-update). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Limpar lista** | Remove todas as tarefas concluídas, depois de uma confirmação. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reabrir tudo** | Devolve todas as tarefas concluídas para pendentes. Você também pode mover os lembretes delas para uma nova data. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Mais** | Abre um painel com as ações de que você precisa menos, em duas seções: **Info** (a última novidade e o guia dentro do Discord) e **Ações** (clonar, baixar, selar ou excluir a lista). Quando a lista está bloqueada, você a desbloqueia por aqui. Enquanto o servidor tem uma novidade sem abrir, **Mais** fica animado: veja [O que há dentro de Mais](#whats-inside-more). |

### Atualização em bloco<img class="inline-ic" src="/icons/edit.png" alt="" />

**Atualização em bloco** abre um formulário com o título e a lista inteira como texto: uma linha por tarefa, no formato explicado em [Editando uma lista à mão](/docs/writing-a-list/). Altere o que precisar e envie.

- Pessoas, cargos e canais aparecem pelo nome, e as datas dos lembretes no seu fuso horário.
- Uma linha embaixo do texto diz como adicionar alguém novo: veja [Pessoas, cargos e canais pelo nome](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Enquanto o formulário está aberto, a lista fica bloqueada para todos os outros: veja [Quando a lista está bloqueada](#when-the-list-is-locked).

Se a lista mudou enquanto você a editava, o TTM pergunta o que fazer antes de salvar: veja [Quando a lista muda enquanto você a edita](#when-the-list-changes-while-you-edit-it). Se o texto não pode ser salvo, o TTM o mostra de volta com todos os problemas: veja [Quando o texto não pode ser salvo](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Limpar lista<img class="inline-ic" src="/icons/clean.png" alt="" />

Uma janela de confirmação diz quantas tarefas vão embora e o que vai com elas. Envie para confirmar, ou feche a janela para cancelar. O que Limpar remove e o que mantém: [Limpar](/docs/list-actions/#clean).

### Reabrir tudo<img class="inline-ic" src="/icons/reopen.png" alt="" />

O bot pergunta em uma mensagem que só você vê: **Reabrir**, **Nova data** ou **Cancelar**. **Nova data** abre a janela **Quando**, a mesma de um [lembrete](/docs/channel-tasks/#reminder): escolha a data para a qual o primeiro lembrete se move. O que Reabrir tudo altera: [Reabrir tudo](/docs/list-actions/#reopen-all).

Se alguém bloquear ou selar a lista antes de você confirmar, nada muda: veja [Quando a lista está bloqueada](#when-the-list-is-locked).

### O que há dentro de Mais<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="O ponteiro em Mais, o último botão da primeira linha. Depois o painel que só você vê: Info, com a última novidade, já lida, e o Guia; Ações na lista Torneio de sábado, com Clonar, Download, Selar e Excluir, cada uma com o que faz e o seu botão." />
</picture>

O Discord permite cinco botões por linha, então as ações de que você precisa menos ficam em um painel que só você vê. Ele tem duas seções, primeiro **Info** e depois **Ações**, e mostra só as opções que você pode usar:

**Info**

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | A última novidade sobre o TTM, no topo. Uma linha diz se **você** já leu, *Não lida* ou *Lida*, e abaixo vêm o título em negrito e a primeira frase do texto, seguida de «…». Se não há novidade, a opção não aparece. **News** fica <span class="c-blue">azul</span> e animado até você ler a novidade, e <span class="c-grey">cinza</span> com o ícone parado depois. Pressione-a para ler em uma mensagem que só você vê, como em [`/news`](/docs/commands/#news): para você ela passa a contar como lida, e o servidor deixa de receber o aviso (veja [Aviso de novidades](/docs/configuration/#news-notification)). A novidade seguinte volta você para *Não lida*. |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guia** | O guia rápido dentro do Discord, com um link de volta a esta documentação. |

**Ações**

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/unlock.png" alt="" /> | **Desbloquear** | Só enquanto a lista está bloqueada. Mostra quem está editando e liga de novo os botões da lista para todos. Veja [Quando a lista está bloqueada](#when-the-list-is-locked). |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Clonar** | Clona a lista para outro canal, mesmo com a lista bloqueada. Veja [Opções de clonagem](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Download** | Um arquivo `.txt` da lista, enviado **só para você**. Veja [Download](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Selar** | Mantém uma lista terminada no canal como registro, sem botões nem menus. Veja [Selar](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Excluir** | Exclui a lista **permanentemente**. Veja [Excluir](/docs/list-actions/#delete). |

O rodapé do painel não traz a linha das novidades não lidas: a novidade já está no topo.

O botão **Mais** sob a lista também se anima, enquanto o servidor tem uma novidade que ninguém abriu. Assim que alguém do servidor a abre, o botão para, mas só na próxima ação em cada lista: até lá, uma lista mantém a animação. Se você prefere **Mais** sempre parado, desligue [Aviso de novidades](/docs/configuration/#news-notification) em `/config app`: a novidade continua no topo do painel.

Selar e excluir não podem ser desfeitos, e o bot pede que você confirme antes. As duas ações exigem *Gerenciar mensagens* no canal: a mesma permissão que permite excluir a mensagem da lista à mão.

Sem ela, essas duas opções não aparecem. Guia, Clonar lista e Download aparecem para todos, e Desbloquear lista também quando a lista está bloqueada. News também aparece para todos, quando há uma novidade.

Enquanto a lista está bloqueada, Selar lista e Excluir lista não aparecem. Quem está editando salvaria em uma lista que não existe mais.

### Opções de clonagem<img class="inline-ic" src="/icons/clone.png" alt="" />

Quando você pressiona **Clonar** em **Mais**, os controles de clonagem substituem a primeira linha embaixo da lista, e o painel leva você até a lista:

- **Criar lista**: inicia a clonagem no canal que você escolheu no menu suspenso.
- **Opção de seleção**: mantém as marcações na cópia, ou não.
- **Opção de lembrete**: mantém os lembretes na cópia, ou não.
- **Sair**: volta ao painel da lista como estava. Se alguém estava editando a lista, ela continua bloqueada.

O menu suspenso oferece canais de texto e canais de voz. O que uma clonagem mantém e os limites do seu plano: [Clonar](/docs/list-actions/#clone).

## Linha 2: age sobre uma única tarefa

A segunda linha tem cinco botões (Chamar a atenção, Proprietário, Tag, Lembrete e Webhook). Proprietário, Tag, Lembrete e Webhook são interruptores de três estados: desligado, editar ou excluir; Chamar a atenção tem só desligado e ligado. Ligue um e depois escolha a tarefa. Para mudar ou excluir o texto de uma tarefa, use **Atualização em bloco** (primeira linha). Cada botão, seus formulários e seus menus: [Editando uma tarefa no canal](/docs/channel-tasks/).

## Quando a lista está bloqueada

<picture class="screen-steps" data-schermata="list-locked">
  <img alt="A lista Torneio de sábado enquanto Sam a edita, como todos os outros a veem. A última linha, no lugar da linha das Dicas, diz: 🔒 @Sam está editando a lista. Ficou bloqueada? Mais → Desbloquear. Sob a lista, o seletor de marcação e todos os botões menos Mais estão esmaecidos." />
</picture>

O TTM bloqueia a lista enquanto alguém a edita:

- na **Atualização em bloco**;
- no formulário do texto de uma tarefa;
- em um formulário de lembrete.

Para todos os outros, estes ficam desligados: o seletor de marcação, o botão Activity, **Atualização em bloco**, **Limpar lista**, **Reabrir tudo** e os botões das tarefas. **Mais** continua ligado, com **Clonar** dentro. **Mais** mostra quem está editando, e uma lista bloqueada não pode ser selada nem excluída por lá.

A última linha da lista também avisa: *🔒 @nome está editando a lista. Ficou bloqueada? Mais → Desbloquear*. Ela toma o lugar da linha das Dicas e aparece mesmo quando o seu servidor oculta as Dicas.

A menção mostra o nome e não avisa ninguém. Quando a lista é desbloqueada, a linha das Dicas volta, se o seu servidor a mostra.

Bloquear a lista também desliga **Proprietário**, **Tag** e **Webhook** se algum deles estava ligado: abra-o de novo pelo botão dele quando precisar.

Salvar o formulário desbloqueia a lista. Fechá-lo com **Cancelar** ou com o ✕ não desbloqueia, porque o Discord não avisa o bot: a **Atualização em bloco** e o formulário do texto de uma tarefa avisam isso na última linha. Então qualquer pessoa pode desbloquear a lista: abra **Mais** e pressione **Desbloquear** <img class="inline-ic" src="/icons/unlock.png" alt="" />.

Um administrador ainda pode selar, excluir ou regenerar uma lista bloqueada em [`/config lists`](/docs/config-lists/). Se isso acontecer enquanto você edita, a sua alteração não é salva. O bot avisa você e devolve o texto que você escreveu.

### Quando a lista muda enquanto você a edita

Alguém pode ter começado uma ação antes de você bloquear a lista: um lembrete ou o texto de uma tarefa. Quando essa pessoa termina, a alteração dela é aplicada, mas a lista continua bloqueada para você. **Mais** então diz quem a atualizou nesse meio-tempo.

Quando você salva a **Atualização em bloco**, o TTM confere se a lista ainda é a que você abriu. Se ela mudou, nada é salvo ainda. Uma mensagem que só você vê avisa, mostra o texto que você escreveu e oferece três opções:

- **Sobrescrever**: salva o seu texto. As atualizações feitas nesse meio-tempo se perdem.
- **Recarregar**: reabre a **Atualização em bloco** com a lista atualizada. O seu texto continua na mensagem, para você copiar.
- **Cancelar**: mantém a lista como está, com as atualizações, e a desbloqueia.

Se a lista for bloqueada ou selada antes de você confirmar Limpar ou Reabrir, nada muda. O bot avisa: *Agora esta lista não pode ser alterada*

## Para onde ir depois

- [Editando uma tarefa no canal](/docs/channel-tasks/) — a segunda linha: chamar a atenção, proprietário, tags, lembrete e webhook.
- [A Activity](/docs/activity/) — trabalhem juntos em uma lista, em uma janela dentro do Discord.
- [Editando uma lista à mão](/docs/writing-a-list/) — menções, proprietários, links e lembretes no texto da Atualização em bloco.
- [/config app](/docs/configuration/) — controle notificações, histórico e permissões.
- [FAQ](/docs/troubleshooting/#in-the-channel) — respostas rápidas para os problemas mais comuns.
