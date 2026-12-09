---
title: "La lista en el canal"
description: "El mensaje de la lista en un canal de Discord: el selector de marcado, la primera fila de botones, Más y qué pasa mientras alguien la edita."
fonte: 58730ff4c878
---

Cuando una lista existe, TTM muestra un **selector de marcado** y **dos filas de botones** debajo. Casi nada aquí necesita un comando: basta con hacer clic. La primera fila actúa sobre toda la lista y se explica aquí. La segunda actúa sobre una sola tarea: consulta [Editar una tarea en el canal](/docs/channel-tasks/).

<picture class="screen-steps" data-schermata="list-map">
  <img alt="La lista Torneo del sábado en Discord, con cuatro marcas numeradas a la izquierda. El 1 agrupa la línea de ayuda debajo de las tareas y la barra de progreso, el 2 señala el selector de marcado, Marcar tarea, el 3 la primera fila de botones, de Activity a Más, y el 4 la segunda fila, de Zumbido a Webhook." />
</picture>

1. [Bajo la lista](#under-the-list) — la línea de ayuda y la barra de progreso.
2. [El selector de marcado](#the-check-selector) — marca una tarea o elige aquella sobre la que actúa un botón.
3. [Fila 1](#row-1--acts-on-the-whole-list) — actúa sobre toda la lista, [Más](#whats-inside-more) incluido.
4. [Fila 2](#row-2--acts-on-a-single-task) — actúa sobre una sola tarea.

## Bajo la lista

La lista termina con una fina **barra de progreso**: la proporción de casillas marcadas, tareas y subtareas juntas, en pasos del 5 %. Se mueve en cuanto marcas una casilla y solo está llena cuando lo están todas. Una lista sellada la conserva y muestra dónde terminó la lista.

Sobre la barra, una pequeña línea ayuda a quien empieza: *¿No sabes qué hacen los botones? Más → Guía*. **Guía**, en [Más](#whats-inside-more), explica cada botón sin salir de Discord. Si tu equipo no la necesita, oculta los **Consejos** en [/config app](/docs/configuration/#tips): la línea desaparece y la barra se queda.

Mientras la lista está bloqueada, esa misma línea dice quién la está editando y cómo desbloquearla, incluso con los Consejos ocultos: consulta [Cuando la lista está bloqueada](#when-the-list-is-locked).

Mientras la lista está en la [Activity](/docs/activity/), la línea lo dice y **Entrar a la Activity** es el único botón bajo la lista.

## El selector de marcado

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="El selector de marcado debajo de la lista, Marcar tarea, está abierto: el puntero está sobre 1 Reservar los canales de voz. Luego la lista con esa tarea marcada y en gris, y la barra verde que empieza a llenarse." />
</picture>

Sobre los botones está el **selector de marcado**: el menú desplegable que dice *Marcar tarea*. Una lista con más de 25 tareas tiene dos menús: cada uno muestra también la posición de su última tarea, por ejemplo *Marcar tarea · ...25*. Sirve para:

1. **Marcar tareas como hechas o pendientes**: marca una tarea para completarla, desmárcala para reabrirla. Su casilla muestra <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> o <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Elegir la tarea sobre la que actúa un botón activo** (consulta [la segunda fila](/docs/channel-tasks/#the-second-row)).

Marcar o desmarcar un grupo hace lo mismo con sus subtareas. Completar todas sus subtareas completa el grupo. Una tarea con propietario solo puede marcarla su propietario y quien tenga *Gestionar mensajes* en el canal: consulta [Quién puede marcar una tarea](/docs/core-concepts/#who-can-tick-a-task). Un rechazo llega solo a quien eligió la tarea.

<div class="callout"><div class="callout-t">Mantén apagados los botones de las tareas</div>Para marcar o desmarcar tareas, <strong>todos los botones de la segunda fila deben estar apagados</strong>. Si algún botón de tarea está activo (azul o rojo), elegir una tarea aplica esa acción en lugar de marcarla.</div>

## Fila 1: actúa sobre toda la lista

Estos botones nunca tocan una sola tarea: actúan sobre **toda la lista**. Qué hace cada acción, en los dos lugares: [Acciones sobre la lista](/docs/list-actions/).

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Abre la lista en la Activity, una ventana dentro de Discord donde trabajan en ella juntos. Consulta [La Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Actualización<br>en bloque** | Edita el título y toda la lista como texto, en un único formulario. Para el propietario, las etiquetas, el recordatorio o el webhook de una sola tarea, usa la [segunda fila](#row-2--acts-on-a-single-task). Consulta [Actualización en bloque](#bulk-update). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Limpiar lista** | Quita todas las tareas completadas, tras una confirmación. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reabrir todo** | Devuelve a pendientes todas las tareas completadas. También puedes mover sus recordatorios a una nueva fecha. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Más** | Abre un panel con las acciones que necesitas menos a menudo, en dos secciones: **Info** (la última novedad y la guía dentro de Discord) y **Acciones** (clonar, descargar, sellar o eliminar la lista). Cuando la lista está bloqueada, se desbloquea desde aquí. Mientras el servidor tiene una novedad sin abrir, **Más** está animado: consulta [Qué hay dentro de Más](#whats-inside-more). |

### Actualización en bloque<img class="inline-ic" src="/icons/edit.png" alt="" />

**Actualización en bloque** abre un formulario con el título y toda la lista como texto: una línea por tarea, en el formato explicado en [Editar una lista a mano](/docs/writing-a-list/). Cambia lo que necesites y envía.

- Las personas, los roles y los canales aparecen por su nombre, y las fechas de los recordatorios en tu zona horaria.
- Una línea bajo el texto explica cómo agregar a alguien nuevo: consulta [Personas, roles y canales por su nombre](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Mientras el formulario está abierto, la lista está bloqueada para todos los demás: consulta [Cuando la lista está bloqueada](#when-the-list-is-locked).

Si la lista cambió mientras la editabas, TTM te pregunta qué hacer antes de guardar: consulta [Cuando la lista cambia mientras la editas](#when-the-list-changes-while-you-edit-it). Si el texto no se puede guardar, TTM te lo muestra de nuevo con todos los problemas: consulta [Cuando el texto no se puede guardar](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Limpiar lista<img class="inline-ic" src="/icons/clean.png" alt="" />

Una ventana de confirmación te dice cuántas tareas se van y qué se va con ellas. Envíala para confirmar, o cierra la ventana para cancelar. Qué quita Limpiar y qué conserva: [Limpiar](/docs/list-actions/#clean).

### Reabrir todo<img class="inline-ic" src="/icons/reopen.png" alt="" />

El bot te pregunta en un mensaje que solo tú puedes ver: **Reabrir**, **Nueva fecha** o **Cancelar**. **Nueva fecha** abre la ventana **Cuándo**, la misma que la de un [recordatorio](/docs/channel-tasks/#reminder): elige la fecha a la que se mueve el primer recordatorio. Qué cambia Reabrir todo: [Reabrir todo](/docs/list-actions/#reopen-all).

Si alguien bloquea o sella la lista antes de que confirmes, no cambia nada: consulta [Cuando la lista está bloqueada](#when-the-list-is-locked).

### Qué hay dentro de Más<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="El puntero sobre Más, el último botón de la primera fila. Luego el panel que solo ves tú: Info, con la última novedad, ya leída, y la Guía; Acciones sobre la lista Torneo del sábado, con Clonar, Descargar, Sellar y Eliminar, cada una con lo que hace y su botón." />
</picture>

Discord permite cinco botones por fila, así que las acciones que necesitas menos a menudo están en un panel que solo tú puedes ver. Tiene dos secciones, primero **Info** y después **Acciones**, y solo muestra las entradas que puedes usar:

**Info**

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | La última novedad sobre TTM, arriba del todo. Una línea dice si **tú** la leíste, *Sin leer* o *Leída*, y debajo van el título en negrita y la primera frase del texto, seguida de «…». Si no hay novedades, la entrada no aparece. **News** está <span class="c-blue">azul</span> y animado hasta que lees la novedad, y <span class="c-grey">gris</span> con el icono quieto después. Presiónala para leerla en un mensaje que solo ves tú, como con [`/news`](/docs/commands/#news): para ti cuenta como leída, y el servidor deja de recibir el aviso (consulta [Aviso de novedades](/docs/configuration/#news-notification)). La novedad siguiente te devuelve a *Sin leer*. |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guía** | La guía rápida dentro de Discord, con un enlace de vuelta a esta documentación. |

**Acciones**

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/unlock.png" alt="" /> | **Desbloquear** | Solo mientras la lista está bloqueada. Muestra quién la está editando y vuelve a encender los botones de la lista para todos. Consulta [Cuando la lista está bloqueada](#when-the-list-is-locked). |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Clonar** | Clona la lista en otro canal, incluso mientras la lista está bloqueada. Consulta [Opciones de clonación](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Descargar** | Un archivo `.txt` de la lista, enviado **solo a ti**. Consulta [Descargar](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Sellar** | Conserva en el canal una lista terminada como registro, sin botones ni menús. Consulta [Sellar](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Eliminar** | Elimina la lista **de forma permanente**. Consulta [Eliminar](/docs/list-actions/#delete). |

El pie del panel no lleva la línea de las novedades sin leer: la novedad ya está arriba.

El botón **Más** bajo la lista también se anima, mientras el servidor tiene una novedad que nadie abrió. En cuanto alguien del servidor la abre, el botón se queda quieto, pero solo en la próxima acción sobre cada lista: hasta entonces, una lista conserva su animación. Si prefieres **Más** siempre quieto, desactiva [Aviso de novedades](/docs/configuration/#news-notification) en `/config app`: la novedad sigue arriba en el panel.

Sellar y eliminar no se pueden deshacer, y el bot te pide confirmación antes. Las dos necesitan *Gestionar mensajes* en el canal: el mismo permiso que te permite eliminar a mano el mensaje de la lista.

Sin él, esas dos entradas no aparecen. Guía, Clonar lista y Descargar están para todos, y también Desbloquear lista cuando la lista está bloqueada. News también está para todos, mientras haya una novedad.

Mientras la lista está bloqueada, Sellar lista y Eliminar lista no aparecen. Quien la está editando guardaría sobre una lista que ya no existe.

### Opciones de clonación<img class="inline-ic" src="/icons/clone.png" alt="" />

Cuando presionas **Clonar** en **Más**, los controles de la clonación ocupan el lugar de la primera fila bajo la lista, y el panel te lleva a la lista:

- **Crear lista**: inicia la clonación en el canal elegido en el menú desplegable.
- **Opción de selección**: conserva las marcas en la copia, o no.
- **Opción de recordatorios**: conserva los recordatorios en la copia, o no.
- **Salir**: vuelve al panel de la lista como estaba. Si alguien estaba editando la lista, sigue bloqueada.

El menú desplegable ofrece los canales de texto y los canales de voz. Qué conserva una copia y los límites de tu plan: [Clonar](/docs/list-actions/#clone).

## Fila 2: actúa sobre una sola tarea

La segunda fila tiene cinco botones (Zumbido, Propietario, Etiqueta, Recordatorio y Webhook). Propietario, Etiqueta, Recordatorio y Webhook son interruptores de tres estados: apagado, editar o eliminar; el Zumbido tiene solo apagado y encendido. Enciende uno y después elige la tarea. Para cambiar o eliminar el texto de una tarea, usa **Actualización en bloque** (primera fila). Cada botón, sus formularios y sus menús: [Editar una tarea en el canal](/docs/channel-tasks/).

## Cuando la lista está bloqueada

<picture class="screen-steps" data-schermata="list-locked">
  <img alt="La lista Torneo del sábado mientras Sam la edita, tal como la ven todos los demás. Su última línea, en lugar de la de los Consejos, dice: 🔒 @Sam está editando la lista. ¿Se quedó bloqueada? Más → Desbloquear. Debajo de la lista, el selector de marcado y todos los botones menos Más están atenuados." />
</picture>

TTM bloquea la lista mientras alguien la edita:

- en **Actualización en bloque**;
- en el formulario del texto de una tarea;
- en un formulario de recordatorio.

Para todos los demás se apagan: el selector de marcado, el botón de la Activity, **Actualización en bloque**, **Limpiar lista**, **Reabrir todo** y los botones de las tareas. **Más** se queda encendido, con **Clonar** dentro. **Más** muestra quién está editando, y una lista bloqueada no se puede sellar ni eliminar desde ahí.

La última línea de la lista también lo dice: *🔒 @nombre está editando la lista. ¿Se quedó bloqueada? Más → Desbloquear*. Ocupa el lugar de la línea de los Consejos y aparece incluso cuando tu servidor oculta los Consejos.

La mención muestra el nombre y no avisa a nadie. Cuando la lista se desbloquea, la línea de los Consejos vuelve, si tu servidor la muestra.

Bloquear la lista también apaga **Propietario**, **Etiqueta** y **Webhook** si uno de ellos estaba encendido: ábrelo de nuevo desde su botón cuando lo necesites.

Guardar el formulario desbloquea la lista. Cerrarlo con **Cancelar** o con la ✕ no, porque Discord no se lo comunica al bot: **Actualización en bloque** y el formulario del texto de una tarea lo dicen en su última línea. Entonces cualquiera puede desbloquear la lista: abre **Más** y presiona **Desbloquear** <img class="inline-ic" src="/icons/unlock.png" alt="" />.

Un administrador puede, aun así, sellar, eliminar o regenerar una lista bloqueada desde [`/config lists`](/docs/config-lists/). Si eso ocurre mientras la estás editando, tu cambio no se guarda. El bot te lo dice y te devuelve el texto que habías escrito.

### Cuando la lista cambia mientras la editas

Alguien puede haber iniciado una acción antes de que bloquearas la lista: un recordatorio o el texto de una tarea. Cuando termina, su cambio se aplica, pero la lista sigue bloqueada para ti. **Más** dice entonces quién la actualizó mientras tanto.

Cuando guardas **Actualización en bloque**, TTM comprueba si la lista sigue siendo la que abriste. Si cambió, todavía no se guarda nada. Un mensaje que solo tú puedes ver lo dice, muestra el texto que escribiste y ofrece tres opciones:

- **Sobrescribir**: guarda tu texto. Las actualizaciones hechas mientras tanto se pierden.
- **Recargar**: vuelve a abrir **Actualización en bloque** con la lista actualizada. Tu texto se queda en el mensaje, para copiarlo.
- **Cancelar**: deja la lista como está, con las actualizaciones, y la desbloquea.

Si la lista se bloquea o se sella antes de que confirmes Limpiar o Reabrir, no cambia nada. El bot te lo dice: *Ahora esta lista no se puede tocar: alguien la está editando, o fue sellada.*

## Adónde ir después

- [Editar una tarea en el canal](/docs/channel-tasks/): la segunda fila, es decir, zumbido, propietario, etiquetas, recordatorio y webhook.
- [La Activity](/docs/activity/): trabajen juntos en una lista, en una ventana dentro de Discord.
- [Editar una lista a mano](/docs/writing-a-list/): menciones, propietarios, enlaces y recordatorios en el texto de Actualización en bloque.
- [/config app](/docs/configuration/): controla notificaciones, historial y permisos.
- [FAQ](/docs/troubleshooting/#in-the-channel): respuestas rápidas a los problemas más comunes.
