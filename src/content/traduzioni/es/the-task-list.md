---
title: "La lista en el canal"
seoTitle: "Bot de checklist para Discord: la lista de tareas compartida"
description: "El mensaje de la lista en un canal de Discord: el menú de marcado, la primera fila de botones, Más y qué pasa cuando dos personas la editan a la vez."
fonte: 00081eadf92f
---

Cuando una lista existe, TTM muestra un **menú de marcado** y **dos filas de botones** debajo. Casi nada aquí necesita un comando: basta con hacer clic. La primera fila actúa sobre toda la lista y se explica aquí. La segunda actúa sobre una sola tarea: consulta [Editar una tarea en el canal](/docs/channel-tasks/).

<picture class="screen-steps" data-schermata="list-map">
  <img alt="La lista Torneo del sábado en Discord, con cuatro marcas numeradas a la izquierda. El 1 agrupa la línea de ayuda bajo las tareas y la barra de progreso, el 2 señala el menú de marcado, Marcar tarea, el 3 la primera fila de botones, de Activity a Más, y el 4 la segunda fila, de Zumbido a Webhook." />
</picture>

1. [Bajo la lista](#under-the-list) — la línea de ayuda y la barra de progreso.
2. [El menú de marcado](#the-check-selector) — marca una tarea o elige aquella sobre la que actúa un botón.
3. [Fila 1](#row-1--acts-on-the-whole-list) — actúa sobre toda la lista, [Más](#whats-inside-more) incluido.
4. [Fila 2](#row-2--acts-on-a-single-task) — actúa sobre una sola tarea.

## Bajo la lista

La lista termina con una fina **barra de progreso**: la proporción de casillas marcadas, tareas y subtareas juntas, en pasos del 5 %. Se mueve en cuanto marcas una casilla y solo está llena cuando lo están todas. Una lista sellada la conserva y muestra dónde terminó la lista.

Sobre la barra, una pequeña línea ayuda a quien empieza: *¿No sabes qué hacen los botones? Más → Guía*. **Guía**, en [Más](#whats-inside-more), explica cada botón sin salir de Discord. Si tu equipo no la necesita, oculta los **Consejos** en [/config app](/docs/configuration/#tips): la línea desaparece y la barra se queda.

Mientras la lista está en la [Activity](/docs/activity/), la línea lo dice y **Entrar en la Activity** es el único botón bajo la lista.

## El menú de marcado

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="El menú de marcado bajo la lista, Marcar tarea, está abierto: el puntero está sobre 1 Reservar los canales de voz. Luego la lista con esa tarea marcada y en gris, y la barra verde que empieza a llenarse." />
</picture>

Sobre los botones está el **menú de marcado**: el menú desplegable que dice *Marcar tarea*. Sirve para:

1. **Marcar tareas como hechas o pendientes**: marca una tarea para completarla, desmárcala para reabrirla. Su casilla muestra <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> o <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Elegir la tarea sobre la que actúa un botón activo** (consulta [la segunda fila](/docs/channel-tasks/#the-second-row)).

Marcar o desmarcar un grupo hace lo mismo con sus subtareas. Completar todas sus subtareas completa el grupo.

<div class="callout"><div class="callout-t">Mantén apagados los botones de las tareas</div>Para marcar o desmarcar tareas, <strong>todos los botones de la segunda fila deben estar apagados</strong>. Si algún botón de tarea está activo (azul o rojo), elegir una tarea aplica esa acción en lugar de marcarla.</div>

## Fila 1: actúa sobre toda la lista

Estos botones nunca tocan una sola tarea: actúan sobre **toda la lista**. Qué hace cada acción, en los dos lugares: [Acciones sobre la lista](/docs/list-actions/).

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Abre la lista en la Activity, una ventana dentro de Discord donde trabajar en ella juntos. Consulta [La Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Actualización<br>en bloque** | Edita el título y toda la lista como texto, en un único formulario. Para el propietario, las etiquetas, el recordatorio o el webhook de una sola tarea, usa la [segunda fila](#row-2--acts-on-a-single-task).
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Limpiar lista** | Quita todas las tareas completadas, tras una confirmación. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reabrir todo** | Devuelve a pendientes todas las tareas completadas. También puedes mover sus recordatorios a una nueva fecha. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Más** | Abre un panel con las acciones que necesitas menos a menudo, en tres secciones: **News**, la **Guía** dentro de Discord y **Acciones** (clonar, descargar, sellar o eliminar la lista). Mientras el servidor tiene una novedad sin abrir, **Más** está animado. |

### Actualización en bloque<img class="inline-ic" src="/icons/edit.png" alt="" />

**Actualización en bloque** abre un formulario con el título y toda la lista como texto: una línea por tarea, en el formato explicado en [Editar una lista a mano](/docs/writing-a-list/). Cambia lo que necesites y envía.

- Las personas, los roles y los canales aparecen por su nombre, y las fechas de los recordatorios en tu zona horaria.
- Una línea bajo el texto explica cómo añadir a alguien nuevo: consulta [Personas, roles y canales por su nombre](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Mientras el formulario está abierto, todos los demás siguen usando la lista: consulta [Cuando dos personas editan la misma lista](#when-two-people-edit-the-same-list).

Si el texto no se puede guardar, TTM te lo muestra de nuevo con todos los problemas: consulta [Cuando el texto no se puede guardar](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Limpiar lista<img class="inline-ic" src="/icons/clean.png" alt="" />

Una ventana de confirmación te dice cuántas tareas se van y qué se va con ellas. Envíala para confirmar, o cierra la ventana para cancelar. Qué quita Limpiar y qué conserva: [Limpiar](/docs/list-actions/#clean).

### Reabrir todo<img class="inline-ic" src="/icons/reopen.png" alt="" />

El bot te pregunta en un mensaje que solo tú puedes ver: **Reabrir**, **Nueva fecha** o **Cancelar**. **Nueva fecha** abre la ventana **Cuándo**, la misma que la de un [recordatorio](/docs/channel-tasks/#reminder): elige la fecha a la que se mueve el primer recordatorio. Qué cambia Reabrir todo: [Reabrir todo](/docs/list-actions/#reopen-all).

### Qué hay dentro de Más<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="El puntero sobre Más, el último botón de la primera fila. Luego el panel que solo ves tú, en tres secciones: News, con la última novedad, ya leída; Guía; y Acciones sobre la lista Torneo del sábado, con Clonar, Descargar, Sellar y Eliminar, cada una con lo que hace y su botón." />
</picture>

Discord permite cinco botones por fila, así que las acciones que necesitas menos a menudo están en un panel que solo tú puedes ver. Tiene tres secciones, **News**, **Guía** y **Acciones**, y solo muestra las entradas que puedes usar:

**News** y **Guía**

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | La última novedad sobre TTM. <span class="c-blue">Azul</span> y animado hasta que la lees, <span class="c-grey">gris</span> después. La misma que en [`/news`](/docs/commands/#news). |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guía** | La guía rápida dentro de Discord, con un enlace de vuelta a esta documentación. |

**Acciones**

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Clonar** | Copia la lista en otro canal. Consulta [Opciones de clonación](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Descargar** | Un archivo `.txt` de la lista, enviado **solo a ti**. Consulta [Descargar](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Sellar** | Conserva en el canal una lista terminada como registro, sin botones ni menús. Consulta [Sellar](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Eliminar** | Elimina la lista **de forma permanente**. Consulta [Eliminar](/docs/list-actions/#delete). |

**Sellar** y **Eliminar** necesitan *Gestionar mensajes* en el canal: el mismo permiso que te permite eliminar a mano el mensaje de la lista.

Sin él, esas dos entradas no aparecen. Guía, Clonar y Descargar están para todos, y también News, mientras haya una novedad.

### Opciones de clonación<img class="inline-ic" src="/icons/clone.png" alt="" />

**Clonar**, en **Más**, abre un mensaje que solo tú puedes ver. Mientras tanto, la lista conserva sus botones, para ti y para todos los demás. En el mensaje eliges:

- **El canal**, en el menú: canales de texto y canales de voz. En cuanto eliges uno, el primer botón <img class="inline-ic" src="/icons/clone.png" alt="" /> se enciende y toma su nombre. Púlsalo para clonar la lista ahí.
- **Las marcas**, con la casilla <img class="inline-ic" src="/icons/ce_white.png" alt="" />: consérvalas en la copia, o no.
- **Los recordatorios**, con la campana <img class="inline-ic" src="/icons/alertW.png" alt="" />: consérvalos en la copia, o no. La campana solo está cuando la lista tiene recordatorios.

Con los [consejos](/docs/configuration/#tips) activados, dos líneas pequeñas del mensaje explican la casilla y la campana.

Qué conserva una copia y los límites de tu plan: [Clonar](/docs/list-actions/#clone).

## Fila 2: actúa sobre una sola tarea

La segunda fila tiene cinco botones (Zumbido, Propietario, Etiqueta, Recordatorio y Webhook). Propietario, Etiqueta, Recordatorio y Webhook son interruptores de tres estados: apagado, editar o eliminar; el Zumbido tiene solo apagado y encendido. Enciende uno y después elige la tarea. Para cambiar o eliminar el texto de una tarea, usa **Actualización en bloque** (primera fila). Cada botón, sus formularios y sus menús: [Editar una tarea en el canal](/docs/channel-tasks/).

## Cuando dos personas editan la misma lista

En los dos sitios funciona de manera distinta. **En el canal la lista nunca se bloquea**: todos siguen usándola mientras la editas. **En la Activity, una sola persona cada vez** cambia una tarea, y los demás esperan su turno.

|  | En el canal | En la Activity |
| :--- | :--- | :--- |
| **Mientras alguien edita** | Los demás siguen usando toda la lista: marcas, menús y botones. | Los demás no pueden tocar esa tarea, o toda la lista durante **Editar la lista**. Ven quién está editando. |
| **Dos personas en la misma tarea** | Las dos pueden cambiarla. Quien guarda en segundo lugar elige qué se queda. | La segunda espera a que la primera termine. |
| **Cómo termina el bloqueo** | No hay bloqueo. | Solo: cuando esa persona guarda o cancela, tras 30 segundos sin tocar nada, o cuando sale. |

El motivo está en cómo funciona Discord. No le dice al bot cuándo alguien cierra un formulario sin enviarlo, así que en el canal un bloqueo se quedaría puesto para todos. La Activity es una página aparte, y le dice a TTM cuándo alguien para o sale.

### En el canal

Mientras escribes en **Actualización en bloque**, o eliges la fecha de un recordatorio, los demás siguen trabajando en la lista. Cuando guardas **Actualización en bloque**, TTM junta las dos cosas: tu texto y las marcas, propietarios, etiquetas, recordatorios y webhooks que han cambiado mientras tanto.

Solo te pregunta cuando no puede conservar las dos, porque alguien ha cambiado una tarea que tú también has cambiado, o ha añadido, quitado o reescrito tareas. Entonces todavía no se guarda nada: un mensaje que solo tú puedes ver dice quién ha actualizado la lista, muestra el texto que has escrito y ofrece tres opciones:

- **Sobrescribir**: guarda tu texto. Las actualizaciones hechas mientras tanto se pierden.
- **Recargar**: vuelve a abrir **Actualización en bloque** con la lista actualizada. Tu texto se queda en el mensaje, para copiarlo.
- **Cancelar**: deja la lista como está, con las actualizaciones.

### En la Activity

Desde tu primer cambio, una tarea es tuya hasta que guardas o cancelas, y los demás saben quién la está editando. Qué espera y cuánto tiempo: [Quién está editando qué](/docs/activity-list/#who-is-editing-what).

## Límites y casos particulares

### Marcar tareas

- Una lista con más de 25 tareas tiene dos menús: cada uno muestra también la posición de su última tarea, por ejemplo *Marcar tarea · ...25*.
- Una tarea con propietario solo puede marcarla su propietario y quien tenga *Gestionar mensajes* en el canal: consulta [Quién puede marcar una tarea](/docs/core-concepts/#who-can-tick-a-task). Un rechazo llega solo a quien ha elegido la tarea.

### El panel Más

- El pie del panel no lleva la línea de las novedades sin leer: la novedad ya está arriba.
- El botón **Más** bajo la lista también se anima, mientras el servidor tiene una novedad que nadie ha abierto. En cuanto alguien del servidor la abre, el botón se queda quieto, pero solo en la próxima acción sobre cada lista: hasta entonces, una lista conserva su animación. Si prefieres **Más** siempre quieto, desactiva [Aviso de novedades](/docs/configuration/#news-notification) en `/config app`: la novedad sigue arriba en el panel.

### Cuando la lista cambia mientras la editas

- TTM conserva las actualizaciones de los demás sin preguntar solo cuando han dejado el título y el texto de las tareas como estaban. Si alguien ha añadido, quitado, movido o reescrito una tarea, por ejemplo con **Limpiar lista** o desde un mensaje, te pregunta.
- El mensaje nombra a la última persona que ha actualizado la lista. Cuando TTM no lo sabe, por ejemplo porque se ha reiniciado mientras tanto, solo dice que la lista se ha actualizado.
- Si la lista se sella, se elimina o se lleva a la Activity mientras escribes, no se guarda nada. El bot te lo dice y te devuelve el texto que habías escrito.
- Un recordatorio sigue a su tarea: si se añaden o se quitan otras tareas mientras eliges la fecha, va igualmente a la que habías elegido. Si esa tarea se ha completado o quitado, o su recordatorio ha cambiado, el tuyo no se guarda y TTM te dice por qué.
- Si la lista se sella antes de que confirmes **Limpiar lista** o **Reabrir todo**, no cambia nada, y TTM te lo dice.

## Adónde ir después

- [Editar una tarea en el canal](/docs/channel-tasks/): la segunda fila, es decir, zumbido, propietario, etiquetas, recordatorio y webhook.
- [La Activity](/docs/activity/): trabajar juntos en una lista, en una ventana dentro de Discord.
- [Editar una lista a mano](/docs/writing-a-list/): menciones, propietarios, enlaces y recordatorios en el texto de Actualización en bloque.
- [/config app](/docs/configuration/): controla notificaciones, historial y permisos.
- [FAQ](/docs/troubleshooting/#in-the-channel): respuestas rápidas a los problemas más comunes.
