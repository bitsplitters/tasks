---
title: "Acciones sobre la lista"
description: "Limpiar, Reabrir todo, Clonar, Descargar, Sellar y Eliminar: qué hace cada una con la lista completa y dónde la encuentras."
fonte: 01f9198307dc
---

Estas acciones trabajan sobre la **lista completa**, nunca sobre una sola tarea. Dos existen en los dos lugares; las demás, solo en el canal.

|  | Acción | En el canal | En la Activity |
| :---: | :--- | :---: | :---: |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | [**Limpiar**](#clean) | sí | sí |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | [**Reabrir todo**](#reopen-all) | sí | sí |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | [**Clonar**](#clone) | sí | — |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | [**Descargar**](#download) | sí | — |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | [**Sellar**](#seal) | sí, y en `/config lists` | solo desde `/config lists` |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | [**Eliminar**](#delete) | sí, y en `/config lists` | solo desde `/config lists` |

<div class="howto" id="how-to-do-it"><div class="howto-t">Cómo se hace</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/the-task-list/#row-1--acts-on-the-whole-list"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />En el canal</span><span class="howto-d">La primera fila debajo de la lista, y Más para Clonar, Descargar, Sellar y Eliminar.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#the-first-row"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />En la Activity</span><span class="howto-d">Limpiar la lista y Reabrir todo, arriba en la lista.</span></a></div></div>

## Limpiar<img class="inline-ic" src="/icons/clean.png" alt="" />

<picture class="screen-steps" data-schermata="action-clean">
  <img alt="La lista con dos tareas marcadas, 1 Reservar los canales de voz y 2.1 Reunir las inscripciones. El puntero está sobre Limpiar lista, el tercer botón debajo de la lista. Luego la ventana de confirmación, Limpiar la lista: ¿Quito las 2 tareas completadas de Torneo del sábado?" />
</picture>

**Limpiar lista** quita todas las tareas completadas, subtareas incluidas, y renumera las tareas que se quedan. Un grupo que no está completado se queda, aunque algunas de sus subtareas se vayan.

Primero, una confirmación te dice cuántas tareas se irán y qué se va con ellas. Se van **para siempre**, con sus recordatorios y etiquetas, si los tienen.

## Reabrir todo<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="action-reopen">
  <img alt="Todas las tareas de la lista están marcadas y la barra verde está llena; Transmitir la final también tiene un recordatorio. El puntero está sobre Reabrir todo, el cuarto botón debajo de la lista. Luego la pregunta que solo ves tú: ¿Reabro las 6 tareas completadas de Torneo del sábado? Debajo, tres botones: Reabrir; Nueva fecha, que también mueve los recordatorios; Cancelar." />
</picture>

**Reabrir todo** devuelve a pendiente cada tarea completada. El texto, los propietarios, las etiquetas y los recordatorios se quedan como están.

Primero, el bot te pide que elijas:

- **Reabrir**: reabre todas las tareas ahora.
- **Nueva fecha**: reabre y mueve los recordatorios de las tareas que reabres. El primero de esos recordatorios en el calendario se mueve a la fecha que elijas, al menos 5 minutos después de ahora. Los demás mantienen la misma distancia respecto a él.

  Los recordatorios de las tareas todavía pendientes se quedan como están. Esta opción solo aparece cuando una tarea que reabres tiene un recordatorio.
- **Cancelar**: deja la lista como está.

## Clonar<img class="inline-ic" src="/icons/clone.png" alt="" />

<picture class="screen-steps" data-schermata="action-clone">
  <img alt="El puntero sobre Clonar, la primera de las Acciones del panel que abre Más. Luego el mensaje que solo ves tú. Copia de la lista Torneo del sábado: elige el canal y luego presiona el botón con su nombre. Dos líneas pequeñas explican los iconos: casilla vacía, copia sin marcas; casilla marcada, copia con las marcas; campana, copia con los recordatorios, a partir de la fecha que elijas; campana vacía, sin ellos. Debajo, el menú pregunta ¿En qué canal quieres recrear esta lista? Luego tres botones: el que clona, apagado hasta que elijas un canal; la casilla de las marcas, vacía; la campana de los recordatorios, encendida. Así el clon empieza con todas las tareas pendientes y conserva los recordatorios." />
</picture>

**Clonar** copia la lista en otro canal, como una lista nueva. En un mensaje que solo tú puedes ver, eliges:

- el canal: canales de texto y canales de voz;
- si el clon conserva las marcas;
- si conserva los recordatorios.

Solo en el canal.

## Descargar<img class="inline-ic" src="/icons/download.png" alt="" />

<picture class="screen-steps" data-schermata="action-download">
  <img alt="El puntero sobre Descargar, el botón con la flecha hacia abajo entre las Acciones. Luego el mensaje que solo puedes ver tú, con el archivo Torneo del sábado.txt y una vista previa de sus primeras líneas. El texto de abajo dice que puedes volver a importar la lista con /crear-lista." />
</picture>

**Descargar** te da un archivo `.txt` de la lista, escrito como se explica en [Editar una lista a mano](/docs/writing-a-list/) y enviado **solo a ti**. El archivo conserva los códigos de Discord en lugar de los nombres: consulta [Los códigos detrás de los nombres](/docs/writing-a-list/#the-codes-behind-the-names).

Guárdalo como copia de seguridad, o reconstruye la lista a partir de él con `/crear-lista`, incluso en otro servidor: consulta [Reutiliza una lista en cualquier lugar](/docs/tips/#reuse-a-list-anywhere).

Solo en el canal.

## Sellar<img class="inline-ic" src="/icons/seal.png" alt="" />

<picture class="screen-steps" data-schermata="action-seal">
  <img alt="El puntero sobre Sellar, el botón verde entre las Acciones. Luego la lista terminada, con todas las tareas marcadas, sin botones ni menús y con la marca Lista sellada abajo." />
</picture>

**Sellar** conserva en el canal una lista terminada como registro, con la marca *Lista sellada*, sin botones ni menús. Sus recordatorios se detienen y libera un [lugar de tu plan](/docs/premium/#how-the-three-places-work). Qué se queda y qué se va: [Sellar](/docs/config-lists/#seal).

Sellar no se puede deshacer, y el bot te pide confirmación antes. Si es posible que quieras reutilizar la lista, descárgala antes de sellarla.

## Eliminar<img class="inline-ic" src="/icons/delete.png" alt="" />

<picture class="screen-steps" data-schermata="action-delete">
  <img alt="El puntero sobre Eliminar, el botón rojo, la última de las Acciones. Luego el breve recibo que ocupa el lugar de la lista en el canal, con el nombre de Sam: eliminé la lista Torneo del sábado." />
</picture>

**Eliminar** quita la lista **de forma permanente**, con sus tareas, propietarios, etiquetas y recordatorios. El mensaje se quita y, en su lugar, aparece en el canal un breve recibo.

Eliminar no se puede deshacer, y el bot te pide confirmación antes.

<div class="callout"><div class="callout-t">¿Por qué eliminar en lugar de quitar el mensaje?</div>Si borras el mensaje a mano, los datos de la lista se quedan y sus recordatorios siguen llegando. <strong>Eliminar lista</strong> se lleva también los recordatorios. Si un mensaje ya no existe, <a href="/docs/config-lists/"><code>/config lists</code></a> te permite limpiar, o recuperar la lista.</div>

## Límites y casos particulares

### Limpiar y Reabrir todo: casos particulares

- En el canal, si la configuración de tu servidor lo permite, la notificación en el canal de la lista o en su hilo muestra las tareas quitadas: consulta [Modo de notificación](/docs/configuration/#notification-mode). En la Activity terminan en el resumen del final de la sesión.
- **Ninguna tarea completada**: no hay nada que quitar, y el bot te lo dice de inmediato.
- **Todas las tareas completadas**: Limpiar se niega, porque una lista no puede quedar vacía. Desmarca al menos una tarea, o elimina la lista completa con [Eliminar](#delete), en el canal.
- Si ninguna tarea está completada, el bot te dice que no hay nada que reabrir.
- Al reabrir se disparan los **webhooks de reapertura** de las tareas que reabre, y se ignoran los propietarios: cualquiera que pueda editar la lista puede reabrirla.

### Clonar: casos particulares

- Un clon en un canal de voz solo tiene historial de actividad si tu servidor eligió un canal del historial: consulta [Canales de voz](/docs/known-limits/#voice-channels).
- Un clon recibe recordatorios nuevos, así que un recordatorio recurrente puede ser rechazado: consulta [Recordatorios repetidos](/docs/reminders/#repeating-reminders-and-the-plan).
- El clon publica su propia notificación en el canal nuevo y puede mencionar a los propietarios de sus tareas: consulta [Cuando se crea una lista](/docs/configuration/#when-a-list-is-created). El canal de la lista original recibe la notificación habitual del clon, sin menciones.
- Un clon es una lista nueva: necesita un lugar libre y no puede tener más tareas de las que permite tu plan. Consulta [Qué desbloquea Premium](/docs/premium/).

### Descargar: el tamaño

Un mensaje de Discord está limitado a 2000 caracteres, así que Descargar nunca publica la lista como texto: siempre es un archivo.

### Sellar y Eliminar: los permisos

- En el canal, desde **Más**, sellar requiere *Gestionar mensajes* en el canal. Desde [`/config lists`](/docs/config-lists/) se aplican los permisos de `/config`, y un administrador puede sellar incluso una lista que está en la Activity: antes vuelve al canal.
- Los permisos de Eliminar son los mismos que para [Sellar](#seal).
- Desde `/config lists`, eliminar una lista que está en la Activity se la quita también a quienes están dentro.
