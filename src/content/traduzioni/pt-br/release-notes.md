---
title: "Notas de versão"
description: "As novidades do Team Tasks Manager, da mais recente para a mais antiga."
fonte: 4b355d7998bb
---

Toda mudança que você vê no Discord está listada aqui, da mais recente para a mais antiga. Cada item leva à página que o explica.

## 2.13.3 — Mensagens que dizem o que está errado

Released 2026-12-31

- **[Uma tarefa longa demais tem a própria mensagem](/docs/writing-a-list/#title-and-list-size)** — uma tarefa pode ter até 1000 caracteres, tags incluídas. Quando uma é mais longa, o TTM agora diz qual é, o tamanho dela e como começa. Antes ele dizia que a lista inteira era longa demais.
- **[Feito e Adiar, quando a lista não está mais no canal](/docs/reminders/#done-and-snooze-the-exceptions)** — se alguém excluiu a mensagem da lista, o lembrete nas suas mensagens diretas agora avisa e explica como trazê-la de volta. Antes você só via um erro interno.
- **[A Activity, onde o TTM não pode ler o canal](/docs/activity/#when-the-list-doesnt-open)** — quando falta ao TTM *Ver canal* ou *Ver histórico de mensagens*, **Activity** agora diz qual permissão adicionar e como. Antes a Activity abria e parava em um erro interno.
- **[A Activity explica por que precisa da sua autorização](/docs/activity/#your-status-on-discord)** — se você recusar o pedido do Discord, agora uma tela diz para que serve a autorização e o que você compartilha com o TTM. Dali você pode aceitar um segundo pedido, limitado à confirmação da sua identidade. Antes o Discord repetia a pergunta na hora e uma segunda recusa terminava em um erro genérico.
- **[As permissões têm o nome que você lê no Discord](/docs/core-concepts/#the-permissions-ttm-asks-for)** — em alemão, francês, espanhol e português, algumas permissões tinham outro nome nas mensagens do TTM: eram difíceis de achar nas configurações do Discord.

## 2.13.2 — Uma lista de listas abre para leitura

Released 2026-12-30

- **[Abrir uma lista de listas na Activity não ocupa a lista](/docs/activity-lists-of-lists/#who-is-editing)** — **Activity**, embaixo de uma lista de listas no canal, agora abre a lista só para leitura, com **Editar** embaixo. Antes ia direto para o editor: enquanto você só lia, ninguém mais podia editar.
- **[O TTM diz qual é o canal que não vê](/docs/troubleshooting/#the-bot-says-a-permission-is-missing)** — quando falta a ele *Ver canal*, por exemplo no canal para onde você quer clonar uma lista, a mensagem agora diz o nome desse canal. Antes ele aparecia como *#hidden*.

## 2.13.1 — A Activity pergunta antes de lembrar de você

Released 2026-12-29

- **[Lembrar de mim neste dispositivo](/docs/activity/#your-settings)** — o acesso que o Discord dá ao TTM só fica no seu dispositivo se você ativar esta opção. Assim a Activity abre mais rápido: no celular, em cerca de 1 segundo em vez de 5. A Activity pergunta uma vez, e você pode mudar de ideia nas configurações dela. Antes, o acesso era guardado por 7 dias sem perguntar.
- **[Uma lista oculta volta com um botão](/docs/troubleshooting/#the-list-is-gone-and-only-its-buttons-are-left)** — o **×** que o Discord mostra na mensagem oculta o conteúdo da lista para todos, e só restam os botões. Agora, qualquer que seja o botão que você pressionar, o TTM diz o que aconteceu. Se você tem *Gerenciar mensagens* no canal, também aparece **Regenerar**, que publica a lista de novo no fim do canal. Antes, nada dizia como recuperá-la. O mesmo vale para as listas de listas.

## 2.13.0 — No canal a lista não é mais bloqueada

Released 2026-12-28

- **[A lista continua acesa enquanto alguém a edita](/docs/the-task-list/#when-two-people-edit-the-same-list)** — no canal, **Atualização em bloco**, um lembrete e **Clonar** não bloqueiam mais a lista: todos continuam marcando tarefas e usando todos os botões. Quando você salva a **Atualização em bloco**, as marcações, os proprietários, as tags, os lembretes e os webhooks que mudaram nesse meio-tempo ficam, junto com o seu texto. Antes, a lista apagava para todos até alguém salvar ou pressionar **Desbloquear**.
- **[Você só escolhe quando duas mudanças se chocam](/docs/the-task-list/#in-the-channel)** — se alguém mudou uma tarefa que você também mudou, ou adicionou, removeu ou reescreveu tarefas, o TTM diz quem atualizou a lista e pergunta: **Sobrescrever**, **Recarregar** ou **Cancelar**.
- **[Clonar abre em uma mensagem só para você](/docs/the-task-list/#clone-options)** — o canal, as marcações e os lembretes da cópia ficam em uma mensagem que só você vê. Antes eles ocupavam o lugar dos botões da lista, para todos. A mensagem mostra como a cópia vai ficar e muda a cada clique.
- **[Um lembrete segue a tarefa dele](/docs/the-task-list/#when-the-list-changes-while-you-edit-it)** — se tarefas forem adicionadas ou removidas enquanto você escolhe a data, o lembrete vai mesmo assim para a que você escolheu.
- **[A Activity não espera o canal](/docs/the-task-list/#in-the-activity)** — você pode levar uma lista para lá mesmo enquanto alguém a edita no canal. Lá dentro, cada tarefa continua sendo editada por uma pessoa de cada vez, e os outros veem quem é.
- **[O mesmo para as listas de listas](/docs/lists-of-lists/#editing-and-deleting)** — no canal, duas pessoas podem abrir **Editar** ao mesmo tempo. Se nesse meio-tempo a lista de listas mudou, o TTM não salva, devolve o seu texto e mostra como ela está agora.
- **[Mais tem três seções](/docs/the-task-list/#whats-inside-more)** — **News**, **Guia** e **Ações**. **Desbloquear** não existe mais, porque não resta nada para desbloquear.
- **[As listas que ficaram bloqueadas voltam a acender](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — uma lista que uma versão anterior deixou bloqueada recupera os botões assim que alguém abre **Mais**, ou na primeira mudança.
- **[Caixas escritas como no GitHub também valem](/docs/writing-a-list/#tasks-and-subtasks)** — `- [ ]` agora é uma tarefa a fazer, como `- []`. Antes, os colchetes ficavam no texto da tarefa.

## 2.12.1 — Lembretes, chamadas de atenção e tarefas de uma mensagem, corrigidos

Released 2026-12-26

- **[Um lembrete não cobre a alteração de outra pessoa](/docs/channel-tasks/#reminder)** — se a tarefa é concluída enquanto você escolhe a data, ou alguém coloca, muda ou remove o lembrete dela, o seu não é salvo e o TTM diz o que mudou. Antes o seu substituía o da outra pessoa, ou ficava em uma tarefa concluída, onde nunca toca.
- **[Chamar a atenção diz como dar um proprietário a uma tarefa](/docs/channel-tasks/#nudge-rules)** — quando a lista não tem nenhuma tarefa para chamar a atenção, a mensagem do TTM mostra os passos, com o botão em que você deve clicar.
- **[Chamar a atenção na Activity, quando ninguém é avisado](/docs/channel-tasks/#nudge-rules)** — se o proprietário é um cargo que ninguém pode mencionar nesse canal, o painel agora diz que ninguém foi avisado e como resolver. Antes ele só dizia *Chamada de atenção enviada*.
- **[Adicionar a uma lista, sem os sinais de títulos e citações](/docs/from-a-message/#add-to-a-list)** — o `#` de um título, o `>` de uma citação e o `-#` de um texto pequeno não vão mais parar na tarefa. **Criar lista da mensagem** agora tira também o último.

## 2.11.0 — O TTM agora fala japonês

Released 2026-12-21

- **[Japonês](/docs/commands/#command-names-in-your-language)** — se o seu Discord está em japonês, o TTM também está: comandos, botões, mensagens e a Activity, sem nada para configurar. O comando para criar uma lista é `/リスト作成`.

## 2.10.1 — A Activity e o canal, corrigidos

Released 2026-12-18

- **[A Activity aberta vai para a lista](/docs/activity/#open-a-list-in-the-activity)** — com a Activity já aberta no canal, **Activity** sob uma lista, ou **Entrar na Activity**, leva a sua janela para essa lista. Antes nada mudava, e depois de 30 segundos o TTM dizia que ainda não via a Activity.
- **[Onde o Discord não oferece a Activity](/docs/activity/#when-the-list-doesnt-open)** — a mensagem do TTM chega até você mesmo quando o Discord perde a primeira resposta: antes você só via o erro do Discord sobre uma interação que falhou.
- **[Duas contas no mesmo navegador](/docs/activity/#open-a-list-in-the-activity)** — na Activity cada conta entra como ela mesma. Com duas contas do Discord do mesmo servidor no mesmo navegador, a segunda entrava como a primeira e salvava no nome dela.
- **[Chamar a atenção na Activity, na sua própria tarefa](/docs/activity-list/#who-can-be-nudged)** — o botão fica cinza numa tarefa sua, também quando você está entre as pessoas de um cargo criado pelo TTM. Antes ele parecia aceso e só o bot recusava.
- **[Chamar a atenção com o estado mantido](/docs/channel-tasks/#nudge)** — com [Manter o estado após a seleção](/docs/configuration/#keep-the-state-after-a-selection) ligado, **Chamar a atenção** continua azul depois de cada chamada: você pode chamar a atenção de outra pessoa na hora.
- **[Um cargo que ninguém pode mencionar](/docs/channel-tasks/#nudge-rules)** — uma chamada de atenção para ele não inicia mais a espera de 30 minutos: assim que o cargo puder ser mencionado, você pode chamar de novo na hora.
- **[Uma lista não se esvazia por engano](/docs/the-task-list/#bulk-update)** — **Atualização em bloco** salva sem nenhuma tarefa dá um aviso, devolve o que você escreveu e desbloqueia a lista. Antes a lista era salva vazia: você recebia um erro interno e daí em diante cada marcação falhava. Para excluir uma lista, use **Mais → Excluir**. Também em `/criar-lista` uma lista precisa de pelo menos uma tarefa.
- **[O segundo Enviar salva](/docs/the-task-list/#bulk-update)** — quando o Discord deixa aberto o formulário de **Atualização em bloco** depois de **Enviar**, porque a primeira resposta chegou tarde, um segundo **Enviar** salva. Antes o TTM dizia que o formulário era antigo demais.
- **[Os formulários abrem limpos](/docs/list-actions/#clone)** — **Clonar**, a nova data de **Reabrir tudo** e o formulário do lembrete mostram sempre os valores do TTM. O Discord recolocava o que você tinha digitado num formulário fechado com **Cancelar**.
- **Títulos com uma menção** — uma lista com `@everyone`, `@here` ou uma menção no título mantém o link nas notificações, no histórico e no `/config lists`. Antes a linha mostrava os colchetes e o endereço.
- **[Um webhook novo mantém o nome](/docs/config-webhook/#creating-a-webhook)** — quando você cria um webhook com `/config webhook`, as sugestões propõem o nome que você digitou: o Enter não o troca mais por um webhook existente.
- **[O Tutorial termina com uma lição que você consegue fazer](/docs/getting-started/#2-create-your-first-list)** — sem *Gerenciar mensagens*, a última lição convida você a escrever a sua própria lista, em vez de pedir que exclua a lista de treino em **Mais**, onde só quem tem a permissão vê **Excluir**.

## 2.10.0 — Todas as suas listas num só olhar

Released 2026-12-14

- **[Lista de listas](/docs/lists-of-lists/)** (Premium) — uma mensagem só reúne listas de tarefas do servidor, inclusive de outros canais, sozinhas ou em grupos. Use `/criar-lista` com **`tipo`** em **Lista de listas** e mova as listas que você quiser de **Listas não usadas** para **A lista de listas**. Cada linha mostra quanto está feito da lista dela, do vermelho ao verde, e a ↗ dela leva você à lista com um clique. Uma lista completa fica pequena e cinza, como uma tarefa concluída. **Atualizar** redesenha a mensagem com as listas como estão agora; **Editar** permite mudá-la, uma pessoa por vez.
- **[Lista de listas na Activity](/docs/activity-lists-of-lists/)** — **Activity**, embaixo da mensagem, a abre na Activity, onde você a organiza sem escrever: você arrasta as linhas para o lugar delas. Lá ela se atualiza sozinha enquanto as listas dela mudam. **Nova lista**, no início do canal, cria uma do zero, e o início mostra as listas de listas numa parte só delas, acima das listas de tarefas.
- **[Listas de listas em /config lists](/docs/lists-of-lists/#in-config-lists)** — vêm primeiro, por título. **Regenerar** publica a mensagem de novo no fim do canal dela; **Excluir** funciona como numa lista de tarefas.
- **[Histórico em um canal à sua escolha](/docs/configuration/#history-tracking)** — no `/config app`, **Rastreamento do histórico** tem uma opção nova, **Em um canal à sua escolha**: os tópicos do histórico de todas as listas vão para o canal que você escolher, e as listas dos canais de voz finalmente têm o delas. Cada lista muda para lá na sua próxima ação, com um link para o tópico anterior. Quem vê esse canal vê o histórico de todas as listas: escolha um que só as pessoas certas vejam.
- **[Servidor do Discord na novidade da Activity](/docs/activity/#the-home-of-the-channel)** — a janela da novidade na Activity tem **Servidor do Discord** embaixo à esquerda, o mesmo botão que fica sob a novidade do `/news`: ele abre o nosso servidor de suporte.

## 2.9.0 — De uma mensagem a uma tarefa

Released 2026-12-09

- **[Adicionar a uma lista](/docs/from-a-message/#add-to-a-list)** — clique com o botão direito em uma mensagem, ou mantenha-a pressionada no celular, abra **Apps** e escolha **Adicionar a uma lista**: a mensagem vira uma tarefa no fim de uma lista do canal, com um link de volta. Se houver várias listas no canal, o TTM pergunta qual.
- **[Criar lista da mensagem](/docs/from-a-message/#new-list-from-message)** — no mesmo menu, abre o formulário de criação do `/criar-lista` preenchido com a mensagem: a primeira linha vira o título, as outras viram tarefas e os itens recuados, subtarefas. Corrija o que precisar e salve.
- **[Feito e Adiar no lembrete](/docs/reminders/#done-and-snooze-in-the-direct-message)** — a mensagem direta de um lembrete tem **Feito**, que conclui a tarefa como quando você a marca no canal, e **Adiar…**, que move o lembrete em 15 minutos, 1 hora, 3 horas ou 1 dia. Um lembrete repetido só tem **Feito**, que encerra a série; um lembrete para um cargo não muda.
- **[A Activity abre mais rápido](/docs/activity/#open-a-list-in-the-activity)** — a partir da segunda vez no mesmo dispositivo, a Activity reaproveita por 7 dias o seu acesso ao Discord da vez anterior. A lista aparece na hora, sem esperar a mensagem do canal: no celular, cerca de um segundo em vez de cinco. Os nomes que o TTM não lembra chegam um instante depois.

## 2.8.0 — Chame a atenção com um clique

Released 2026-12-01

- **[Chamar a atenção](/docs/channel-tasks/#nudge)** — a segunda fileira começa com **Chamar a atenção**, no lugar de **Conteúdo**. Clique até ficar azul e escolha uma tarefa com proprietário: o TTM publica no canal uma mensagem que menciona o proprietário, com a tarefa. Uma chamada a cada 30 minutos para a mesma pessoa em uma lista; a limpeza das notificações deixa a mensagem no lugar até a tarefa ser marcada ou excluída.
- **[Chamar a atenção na Activity](/docs/activity-list/#nudge)** — o painel da tarefa também tem **Chamar a atenção**, ativo quando a tarefa tem um proprietário que não é você e não está concluída. A mensagem vai para o canal da lista, com a mesma espera de 30 minutos.
- **[Conteúdo sai do canal](/docs/the-task-list/#bulk-update)** — para mudar ou excluir uma tarefa no canal, use **Atualização em bloco**; na Activity, **Conteúdo** continua. Em uma lista publicada antes da 2.8.0, o botão antigo redesenha a fileira nova e diz aonde ir. O tutorial e o Guia também usam **Atualização em bloco**.
- **[Links e emojis pelo nome](/docs/writing-a-list/#links-and-emoji-by-name)** — na **Atualização em bloco**, em **Editar a lista** e em **Conteúdo** da Activity, um link aparece como `[texto](🔗1)` e um emoji do servidor como `:nome:`; ao salvar, voltam a ser o endereço e o código. Uma lista com muitos links que não cabia no formulário agora abre e salva.
- **[Mais em duas seções](/docs/the-task-list/#whats-inside-more)** — **Mais** abre com **Info**: a última novidade, com o título e a primeira frase, depois o **Guia**. Em seguida vêm as **Ações**: Desbloquear, Clonar, Download, Selar e Excluir. **News** abre a novidade em uma mensagem nova, e o painel continua.
- **Novidades que você não perde** — quando sai uma novidade, **Mais** sob as listas se acende até alguém do servidor abri-la. No painel, uma linha diz se você já leu: **News** fica azul e animado até você ler, cinza depois. A página inicial do `/help` mostra a mesma novidade embaixo. Na Activity, a novidade tem o próprio botão **News** no canto superior direito, com um cometa em volta até você ler. Para deixar **Mais** parado, desligue [Aviso de novidades](/docs/configuration/#news-notification) em `/config app`.

### Bugs corrigidos

- **[As datas do Discord não somem mais](/docs/writing-a-list/#links-and-emoji-by-name)** — uma data do Discord colada no texto de uma tarefa, como `<t:1765213200:F>`, vira a data escrita com o fuso horário de quem salva, em vez de sumir. O mesmo vale para um arquivo importado com `/criar-lista`.

## 2.7.0 — Entre nas tags com um clique

Released 2026-11-27

- **[Entre nas tags com um clique](/docs/channel-tasks/#tag)** — no canal, clique em **Tag** até ficar azul e depois escolha uma tarefa, sem escolher ninguém: você entra nas tags dela, depois das que ela já tem. Se escolher uma tarefa em que você já está, você sai: só você, as outras ficam. Antes, o menu vazio era recusado. O canal mostra o que você fez sem mencionar você. Com [Manter o estado após a seleção](/docs/configuration/#keep-the-state-after-a-selection) ativado, uma tarefa escolhida com o menu vazio carrega as tags dela no menu, como antes.
- **[Na Activity, Tag adiciona você](/docs/activity-list/#tag)** — pressione **Tag** numa tarefa em que você não está entre as tags: o seu nome já está adicionado depois das outras, então **Salvar** adiciona você. Para pôr a tag de outra pessoa, toque no nome dela: ele toma o lugar do seu. Se alguém mudar as tags enquanto você olha, **Salvar** adiciona você às tags novas mesmo assim.
- **[Pergunte quem topa](/docs/tips/#ask-whos-in)** — escreva uma pergunta como uma tarefa, por exemplo *Quem topa um 1v1 hoje à noite?*, e se adicione às tags dela. Quem topar marca a tarefa, e a notificação menciona você.

## 2.6.1 — O guia no seu idioma

Released 2026-11-26

- **O guia no seu idioma** — os links nas mensagens do TTM abrem o site no idioma em que o TTM fala com você. Em italiano, alemão, francês, espanhol ou português, o guia, estas notas de versão e as páginas Beta e Premium abrem nesse idioma, seja qual for o idioma do seu navegador.
- **[As notificações antigas também saem](/docs/configuration/#notification-mode)** — quando o modo de notificação exclui notificações, agora as com mais de 14 dias também saem. O Discord se recusava a excluí-las em bloco, então elas ficavam no canal: agora o TTM as remove aos poucos, a cada notificação nova.
- **[Arquivos antigos voltam a ser importados](/docs/commands/#create-list)** — um arquivo do **Download** de uma lista criada antes de 4 de outubro de 2026, com um título de mais de 90 caracteres, não trava mais o `/criar-lista`: o TTM encurta o título para 90 caracteres. Quando um canal do arquivo é um post de fórum arquivado, a mensagem diz para você reabri-lo.
- **[`@nome:` no meio de uma tarefa fica como texto](/docs/writing-a-list/#owners-the-mention-with-a-colon)** — um nome seguido de dois-pontos define o proprietário só no início da tarefa. No resto, ele fica como você escreveu: ninguém vira proprietário por engano. Para mencionar alguém ali, deixe um espaço antes dos dois-pontos: `@Ava :`.

## 2.6.0 — Seu fuso horário, em todo lugar

Released 2026-11-24

- **[Escolha seu fuso horário uma vez só](/docs/my-timezone/)** — **/my timezone**, em qualquer servidor, mostra o seu fuso horário e de onde ele vem. **Escolher** define o seu, e o TTM o propõe em todos os servidores, no canal e na Activity. **Remover meu fuso** volta para o proposto.
- **[Um fuso diferente vale só para aquela data](/docs/my-timezone/)** — o fuso que você deixa em um lembrete não passa mais a ser o seu, e o TTM esquece os que tinha aprendido assim: ele só propõe o seu depois que você o escolhe. Sob o fuso horário do **Quando**, uma linha diz de onde vem o fuso e como escolher o seu.
- **[Na Activity também](/docs/activity/#your-settings)** — a engrenagem mostra o seu fuso horário em **Para você, em todo lugar**, igual ao `/my timezone`. Sob o fuso horário de um lembrete, a linha leva até lá.

## 2.5.0 — Nomes no lugar de códigos

Released 2026-11-23

- **[Pessoas, cargos e canais pelo nome](/docs/writing-a-list/#people-roles-and-channels-by-name)** — **Atualização em bloco** mostra `@Ava`, `@Moderadores` e `#geral` no lugar dos códigos do Discord, e o formulário **Conteúdo** mostra os canais pelo nome. Escreva `@` e um nome para cada cargo e canal, e para quem já está na lista. Adicione alguém novo com **Proprietário** ou **Tag**, ou escreva o código da pessoa. Um nome que o TTM não conhece continua sendo texto, exceto como proprietário: nesse caso o TTM avisa e não salva nada.
- **[Conteúdo é só o texto](/docs/activity-list/#content)** — o formulário **Conteúdo** não mostra mais as tags da tarefa, como na Activity: elas ficam na tarefa, e **Tag** as muda. Uma tag digitada no formulário é removida, e o TTM avisa.
- **[Datas de lembrete legíveis](/docs/writing-a-list/#reminders-in-the-text)** — no texto de uma lista, a data de um lembrete é `2026-12-08 18:00`, no seu fuso horário, no lugar de um código. Mude-a e salve, e o lembrete se move. Para manter um horário que alguém passou para você no fuso dele, escreva o fuso depois: `2026-12-08 18:00 America/New_York`.
- **[O guia a um clique](/docs/writing-a-list/#people-roles-and-channels-by-name)** — sob o texto da **Atualização em bloco** e do `/criar-lista`, uma linha diz como adicionar alguém novo e leva ao guia. Quando um nome ou uma data não pode ser salvo, a mensagem leva à parte do guia que o explica.
- **[Na Activity também](/docs/activity-list/#edit-the-list)** — **Editar a lista** mostra os nomes e as datas no seu fuso horário. Sob o texto, **Editar a lista** e **Nova lista** têm a mesma linha, com o link para o guia. Agora os links abrem, no texto de uma tarefa e nas mensagens: o Discord pergunta antes de tirar você de lá.
- **[Os códigos continuam funcionando](/docs/writing-a-list/#the-codes-behind-the-names)** — um código que você escreve ou cola é salvo como está, e o arquivo do Download mantém os códigos, então os arquivos de antes são importados como são.

## 2.4.1 — Webhooks e datas, corrigidos

Released 2026-11-21

- **[Webhooks com aspas no texto](/docs/config-webhook/#tokens)** — uma tarefa, uma variável ou um nome com aspas, uma barra invertida ou uma quebra de linha não quebra mais o corpo da chamada: o TTM escapa o valor, então o serviço recebe um JSON válido.
- **[Todo formato de `@time` define o lembrete](/docs/writing-a-list/#reminders-in-the-text)** — as datas nos estilos `s` e `S` do Discord, a data curta com a hora, agora contam como a data do lembrete. `S` é o primeiro formato do menu `@time`: até agora o TTM não o via, então o lembrete era contado a partir do momento em que você salvava, e a data ficava no texto.

## 2.4.0 — A segunda linha mostra o caminho

Released 2026-11-20

- **[O vermelho mostra só o que você pode remover](/docs/channel-tasks/#the-second-row)** — com **Proprietário**, **Tag**, **Lembrete** ou **Webhook** em vermelho, o seletor de tarefas lista só as tarefas que têm um proprietário, tags, um lembrete ou um webhook a remover. Se nenhuma tem, o seletor fica desligado e diz isso, por exemplo *Nenhum proprietário para remover*, e você recebe uma nota sobre o que fazer em vez disso.
- **[A Activity também diz isso](/docs/activity-list/#the-panel-of-a-task)** — no modo vermelho, o painel de uma tarefa sem nada a remover diz isso no alto, e **Excluir** continua desligado.
- **[Conteúdo e Lembrete dizem o que vem a seguir](/docs/channel-tasks/#the-second-row)** — aperte **Conteúdo** ou **Lembrete** e uma mensagem que só você vê diz qual tarefa escolher no seletor acima dos botões, com um botão que leva você de volta à lista. Ela para depois que você escolhe uma tarefa desse jeito, em qualquer servidor.

## 2.3.0 — As listas novas se anunciam

Released 2026-11-19

- **[Uma lista nova se anuncia](/docs/configuration/#when-a-list-is-created)** — criar, importar ou clonar uma lista posta uma notificação sob ela, com um link para a lista. Ela menciona os proprietários das tarefas, então o Discord os avisa. Com o rastreamento do histórico ativado, o tópico começa com a lista.
- **[Uma explicação por lista](/docs/configuration/#tips)** — com as dicas ligadas, a primeira notificação de uma lista nova explica por que o TTM posta notificações e onde configurá-las, uma única vez.
- **[`/config app` em uma nova ordem](/docs/configuration/)** — as **Dicas** vêm primeiro, com um botão verde ou cinza. **Comportamento** reúne as notificações push legíveis, manter o estado após a seleção e a nova opção **Mencionar os proprietários nas listas novas**, ligada por padrão. Os lembretes recorrentes mostram o emoji do Premium.
- **[Toda tarefa que muda dispara o webhook dela](/docs/webhooks/#when-a-webhook-fires)** — marque a última subtarefa e o grupo também é concluído: agora os dois disparam os webhooks. Marque um grupo e as subtarefas dele disparam os delas. As chamadas saem na ordem da lista, e a marcação inteira conta como um clique.
- **[Reabrir tudo dispara os webhooks de reabertura](/docs/webhooks/#when-a-webhook-fires)** — das tarefas que ele reabre, no canal e na Activity.
- **[Um aviso por webhook](/docs/webhooks/#when-a-webhook-fails)** — quando o mesmo webhook está em várias tarefas que mudam juntas e a chamada falha, você recebe um só aviso.
- **[Os lembretes começam no seu fuso horário](/docs/reminders/#your-time-zone)** — até você escolher um fuso horário, o formulário **Quando** propõe o do seu idioma do Discord: `America/Sao_Paulo` em português do Brasil, `Europe/Rome` em italiano. Os lembretes que você escreve no texto de uma lista também o usam, no canal e na Activity. Um idioma falado em vários fusos, como o inglês (EUA), mantém o fuso do servidor.
- **[Convidar pela Activity](/docs/activity/#join-the-others)** — **Convidar**, no alto à direita da página inicial e de cada lista, abre a janela do Discord para convidar amigos ou enviar o convite a um canal.
- **[Seu status no Discord mostra a Activity](/docs/activity/#your-status-on-discord)** — enquanto você está nela, o seu perfil diz *Planejando tarefas com a equipe*, no seu idioma, e nada sobre a lista. O Discord pergunta antes: se você disser não, a Activity abre do mesmo jeito.

## 2.2.0 — Pegue uma tarefa

Released 2026-11-18

- **[Pegue uma tarefa você mesmo](/docs/channel-tasks/#owner)** — clique em **Proprietário** até ficar azul e depois escolha uma tarefa sem escolher ninguém: ela é sua, e o canal mostra quem a pegou. Uma tarefa que já tem proprietário fica como está: para substituí-lo, escolha você mesmo no menu primeiro. Com **Manter o estado após a seleção**, pegue uma tarefa depois da outra sem clicar em **Proprietário** de novo.
- **[Pegue uma tarefa na Activity](/docs/activity-list/#owner)** — em uma tarefa sem proprietário, **Proprietário** abre com o seu nome já escolhido: **Salvar** a torna sua.
- **[Quem recebe uma tarefa fica sabendo](/docs/channel-tasks/#owner)** — dê uma tarefa a outra pessoa, ou a um cargo, e a notificação no canal menciona quem recebe, então o Discord avisa essa pessoa ou esse cargo. Quando você pega uma tarefa, ninguém é mencionado.

## 2.1.0 — Novidades no bot

Released 2026-11-17

- **[`/news`](/docs/commands/#news)** — as últimas novidades do Team Tasks Manager, no seu idioma, em uma mensagem que só você vê. Sob cada novidade, **Servidor do Discord** abre o nosso servidor de suporte e **Notas de versão** abre essa versão nesta página. Os botões **Anterior** e **Próxima** vão para as novidades mais antigas e mais novas.
- **[Toda versão no `/news`](/docs/commands/#news)** — da 1.0.0 em diante, cada uma com o dia em que saiu: volte com **Anterior**.
- **[Uma linha para novidades que ninguém leu](/docs/commands/#news)** — quando há novidades que ninguém no seu servidor abriu ainda, a última linha dos painéis do bot diz isso até alguém abrir o `/news`: então ela some para todos no servidor.

## 2.0.1 — Modo Activity no Tutorial

Released 2026-11-16

- **[Uma lição sobre o modo Activity](/docs/getting-started/#2-create-your-first-list)** — a lista de prática do Tutorial tem sete lições: antes da última, marque uma tarefa no modo Activity, mais fluido e livre dos limites dos canais de texto.

## 2.0.0 — A Activity

Released 2026-11-15

- **[A Activity](/docs/activity/)** — uma lista abre em uma janela dentro do Discord, no computador e no celular. Várias pessoas trabalham nela ao mesmo tempo, e todas veem cada mudança na hora em que acontece. Quando a última pessoa sai, a lista volta para o canal dela, com um resumo das mudanças.
- **[Um novo primeiro botão](/docs/activity/#open-a-list-in-the-activity)** — **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" /> leva a lista para a Activity, em canais de texto e no chat dos canais de voz. Ele exige a permissão *Usar atividades* do Discord no canal. Uma lista que já está nos seus canais o recebe na próxima vez que mudar.
- **[Clonar lista está em Mais](/docs/the-task-list/#whats-inside-more)** — acima de **Download**, e ali mesmo com a lista bloqueada. O Guia também diz isso.
- **[Enquanto uma lista está na Activity](/docs/activity/#join-the-others)** — a mensagem dela no canal tem só **Entrar na Activity**, e a lista não pode ser alterada ali.
- **[Executar](/docs/activity/#the-home-of-the-channel)** — o **Executor de App** do Discord, ou o botão de Atividades de uma chamada de voz, abre as listas do canal. Entre em uma, leve outra para a Activity ou crie uma nova.
- **[`/config lists`](/docs/activity/#what-stays-in-the-channel)** — uma lista na Activity é marcada como *na Activity*. **Excluir** a remove para todos, e **Selar** primeiro a traz de volta para o canal.
- **[A oferta Founder](/premium/#founder)** — por tempo limitado antes de a beta terminar, todo servidor pode liberar a insígnia Founder; os primeiros 5.000 Founders a comprar (1.000 desde 22 de novembro de 2026) ficam com o plano anual a € 20 em vez de € 36, antes dos impostos (VAT).
- **Lembretes de cargo por DM** — quando o bot não consegue escrever no canal da lista, o aviso que acompanha o lembrete vem no idioma de quem escolheu as pessoas do cargo.

## 1.5.0 — Recorrência por menus

Released 2026-11-07

- **[Escolha a recorrência em menus](/docs/reminders/#the-repetition-fields)** — **Editar recorrência** abre um formulário com três menus em vez de dois campos para digitar: **Quantas vezes, no total**, **A cada** e **Unidade** (minutos, horas ou dias). Não há intervalo para escrever nem formato para errar, e para quatro avisos você escolhe 4.
- **[O selo conta todos os avisos](/docs/reminders/#reading-a-reminder-on-the-task)** — na linha da tarefa, `↻1d ×4` agora significa quatro avisos, um por dia, o primeiro incluído. Antes, o `×` contava as repetições depois do primeiro. Uma lista escrita antes desta versão mostra o número antigo até alguém mudá-la.
- **[Até 50 vezes no total](/docs/known-limits/#reminders)** — no Premium, um lembrete chega no máximo 50 vezes, o primeiro incluído, e um lembrete que já tinha mais as mantém. Na **Atualização em bloco**, o trio continua contando as repetições depois do primeiro: no máximo 49.

## 1.4.0 — Tutorial, listas em canais de voz

Released 2026-11-05

- **[Um tutorial para a sua primeira lista](/docs/getting-started/#2-create-your-first-list)** — a explicação mostrada pelo `/criar-lista` tem um botão **Tutorial** ao lado de **Crie sua lista**. Ele transforma a explicação em uma lista de prática com seis lições, no seu idioma, e envia o Guia, o mesmo de **Mais** → **Guia**, em uma mensagem que só você vê. A lista de prática é uma lista normal: exclua-a em **Mais** quando terminar. O botão vem com as Dicas ligadas, e o cartão de boas-vindas e o `/help` apontam para ele.
- **[Os emojis dos botões têm nomes curtos](/docs/writing-a-list/#button-emoji)** — na **Atualização em bloco**, no formulário do texto de uma tarefa e no arquivo do Download, os emojis de um botão da lista, como os das lições do Tutorial, aparecem como `:owner:`, `:reminder:`, `:content:` e `:more:` no lugar de um código longo. Escreva um desses nomes em uma tarefa e a lista mostra o emoji.
- **[Listas em canais de voz](/docs/known-limits/#voice-channels)** — o `/criar-lista` funciona no chat de um canal de voz, e **Clonar lista** também oferece canais de voz. Uma lista ali faz tudo o que faz em um canal de texto, exceto o histórico, porque o Discord não permite tópicos em canais de voz: quem cria uma recebe uma mensagem curta que explica isso. Em um canal de voz, o TTM precisa de *Conectar* em vez das duas permissões do histórico.

## 1.3.0 — Espaço entre grupos

Released 2026-11-03

- **Espaço entre grupos** — uma nova opção do `/config app`: desligue-a e as suas listas perdem as linhas em branco acima e abaixo das tarefas que têm subtarefas, para uma lista mais compacta. Ligada por padrão: veja [Espaço entre grupos](/docs/configuration/#space-around-groups).
- **[A aparência da lista é um só menu suspenso](/docs/configuration/#list-appearance)** — **Dicas**, **Tarefas concluídas atenuadas** e **Espaço entre grupos** agora são opções do mesmo menu suspenso no `/config app`: marque as que você quer ligadas.
- **[O Guia diz como marcar uma tarefa](/docs/the-task-list/#the-check-selector)** — a primeira página dele e a página dos botões da tarefa agora dizem isso em negrito: para marcar ou desmarcar uma tarefa, todos os botões da segunda linha precisam estar desligados.
- **[Uma lista bloqueada diz quem a está editando](/docs/the-task-list/#when-two-people-edit-the-same-list)** — enquanto alguém edita a lista, a última linha dela diz quem, e como desbloqueá-la se ela continuar bloqueada: **Mais → Desbloquear lista**. Ela ocupa o lugar da linha de Dicas e aparece mesmo com as Dicas ocultas.

## 1.2.1 — Marcar uma tarefa

Released 2026-11-01

- **[O menu de tarefas diz *Marcar tarefa](/docs/channel-tasks/#the-second-row)*** — com todos os botões de tarefa em cinza, o menu acima dos botões diz para que serve, em vez de mostrar o título da lista.
- **[Os formulários que bloqueiam a lista dizem como desbloqueá-la](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — a **Atualização em bloco** e o formulário do texto de uma tarefa terminam com uma linha: fechá-los com **Cancelar** ou com o ✕ deixa a lista bloqueada, e **Mais → Desbloquear lista** a desbloqueia.

## 1.2.0 — Dicas, barra de progresso, lista concluída

Released 2026-11-01

- **[O menu de tarefas diz o que vem a seguir](/docs/channel-tasks/#the-second-row)** — enquanto um botão de tarefa está azul ou vermelho, o menu acima dos botões mostra a ação, como *Editar tarefa* ou *Excluir tarefa*: escolha a tarefa ali. Com todos os botões em cinza, ele mostra o título da lista de novo.
- **Dicas sob cada lista** — uma pequena última linha aponta para o **Guia**, em **Mais**, e para este site. A opção de legenda do `/config app` agora se chama **Dicas** e desliga tanto a linha quanto a explicação mostrada pelo `/criar-lista`: veja [Dicas](/docs/configuration/#tips).
- **Uma barra de progresso** — uma barra verde fina no pé de cada lista, em passos de 5%. Ela só fica cheia quando todas as caixas estão marcadas, e uma lista selada a mantém: veja [Embaixo da lista](/docs/the-task-list/#under-the-list).
- **Lista concluída** — a marcação que conclui uma lista diz isso na notificação e no tópico do histórico: veja [Modo de notificação](/docs/configuration/#notification-mode).
- **O Guia** diz o que fazer depois de apertar um botão de tarefa: escolher a tarefa no menu.
- **Mais** começa com **Guia** e **Download**, depois **Selar lista** e **Excluir lista**. Em uma lista bloqueada, **Desbloquear lista** continua no alto: veja [O que há dentro de Mais](/docs/the-task-list/#whats-inside-more).

## 1.1.0 — Cartão de convite, mensagem de boas-vindas, dicas no status

Released 2026-10-26

- **`/invite`** — um cartão público com o logo, o que o bot faz e como começar (a mesma apresentação da página dele no App Directory) e três botões: adicioná-lo a outro servidor (a página de autorização do Discord, direto do bot), o guia e o servidor de suporte. O mesmo nome em todos os idiomas: veja [Comandos](/docs/commands/).
- **Um cartão de boas-vindas na primeira entrada** — uma vez na vida de um servidor, no canal de sistema dele: o que o bot faz, três passos para começar com o `/criar-lista` e o `/config app`, quais permissões ele pede e por quê: veja [Conceitos básicos](/docs/core-concepts/#the-permissions-ttm-asks-for). Nunca por DM. Nada é enviado quando o servidor não tem canal de sistema, oculta ali as notificações de entrada ou o bot não consegue escrever nele.
- **O `/help` diz quem vê os comandos de configuração** — a página Configuração agora diz que o Discord mostra os três subcomandos do `/config` só a quem tem *Gerenciar servidor*, e onde um admin pode mudar isso.
- **O `/config app` avisa quando o fuso horário ainda é o padrão** — uma linha sob o fuso atual, até você escolher o da sua equipe.
- **Dicas no status do bot** — a linha sob o nome do bot muda a cada dez minutos.
- **O painel Mais** termina com o rodapé, como todas as outras páginas.

## 1.0.1 — Traduções revisadas

Released 2026-10-24

- **Espanhol, português, francês e alemão, revisados por completo** — uma palavra para cada recurso, um só tom do começo ao fim e os nomes das permissões como o Discord os mostra. O espanhol latino-americano agora diz *tú*, não *vos*.
- **Opções do `/config webhook` com acentos** nos idiomas que os usam, como *acción*, *événement* ou *löschen*: veja [/config webhook](/docs/config-webhook/).

## 1.0.0 — Primeira versão pública

Released 2026-10-23

A primeira versão do Team Tasks Manager da **bitsplitters**. O que ela traz:

### Listas

- **Listas de tarefas compartilhadas** — você escreve uma lista como texto simples, com tarefas, subtarefas e grupos de tarefas: veja [Primeiros passos](/docs/getting-started/#2-create-your-first-list).
- **[O painel de botões](/docs/the-task-list/)** — uma linha age sobre a lista inteira, uma linha de botões de três estados age sobre uma única tarefa.
- **Limpar lista** remove as tarefas concluídas, depois de uma confirmação que diz quantas são e o que vai junto: veja [Limpar lista](/docs/the-task-list/#clean-list).
- **Reabrir tudo** traz de volta para pendentes todas as tarefas concluídas e pode mover os lembretes para uma nova data: veja [Reabrir tudo](/docs/the-task-list/#reopen-all).
- **Selar lista** mantém uma lista terminada no canal como registro, sem botões, e **Excluir lista** a remove de vez: veja [O que há dentro de Mais](/docs/the-task-list/#whats-inside-more).
- **Desbloquear lista** — uma lista que ficou bloqueada, porque alguém fechou um formulário com o ✕, é desbloqueada em **Mais**: veja [Quando duas pessoas editam a mesma lista](/docs/the-task-list/#when-two-people-edit-the-same-list).
- **Proprietários** — o proprietário de uma tarefa pode ser uma pessoa, um cargo ou várias pessoas que compartilham um cargo que o TTM cria (Premium): veja [Proprietários e tags](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).
- **[Só o proprietário marca uma tarefa](/docs/core-concepts/#who-can-tick-a-task)** — ou um membro do cargo proprietário, ou quem tem *Gerenciar mensagens* no canal.
- **[Todos os erros da atualização em bloco de uma vez](/docs/writing-a-list/#when-the-text-cant-be-saved)** — quando uma atualização em bloco não pode ser salva, uma mensagem lista todos os problemas.
- **`/config lists`** mostra todas as listas do servidor e regenera, sela ou exclui várias delas de uma vez: veja [/config lists](/docs/config-lists/).

### Download e importação

- **Download** envia a lista para você como um arquivo `.txt`, em uma mensagem que só você vê: veja [O que há dentro de Mais](/docs/the-task-list/#whats-inside-more).
- **Importe uma lista de um arquivo** — a opção `arquivo` do `/criar-lista` reconstrói uma lista a partir desse arquivo, mesmo em outro servidor: veja [`/criar-lista`](/docs/commands/#create-list).

### Lembretes

- **Os lembretes** chegam ao proprietário da tarefa no minuto certo. Uma pessoa recebe uma mensagem direta, um cargo recebe uma menção no canal da lista: veja [Lembretes](/docs/reminders/).
- **Os lembretes recorrentes** (Premium) acrescentam um intervalo e repetições, e um servidor os liga no `/config app`: veja [Lembretes repetidos](/docs/reminders/#repeating-reminders).
- **Salve só o que mudou** — no cartão de resumo de um lembrete existente, **Salvar** liga assim que você muda alguma coisa. Um lembrete salvo sem mudanças não envia notificação: veja [Editando ou removendo](/docs/channel-tasks/#editing-or-removing).
- **Os lembretes ficam até você removê-los** — o TTM nunca remove um lembrete por conta própria. Um cujos avisos já passaram continua na tarefa. Um sem proprietário ou sem data, ou que não pode ser lido, impede de salvar, e a mensagem diz qual tarefa corrigir: veja [Ler um lembrete na tarefa](/docs/reminders/#reading-a-reminder-on-the-task). Remover o proprietário de uma tarefa cujo lembrete ainda não disparou pede confirmação, porque o lembrete vai junto.

### Planos, configuração e webhooks

- **O plano Free e o Premium** — depois da beta, o plano Free tem limites e o Premium os tira: veja [O que o Premium desbloqueia](/docs/premium/). O que você constrói durante a beta: veja [Como a beta funciona](/docs/beta/).
- **Configuração** — o `/config app` define notificações, histórico, lembretes, fuso horário e permissões do servidor: veja [/config app](/docs/configuration/).
- **Os webhooks** (Premium) enviam uma requisição HTTP que você define quando uma tarefa é concluída ou reaberta. Eles aceitam tokens `{{ }}` e só endereços `https` públicos: veja [/config webhook](/docs/config-webhook/).
- **Avisado onde importa** — quando o TTM não consegue postar no canal de uma lista, ele avisa em particular quem agiu. Um webhook que falha também recebe um aviso: veja [O bot diz que falta uma permissão](/docs/troubleshooting/#the-bot-says-a-permission-is-missing) e [Quando um webhook falha](/docs/webhooks/#when-a-webhook-fails).
- **Interface localizada** — os textos do bot e alguns nomes de comandos aparecem no seu idioma: veja [Nomes dos comandos no seu idioma](/docs/commands/#command-names-in-your-language). Este site funciona com a tradução do seu navegador.

---

<div class="callout"><div class="callout-t">Em breve</div>Uma visão de tarefas só do proprietário e um painel de progresso estão a caminho. Esta página vai acompanhar cada etapa.</div>
