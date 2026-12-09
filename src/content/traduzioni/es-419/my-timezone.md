---
title: "/my timezone"
description: "Tu zona horaria, elegida una sola vez: TTM te la propone cada vez que eliges una fecha, en cada servidor, en el canal y en la Activity."
fonte: 004fc115e1b1
---

Cada vez que eliges una fecha para un recordatorio, TTM te propone una zona horaria. Con `/my timezone` eliges **la tuya** una sola vez, y TTM te la propone en todos los servidores, en el canal y en la Activity.

Así cada persona del equipo piensa en su propia hora local. El comando funciona solo en servidores, no requiere permisos y su panel solo lo ves tú.

## El panel

<picture class="screen-steps" data-schermata="my-timezone">
  <img alt="El panel de /my timezone, que solo ves tú: Tu zona horaria, Actual: Europe/Rome · 18:04 y Es la zona horaria del servidor. Elige la tuya: TTM te la propondrá siempre, en todos los servidores y en la Activity. Debajo, Búscala en el Time Zone Picker, luego presiona Elegir y pégala, y el botón Elegir, con el puntero encima. Luego el formulario Tu zona horaria: el campo Zona horaria: timezones.bitsplitters.app ya tiene Europe/Rome, con Cancelar y Enviar." />
</picture>

`/my timezone` muestra tu zona actual y de dónde viene:

- **elegida por ti**, con **Elegir**;
- **el idioma de tu Discord**, como `Europe/Rome` para el italiano;
- **el servidor**, cuando tu idioma se habla en varias zonas, como el inglés (EE. UU.).

## Elegir tu zona

**Elegir** abre un formulario. Pega el nombre oficial de tu zona, como `Europe/Rome`.

Para encontrarlo, abre el **[mapa de zonas horarias](https://timezones.bitsplitters.app)**, selecciona tu área y copia el valor.

A partir de ese momento TTM te propone tu zona cada vez que eliges una fecha. Una zona distinta en un recordatorio se aplica solo a esa fecha: la tuya se queda.

**Quitar mi zona horaria** olvida tu elección, y TTM vuelve a proponer la zona que usa [hasta que elijas](#until-you-choose).

## Hasta que elijas

TTM no cambia tu zona por sí solo: una zona distinta en un recordatorio se aplica solo a esa fecha.

En los campos de fecha, el canal propone la zona del idioma de tu Discord, y la Activity la zona de tu dispositivo. Un idioma que se habla en varias zonas toma la zona del servidor: consulta [Zona horaria](/docs/configuration/#time-zone) en `/config app`. La línea debajo del campo te dice de dónde viene la zona y cómo fijar la tuya.

En el texto de una lista, una fecha sin zona se lee en la zona del idioma de tu Discord, o en la del servidor, tanto en el canal como en la Activity: la zona de tu dispositivo no cuenta. Consulta [Recordatorios en el texto](/docs/writing-a-list/#reminders-in-the-text).

## En la Activity

El engranaje de arriba a la derecha tiene la misma opción: **Zona horaria**, debajo de **Para ti, en todas partes**. Ahí también puedes buscar tu zona por ciudad o país. Consulta [Tu configuración](/docs/activity/#your-settings).
