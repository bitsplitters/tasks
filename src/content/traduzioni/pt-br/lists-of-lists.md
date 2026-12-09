---
title: "Lista de listas no canal"
description: "Uma mensagem que reúne listas de tarefas do servidor, até de outros canais, com quanto está feito em cada uma."
fonte: c43ea4bd6aa0
---

Uma equipe com muitas listas acaba perdendo elas de vista: cada uma vive no seu canal, e ninguém vê o quadro inteiro. Uma **lista de listas** é uma mensagem que reúne elas, sozinhas ou em grupos, com quanto está feito em cada uma. Cada linha leva você à lista dela com um clique. Na [Activity](/docs/activity-lists-of-lists/) você organiza ela arrastando as linhas.

É uma função Premium: veja [Premium](#premium) no fim da página.

## Criar uma

<picture class="screen-steps" data-schermata="lists-create">
  <img alt="O campo de mensagem do Discord com /criar-lista e a opção tipo a preencher. Acima, a descrição da opção, O que criar: uma lista de tarefas, a de sempre, ou uma lista de listas, e depois os dois valores dela, Lista de tarefas e Lista de listas. O ponteiro está em Lista de listas. Depois, com o comando enviado, o formulário Nova lista de listas como ele abre: Título, vazio, com a dica Por exemplo: Projeto Alfa; as regras das linhas; A lista de listas, vazio; Listas não usadas, que não é salvo, com as listas do servidor. Primeiro as três do canal, Torneio de sábado, Liga mensal e Prêmios e patrocinadores, depois Lista de teste e Rascunho, com · #staff depois do título. Cada linha é uma lista com o número dela depois de 📋, como - [Liga mensal](📋2)." />
</picture>

Use `/criar-lista` e coloque a opção **`tipo`** em **Lista de listas**. O formulário abre na hora, com três campos:

- **Título** — até 90 caracteres, como numa lista de tarefas.
- **A lista de listas** — as listas que ela mostra, em ordem. Começa vazio.
- **Listas não usadas** — as listas de tarefas do servidor que ainda não estão nela. Primeiro as do canal, depois as outras, da alterada mais recentemente para a mais antiga. Uma lista de outro canal tem o nome do canal depois do título.

Mova as linhas que você quiser de **Listas não usadas** para **A lista de listas** e envie: a lista de listas aparece no canal. **Listas não usadas** nunca é salvo: serve só para pegar as linhas.

Você também pode criar uma na Activity, sem escrever: veja [Criar uma pelo início](/docs/activity-lists-of-lists/#create-one-from-the-home).

## Como as linhas são escritas

- **Uma lista** fica assim: `- [Backend](📋4)`. O número depois de 📋 é o número da lista no servidor. O texto entre colchetes está ali só para você ler: ao salvar, o TTM escreve o título de verdade.
- **Uma lista pelo link.** Cole o link da mensagem de uma lista: clique com o botão direito na mensagem e depois em *Copiar link da mensagem*. Funciona sozinho ou dentro de um link markdown, com ou sem `- ` na frente.
- **Um grupo** é uma linha sem link, com ou sem `- ` na frente, de até 90 caracteres. As listas recuadas abaixo dele fazem parte dele.
- **O recuo** é um espaço ou uma tabulação no começo da linha, como nas [subtarefas](/docs/writing-a-list/#tasks-and-subtasks).
- **As linhas vazias** são ignoradas.

```
Sprint 12
  - [Backend](📋4)
  - [Frontend](📋5)
- [Ideias](📋7)
```

Aqui **Sprint 12** é um grupo com duas listas, e **Ideias** é uma lista sozinha. A mesma lista pode estar em várias listas de listas.

## O que a mensagem mostra

<picture class="screen-steps" data-schermata="lists-message">
  <img alt="A lista de listas Eventos no canal. Sob o título, o grupo Torneios em negrito, com uma bateria vermelha. As duas listas dele estão recuadas embaixo: Torneio de sábado com uma caixa vazia e Liga mensal com uma bateria laranja. Depois Prêmios e patrocinadores sozinha, pequena e cinza, com uma caixa marcada, porque está completa. Cada lista termina com uma pequena ↗. A última linha diz Atualizada há 5 minutos. Embaixo, a barra cheia em 40% e quatro botões azuis: Activity, Editar, Atualizar e Mais." />
</picture>

Cada linha é uma lista: um ícone, o título e depois uma pequena ↗ que leva você à mensagem dela, mesmo em outro canal. Um grupo é o nome dele em negrito, com as listas recuadas embaixo. Os títulos sempre vêm das próprias listas: renomeie uma lista e a lista de listas acompanha no próximo desenho.

O ícone mostra quanto da lista está feito:

| Feito | Ícone |
| :--- | :--- |
| Nada | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>caixa vazia</span> |
| 10–20% | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> vermelho |
| 30–40% | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> laranja |
| 50–70% | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> amarelo |
| 80–90% | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> verde |
| Tudo | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>caixa marcada</span> |

Um grupo soma as tarefas das listas dele, então a caixa dele só fica marcada quando todas estão completas.

A barra embaixo conta as tarefas feitas de todas as listas em relação ao total. A última linha diz quando a mensagem foi desenhada, como *Atualizada há 5 minutos*.

## Ela não se atualiza sozinha

No canal, uma lista de listas mostra as listas como estavam quando ela foi desenhada. Uma lista marcada, renomeada ou excluída depois aparece como estava, até alguém apertar **Atualizar**. Redesenhar cada lista de listas a cada mudança gastaria requisições que o Discord limita para o bot inteiro, em todos os servidores dele.

Na Activity, ao contrário, ela se atualiza sozinha: veja [Ela se atualiza sozinha](/docs/activity-lists-of-lists/#it-updates-by-itself).

A mensagem também é redesenhada quando é criada, quando alguém salva **Editar** e com **Regenerar** em `/config lists`.

## Os botões

|  | Botão | O que faz |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Abre a lista de listas na Activity, para organizá-la arrastando: veja [Lista de listas na Activity](/docs/activity-lists-of-lists/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Editar** | O título e as listas, no mesmo formulário da criação, com as linhas que ela tem agora. |
| <img class="inline-ic" src="/icons/refresh.png" alt="" /> | **Atualizar** | Redesenha a mensagem com as listas como estão agora, títulos e progresso. Não muda nada, então qualquer pessoa que vê a mensagem pode apertar. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Mais** | O Guia e as novidades, e depois **Desbloquear** e **Excluir** quando cabem. |

Uma lista de listas é editada por uma pessoa por vez, no canal ou na Activity. Até essa pessoa terminar, os outros não podem editá-la.

**Excluir**, em **Mais**, pede uma confirmação e depois tira a mensagem e a lista de listas. As listas reunidas ficam intactas nos seus canais.

## Em /config lists

As listas de listas vêm primeiro em `/config lists`, por título, com **📋 lista de listas** ao lado do canal. **Regenerar** publica a mensagem de novo no fim do canal dela, desenhada a partir do TTM, e tira a antiga se ela ainda existir. **Excluir** funciona como numa lista de tarefas, sozinha ou com outras.

## Limites e casos particulares

### Quando não salva

O TTM não salva nada e aponta cada problema com a linha dele. A mensagem devolve o seu texto, com as linhas erradas marcadas, para você não perder nada:

- um grupo sem listas embaixo;
- um grupo recuado: grupos não ficam um dentro do outro;
- uma lista recuada sem um grupo em cima;
- uma linha que não é uma lista deste servidor, ou que é uma lista de listas;
- a mesma lista duas vezes;
- nenhuma lista, ou mais de **40**;
- um nome de grupo com mais de 90 caracteres;
- uma mensagem longa demais mesmo com os títulos encurtados: veja [Limites conhecidos](/docs/known-limits/#lists-of-lists).

### As linhas e a mensagem

- Quando o servidor tem mais listas do que cabem em **Listas não usadas**, a última linha diz quantas faltam: adicione essas pelo link.
- O ícone arredonda para baixo: uma lista em 99% mostra 90%, e uma lista com pelo menos uma tarefa feita mostra pelo menos 10%.
- Quando a mensagem é redesenhada, uma lista excluída perde a linha dela, e um grupo que fica sem listas some.
- Uma lista de listas não pode ser selada: em `/config lists` o botão dela pula **Selar**.

### Editar e excluir

- Se o formulário de **Editar** foi fechado sem salvar, qualquer pessoa pode acender **Editar** de novo com **Desbloquear**, em **Mais**.
- Se a lista de listas mudou enquanto o seu formulário estava aberto, o TTM não salva o formulário: a mensagem mostra a lista de listas como ela está agora. Abra **Editar** de novo e refaça as suas mudanças a partir dali.
- Quem pode editar uma lista de tarefas no canal pode editar também uma lista de listas, conforme as [permissões](/docs/configuration/#sync-permissions) do servidor.
- **Excluir** precisa de *Gerenciar mensagens*, como numa lista de tarefas.
- Excluir a mensagem na mão não é o mesmo que **Excluir**: a lista de listas continua no TTM. [`/config lists`](/docs/config-lists/) pode trazer ela de volta com **Regenerar**, ou excluí-la.

### Se o banco de dados estiver inacessível

O TTM se recusa a criar, editar ou atualizar uma lista de listas e diz por quê: a lista de listas e o progresso das listas dela ficam no banco de dados. Tente de novo em alguns minutos. A mensagem continua no canal como estava.

### Premium

O TTM está **totalmente desbloqueado durante a beta**, então isso ainda não vale. Depois da beta, no plano Free, você não pode criar nem editar uma lista de listas, nem abri-la na Activity. As que você tem continuam: você ainda pode ver, seguir os links, atualizar e excluir.

Uma lista de listas não ocupa nenhuma vaga do seu plano, e mostrar uma lista não conta como trabalhar nela: veja [Como funcionam as três vagas](/docs/premium/#how-the-three-places-work).

## Para onde ir depois

- [`/config lists`](/docs/config-lists/) — trazer de volta uma lista de listas cuja mensagem foi excluída.
- [Limites conhecidos](/docs/known-limits/#lists-of-lists) — 40 listas, e títulos encurtados para caber.
