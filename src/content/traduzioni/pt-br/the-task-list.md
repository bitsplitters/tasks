---
title: "A lista no canal"
seoTitle: "Bot de checklist para Discord: a lista de tarefas compartilhada"
description: "A mensagem da lista em um canal do Discord: o seletor de marcação, a primeira linha de botões, Mais e o que acontece quando duas pessoas a editam ao mesmo tempo."
fonte: 00081eadf92f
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

Enquanto a lista está na [Activity](/docs/activity/), a linha avisa, e **Entrar na Activity** é o único botão embaixo da lista.

## O seletor de marcação

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="O seletor de marcação sob a lista, Marcar tarefa, está aberto: o ponteiro está em 1 Reservar os canais de voz. Depois a lista com essa tarefa marcada e acinzentada, e a barra verde que começa a encher." />
</picture>

Acima dos botões fica o **seletor de marcação**: o menu suspenso que diz *Marcar tarefa*. Use-o para:

1. **Marcar tarefas como concluídas ou pendentes**: marque uma tarefa para concluí-la e desmarque para reabri-la. A caixa dela mostra <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> ou <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Escolher a tarefa sobre a qual um botão ativo age** (veja [a segunda linha](/docs/channel-tasks/#the-second-row)).

Marcar ou desmarcar um grupo faz o mesmo com as subtarefas dele. Concluir todas as subtarefas conclui o grupo.

<div class="callout"><div class="callout-t">Mantenha os botões das tarefas desligados</div>Para marcar ou desmarcar tarefas, <strong>todos os botões da segunda linha precisam estar desligados</strong>. Se algum botão de tarefa estiver ativo (azul ou vermelho), escolher uma tarefa aplica essa ação em vez de marcá-la.</div>

## Linha 1: age sobre a lista inteira

Esses botões nunca tocam em uma única tarefa: eles agem sobre a **lista inteira**. O que cada ação faz, nos dois lugares: [Ações da lista](/docs/list-actions/).

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Abre a lista na Activity, uma janela dentro do Discord onde vocês trabalham nela juntos. Veja [A Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Atualização<br>em bloco** | Edita o título e a lista inteira como texto, em um só formulário. Para o proprietário, as tags, o lembrete ou o webhook de uma única tarefa, use a [segunda linha](#row-2--acts-on-a-single-task).
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Limpar lista** | Remove todas as tarefas concluídas, depois de uma confirmação. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reabrir tudo** | Devolve todas as tarefas concluídas para pendentes. Você também pode mover os lembretes delas para uma nova data. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Mais** | Abre um painel com as ações de que você precisa menos, em três seções: **News**, o **Guia** dentro do Discord e **Ações** (clonar, baixar, selar ou excluir a lista). Enquanto o servidor tem uma novidade sem abrir, **Mais** fica animado. |

### Atualização em bloco<img class="inline-ic" src="/icons/edit.png" alt="" />

**Atualização em bloco** abre um formulário com o título e a lista inteira como texto: uma linha por tarefa, no formato explicado em [Editando uma lista à mão](/docs/writing-a-list/). Altere o que precisar e envie.

- Pessoas, cargos e canais aparecem pelo nome, e as datas dos lembretes no seu fuso horário.
- Uma linha embaixo do texto diz como adicionar alguém novo: veja [Pessoas, cargos e canais pelo nome](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Enquanto o formulário está aberto, todos os outros continuam usando a lista: veja [Quando duas pessoas editam a mesma lista](#when-two-people-edit-the-same-list).

Se o texto não pode ser salvo, o TTM o mostra de volta com todos os problemas: veja [Quando o texto não pode ser salvo](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Limpar lista<img class="inline-ic" src="/icons/clean.png" alt="" />

Uma janela de confirmação diz quantas tarefas vão embora e o que vai com elas. Envie para confirmar, ou feche a janela para cancelar. O que Limpar remove e o que mantém: [Limpar](/docs/list-actions/#clean).

### Reabrir tudo<img class="inline-ic" src="/icons/reopen.png" alt="" />

O bot pergunta em uma mensagem que só você vê: **Reabrir**, **Nova data** ou **Cancelar**. **Nova data** abre a janela **Quando**, a mesma de um [lembrete](/docs/channel-tasks/#reminder): escolha a data para a qual o primeiro lembrete se move. O que Reabrir tudo altera: [Reabrir tudo](/docs/list-actions/#reopen-all).

### O que há dentro de Mais<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="O ponteiro em Mais, o último botão da primeira linha. Depois o painel que só você vê, em três seções: News, com a última novidade, já lida; Guia; e Ações na lista Torneio de sábado, com Clonar, Download, Selar e Excluir, cada uma com o que faz e o seu botão." />
</picture>

O Discord permite cinco botões por linha, então as ações de que você precisa menos ficam em um painel que só você vê. Ele tem três seções, **News**, **Guia** e **Ações**, e mostra só as opções que você pode usar:

**News** e **Guia**

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | A última novidade sobre o TTM. <span class="c-blue">Azul</span> e animado até você ler, <span class="c-grey">cinza</span> depois. A mesma de [`/news`](/docs/commands/#news). |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guia** | O guia rápido dentro do Discord, com um link de volta a esta documentação. |

**Ações**

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Clonar** | Copia a lista para outro canal. Veja [Opções de clonagem](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Download** | Um arquivo `.txt` da lista, enviado **só para você**. Veja [Download](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Selar** | Mantém uma lista terminada no canal como registro, sem botões nem menus. Veja [Selar](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Excluir** | Exclui a lista **permanentemente**. Veja [Excluir](/docs/list-actions/#delete). |

**Selar** e **Excluir** exigem *Gerenciar mensagens* no canal: a mesma permissão que permite excluir a mensagem da lista à mão.

Sem ela, essas duas opções não aparecem. Guia, Clonar e Download aparecem para todos, e News também, quando há uma novidade.

### Opções de clonagem<img class="inline-ic" src="/icons/clone.png" alt="" />

**Clonar**, em **Mais**, abre uma mensagem que só você vê. Enquanto isso, a lista mantém os botões, para você e para todos os outros. Na mensagem você escolhe:

- **O canal**, no menu: canais de texto e canais de voz. Assim que você escolhe um, o primeiro botão <img class="inline-ic" src="/icons/clone.png" alt="" /> acende e ganha o nome dele. Pressione-o para clonar a lista ali.
- **As marcações**, com a caixa <img class="inline-ic" src="/icons/ce_white.png" alt="" />: mantenha-as na cópia, ou não.
- **Os lembretes**, com o sino <img class="inline-ic" src="/icons/alertW.png" alt="" />: mantenha-os na cópia, ou não. O sino só aparece quando a lista tem lembretes.

Com as [dicas](/docs/configuration/#tips) ativadas, duas linhas pequenas na mensagem explicam a caixa e o sino.

O que uma clonagem mantém e os limites do seu plano: [Clonar](/docs/list-actions/#clone).

## Linha 2: age sobre uma única tarefa

A segunda linha tem cinco botões (Chamar a atenção, Proprietário, Tag, Lembrete e Webhook). Proprietário, Tag, Lembrete e Webhook são interruptores de três estados: desligado, editar ou excluir; Chamar a atenção tem só desligado e ligado. Ligue um e depois escolha a tarefa. Para mudar ou excluir o texto de uma tarefa, use **Atualização em bloco** (primeira linha). Cada botão, seus formulários e seus menus: [Editando uma tarefa no canal](/docs/channel-tasks/).

## Quando duas pessoas editam a mesma lista

Nos dois lugares funciona de um jeito diferente. **No canal a lista nunca é bloqueada**: todos continuam usando a lista enquanto você a edita. **Na Activity, uma pessoa por vez** muda uma tarefa, e os outros esperam a vez deles.

|  | No canal | Na Activity |
| :--- | :--- | :--- |
| **Enquanto alguém edita** | Os outros continuam usando a lista inteira: marcações, menus e botões. | Os outros não podem mexer nessa tarefa, ou na lista inteira durante **Editar a lista**. Eles veem quem está editando. |
| **Duas pessoas na mesma tarefa** | As duas podem mudá-la. Quem salva em segundo lugar escolhe o que fica. | A segunda espera a primeira terminar. |
| **Como o bloqueio acaba** | Não há bloqueio. | Sozinho: quando essa pessoa salva ou cancela, depois de 30 segundos sem nenhum toque, ou quando ela sai. |

O motivo está em como o Discord funciona. Ele não avisa o bot quando alguém fecha um formulário sem enviar, então no canal um bloqueio ficaria ali para todos. A Activity é uma página à parte, e avisa o TTM quando alguém para ou sai.

### No canal

Enquanto você escreve na **Atualização em bloco**, ou escolhe a data de um lembrete, os outros continuam trabalhando na lista. Quando você salva a **Atualização em bloco**, o TTM junta as duas coisas: o seu texto e as marcações, os proprietários, as tags, os lembretes e os webhooks que mudaram nesse meio-tempo.

Ele só pergunta quando não consegue manter as duas, porque alguém mudou uma tarefa que você também mudou, ou adicionou, removeu ou reescreveu tarefas. Nesse caso nada é salvo ainda: uma mensagem que só você vê diz quem atualizou a lista, mostra o texto que você escreveu e oferece três opções:

- **Sobrescrever**: salva o seu texto. As atualizações feitas nesse meio-tempo se perdem.
- **Recarregar**: reabre a **Atualização em bloco** com a lista atualizada. O seu texto continua na mensagem, para você copiar.
- **Cancelar**: mantém a lista como está, com as atualizações.

### Na Activity

A partir da sua primeira mudança, uma tarefa fica com você até salvar ou cancelar, e os outros ficam sabendo quem está editando. O que espera, e por quanto tempo: [Quem está editando o quê](/docs/activity-list/#who-is-editing-what).

## Limites e casos particulares

### Marcar tarefas

- Uma lista com mais de 25 tarefas tem dois menus: cada um mostra também a posição da última tarefa dele, por exemplo *Marcar tarefa · ...25*.
- Uma tarefa com proprietário só pode ser marcada por ele e por quem tem *Gerenciar mensagens* no canal: veja [Quem pode marcar uma tarefa](/docs/core-concepts/#who-can-tick-a-task). Uma recusa chega só a quem escolheu a tarefa.

### O painel Mais

- O rodapé do painel não traz a linha das novidades não lidas: a novidade já está no topo.
- O botão **Mais** sob a lista também se anima, enquanto o servidor tem uma novidade que ninguém abriu. Assim que alguém do servidor a abre, o botão para, mas só na próxima ação em cada lista: até lá, uma lista mantém a animação. Se você prefere **Mais** sempre parado, desligue [Aviso de novidades](/docs/configuration/#news-notification) em `/config app`: a novidade continua no topo do painel.

### Quando a lista muda enquanto você a edita

- O TTM mantém as atualizações dos outros sem perguntar só quando eles deixaram o título e o texto das tarefas como estavam. Se alguém adicionou, removeu, moveu ou reescreveu uma tarefa, por exemplo com **Limpar lista** ou a partir de uma mensagem, ele pergunta.
- A mensagem diz o nome da última pessoa que atualizou a lista. Quando o TTM não sabe, por exemplo porque reiniciou nesse meio-tempo, ela só diz que a lista foi atualizada.
- Se a lista for selada, excluída ou levada para a Activity enquanto você escreve, nada é salvo. O bot avisa você e devolve o texto que você escreveu.
- Um lembrete segue a tarefa dele: se outras tarefas forem adicionadas ou removidas enquanto você escolhe a data, ele vai mesmo assim para a que você escolheu. Se essa tarefa foi concluída ou removida, ou se o lembrete dela mudou, o seu não é salvo e o TTM diz por quê.
- Se a lista for selada antes de você confirmar **Limpar lista** ou **Reabrir tudo**, nada muda, e o TTM avisa você.

## Para onde ir depois

- [Editando uma tarefa no canal](/docs/channel-tasks/) — a segunda linha: chamar a atenção, proprietário, tags, lembrete e webhook.
- [A Activity](/docs/activity/) — trabalhem juntos em uma lista, em uma janela dentro do Discord.
- [Editando uma lista à mão](/docs/writing-a-list/) — menções, proprietários, links e lembretes no texto da Atualização em bloco.
- [/config app](/docs/configuration/) — controle notificações, histórico e permissões.
- [FAQ](/docs/troubleshooting/#in-the-channel) — respostas rápidas para os problemas mais comuns.
