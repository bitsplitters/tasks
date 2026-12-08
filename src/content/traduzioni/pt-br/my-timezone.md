---
title: "/my timezone"
description: "Seu fuso horário, escolhido uma vez: o TTM o propõe sempre que você escolhe uma data, em todos os servidores, no canal e na Activity."
fonte: 03f477a1bed5
---

Toda vez que você escolhe uma data para um lembrete, o TTM propõe um fuso horário. Com `/my timezone` você escolhe o **seu** uma vez só, e o TTM o propõe em todos os servidores, no canal e na Activity.

Assim, cada pessoa da equipe pensa no próprio horário local. O comando funciona só em servidores, não exige permissão e o painel dele só você vê.

## O painel

<picture class="screen-steps" data-schermata="my-timezone">
  <img alt="O painel de /my timezone, que só você vê: Seu fuso horário, Atual: America/Sao_Paulo · 14:04 e Pelo seu idioma do Discord. Escolha você mesmo: o TTM vai propô-lo sempre, em todos os servidores e na Activity. Embaixo, Procure-o no Time Zone Picker, depois clique em Escolher e cole-o, e o botão Escolher, com o ponteiro em cima. Depois o formulário Seu fuso horário: o campo Fuso horário: timezones.bitsplitters.app já tem America/Sao_Paulo, com Cancelar e Enviar." />
</picture>

`/my timezone` mostra o seu fuso atual e de onde ele vem:

- **escolhido por você**, com **Escolher**;
- **o idioma do seu Discord**, como `Europe/Rome` para o italiano;
- **o servidor**, quando o seu idioma é falado em vários fusos, como o inglês (EUA).

## Escolhendo o seu fuso

**Escolher** abre um formulário. Cole o nome oficial do seu fuso, como `Europe/Rome`.

Para encontrá-lo, abra o **[mapa de fusos horários](https://timezones.bitsplitters.app)**, selecione a sua região e copie o valor.

A partir daí o TTM propõe o seu fuso sempre que você escolhe uma data. Um fuso diferente em um lembrete vale só para essa data: o seu continua.

**Remover meu fuso** esquece a sua escolha, e o TTM volta a propor o fuso que usa [até você escolher](#until-you-choose).

## Até você escolher

O TTM não muda o seu fuso sozinho: um fuso diferente em um lembrete vale só para essa data.

Nos campos de data, o canal propõe o fuso do idioma do seu Discord, e a Activity o fuso do seu dispositivo. Um idioma falado em vários fusos recebe o fuso do servidor: veja [Fuso horário](/docs/configuration/#time-zone) em `/config app`. A linha sob o campo diz de onde vem o fuso e como definir o seu.

No texto de uma lista, uma data sem fuso é lida no fuso do idioma do seu Discord, ou no do servidor, tanto no canal quanto na Activity: o fuso do seu dispositivo não conta. Veja [Lembretes no texto](/docs/writing-a-list/#reminders-in-the-text).

## Na Activity

A engrenagem no canto superior direito tem a mesma escolha: **Fuso horário**, em **Para você, em todo lugar**. Ali você também pode buscar o seu fuso por cidade ou país. Veja [Suas configurações](/docs/activity/#your-settings).
