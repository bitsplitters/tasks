---
title: "A Activity"
seoTitle: "Uma lista de tarefas como Activity do Discord"
description: "Abra uma lista em uma janela dentro do Discord, onde sua equipe trabalha nela junta e vê cada mudança enquanto acontece."
fonte: c9b52f59c44a
---

A **Activity** abre uma lista em uma janela dentro do Discord, no computador e no celular. Várias pessoas trabalham nela ao mesmo tempo, uma por vez na mesma tarefa, e veem cada mudança ao vivo. Quando a última pessoa sai, a lista volta para o canal dela com um resumo do que mudou. Ela fala o idioma do seu Discord se o TTM o falar, e inglês caso contrário.

Esta página trata de entrar e sair. Como você trabalha na lista lá dentro: [Trabalhando em uma lista na Activity](/docs/activity-list/).

## Quatro jeitos de entrar

- **De uma lista em um canal** — aperte **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, o primeiro botão sob a lista. Essa lista abre. Veja [Abrir uma lista na Activity](#open-a-list-in-the-activity).
- **Da barra de mensagens** — em um canal de texto, abra o **Executor de App** do Discord, escolha o Team Tasks Manager e depois **Executar**. Veja [O início do canal](#the-home-of-the-channel).
- **De uma chamada de voz** — aperte o botão de Atividades da chamada e escolha o Team Tasks Manager.
- **De alguém que já está dentro** — aperte **Entrar na Activity** sob a lista, o **Juntar-se** do Discord no perfil da pessoa, ou o convite que ela enviar para você. Veja [Entrar com os outros](#join-the-others).

O Executor de App e a chamada de voz abrem o início do canal, com todas as listas dele: você escolhe uma ali, ou cria uma nova.

## Abrir uma lista na Activity

<picture class="screen-steps" data-schermata="activity-open">
  <img alt="A lista no canal, com o ponteiro em Activity, o primeiro botão abaixo dela. Depois a janela da Activity com a mesma lista: uma caixa para tocar em cada tarefa e, abaixo da lista, os botões dela e o aviso para sair com Sair." />
</picture>

Aperte **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, o primeiro botão da [primeira linha](/docs/the-task-list/#row-1--acts-on-the-whole-list), em um canal de texto ou no chat de um canal de voz. Uma lista mais antiga recebe o botão na primeira vez que muda.

Se a Activity já está aberta nesse canal, **Activity**, ou **Entrar na Activity**, leva para a lista a janela que você tem aberta. Uma lista em que você estava sozinho volta para o canal, como com **Início**.

## Entrar com os outros

<picture class="screen-steps" data-schermata="activity-join">
  <img alt="A lista no canal enquanto está na Activity: a última linha diz Estão trabalhando nesta lista na Activity, e abaixo da lista só resta Entrar na Activity, com o ponteiro em cima. Depois a janela da Activity com a mesma lista." />
</picture>

Enquanto uma lista está na Activity, a mensagem dela mantém um único botão, **Entrar na Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, e a última linha diz <img class="inline-ic" src="/icons/activity_blue.png" alt="" /> *Estão trabalhando nesta lista na Activity*. O **Juntar-se** do Discord, no perfil de quem está dentro, também funciona. Enquanto isso, nada muda a lista a partir do canal.

Para trazer alguém, aperte **Convidar** <img class="inline-ic" src="/icons/invite.png" alt="" />, no canto superior direito do início e de cada lista. O Discord abre a própria janela, onde você escolhe amigos ou um canal para enviar o convite.

## Seu status no Discord

Enquanto você está na Activity, o seu perfil do Discord mostra o Team Tasks Manager com *Planejando tarefas com a equipe*, no seu idioma. Não diz nada sobre a lista, o servidor ou o canal.

O Discord pergunta antes, na janela em que você deixa o TTM saber quem você é. Se você disser não, a Activity propõe um segundo pedido, limitado à confirmação da sua identidade: se você aceitar, ela abre sem essa linha.

## O início do canal

<picture class="screen-steps" data-schermata="activity-home">
  <img alt="A lista na Activity, com o ponteiro em Início, no canto superior esquerdo. Depois o início do canal, com #scrims como título, News, Convidar e a engrenagem no canto superior direito, e Nova lista sob o título. Em Agora na Activity está Torneio de sábado com 0/6; em No canal, Liga mensal com 3/8 e Prêmios e patrocinadores com a caixa marcada e 5/5." />
</picture>

Quando você começa pelo **Executor de App** ou por uma **chamada de voz** (veja [Quatro jeitos de entrar](#four-ways-in)), o TTM abre o início do canal, com o nome do canal como título. Tópicos, posts de fórum, canais de avisos e palcos ficam de fora. O início tem três partes:

- **Nova lista**, sob o título — uma lista de tarefas ou uma [lista de listas](/docs/activity-lists-of-lists/#create-one-from-the-home). Uma lista de tarefas é um título e as tarefas, escritos como em [Crie sua primeira lista](/docs/getting-started/#2-create-your-first-list), criada aqui e já na Activity.

  O resumo que a acompanha de volta ao canal começa com a criação dela e pode mencionar os proprietários das tarefas: veja [Quando uma lista é criada](/docs/configuration/#when-a-list-is-created). Os arquivos são importados com `/criar-lista`, no canal.
- **Agora na Activity** — as listas já abertas e quem está editando. Toque em uma para entrar.
- **No canal** — as listas, as mais novas primeiro. Quando o canal tem listas de listas, essa parte se divide em duas: primeiro **Listas de listas**, por título, depois **Listas de tarefas**. Cada linha mostra quanto está feito, com o ícone no começo e as tarefas feitas no final. Toque em uma lista para lê-la e depois em **Levar para a Activity**. Uma lista de listas abre só para leitura, com **Editar** para você organizá-la: veja [Lista de listas na Activity](/docs/activity-lists-of-lists/).

O botão **Início** <img class="inline-ic" src="/icons/home.png" alt="" />, no canto superior esquerdo de cada lista, leva você de volta para lá.

No canto superior direito, aqui e em cada lista, **News** <img class="inline-ic" src="/icons/news.png" alt="" /> abre a última novidade do TTM. Enquanto você não leu, uma luz dourada atravessa o ícone. Com «reduzir movimento» ativado no dispositivo, a luz fica parada. Sob a novidade, **Servidor do Discord** abre o nosso servidor de suporte.

## De volta ao canal

<picture class="screen-steps" data-schermata="activity-exit">
  <img alt="A lista na Activity, com o ponteiro em Sair, o último botão da primeira linha. Depois a janela Sair da Activity: Outra pessoa está trabalhando na lista com você. Você pode sair por conta própria e deixar os outros continuarem, ou levar a lista de volta para o canal para todos. Embaixo, o que fica no canal: Clonar, Download, Selar, Excluir e a importação de um arquivo. No fim, Levar de volta ao canal para todos e, em azul, Sair sem os outros." />
</picture>

**Sair** traz a lista de volta quando você está sozinho. Com outras pessoas, você escolhe:

- **Sair sem os outros** — os outros continuam;
- **Levar de volta ao canal para todos** — a Activity fecha para todos.

A lista também volta 30 segundos depois que a última pessoa sai, inclusive fechando a janela ou bloqueando o celular. **Sair** e **Início** fazem isso na hora.

Depois vem um **resumo**, uma linha por mudança com quem a fez: no canal como diz o seu [Modo de notificação](/docs/configuration/#notification-mode), e completo no tópico do [histórico](/docs/configuration/#history-tracking). Ele usa o idioma de quem levou a lista para a Activity.

## O que fica no canal

**Clonar**, **Download**, **Selar**, **Excluir** e a importação de um arquivo: veja [Ações da lista](/docs/list-actions/).

Um administrador ainda pode **Excluir**, **Selar** ou **Regenerar** uma lista na Activity pelo [`/config lists`](/docs/config-lists/). Excluir a remove também para quem está dentro; Selar a leva de volta ao canal primeiro.

## Suas configurações

<picture class="screen-steps" data-schermata="activity-settings">
  <img alt="A lista na Activity, com o ponteiro na engrenagem, no canto superior direito. Depois a janela Configurações. Em Para você, em todo lugar, Fuso horário está no fuso de Roma, UTC+1, com Escolhido por você: vale também no canal e em todos os servidores, e ao lado Remover meu fuso. Em Neste dispositivo, Tamanho do texto e Tema estão em Igual ao Discord, Linhas espaçadas está desligado, assim como Lembrar de mim neste dispositivo, com o motivo pelo qual o TTM pergunta, e depois Só para você, neste dispositivo. No fim, Fechar." />
</picture>

A engrenagem no canto superior direito tem dois grupos. Em **Para você, em todo lugar**, **Fuso horário** é o seu fuso horário, o mesmo do [/my timezone](/docs/my-timezone/): o TTM o propõe no canal e também em todos os servidores, e **Remover meu fuso** o esquece.

Em **Neste dispositivo**, **Tamanho do texto**, **Tema** e **Linhas espaçadas**, mais espaço para tocar no celular, valem só para você, naquele dispositivo.

**Lembrar de mim neste dispositivo** fica desativado até você ativá-lo. A cada abertura, a Activity solicita ao Discord a autorização que confirma a sua identidade. Com esta opção ativada, a autorização fica salva no seu dispositivo por no máximo 7 dias e a abertura é mais rápida: no celular, cerca de 1 segundo em vez de 5. A Activity pergunta uma vez, no fim da página inicial ou da lista. Você pode desativá-la aqui a qualquer momento: a autorização salva é excluída imediatamente.

## Limites e casos particulares

### Quando a lista não abre

Se a janela não conectar em 30 segundos, o TTM avisa você e a lista continua no canal.

O botão segue as regras do resto da lista, como as [permissões sincronizadas](/docs/configuration/#sync-permissions) no `/config app`. O TTM também recusa, em uma mensagem que só você vê:

- sem a permissão *Usar atividades* do Discord no canal, que um administrador concede em *Permissões* do canal;
- onde falta ao TTM a permissão *Ver canal* ou *Ver histórico de mensagens*: a mensagem diz qual e como adicionar;
- enquanto o banco de dados não responde;
- onde o Discord não oferece a Activity na sua região: a lista continua funcionando no canal;
- quando o seu plano não tem uma vaga livre: veja [Como funcionam as três vagas](/docs/premium/#how-the-three-places-work).

### Em um canal de voz

No chat de um canal de voz, **Activity** também conecta você à chamada, porque é nela que o Discord abre a Activity. Quando você sai da Activity, continua na chamada até se desconectar.

### Convidar outras pessoas

Isso exige a permissão *Criar convite* do Discord no canal: sem ela, o TTM avisa você no botão e diz como um administrador a concede.

### Quais listas o início mostra

O início mostra só as listas deste canal, nunca as de outros: veja [Limites conhecidos](/docs/known-limits/#the-activity).

### Quando o banco de dados não responde

Nenhuma lista entra na Activity, e o início esconde **Nova lista**. Uma lista que já está nela fica somente leitura até o banco de dados voltar, e uma faixa oferece levá-la de volta ao canal.

## Para onde ir depois

- [Trabalhando em uma lista na Activity](/docs/activity-list/) — as caixas, o painel de uma tarefa e quem está editando o quê.
- [Lista de listas na Activity](/docs/activity-lists-of-lists/) — organizar uma lista de listas arrastando as linhas dela.
- [A lista no canal](/docs/the-task-list/) — todos os botões sob a lista, no canal.
- [O que o Premium desbloqueia](/docs/premium/) — as vagas do seu plano e o que o plano pago acrescenta.
- [FAQ](/docs/troubleshooting/#in-the-activity) — respostas rápidas para os problemas mais comuns.
