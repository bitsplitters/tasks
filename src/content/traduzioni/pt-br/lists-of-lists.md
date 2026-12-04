---
title: Lista de listas
description: "Uma mensagem que reúne listas de tarefas do servidor, até de outros canais, com quanto está feito em cada uma."
fonte: 6f4fe16893bc
---

Uma equipe com muitas listas acaba perdendo elas de vista: cada uma vive no seu canal, e ninguém vê o quadro inteiro. Uma **lista de listas** é uma mensagem que reúne elas, sozinhas ou em grupos, com quanto está feito em cada uma. Cada linha leva você à lista dela com um clique.

É uma função Premium: veja [Premium](#premium) no fim da página.

## Criar uma

Use `/criar-lista` e coloque a opção **`tipo`** em **Lista de listas**. O formulário abre na hora, com três campos:

- **Título** — até 90 caracteres, como numa lista de tarefas.
- **A lista de listas** — as listas que ela mostra, em ordem. Começa vazio.
- **Listas não usadas** — as listas de tarefas do servidor que ainda não estão nela. Primeiro as do canal, depois as outras, da alterada mais recentemente para a mais antiga. Uma lista de outro canal tem o nome do canal depois do título.

Mova as linhas que você quiser de **Listas não usadas** para **A lista de listas** e envie: a lista de listas aparece no canal. **Listas não usadas** nunca é salvo: serve só para pegar as linhas.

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

Aqui **Sprint 12** é um grupo com duas listas, e **Ideias** é uma lista sozinha. Quando o servidor tem mais listas do que cabem em **Listas não usadas**, a última linha diz quantas faltam: adicione essas pelo link. A mesma lista pode estar em várias listas de listas.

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

## O que a mensagem mostra

Cada linha é uma lista: um ícone e depois o título, que leva você à mensagem dela, mesmo em outro canal. Um grupo é o nome dele em negrito, com as listas recuadas embaixo. Os títulos sempre vêm das próprias listas: renomeie uma lista e a lista de listas acompanha no próximo desenho.

O ícone mostra quanto da lista está feito:

| Feito | Ícone |
| :--- | :--- |
| Nada | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>caixa vazia</span> |
| 10–20% | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> vermelho |
| 30–40% | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> laranja |
| 50–70% | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> amarelo |
| 80–90% | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> verde |
| Tudo | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>caixa marcada</span> |

O ícone arredonda para baixo: uma lista em 99% mostra 90%, e uma lista com pelo menos uma tarefa feita mostra pelo menos 10%. Um grupo soma as tarefas das listas dele, então a caixa dele só fica marcada quando todas estão completas.

A barra embaixo conta as tarefas feitas de todas as listas em relação ao total. A última linha diz quando a mensagem foi desenhada, como *Atualizada há 5 minutos*.

## Ela não se atualiza sozinha

No canal, uma lista de listas mostra as listas como estavam quando ela foi desenhada. Uma lista marcada, renomeada ou excluída depois aparece como estava, até alguém apertar **Atualizar**. Redesenhar cada lista de listas a cada mudança gastaria requisições que o Discord limita para o bot inteiro, em todos os servidores dele.

A mensagem também é redesenhada quando é criada, quando alguém salva **Editar** e com **Regenerar** em `/config lists`. Uma lista excluída perde a linha dela, e um grupo que fica sem listas some.

## Os botões

- **Editar** <img class="inline-ic" src="/icons/edit.png" alt="" /> — o título e as listas, no mesmo formulário da criação, com as linhas que ela tem agora.
- **Atualizar** <img class="inline-ic" src="/icons/refresh.png" alt="" /> — redesenha a mensagem com as listas como estão agora, títulos e progresso. Não muda nada, então qualquer pessoa que vê a mensagem pode apertar.
- **Mais** <img class="inline-ic" src="/icons/other.png" alt="" /> — o Guia e as novidades, e depois **Desbloquear lista de listas** e **Excluir lista de listas** quando cabem.

### Editar e o bloqueio

Enquanto alguém está com o formulário de **Editar** aberto, **Editar** fica apagado para os outros, como embaixo de uma lista de tarefas. **Atualizar** e **Mais** continuam acesos. Se o formulário foi fechado sem salvar, qualquer pessoa pode acender **Editar** de novo com **Desbloquear lista de listas**, em **Mais**.

Se a lista de listas mudou nesse meio-tempo, o TTM não salva o seu formulário: a mensagem mostra a lista de listas como ela está agora. Abra **Editar** de novo e refaça as suas mudanças a partir dali.

Quem pode editar uma lista de tarefas no canal pode editar também uma lista de listas, conforme as [permissões](/docs/configuration/#sync-permissions) do servidor.

### Excluir

**Excluir lista de listas**, em **Mais**, pede uma confirmação e depois tira a mensagem e a lista de listas. Precisa de *Gerenciar mensagens*, como numa lista de tarefas. As listas que ela contém ficam como estão, nos canais delas.

Excluir a mensagem na mão não é a mesma coisa: a lista de listas continua no TTM. [`/config lists`](/docs/config-lists/) pode trazer ela de volta com **Regenerar**, ou excluí-la.

## Em /config lists

As listas de listas vêm primeiro em `/config lists`, por título, com **📋 lista de listas** ao lado do canal. **Regenerar** publica a mensagem de novo no fim do canal dela, desenhada a partir do TTM, e tira a antiga se ela ainda existir. **Excluir** funciona como numa lista de tarefas, sozinha ou com outras. Uma lista de listas não pode ser selada, então o botão dela pula **Selar**.

## Se o banco de dados estiver inacessível

O TTM se recusa a criar, editar ou atualizar uma lista de listas e diz por quê: a lista de listas e o progresso das listas dela ficam no banco de dados. Tente de novo em alguns minutos. A mensagem continua no canal como estava.

## Premium

O TTM está **totalmente desbloqueado durante a beta**, então isso ainda não vale. Depois da beta, no plano Free, você não pode criar nem editar uma lista de listas. As que você tem continuam: você ainda pode ver, seguir os links, atualizar e excluir.

Uma lista de listas não ocupa nenhuma vaga do seu plano, e mostrar uma lista não conta como trabalhar nela: veja [Como funcionam as três vagas](/docs/premium/#how-the-three-places-work).

## Para onde ir depois

- [`/config lists`](/docs/config-lists/) — trazer de volta uma lista de listas cuja mensagem foi excluída.
- [Limites conhecidos](/docs/known-limits/#lists-of-lists) — 40 listas, e títulos encurtados para caber.
