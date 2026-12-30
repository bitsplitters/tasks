---
title: "Lembretes"
seoTitle: "Lembretes de tarefas no Discord: prazos e repetições"
description: "Associe um horário a uma tarefa para o TTM avisar o proprietário na hora certa: quem recebe, fusos horários, repetições."
fonte: 62e840f910f7
---

Um lembrete faz da tarefa algo que lembra *você*, em vez do contrário. Você o define uma vez, e o TTM cuida dos avisos. Você adiciona um com **Lembrete** <img class="inline-ic" src="/icons/alertW.png" alt="" />: no canal, na segunda linha embaixo da lista; na Activity, no painel de uma tarefa.

<div class="howto" id="how-to-do-it"><div class="howto-t">Como fazer</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/channel-tasks/#reminder"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />No canal</span><span class="howto-d">Lembrete, na segunda linha embaixo da lista: o formulário Quando e o cartão de resumo.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#reminder"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />Na Activity</span><span class="howto-d">Lembrete, no painel de uma tarefa: data, hora, fuso horário e repetições juntos.</span></a></div></div>

## As regras

- **Um lembrete tem data, hora e fuso horário.** Ele dispara **uma vez**, a menos que o seu servidor use [lembretes repetidos](#repeating-reminders), um recurso Premium.

- **Só uma tarefa ainda pendente pode ter um.** Concluir uma tarefa interrompe o lembrete dela: não precisa limpar depois.
- **O lembrete vai para o proprietário da tarefa**, por mensagem direta se o proprietário é uma pessoa. Se a tarefa ainda não tem proprietário, **você se torna o proprietário** ao salvar o lembrete.

  A partir daí, só você e quem tem *Gerenciar mensagens* no canal podem marcar essa tarefa. Para dá-la a outra pessoa, defina o proprietário antes ou depois de criar o lembrete: veja [Proprietários e tags](/docs/owners-and-tags/).

- **Remover o proprietário remove o lembrete**, porque não sobra ninguém para recebê-lo.

**Precisa agora?** Um lembrete espera a data dele. Para lembrar na hora o proprietário de uma tarefa, use [Chamar a atenção](/docs/channel-tasks/#nudge): uma menção no canal, com o texto da tarefa.


## Seu fuso horário

O TTM precisa de um nome oficial de fuso horário, como `Europe/Rome`. Procure o seu no **[mapa de fusos horários](https://timezones.bitsplitters.app)**: selecione a sua região no mapa, copie o valor e cole no campo. A Activity também permite pesquisar por cidade ou país.

<div class="callout"><div class="callout-t">Escolha o seu fuso horário</div>Use <a href="/docs/my-timezone/"><strong>/my timezone</strong></a> em qualquer servidor, ou a engrenagem na Activity, e o TTM propõe o <strong>seu</strong> fuso em todo lugar, no canal e na Activity. Até você escolher um, o TTM propõe o fuso do idioma do seu Discord, do seu dispositivo ou do servidor, e a linha sob o campo diz qual. Um fuso diferente em um lembrete vale só para aquela data. Os lembretes que você escreve no texto de uma lista usam o mesmo fuso.</div>

## Como o lembrete chega

Quando chega a hora, o TTM lembra o proprietário da tarefa. O lembrete mostra a tarefa, a data para a qual estava marcado e um botão que leva direto à lista.

<picture class="screen-steps" data-schermata="reminder-dm">
  <img alt="Uma mensagem direta do TTM: o texto da tarefa, Transmitir a final, depois um cartão com o servidor Game Night, a lista Torneio de sábado, a tarefa 4 em negrito e quando vencia, há 2 minutos. Abaixo estão Feito, um botão com o nome da lista que a abre e o menu Adiar…, aberto, com o ponteiro em 1 hora. Depois a mesma mensagem após a escolha: Eu te lembro de novo em 1 hora, e só o botão para a lista." />
</picture>

- Se o proprietário é uma **pessoa**, o lembrete é uma **mensagem direta**.
- Se o proprietário é um **cargo**, é uma **mensagem no canal da lista** que menciona o cargo, como resposta à lista. O Discord avisa todos que têm esse cargo e podem ver o canal.

De qualquer modo, ele chega **em cerca de dez segundos** do horário marcado, e sempre no minuto certo. O TTM distribui os envios para ficar dentro dos limites do Discord. Com as [Notificações push legíveis](/docs/configuration/#readable-push-notifications) desativadas, ele ainda chega, sem o texto simples que deixa as prévias do celular legíveis.

### Feito e Adiar na mensagem direta

A mensagem direta permite que o proprietário aja sobre a tarefa sem abrir a lista. Sob a tarefa há um botão **Feito** e um menu **Adiar…**:

- **Feito** conclui a tarefa, como quando você a marca no canal: as subtarefas também são concluídas e o lembrete para. A lista é redesenhada. A notificação, o webhook e a linha do histórico saem como para uma marcação, com o seu nome.
- **Adiar…** move o lembrete para 15 minutos, 1 hora, 3 horas ou 1 dia a partir do momento em que você escolhe. A nova data aparece na lista e o novo lembrete chega com o seu próprio Feito e Adiar.

Depois, a mensagem mantém o link para a lista. Depois de **Adiar…** ela diz quando o lembrete volta; depois de **Feito** o TTM confirma em uma mensagem à parte, com um link para a lista.

Só um lembrete único para uma pessoa os tem: veja [Feito e Adiar: as exceções](#done-and-snooze-the-exceptions).

### Não quer lembretes por mensagem direta?

Você decide, pelas configurações do próprio Discord:

- **Mantê-los, sem aviso sonoro.** Clique com o botão direito na sua conversa com o TTM e escolha *Silenciar*. Os lembretes continuam chegando, em silêncio.
- **Interrompê-los.** Clique no nome do servidor, depois em *Configurações de privacidade*, e desative *Mensagens diretas*. Isso interrompe as mensagens diretas de todos os membros desse servidor, não só do TTM.
- **Passar a tarefa adiante.** Peça a quem gerencia a lista que dê a tarefa a outra pessoa, com **Proprietário** <img class="inline-ic" src="/icons/owner.png" alt="" />.

Silenciar o servidor não basta: isso silencia os canais do servidor, não as suas mensagens diretas.

## Lembretes repetidos

Por padrão, todo lembrete é um **evento único**: um aviso, e nada mais a decidir. As repetições são um recurso [Premium](/docs/premium/): no plano Free, todo lembrete é único.

### Os campos da repetição

São três menus, no canal e na Activity, então não há nada para digitar nem formato para errar.

| Menu | Significado | Opções |
| :--- | :--- | :--- |
| **Quantas vezes, no total** | Quantos avisos o lembrete envia, **o primeiro incluído**. **1 vez** é um lembrete único. O máximo é 50 no Premium. Onde os lembretes recorrentes não podem crescer, no plano Free ou com a opção desativada, o menu para no número que o lembrete já tem, e o formulário diz por quê. | de 1 a 10 e depois de 15 a 50, de 5 em 5 |
| **A cada** | O tempo entre dois avisos, na unidade do menu seguinte. Não conta com **1 vez**. | de 1 a 10, 12, 14, depois de 15 a 50 de 5 em 5, 60 e 90 |
| **Unidade** | Minutos, horas ou dias. Não há semanas nem meses: uma semana são 7 dias. | minutos, horas, dias |

<div class="callout"><div class="callout-t">Horário de verão: o detalhe que importa</div>No menu <strong>Unidade</strong>, os <strong>Dias</strong> mantêm o <strong>mesmo horário no relógio</strong> numa mudança de horário, por exemplo sempre às 09:00. As <strong>Horas</strong> são <strong>exatas</strong>: a cada 24 horas pode deslocar uma hora depois que os relógios mudam. Escolha a que corresponde ao que você quer dizer.</div>

## Ler um lembrete na tarefa

Na linha da tarefa, o lembrete sempre mostra a data do **primeiro** aviso, exibida pelo Discord no horário local de cada leitor. Um lembrete repetido acrescenta dois valores compactos:

`↻` intervalo · `×` vezes no total

Então `↻1h ×4` quer dizer quatro avisos, um por hora, o primeiro incluído. Um evento único mostra **só o carimbo de data e hora**: não há selo, porque não há nada a repetir.

No texto de uma lista, o mesmo lembrete é uma data no seu fuso horário e um trio, como `2026-12-08 18:00 [0m,0m,0]`: veja [Lembretes no texto](/docs/writing-a-list/#reminders-in-the-text).

## Limites e casos particulares

### Salvar um lembrete

- **O início precisa estar pelo menos 5 minutos no futuro.** O formulário começa dez minutos a partir de agora, então um lembrete para "daqui a pouco" não exige digitar nada.
- **Nada muda até você salvar.** Quando você edita um lembrete, Salvar continua desligado até você mudar a data ou a recorrência.

### Lembretes que não chegam

O proprietário precisa aceitar mensagens diretas de membros desse servidor. Depois de uma recusa, o TTM espera 6 horas antes de tentar essa pessoa de novo: veja [Lembretes por mensagem direta](/docs/known-limits/#reminders-by-direct-message).

Um cargo só é avisado se puder ser mencionado. Quando isso acontece, e o que ocorre com o @everyone ou com um cargo excluído: veja [Lembretes para um cargo](/docs/known-limits/#reminders-to-a-role).

### Feito e Adiar: as exceções

Quais lembretes os têm:

- **Um lembrete único para uma pessoa:** Feito e Adiar.
- **Um lembrete repetido:** só Feito, que encerra a série. Adiar moveria uma única ocorrência, e o lembrete da tarefa não consegue guardá-la.
- **Um lembrete para um cargo:** nada muda. No canal todos veriam os comandos e o primeiro a clicar decidiria por todo o cargo.
- **Uma mensagem direta enviada antes da 2.9.0** mantém só o link.

Às vezes nada muda, e o TTM diz por quê:

- **A tarefa não existe mais.** Foi excluída, ou a lista inteira foi reescrita, por exemplo com **Atualização em bloco**, que dá a cada tarefa uma identidade nova. Abra a lista pelo link e marque a tarefa lá.
- **A mensagem da lista foi excluída.** A tarefa e o lembrete dela ficam como estão. Um administrador pode trazer a lista de volta ao canal em `/config lists`, e aí os botões voltam a funcionar: veja [Regenerar](/docs/config-lists/#regenerate).
- **A tarefa não é mais sua.** Alguém a passou para outra pessoa.
- **A lista está aberta na Activity.** Tente de novo quando for fechada, ou faça lá: os comandos continuam.
- **O lembrete mudou depois da mensagem.** Adiar não sobrescreve a data que outra pessoa escolheu.
- **A tarefa já estava feita.** A mensagem diz isso.

As permissões do canal do servidor e os limites do seu plano valem como no canal.

### Lembretes repetidos e o plano

Em um plano que inclui repetições, elas ainda dependem de ativação: um administrador do servidor ativa **Lembretes recorrentes** em [/config app](/docs/configuration/#recurring-reminders). Até lá, só um lembrete que já é recorrente mostra os menus de repetição.

<div class="callout"><div class="callout-t">Os lembretes recorrentes que você já tem continuam funcionando</div>Um lembrete que já era recorrente continua disparando no plano Free, e no Premium enquanto a opção está desativada: você pode mudar a data dele, movê-lo para outra tarefa ou diminuir o número de vezes que ele chega, mas não aumentá-lo. Clonar ou importar uma lista cria lembretes novos, então, onde não é possível criar novos lembretes recorrentes, uma clonagem ou uma importação recusa um lembrete recorrente: clone sem os lembretes ou defina as repetições dele como <code>0</code>.</div>

Ao passar de uma vez para mais, **A cada** começa em 1 dia. Os menus sempre oferecem os valores que o lembrete já tem, mesmo quando não estão na lista:

- um lembrete escrito no texto de uma lista pode rodar 37 vezes, ou a cada 48 horas;
- um que já roda mais de 50 vezes mantém o número dele;
- um intervalo que mistura unidades, como `1d12h`, aparece na menor unidade, 36 horas: deixe **A cada** e **Unidade** como estão e ele continua `1d12h`.

### Lembretes passados

O TTM nunca remove um lembrete por conta própria. Um lembrete cujos avisos estão todos **no passado** continua na tarefa, como registro. Ele não envia mais nada e não conta entre os lembretes à espera. Para defini-lo de novo, escolha uma nova data: até lá, Salvar continua desligado.

### Erros comuns

Vários destes vêm do formulário **Quando** do canal, onde você digita a data, a hora e o fuso. Na Activity você os escolhe em menus, então ali eles não podem dar errado.

| Mensagem | O que corrigir |
| :--- | :--- |
| *Lembrete inválido* | O início precisa estar pelo menos 5 minutos no futuro. |
| *Uma tarefa concluída não pode ter lembrete* | Desmarque a tarefa primeiro, se ainda estiver pendente; ou escolha uma tarefa que não esteja marcada. |
| *A data não existe* | Confira dia, mês e ano juntos (por ex. 31 de fevereiro). |
| *Hora inválida* | Use o formato de 24 horas `HH:mm`, por ex. `15:30`. |
| *Acima do plano* ou *Acima do permitido* | Aqui os lembretes recorrentes não estão disponíveis: no plano Free, ou desativados em `/config app`. Um lembrete que já era recorrente pode manter o número de vezes que chega ou diminuí-lo. Você vê isso se o plano ou a configuração mudou enquanto o formulário estava aberto: abra as repetições de novo. |
| *Fuso horário inválido* | O nome não corresponde a um fuso oficial: copie-o do mapa de fusos horários. |

Um lembrete não chegou, ou deu algum outro problema? Veja a [FAQ](/docs/troubleshooting/#reminders).
