---
title: "Trabajar con una lista en la Activity"
description: "Las casillas, la primera fila, el panel de una tarea (Zumbido, Contenido, Propietario, Etiqueta, Recordatorio y Webhook) y quién está editando qué."
fonte: 88f79faa58c7
---

Dentro de la Activity la lista es una página propia: una casilla delante de cada tarea, una fila de botones arriba y un panel para cada tarea. Las reglas son las del canal: propietarios, configuración del servidor, límites del plan. Qué hace cada función: [Propietarios y etiquetas](/docs/owners-and-tags/), [Recordatorios](/docs/reminders/), [Webhooks](/docs/webhooks/), [Acciones sobre la lista](/docs/list-actions/).

Bajo la lista, una línea ayuda a quien empieza: *¿No sabes por dónde empezar? Toca la casilla de una tarea para marcarla o su texto para editarla.* Sigue los [Consejos](/docs/configuration/#tips) del servidor, como en el canal.

## La primera fila

Estos botones actúan sobre toda la lista.

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guía** | Una breve guía de la Activity, en cinco páginas. |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Editar la lista** | El título y toda la lista como texto: consulta [Editar la lista](#edit-the-list). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Limpiar la lista** | Quita las tareas completadas: consulta [Limpiar la lista y Reabrir todo](#clean-the-list-and-reopen-all). |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reabrir todo** | Devuelve a pendientes las tareas completadas; **Nueva fecha** mueve sus recordatorios. |
| <img class="inline-ic" src="/icons/back.png" alt="" /> | **Salir** | Devuelve la lista al canal: consulta [Volver al canal](/docs/activity/#back-to-the-channel). |

Sobre la fila, **Inicio** te lleva al [inicio del canal](/docs/activity/#the-home-of-the-channel), **News** <img class="inline-ic" src="/icons/news.png" alt="" /> abre la última novedad de TTM y el engranaje abre [tu configuración](/docs/activity/#your-settings). Clonar, Descargar, Sellar y Eliminar no están aquí: [se quedan en el canal](/docs/activity/#what-stays-in-the-channel).

## Marcar una tarea

**Toca la casilla** delante de una tarea para marcarla y tócala otra vez para reabrirla. Un grupo arrastra a sus subtareas y queda marcado cuando lo están todas, como en el canal. Cada tarea que cambia dispara su [webhook](#webhook), subtareas y grupo incluidos, como en el canal.

## El panel de una tarea

<picture class="screen-steps" data-schermata="activity-task-reminder">
  <img alt="La lista en la Activity, con el puntero sobre el texto de la tarea 4, Transmitir la final. Luego el panel de esa tarea con Recordatorio en azul: un aviso de que al guardar pasas a ser su propietario, porque la tarea no tiene, la fecha y la hora dentro de diez minutos, la zona horaria de Roma y Guardar." />
</picture>

**Toca el texto de una tarea** para abrir su panel, titulado *Elige qué cambiar en la tarea …*. Tiene los botones de la segunda fila del canal, **Zumbido**, **Propietario**, **Etiqueta**, **Recordatorio** y **Webhook**, y **Contenido**, que solo existe aquí: en el canal, el texto de una tarea se cambia o se quita en **Actualización en bloque**. El **Zumbido** es un toque, explicado abajo; cada uno de los demás pasa por tres colores:

- <span class="c-grey">Gris</span>: apagado.
- <span class="c-blue">Azul</span>: editar; el panel muestra los campos y **Guardar**.
- <span class="c-red">Rojo</span>: eliminar; el panel muestra **Eliminar**. En una tarea que no tiene nada que eliminar, la frase de arriba lo dice, por ejemplo *Ningún propietario que quitar*, y **Eliminar** se queda apagado.

Un tercer toque vuelve a poner el botón en gris. No pasa nada hasta que tocas **Guardar** o **Eliminar**. Tras una acción, el panel se queda en la misma tarea, con los botones en gris, listo para el siguiente cambio. Se cierra con **Cerrar**, con un toque fuera de él o solo, tras 30 segundos sin actividad.

Mientras el panel está abierto, la tarea está bloqueada para los demás: consulta [Quién está editando qué](#who-is-editing-what).

## Zumbido<img class="inline-ic" src="/icons/nudge.png" alt="" />

**Tócalo** para recordarle al instante la tarea a su propietario: TTM envía al canal de la lista un mensaje que lo menciona, con la tarea. No hay un segundo color ni nada que guardar: el panel dice *Zumbido enviado*, y la tarea se queda como estaba. A diferencia de los demás cambios, cuyas menciones llegan con el resumen al final de la sesión, el zumbido sale al momento.

## Contenido<img class="inline-ic" src="/icons/task.png" alt="" />

<picture class="screen-steps" data-schermata="activity-content">
  <img alt="El panel de la tarea 4, Transmitir la final, con el título Elige qué cambiar en la tarea 4 y el puntero sobre Contenido, el segundo botón. Luego Contenido está en azul: Texto de la tarea contiene Transmitir la final, listo para cambiarlo. Debajo, una línea sobre cómo mencionar canales y roles, luego Cerrar y Guardar, todavía apagado." />
</picture>

**Azul** muestra el texto de la tarea, para cambiarlo, con los canales por su nombre, como `#general`. Los propietarios, las etiquetas, los recordatorios y los webhooks escritos ahí se quitan: tienen sus propios botones. Un propietario que TTM no conoce no se guarda: el mensaje te lleva a **Propietario**.

**Rojo** elimina la tarea. Eliminar un grupo con subtareas te pide confirmación antes, como en el canal. La última tarea de una lista no se puede eliminar: una lista no puede quedarse vacía. Para eliminar toda la lista, usa el canal.

## Propietario<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="activity-owner">
  <img alt="El panel de la tarea 4, Transmitir la final, con el puntero sobre Propietario, el tercer botón. Luego Propietario está en azul: la tarea no tiene propietario, así que Sam (tú) ya está elegido. Debajo, la búsqueda de personas y roles, luego Mia bajo Ahora en la Activity, para agregarla. Guardar ya está encendido." />
</picture>

**Azul** muestra una búsqueda entre las personas y los roles del servidor, con quienes están en la Activity primero. Toca un nombre para agregarlo, tócalo otra vez para quitarlo y después **Guardar**. Quita todos los nombres y **Guardar** elimina el propietario, igual que **Rojo**.

**Para tomar una tarea** sin propietario, presiona **Propietario** hasta que se ponga azul: tu nombre ya está elegido, así que **Guardar** hace tuya la tarea.

Para dársela a otra persona, toca su nombre: ocupa el lugar del tuyo. Una tarea que ya tiene propietario lo muestra, y solo cambia si eliges a alguien.

Varias personas en una tarea requieren Premium: consulta [Premium](#premium).

**Rojo** quita el propietario, y también su recordatorio: no queda nadie que lo reciba. Si el recordatorio aún no se envió, el panel te pide confirmación antes.

## Etiqueta<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="activity-tag">
  <img alt="La tarea 4, Transmitir la final, tiene las etiquetas @Entrenadores y @Mia; el puntero está sobre Etiqueta, el cuarto botón de su panel. Luego Etiqueta está en azul: @Entrenadores y Mia ya están elegidos, Sam (tú) está agregado después de ellos. Así Guardar, ya encendido, te agrega." />
</picture>

**Azul** muestra las etiquetas que la tarea tiene ahora, ya elegidas. Agrega y quita personas o roles desde la búsqueda, hasta 25, y después **Guardar**: la tarea recibe exactamente el conjunto que ves. No hay modo de sobrescritura ni edición en directo: siempre partes de las etiquetas actuales.

**Para agregarte**, presiona **Etiqueta** hasta que se ponga azul: si no estás entre las etiquetas, tu nombre ya está agregado después de ellas, así que **Guardar** te agrega. Para etiquetar a otra persona, toca su nombre: ocupa el lugar del tuyo. Si alguien cambia las etiquetas mientras miras, **Guardar** te agrega igual a las nuevas.

Quítalas todas y **Guardar** elimina todas las etiquetas, igual que **Rojo**.

**Rojo** quita todas las etiquetas. En ambos casos, una tarea formada solo por etiquetas las conserva, porque sin ellas se quedaría sin texto.

## Recordatorio<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="activity-reminder">
  <img alt="El panel de la tarea 4 con Recordatorio en azul: el aviso de que al guardar pasas a ser el propietario, Fecha, Hora y el campo Zona horaria con la zona de Roma, con el puntero encima. Luego las zonas horarias: la búsqueda, Ciudad, país, America/Mexico_City o +5:30, y bajo Tus zonas horarias Roma, la zona de este dispositivo y del servidor." />
</picture>

**Azul** muestra juntas la **Fecha**, la **Hora** y la **Zona horaria**, y las repeticiones cuando corresponden.

- Un recordatorio **nuevo** parte de diez minutos desde ahora, con **Guardar** ya encendido.
- Un recordatorio **existente** muestra sus valores. **Guardar** se queda apagado hasta que cambies algo.

Toca **Zona horaria** para elegirla: busca por ciudad, por país, por un nombre como `Europe/Rome` o por una diferencia como `+5:30`.

- *Tus zonas horarias* enumera las que te importan: la de este dispositivo, la tuya, la del servidor.
- Una línea bajo el campo te dice de dónde viene la zona: la tuya, la de este dispositivo o la del servidor, con **Configuración** para elegir la tuya. Una zona distinta se aplica solo a esa fecha: consulta [Tu zona horaria](/docs/reminders/#your-time-zone).
- *En este dispositivo* muestra el mismo momento en la hora de tu dispositivo, cuando la zona es distinta.

**Rojo** quita el recordatorio.

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="activity-webhook">
  <img alt="El panel de la tarea 4, Transmitir la final, con el puntero sobre Webhook, el último botón. Luego Webhook está en azul: los webhooks del servidor por nombre, cada uno con el momento en que se dispara: Resultados de scrims al completarse, Alertas del staff siempre. Todavía no hay ninguno elegido, así que Guardar está apagado." />
</picture>

Los webhooks son una función [Premium](/docs/premium/).

**Azul** enumera los webhooks del servidor por nombre, cada uno con el momento en que se dispara: *al completarse*, *al reabrirse* o *siempre*. La dirección nunca se muestra. Elige uno y después **Guardar**.

**Rojo** quita el webhook de la tarea.

## Editar la lista<img class="inline-ic" src="/icons/edit.png" alt="" />

<picture class="screen-steps" data-schermata="activity-edit">
  <img alt="La lista en la que Leo es el propietario de la tarea 3 y Sam el de la tarea 4, que tiene un recordatorio. El puntero está sobre Editar la lista, el segundo botón de la primera fila. Luego la ventana Edita tu lista de actividades: en Título de la lista está Torneo del sábado, en Lista de actividades toda la lista como texto, con @Leo, @Sam y la fecha del recordatorio. Bajo el texto, la línea para alguien nuevo con Cómo escribir la lista, luego La lista está bloqueada para los demás hasta que guardes o canceles. Abajo, Cancelar y Guardar." />
</picture>

**Editar la lista** muestra el título y cada tarea como texto, en el formato explicado en [Editar una lista a mano](/docs/writing-a-list/): el mismo texto que la **Actualización en bloque** del canal, leído con las mismas reglas: personas, roles y canales por su nombre, fechas de los recordatorios en tu zona horaria.

Una línea bajo el texto explica cómo agregar a alguien nuevo y enlaza a [Editar una lista a mano](/docs/writing-a-list/#people-roles-and-channels-by-name). Cambia lo que necesites y guarda.

## Limpiar la lista<img class="inline-ic" src="/icons/clean.png" alt="" /> y Reabrir todo<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="activity-clean">
  <img alt="La lista con dos tareas marcadas, 1 Reservar los canales de voz y 2.1 Reunir las inscripciones. El puntero está sobre Limpiar la lista, el tercer botón de la primera fila. Luego la ventana Limpiar la lista: ¿Quitar las 2 tareas completadas de Torneo del sábado? Debajo: El resumen del final de la sesión indicará el número de tareas quitadas. Abajo, Cancelar y Limpiar, en rojo." />
</picture>

**Limpiar la lista** te pide confirmación antes. El resumen del final de la sesión registra cuántas tareas quitaste. Si no hay ninguna tarea completada, o si lo están todas, lo dice y no cambia nada.

<picture class="screen-steps" data-schermata="activity-reopen">
  <img alt="Todas las tareas de la lista están marcadas y la barra verde está llena; Transmitir la final además tiene un recordatorio. El puntero está sobre Reabrir todo, el cuarto botón de la primera fila. Luego la ventana Reabrir todo: ¿Reabrir las 6 tareas completadas de Torneo del sábado? Todas las tareas vuelven a estar pendientes y se llamará a los webhooks asociados. Una nota explica Nueva fecha, que también mueve los recordatorios. Abajo, Cancelar, Nueva fecha y Reabrir." />
</picture>

**Reabrir todo** te pide confirmación cada vez. **Nueva fecha**, en la misma ventana, mueve los recordatorios de las tareas que reabres. Reabrir dispara los webhooks de reapertura de las tareas que reabres. Qué cambian las dos acciones: [Acciones sobre la lista](/docs/list-actions/).

## Límites y casos particulares

### Cuando se rechaza una marca

Cuando se rechaza un marcado, un globo sobre la casilla te dice por qué: una tarea con propietario solo puede marcarla su propietario y quien tenga *Gestionar mensajes* en el canal (consulta [Quién puede marcar una tarea](/docs/core-concepts/#who-can-tick-a-task)). En una tarea que otra persona está editando, el globo dice quién.

### Quién puede recibir un Zumbido

Hace falta una tarea con propietario que aún no esté terminada: si no la hay, el panel lo dice y no envía nada. Una tarea tuya no recibe zumbido, porque sirve para recordarle algo a otra persona: ahí el botón está gris, también cuando estás entre las personas de un rol creado por TTM. La misma persona puede recibir un zumbido cada 30 minutos en una lista, como en el canal: consulta [Zumbido](/docs/channel-tasks/#nudge).

### Premium

- Una persona o un rol bastan con cualquier plan.
- Varias personas se convierten en un rol que crea TTM, en Premium: consulta [Los roles que crea TTM](/docs/owners-and-tags/#the-roles-ttm-creates). Cuando falta algo, **Guardar** se queda apagado y el panel dice por qué.

Los tres menús de repetición aparecen en Premium, con el interruptor de los [recordatorios repetidos](/docs/reminders/#repeating-reminders-and-the-plan) activado, o cuando el recordatorio ya se repite: consulta [Los campos de repetición](/docs/reminders/#the-repetition-fields).

### Reglas de los recordatorios

**Guardar** se queda apagado con una fecha pasada o a menos de 5 minutos de ahora: *La fecha ya pasó* te dice que elijas una nueva.

Una tarea marcada no puede tener recordatorio. En una tarea sin propietario, el panel dice que al guardar te conviertes en su propietario.

### Webhooks que ya no existen

Un webhook que ya no existe aparece arriba, marcado como *ya no existe*, para que puedas elegir otro. Si el servidor no tiene ninguno, el panel dice que se crean con [/config webhook](/docs/config-webhook/).

### La lista mientras la editas

La lista está bloqueada para los demás desde el momento en que se abre hasta que guardas o cancelas: **Cancelar**, la ✕ y un toque fuera la desbloquean. Se cierra sola tras 30 segundos sin actividad. Si el texto no se puede guardar, los problemas aparecen debajo: consulta [Cuando el texto no se puede guardar](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Quién está editando qué

<picture class="screen-steps" data-schermata="activity-lock">
  <img alt="Lo que ven los demás mientras Sam edita la tarea 4, Transmitir la final: su casilla está atenuada y el puntero está encima. Luego el globo blanco sobre la casilla: @Sam está editando esta tarea ahora: inténtalo de nuevo cuando termine." />
</picture>

Dos personas nunca cambian lo mismo a la vez:

- Tu primer cambio en una tarea la bloquea para los demás. Un toque en su casilla les dice quién la está editando; las demás tareas siguen libres.
- Mientras alguien cambia una tarea, **Editar la lista**, **Limpiar la lista** y **Reabrir todo** esperan y dicen a quién esperan.
- **Editar la lista** bloquea toda la lista: las casillas vuelven cuando termina.

Cuando otra persona cambia una tarea, su fila se ilumina en verde por un momento, y así ves qué cambió.

Una edición que se queda quieta 20 segundos pregunta *No se detecta actividad: la edición se cerrará en 10 segundos*; a los 30 se cierra y lo que no se había guardado se pierde. La lectura no tiene límite de tiempo.

Si alguien cambia lo mismo justo antes de que guardes, eliges tú: **Sobrescribir**, que guarda tu cambio y pierde el suyo; **Recargar**, con tu texto conservado debajo para copiarlo; o **Cancelar**.

Todo esto vale solo en la Activity. En el canal la lista nunca se bloquea: todos siguen usándola, y quien guarda en segundo lugar elige. Los dos lugares comparados: [Cuando dos personas editan la misma lista](/docs/the-task-list/#when-two-people-edit-the-same-list).

## Adónde ir después

- [La Activity](/docs/activity/): cómo entrar, el inicio del canal y cómo volver al canal.
- [Editar una tarea en el canal](/docs/channel-tasks/): los mismos cinco botones, bajo la lista en el canal.
- [FAQ](/docs/troubleshooting/#in-the-activity): respuestas rápidas a los problemas más comunes.
