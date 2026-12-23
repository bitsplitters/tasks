---
title: "Editar una tarea en el canal"
description: "La segunda fila de botones bajo la lista — Zumbido, Propietario, Etiqueta, Recordatorio y Webhook — con sus formularios y menús."
fonte: ca162cb41e2e
---

La segunda fila bajo la lista actúa sobre **una tarea a la vez**: un zumbido a su propietario, su propietario, sus etiquetas, su recordatorio y su webhook. Esta página muestra dónde hacer clic. Qué hace cada función y sus reglas: [Propietarios y etiquetas](/docs/owners-and-tags/), [Recordatorios](/docs/reminders/), [Webhooks](/docs/webhooks/).

## La segunda fila

<picture class="screen-steps" data-schermata="second-row-colors">
  <img alt="El selector de marcado y las dos filas de botones debajo de la lista, tres veces. Con todos los botones en gris, el selector dice Marcar tarea. Con Recordatorio, el cuarto botón de la segunda fila, en azul, dice Editar recordatorio. Con Recordatorio en rojo, dice Quitar recordatorio." />
</picture>

Cada botón de la segunda fila es un **interruptor**: el **Zumbido** tiene dos estados, los demás tres. Haz clic para pasar por los mismos colores que usa Discord en sus botones:

- <span class="c-grey">Gris</span> — apagado.
- <span class="c-blue">Azul</span> — activo en modo <span class="c-blue">edición</span>.
- <span class="c-red">Rojo</span> — activo en modo <span class="c-red">eliminación</span>. El **Zumbido** no tiene rojo: no tiene nada que quitar.

El procedimiento es siempre el mismo: **pon un botón en azul o en rojo y luego elige la tarea** en el [selector de marcado](/docs/the-task-list/#the-check-selector). TTM aplica la acción a esa tarea.

Mientras un botón está azul o rojo, el selector dice qué va a pasar, por ejemplo *Editar propietario*, *Quitar recordatorio* o *Enviar un zumbido al propietario*; con todos los botones apagados dice *Marcar tarea*: elige ahí una tarea para marcarla o desmarcarla.

|  | Botón | <span class="c-blue">Azul (editar)</span> | <span class="c-red">Rojo (eliminar)</span> |
| :---: | :--- | :--- | :--- |
| <img class="inline-ic" src="/icons/nudge.png" alt="" /> | [**Zumbido**](#nudge) | Le recuerda al instante la tarea a su propietario, con una mención en el canal. | — |
| <img class="inline-ic" src="/icons/owner.png" alt="" /> | [**Propietario**](#owner) | Fija o cambia el propietario: una persona o un rol. Con [Premium](/docs/premium/), también varias personas. | Quita el propietario, y su recordatorio también. |
| <img class="inline-ic" src="/icons/tag.png" alt="" /> | [**Etiqueta**](#tag) | Fija los usuarios y roles a los que avisar, varios a la vez. | Quita todas las etiquetas de la tarea. |
| <img class="inline-ic" src="/icons/alertW.png" alt="" /> | [**Recordatorio**](#reminder) | Agrega o edita un recordatorio. | Quita el recordatorio. |
| <img class="inline-ic" src="/icons/api.png" alt="" /> | [**Webhook**](#webhook) <a class="premium-tag" href="/docs/premium/" title="Desbloqueado para todos los servidores durante la beta">Premium</a> | Vincula un webhook a la tarea. | Quita el webhook de la tarea. |

Después de usar **Zumbido**, **Propietario**, **Etiqueta** o **Recordatorio**, el botón vuelve a gris, o se queda encendido para la tarea siguiente: lo decide tu servidor, con **Mantener el estado tras la selección** en el menú **Comportamiento** de [/config app](/docs/configuration/#keep-the-state-after-a-selection).

## Zumbido<img class="inline-ic" src="/icons/nudge.png" alt="" />

<picture class="screen-steps" data-schermata="channel-nudge">
  <img alt="Zumbido, el primer botón de la segunda fila, está azul. El selector de marcado abierto arriba dice Enviar un zumbido al propietario y solo ofrece las dos tareas que tienen propietario: la 3 de Leo y la 4 de Mia. El puntero está sobre 3 Publicar las reglas. Luego el mensaje de TTM en el canal, que menciona a @Leo y muestra la tarea." />
</picture>

El **azul** le recuerda al instante su tarea al propietario. Haz clic en **Zumbido** hasta que se ponga azul y elige después la tarea en el selector de marcado, que lista solo las tareas con propietario que aún no están terminadas. TTM envía al canal un mensaje que menciona al propietario, con el texto de la tarea.

Es el camino rápido cuando un recordatorio llegaría tarde y una mención escrita a mano no diría de qué tarea hablas. Marcar y desmarcar la tarea para que suene cambiaría la lista y su historial: un zumbido no cambia nada en la tarea.

**A quién se menciona:** al propietario, sea una persona, un rol o el rol que TTM creó para varias personas. Tu nombre en el mensaje es texto sin más: no avisa a nadie.

**No hay rojo**: un zumbido enviado no se puede retirar.

## Propietario<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="channel-owner">
  <img alt="Propietario, el segundo botón de la segunda fila, está azul, y Leo está elegido en el menú debajo de los botones. El selector de marcado abierto arriba dice Toma o asigna una tarea: el puntero está sobre 3 Publicar las reglas. Luego la lista, donde Publicar las reglas empieza con @Leo, su propietario." />
</picture>

**Azul** muestra un menú bajo los botones, con la etiqueta *Elige una tarea en el menú de arriba para tomarla, o elige a quién dársela*.

**Para tomar una tarea**, haz clic en **Propietario** hasta que se ponga azul y elige la tarea en el selector de marcado sin elegir a nadie: pasa a ser tuya, y el canal muestra quién la tomó.

**Para dar una tarea a alguien**, elige al propietario en el menú, confirma la selección y luego elige la tarea. Para dar una tarea a varias personas, una función [Premium](/docs/premium/):

1. Haz clic en **Propietario** hasta que se ponga azul.
2. Elige a las personas.
3. Confirma la selección: toca **Guardar** en el celular, o haz clic fuera del menú en la computadora (consulta [Confirmar una selección](#confirming-a-selection--desktop-vs-mobile)).
4. Elige la tarea en el selector de marcado.
5. TTM crea el rol (TTM1, TTM2…) y se lo da.

**Quien recibe la tarea se entera.** La notificación del canal menciona al nuevo propietario, así que Discord le avisa: a la persona, o a todos los del rol. Cuando tomas tú una tarea, no se menciona a nadie, porque ya lo sabes. Con el [Modo de notificación](/docs/configuration/#notification-mode) en *Notificaciones desactivadas*, no se publica ninguna notificación, como con cualquier otra acción.

Qué puede ser un propietario, y los roles que crea TTM: [Propietarios y etiquetas](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).

**Rojo** quita el propietario, y su recordatorio también: ya no queda nadie que lo reciba. Si el recordatorio aún no se envió, TTM te pide confirmación antes.

## Etiqueta<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="channel-tag">
  <img alt="Etiqueta, el tercer botón de la segunda fila, está azul, y Mia y el rol Entrenadores están elegidos en el menú debajo de los botones. El selector de marcado abierto arriba dice Agrégate o elige las etiquetas: el puntero está sobre 4 Transmitir la final. Luego la lista, donde Transmitir la final termina con @Entrenadores y @Mia." />
</picture>

**Azul** muestra un menú bajo los botones, con la etiqueta *Elige una tarea en el menú de arriba para agregarte a sus etiquetas, o elige las etiquetas*.

**Para agregarte**, haz clic en **Etiqueta** hasta que se ponga azul y elige la tarea en el selector de marcado sin elegir a nadie: entras en sus etiquetas, después de las que ya tiene. Si eliges una tarea en la que ya estás, sales de ella: solo tú, las demás se quedan. El canal muestra lo que hiciste sin mencionarte, porque ya lo sabes.

**Para etiquetar a otros**, elige en el menú hasta 25 usuarios o roles, confirma la selección (consulta [Confirmar una selección](#confirming-a-selection--desktop-vs-mobile)) y luego elige la tarea. Elige a *Anna* y *@Devs*, y la tarea queda etiquetada con Anna y @Devs, nada más: tu elección **sustituye** las etiquetas de la tarea.

**Rojo** quita todas las etiquetas de la tarea.

### Confirmar una selección — computadora y celular

Los menús de **Etiqueta** y **Propietario** permiten elegir varios a la vez. Estos menús de selección múltiple **no aplican una elección en cuanto la marcas**: esperan a que **confirmes** toda la selección. Los menús de elección única, como el selector de marcado, se aplican en cuanto eliges. Cómo confirmas depende del dispositivo:

- **En el celular**, aparece un botón **Guardar** bajo el menú abierto. Tócalo para aplicar tus elecciones.
- **En la computadora**, **no hay botón Guardar**. **Haz clic en cualquier lugar fuera del menú** para cerrarlo: cerrar el menú aplica tu selección. Si tus etiquetas no parecen aplicarse, casi siempre es por esto.

Esto importa sobre todo en la edición en vivo de etiquetas o del propietario: en la computadora, cada clic fuera del menú guarda un cambio.

## Recordatorio<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="channel-reminder">
  <img alt="Recordatorio, el cuarto botón de la segunda fila, está azul, y el selector de marcado abierto arriba dice Editar recordatorio: el puntero está sobre 4 Transmitir la final. Luego el formulario Recordatorio para la tarea 4, completado para dentro de diez minutos: día, mes, año, hora y la zona horaria Europe/Rome." />
</picture>

Haz clic en **Recordatorio** <img class="inline-ic" src="/icons/alertW.png" alt="" /> hasta que se ponga **azul**. Luego elige la tarea en el selector de marcado: una que aún no esté marcada. TTM abre el formulario **Cuándo**, titulado *Recordatorio para la tarea …*:

| Campo | Formato | Notas |
| :--- | :--- | :--- |
| **Día** | un número (1–31) | rellenado |
| **Mes** | un desplegable, en tu idioma | sin ambigüedad `dd/mm` de la que preocuparse |
| **Año** | un número | rellenado |
| **Hora** | `HH:mm`, 24 horas | p. ej. `15:30` |
| **Zona horaria** | un nombre de zona oficial | rellenada con *tu* zona (hasta que elijas una con `/my timezone`, la de tu idioma de Discord, o la del servidor) |

Todo llega rellenado con **diez minutos a partir de ahora**. Envíalo, y la tarea muestra la hora programada. Mientras el formulario está abierto, la lista queda bloqueada para los demás. Quién recibe el recordatorio y la zona horaria: consulta [Recordatorios](/docs/reminders/#the-rules).

### Editar o quitar

- **Editar** — pon **Recordatorio** en azul y elige la tarea:
  - si la tarea ya tiene un recordatorio *repetido*, o los recordatorios recurrentes están activados, llegas a la tarjeta resumen, con la fecha y la insignia actuales: cambia solo lo que necesites;
  - si no, se abre **Cuándo**, rellenado con la fecha actual;
  - la misma fecha y recurrencia que ya tiene el recordatorio no cambian nada: TTM te lo dice, y no envía ninguna notificación.
- **Quitar** — haz clic en **Recordatorio** hasta que se ponga **rojo** (modo eliminación) y elige la tarea. El recordatorio se quita.

<div class="callout"><div class="callout-t">Cerrar un formulario no es cancelar</div>Un formulario cerrado con la ✕ deja la lista bloqueada. Usa <strong>Cancelar</strong> en la <a href="#the-summary-card">tarjeta resumen</a> cuando esté; si no, mira <a href="/docs/the-task-list/#when-the-list-is-locked">Cuando la lista está bloqueada</a>.</div>

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="channel-webhook">
  <img alt="Webhook, el último botón de la segunda fila, está azul, y el webhook Resultados de scrims está elegido en el menú debajo de los botones. El selector de marcado abierto arriba dice Vincular webhook: el puntero está sobre 4 Transmitir la final. Luego la lista, donde Transmitir la final tiene el webhook Resultados de scrims en la línea de arriba." />
</picture>

Los webhooks son una función [Premium](/docs/premium/).

Haz clic en **Webhook** <img class="inline-ic" src="/icons/api.png" alt="" /> hasta que se ponga **azul**, elige el webhook en el selector que aparece y luego elige la tarea. A partir de entonces, completar o reabrir esa tarea dispara la llamada. Haz clic en **Webhook** hasta que se ponga **rojo** y elige la tarea para quitar el vínculo.

Los webhooks en sí se crean con [/config webhook](/docs/config-webhook/), por quien gestiona el servidor. En **Actualización en bloque** el webhook de una tarea se muestra como un token: consulta [Webhooks en el texto](/docs/writing-a-list/#webhooks-in-the-text).

## Límites y casos particulares

### Azul y rojo

- Hasta que hayas elegido una tarea así una vez, poner **Zumbido** o **Recordatorio** en azul o en rojo te envía un mensaje que solo ves tú. Dice qué tarea elegir y qué hace volver a presionar el botón. Cuando ya elegiste una tarea con un botón de la segunda fila encendido, el mensaje deja de salir, en todos los servidores.
- Con **Propietario**, **Etiqueta**, **Recordatorio** o **Webhook** en rojo, el selector muestra solo las tareas que tienen algo que quitar: un propietario, etiquetas, un recordatorio o un webhook. Una tarea hecha solo de etiquetas no aparece, porque sin ellas se quedaría sin texto.
- Si ninguna tarea tiene algo que quitar, el selector está apagado y lo dice, por ejemplo *Ningún propietario que quitar*, y recibes una nota sobre cómo agregar uno.

### Reglas del zumbido

- **Un zumbido cada 30 minutos** para la misma persona en la misma lista, lo envíe quien lo envíe. Si es demasiado pronto, TTM te dice cuándo podrás enviar otro. La espera protege a quien lo recibe, incluso cuando envías zumbidos por varias tareas seguidas a la misma persona.
- **Una tarea tuya** no recibe zumbido: TTM te lo dice. Un zumbido sirve para recordarle algo a otra persona. Si el propietario es un rol del que formas parte, el zumbido sale.
- **Ninguna tarea a la que enviar un zumbido:** el botón se queda gris y recibes una nota. Un zumbido necesita una tarea con propietario que aún no esté terminada.
- **Un rol que nadie puede mencionar** en ese canal no avisa a nadie, y TTM te dice cómo arreglarlo. Ese zumbido no inicia la espera de 30 minutos: en cuanto el rol se pueda mencionar, puedes enviar otro enseguida.
- **El mensaje sigue el Modo de notificación.** Como las demás notificaciones, se limpia según el [Modo de notificación](/docs/configuration/#notification-mode), pero no mientras su tarea siga abierta: se va cuando la tarea se marca o se borra, o cuando la lista se reescribe, por ejemplo con Actualización en bloque. Sale incluso con *Notificaciones desactivadas*, porque el zumbido es la acción misma. Con el historial activado, una línea en el hilo de la lista dice quién envió un zumbido a quién.
- **Quién puede usarlo:** quien puede usar la segunda fila, con los mismos permisos.

### Reglas del propietario

Una tarea que ya es tuya, o que tiene otro propietario, se queda como está, y TTM te dice por qué. Para quitarle una tarea a otra persona, elígete a ti en el menú, confirma la selección y luego elige la tarea: sustituir a un propietario requiere una elección explícita.

Con **Mantener el estado tras la selección** activado, **Propietario** sigue azul después de tomar una tarea, y el menú se queda vacío: elige la tarea siguiente para tomarla también.

- Una tarea que tiene otro propietario carga a ese propietario en el menú; para un rol creado por TTM, el menú muestra a las personas a las que se dio el rol.
- Cada cambio que confirmas se aplica a esa tarea al instante.
- Si vacías el menú, se quita el propietario, y su recordatorio también, como en el modo rojo.

Para volver a tomar tareas, haz clic en **Propietario** hasta que vuelva a estar azul.

### Reglas de las etiquetas

- Una tarea admite hasta 25 etiquetas: en una llena, TTM te avisa que antes hay que quitar a alguien.

### Con el estado mantenido — dos modos

Con **Mantener el estado tras la selección** activado, en el menú **Comportamiento** de [/config app](/docs/configuration/#keep-the-state-after-a-selection), el botón sigue azul después de cada tarea. Lo que hace Etiqueta entonces depende de lo que elijas primero:

- **Primero las personas** significa **asignar**.
- **Primero la tarea**, con el menú todavía vacío, significa **edición en vivo**.

Así que, con el estado mantenido, una tarea elegida con el menú vacío no te agrega: abre la edición en vivo. Para agregarte ahí, elige la tarea, marca tu nombre y cierra el menú.

**Asignar — elige personas y luego la tarea.** Las etiquetas de la tarea pasan a ser exactamente tu elección, como arriba. Tus elecciones se quedan en el menú, así que puedes aplicar el mismo conjunto a la tarea siguiente, y a la siguiente, sin elegir de nuevo.

**Edición en vivo — elige la tarea, menú vacío.** Pon Etiqueta en azul y elige la tarea que quieres reetiquetar, sin elegir a nadie. No es un error: las etiquetas actuales de la tarea se cargan en el menú, ya marcadas. Ahora editas esa tarea directamente:

- cada vez que cierras el menú, la tarea se actualiza al instante;
- desmarca a alguien y deja la tarea; marca a alguien y se une a ella;
- no hay paso de confirmación, y no se sobrescribe nada: ajustas el conjunto existente;
- desmarca a todos para quitar todas las etiquetas.

Si eliges otra tarea, la edición pasa a ella. Pon Etiqueta en gris para terminar: la próxima activación empieza de cero.

### La tarjeta resumen

Con los [recordatorios recurrentes](/docs/reminders/#repeating-reminders) activados (una función Premium), enviar **Cuándo** todavía no guarda. TTM te muestra una tarjeta resumen privada con la fecha que entendió, una línea **Recurrencia** y cuatro botones. La línea dice *ninguna* para un recordatorio único, o muestra la insignia de recurrencia:

| Botón | Qué hace |
| :--- | :--- |
| **Guardar** | Guarda el recordatorio exactamente como lo muestra la tarjeta. Cuando editas un recordatorio existente, se activa cuando cambias algo. |
| **Editar fecha** | Vuelve a abrir **Cuándo**, rellenado con los valores actuales. |
| **Editar recurrencia** | Abre el formulario de repetición, con sus tres menús: consulta [Los campos de repetición](/docs/reminders/#the-repetition-fields). Para un recordatorio único se abre en 2 veces, cada 1 día. Con **1 vez** el recordatorio sigue siendo único. |
| **Cancelar** | Descarta todo — la lista se desbloquea. |

<div class="callout"><div class="callout-t">No se guarda nada hasta que presionas Guardar</div>Editar la fecha o la recurrencia solo actualiza la tarjeta. Puedes cambiarlas tantas veces como necesites, y <strong>Cancelar</strong> cancela de verdad.</div>

Con los recordatorios recurrentes desactivados, o en el plan Free, la tarjeta aparece solo cuando editas un recordatorio que **ya es recurrente**, para que conserve sus repeticiones: consulta [Recordatorios repetidos](/docs/reminders/#repeating-reminders-and-the-plan). Un recordatorio nuevo pasa directamente por **Cuándo** y se guarda como evento único.

## Adónde ir después

- [La lista en el canal](/docs/the-task-list/) — el selector de marcado, la primera fila y Más.
- [Del mensaje a la tarea](/docs/from-a-message/) — un mensaje del chat se convierte en una tarea, o en una lista nueva.
- [Trabajar con una lista en la Activity](/docs/activity-list/) — los mismos cinco botones, en el panel de una tarea.
- [FAQ](/docs/troubleshooting/#in-the-channel) — respuestas rápidas a los problemas más comunes.
