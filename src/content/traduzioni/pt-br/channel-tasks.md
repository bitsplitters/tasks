---
title: "Editando uma tarefa no canal"
description: "A segunda linha de botões sob a lista — Chamar a atenção, Proprietário, Tag, Lembrete e Webhook — com seus formulários e menus."
fonte: ca162cb41e2e
---

A segunda linha sob a lista age sobre **uma tarefa por vez**: uma chamada de atenção ao proprietário, o proprietário, as tags, o lembrete e o webhook. Esta página mostra onde clicar. O que cada recurso faz e as regras dele: [Proprietários e tags](/docs/owners-and-tags/), [Lembretes](/docs/reminders/), [Webhooks](/docs/webhooks/).

## A segunda linha

<picture class="screen-steps" data-schermata="second-row-colors">
  <img alt="O seletor de marcação e as duas linhas de botões sob a lista, três vezes. Com todos os botões cinza, o seletor diz Marcar tarefa. Com Lembrete, o quarto botão da segunda linha, azul, ele diz Editar lembrete. Com Lembrete vermelho, diz Remover lembrete." />
</picture>

Cada botão da segunda linha é um **interruptor**: **Chamar a atenção** tem dois estados, os outros três. Clique nele para passar de uma cor para outra, as mesmas que o Discord usa nos botões dele:

- <span class="c-grey">Cinza</span> — desligado.
- <span class="c-blue">Azul</span> — ativo no modo <span class="c-blue">edição</span>.
- <span class="c-red">Vermelho</span> — ativo no modo <span class="c-red">exclusão</span>. **Chamar a atenção** não tem vermelho: não há nada a remover.

O procedimento é sempre o mesmo: **deixe um botão azul ou vermelho e depois escolha a tarefa** no [seletor de marcação](/docs/the-task-list/#the-check-selector). O TTM aplica a ação a essa tarefa.

Enquanto um botão está azul ou vermelho, o seletor diz o que vai acontecer, por exemplo *Editar proprietário*, *Remover lembrete* ou *Chamar a atenção do proprietário*; com todos os botões desligados, ele diz *Marcar tarefa*: escolha uma tarefa ali para marcá-la ou desmarcá-la.

|  | Botão | <span class="c-blue">Azul (edição)</span> | <span class="c-red">Vermelho (exclusão)</span> |
| :---: | :--- | :--- | :--- |
| <img class="inline-ic" src="/icons/nudge.png" alt="" /> | [**Chamar a atenção**](#nudge) | Lembra na hora a tarefa ao proprietário, com uma menção no canal. | — |
| <img class="inline-ic" src="/icons/owner.png" alt="" /> | [**Proprietário**](#owner) | Define ou muda o proprietário: uma pessoa ou um cargo. Com o [Premium](/docs/premium/), também várias pessoas. | Remove o proprietário e também o lembrete dele. |
| <img class="inline-ic" src="/icons/tag.png" alt="" /> | [**Tag**](#tag) | Define os usuários e cargos a avisar, vários de uma vez. | Remove todas as tags da tarefa. |
| <img class="inline-ic" src="/icons/alertW.png" alt="" /> | [**Lembrete**](#reminder) | Adiciona ou edita um lembrete. | Remove o lembrete. |
| <img class="inline-ic" src="/icons/api.png" alt="" /> | [**Webhook**](#webhook) <a class="premium-tag" href="/docs/premium/" title="Liberado para todos os servidores durante a beta">Premium</a> | Vincula um webhook à tarefa. | Remove o webhook da tarefa. |

Depois que você usa **Chamar a atenção**, **Proprietário**, **Tag** ou **Lembrete**, o botão volta para cinza ou continua ligado para a próxima tarefa: quem decide é o seu servidor, com **Manter o estado após a seleção** no menu **Comportamento** do [/config app](/docs/configuration/#keep-the-state-after-a-selection).

## Chamar a atenção<img class="inline-ic" src="/icons/nudge.png" alt="" />

<picture class="screen-steps" data-schermata="channel-nudge">
  <img alt="Chamar a atenção, o primeiro botão da segunda linha, está azul. O seletor de marcação aberto acima dele diz Chamar a atenção do proprietário e oferece só as duas tarefas que têm proprietário: a 3 de Leo e a 4 de Mia. O ponteiro está em 3 Publicar as regras. Depois a mensagem do TTM no canal, que menciona @Leo e mostra a tarefa." />
</picture>

O **azul** lembra na hora o proprietário de uma tarefa. Clique em **Chamar a atenção** até ficar azul e escolha a tarefa no seletor de marcação, que lista só as tarefas com proprietário que ainda não foram concluídas. O TTM manda no canal uma mensagem que menciona o proprietário, com o texto da tarefa.

É o caminho rápido quando um lembrete chegaria tarde e uma menção digitada à mão não diria de qual tarefa você fala. Marcar e desmarcar a tarefa para ela tocar mudaria a lista e o histórico dela: uma chamada de atenção não muda nada na tarefa.

**Quem é mencionado:** o proprietário, seja uma pessoa, um cargo ou o cargo que o TTM criou para várias pessoas. Seu nome na mensagem é texto simples: não avisa ninguém.

**Não existe vermelho**: uma chamada de atenção enviada não pode ser retirada.

## Proprietário<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="channel-owner">
  <img alt="Proprietário, o segundo botão da segunda linha, está azul, e Leo está escolhido no menu sob os botões. O seletor de marcação aberto acima dele diz Pegue ou atribua uma tarefa: o ponteiro está em 3 Publicar as regras. Depois a lista, onde Publicar as regras começa com @Leo, o proprietário." />
</picture>

O **azul** mostra um menu sob os botões, com o rótulo *Escolha uma tarefa no menu acima para pegá-la, ou escolha quem a recebe*.

**Para pegar uma tarefa**, clique em **Proprietário** até ficar azul e depois escolha a tarefa no seletor de marcação, sem escolher ninguém: ela vira sua, e o canal mostra quem a pegou.

**Para dar uma tarefa a alguém**, escolha o proprietário no menu, confirme a seleção e depois escolha a tarefa. Para dar uma tarefa a várias pessoas, um recurso [Premium](/docs/premium/):

1. Clique em **Proprietário** até ficar azul.
2. Escolha as pessoas.
3. Confirme a seleção: toque em **Salvar** no celular, ou clique fora do menu no computador (veja [Confirmando uma seleção](#confirming-a-selection--desktop-vs-mobile)).
4. Escolha a tarefa no seletor de marcação.
5. O TTM cria o cargo (TTM1, TTM2…) e o dá a elas.

**Quem recebe a tarefa fica sabendo.** A notificação no canal menciona o novo proprietário, então o Discord o avisa: a pessoa, ou todos do cargo. Quando você pega uma tarefa, ninguém é mencionado, porque você já sabe. Com o [Modo de notificação](/docs/configuration/#notification-mode) em *Notificações desativadas*, nenhuma notificação é postada, como em qualquer outra ação.

O que um proprietário pode ser, e os cargos que o TTM cria: [Proprietários e tags](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).

O **vermelho** remove o proprietário, e o lembrete dele também: não sobra ninguém para recebê-lo. Se o lembrete ainda não disparou, o TTM pede confirmação antes.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="channel-tag">
  <img alt="Tag, o terceiro botão da segunda linha, está azul, e Mia e o cargo Treinadores estão escolhidos no menu sob os botões. O seletor de marcação aberto acima dele diz Adicione-se ou escolha as tags: o ponteiro está em 4 Transmitir a final. Depois a lista, onde Transmitir a final termina com @Treinadores e @Mia." />
</picture>

O **azul** mostra um menu sob os botões, com o rótulo *Escolha uma tarefa no menu acima para se adicionar às tags dela, ou escolha as tags*.

**Para se adicionar às tags**, clique em **Tag** até ficar azul e depois escolha a tarefa no seletor de marcação, sem escolher ninguém: você entra nas tags dela, depois das que ela já tem. Se escolher uma tarefa em que você já está, você sai: só você, as outras ficam. O canal mostra o que você fez sem mencionar você, porque você já sabe.

**Para pôr tags em outras pessoas**, escolha no menu até 25 usuários ou cargos, confirme a seleção (veja [Confirmando uma seleção](#confirming-a-selection--desktop-vs-mobile)) e depois escolha a tarefa. Escolha *Ana* e *@Devs*, e a tarefa fica com as tags Ana e @Devs, nada além: a sua escolha **substitui** as tags da tarefa.

O **vermelho** remove todas as tags da tarefa.

### Confirmando uma seleção — computador e celular

Os menus de **Tag** e **Proprietário** deixam você escolher vários de uma vez. Esses menus de seleção múltipla **não aplicam uma escolha assim que você a marca**: esperam que você **confirme** a seleção inteira. Os menus de escolha única, como o seletor de marcação, aplicam assim que você escolhe. Como confirmar depende do dispositivo:

- **No celular**, um botão **Salvar** aparece sob o menu aberto. Toque nele para aplicar suas escolhas.
- **No computador**, **não há botão Salvar**. **Clique em qualquer lugar fora do menu** para fechá-lo: fechar o menu aplica a sua seleção. Se as suas tags parecem não ser aplicadas, quase sempre é por isso.

Isso importa mais na edição ao vivo de tags ou do proprietário: no computador, cada clique fora do menu salva uma mudança.

## Lembrete<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="channel-reminder">
  <img alt="Lembrete, o quarto botão da segunda linha, está azul, e o seletor de marcação aberto acima dele diz Editar lembrete: o ponteiro está em 4 Transmitir a final. Depois o formulário Lembrete para a tarefa 4, preenchido para daqui a dez minutos: dia, mês, ano, hora e o fuso horário Europe/Rome." />
</picture>

Clique em **Lembrete** <img class="inline-ic" src="/icons/alertW.png" alt="" /> até ficar **azul**. Depois escolha a tarefa no seletor de marcação: uma que ainda não esteja marcada. O TTM abre o formulário **Quando**, com o título *Lembrete para a tarefa …*:

| Campo | Formato | Notas |
| :--- | :--- | :--- |
| **Dia** | um número (1–31) | já preenchido |
| **Mês** | um menu suspenso, no seu idioma | sem ambiguidade de `dd/mm` com que se preocupar |
| **Ano** | um número | já preenchido |
| **Hora** | `HH:mm`, 24 horas | por exemplo `15:30` |
| **Fuso horário** | o nome oficial de um fuso | já preenchido com o *seu* fuso (até você escolher um com `/my timezone`, o do seu idioma do Discord, ou o do servidor) |

Tudo chega já preenchido com **dez minutos a partir de agora**. Envie, e a tarefa mostra o horário agendado. Enquanto o formulário está aberto, a lista fica bloqueada para os outros. Quem recebe o lembrete, e o fuso horário: veja [Lembretes](/docs/reminders/#the-rules).

### Editando ou removendo

- **Editar** — deixe **Lembrete** azul e escolha a tarefa:
  - se a tarefa já tem um lembrete *recorrente*, ou os lembretes recorrentes estão ligados, você cai no cartão de resumo, com a data e o selo atuais: mude só o que precisar;
  - caso contrário, o **Quando** abre, já preenchido com a data atual;
  - a mesma data e a mesma recorrência que o lembrete já tem não mudam nada: o TTM avisa e não envia notificação.
- **Remover** — clique em **Lembrete** até ficar **vermelho** (modo exclusão) e escolha a tarefa. O lembrete é removido.

<div class="callout"><div class="callout-t">Fechar um formulário não é cancelar</div>Um formulário fechado com o ✕ deixa a lista bloqueada. Use <strong>Cancelar</strong> no <a href="#the-summary-card">cartão de resumo</a> quando ele estiver ali; caso contrário, veja <a href="/docs/the-task-list/#when-the-list-is-locked">Quando a lista está bloqueada</a>.</div>

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="channel-webhook">
  <img alt="Webhook, o último botão da segunda linha, está azul, e o webhook Resultados dos treinos está escolhido no menu sob os botões. O seletor de marcação aberto acima dele diz Vincular webhook: o ponteiro está em 4 Transmitir a final. Depois a lista, onde Transmitir a final tem o webhook Resultados dos treinos na linha de cima." />
</picture>

Os webhooks são um recurso [Premium](/docs/premium/).

Clique em **Webhook** <img class="inline-ic" src="/icons/api.png" alt="" /> até ficar **azul**, escolha o webhook no seletor que aparece e depois escolha a tarefa. A partir daí, concluir ou reabrir essa tarefa dispara a chamada. Clique em **Webhook** até ficar **vermelho** e escolha a tarefa para remover o vínculo.

Os webhooks em si são criados com o [/config webhook](/docs/config-webhook/), por quem gerencia o servidor. Em **Atualização em bloco** o webhook de uma tarefa aparece como um token: veja [Webhooks no texto](/docs/writing-a-list/#webhooks-in-the-text).

## Limites e casos particulares

### Azul e vermelho

- Até você escolher uma tarefa desse jeito uma vez, deixar **Chamar a atenção** ou **Lembrete** azul ou vermelho envia uma mensagem que só você vê. Ela diz qual tarefa escolher e o que acontece se você apertar o botão de novo. Depois que você escolhe uma tarefa com um botão da segunda linha ligado, a mensagem para de aparecer, em todos os servidores.
- Com **Proprietário**, **Tag**, **Lembrete** ou **Webhook** em vermelho, o seletor lista só as tarefas que têm algo a remover: um proprietário, tags, um lembrete ou um webhook. Uma tarefa feita só de tags não aparece, porque sem elas ficaria sem texto.
- Se nenhuma tarefa tem algo a remover, o seletor fica desligado e diz isso, por exemplo *Nenhum proprietário para remover*, e você recebe uma nota sobre como adicionar um.

### Regras da chamada de atenção

- **Uma chamada de atenção a cada 30 minutos** para a mesma pessoa na mesma lista, não importa quem a mande. Se for cedo demais, o TTM diz quando você poderá mandar outra. A espera protege quem recebe, mesmo quando você chama a atenção da mesma pessoa por várias tarefas seguidas.
- **Uma tarefa sua** não recebe chamada de atenção: o TTM avisa. Ela serve para lembrar algo a outra pessoa. Se o proprietário é um cargo do qual você faz parte, a chamada sai.
- **Nenhuma tarefa para chamar a atenção:** o botão fica cinza e você recebe uma nota. A chamada de atenção precisa de uma tarefa com proprietário que ainda não esteja concluída.
- **Um cargo que ninguém pode mencionar** nesse canal não avisa ninguém, e o TTM diz como resolver. Essa chamada não inicia a espera de 30 minutos: assim que o cargo puder ser mencionado, você pode chamar de novo na hora.
- **A mensagem segue o Modo de notificação.** Como as outras notificações, ela é limpa conforme o [Modo de notificação](/docs/configuration/#notification-mode), mas não enquanto a tarefa dela estiver aberta: sai quando a tarefa é marcada ou apagada, ou quando a lista é reescrita, por exemplo com Atualização em bloco. Ela sai mesmo com *Notificações desativadas*, porque a chamada de atenção é a própria ação. Com o histórico ligado, uma linha no tópico da lista diz quem chamou a atenção de quem.
- **Quem pode usar:** quem pode usar a segunda linha, com as mesmas permissões.

### Regras do proprietário

Uma tarefa que já é sua, ou que é de outra pessoa, fica como está, e o TTM diz por quê. Para tirar uma tarefa de outra pessoa, escolha você mesmo no menu, confirme a seleção e depois escolha a tarefa: trocar um proprietário exige uma escolha explícita.

Com **Manter o estado após a seleção** ligado, **Proprietário** continua azul depois que você pega uma tarefa, e o menu fica vazio: escolha a próxima tarefa para pegá-la também.

- Uma tarefa de outra pessoa carrega o proprietário dela no menu; para um cargo criado pelo TTM, o menu mostra as pessoas a quem ele deu o cargo.
- Cada mudança que você confirma vale para essa tarefa na hora.
- Se você esvaziar o menu, o proprietário é removido, e o lembrete dele também, como no modo vermelho.

Para voltar a pegar tarefas, clique em **Proprietário** até ficar azul de novo.

### Regras das tags

- Uma tarefa comporta até 25 tags: numa cheia, o TTM avisa que antes é preciso remover alguém.

### Com o estado mantido — dois modos

Com **Manter o estado após a seleção** ligado, no menu **Comportamento** do [/config app](/docs/configuration/#keep-the-state-after-a-selection), o botão continua azul depois de cada tarefa. O que a Tag faz então depende do que você escolhe primeiro:

- **Pessoas primeiro** significa **atribuir**.
- **Tarefa primeiro**, com o menu ainda vazio, significa **edição ao vivo**.

Então, com o estado mantido, uma tarefa escolhida com o menu vazio não adiciona você: ela abre a edição ao vivo. Para se adicionar ali, escolha a tarefa, marque o seu nome e feche o menu.

**Atribuir — escolha as pessoas e depois a tarefa.** As tags da tarefa passam a ser exatamente a sua escolha, como acima. Suas escolhas ficam no menu, então você pode aplicar o mesmo conjunto à próxima tarefa, e à seguinte, sem escolher de novo.

**Edição ao vivo — escolha a tarefa, com o menu vazio.** Deixe a Tag azul e escolha a tarefa que quer remarcar, sem escolher ninguém. Isso não é um erro: as tags atuais da tarefa são carregadas no menu, já marcadas. Agora você edita essa tarefa diretamente:

- cada vez que você fecha o menu, a tarefa é atualizada na hora;
- desmarque alguém e a pessoa sai da tarefa; marque alguém e a pessoa entra;
- não há etapa de confirmação, e nada é sobrescrito: você ajusta o conjunto existente;
- desmarque todo mundo para remover todas as tags.

Se você escolher outra tarefa, a edição passa para ela. Desligue a Tag (cinza) para terminar: a próxima ativação começa do zero.

### O cartão de resumo

Com os [lembretes recorrentes](/docs/reminders/#repeating-reminders) ligados (um recurso Premium), enviar o **Quando** ainda não salva. O TTM mostra um cartão de resumo privado com a data que entendeu, uma linha **Recorrência** e quatro botões. A linha diz *nenhuma* para um lembrete único, ou mostra o selo de recorrência:

| Botão | O que faz |
| :--- | :--- |
| **Salvar** | Guarda o lembrete exatamente como o cartão mostra. Ao editar um lembrete existente, ele só liga depois que você muda alguma coisa. |
| **Editar data** | Reabre o **Quando**, já preenchido com os valores atuais. |
| **Editar recorrência** | Abre o formulário de repetição, com os três menus: veja [Os campos da repetição](/docs/reminders/#the-repetition-fields). Para um lembrete único, ele abre em 2 vezes, a cada 1 dia. Com **1 vez**, o lembrete continua único. |
| **Cancelar** | Descarta tudo — a lista é desbloqueada. |

<div class="callout"><div class="callout-t">Nada é salvo até você apertar Salvar</div>Editar a data ou a recorrência só atualiza o cartão. Você pode mudá-las quantas vezes precisar, e <strong>Cancelar</strong> cancela de verdade.</div>

Com os lembretes recorrentes desligados, ou no plano Free, o cartão só aparece quando você edita um lembrete que **já é recorrente**, para que ele mantenha as repetições: veja [Lembretes repetidos](/docs/reminders/#repeating-reminders-and-the-plan). Um lembrete novo passa direto pelo **Quando** e é salvo como evento único.

## Para onde ir depois

- [A lista no canal](/docs/the-task-list/) — o seletor de marcação, a primeira linha e o Mais.
- [Da mensagem à tarefa](/docs/from-a-message/) — uma mensagem do chat vira uma tarefa, ou uma lista nova.
- [Trabalhando em uma lista na Activity](/docs/activity-list/) — os mesmos cinco botões, no painel de uma tarefa.
- [FAQ](/docs/troubleshooting/#in-the-channel) — respostas rápidas para os problemas mais comuns.
