---
title: Del mensaje a la tarea
description: "Convierte un mensaje en una tarea de una lista, o en una lista nueva, desde el menú Aplicaciones del mensaje."
fonte: ce7e75e5ef64
---

Los planes suelen empezar en el chat: alguien escribe lo que hay que hacer y el mensaje se pierde hacia arriba. TTM convierte ese mensaje en una tarea, o en una lista entera, sin copiarlo a mano. Haz clic con el botón derecho en el mensaje, o mantenlo pulsado en el celular, y abre **Aplicaciones**: ahí encuentras **Añadir a una lista** y **Crear lista desde mensaje**.

Ambos funcionan con cualquier mensaje con texto, tuyo o de otra persona. El mensaje queda como está: TTM no reacciona ni responde.

## Añadir a una lista

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/es-419/from-message-add-mobile.png" width="454" height="642" />
  <img src="/screens/es-419/from-message-add-desktop.png" width="885" height="458" loading="lazy" alt="El mensaje de Mia en Discord con su menú abierto: Aplicaciones está resaltado y, en el menú de al lado, el puntero está sobre Añadir a una lista. Después, la notificación de TTM en el canal, Mia: agregué una tarea desde un mensaje. Debajo, con Mia como autora, la tarea nueva: 5 No se olviden de pedir pizza para la final (link)." />
</picture>

El mensaje se convierte en una tarea al final de una lista del canal, con un enlace de vuelta al mensaje.

Con **una sola lista** en el canal, la tarea entra directamente en ella. Con **varias listas**, TTM pregunta en cuál: el menú las muestra desde la modificada más recientemente, cada una con cuántas tareas están hechas. Lo dice la notificación en el canal, como para las demás acciones sobre una lista.

**Solo las listas de este canal.** Las listas de otros canales no aparecen. La tarea se queda junto a la conversación de la que nace: quien lee la lista encuentra el mensaje en el mismo canal. Otro canal también puede tener sus propios permisos, con listas que no puedes ver o usar.

La tarea es el texto del mensaje:

- **En una línea.** Los saltos de línea se convierten en espacios.
- **Con un enlace de vuelta.** La tarea termina con *(link)*: haz clic para abrir el mensaje. En **Actualización en bloque** se lee `[link](🔗1)`, como cualquier otro [enlace](/docs/writing-a-list/#links-and-emoji-by-name).
- **Tal como se escribió.** Un `@nombre` escrito a mano, un `#` o una fecha siguen siendo texto: la tarea no tiene propietario ni recordatorio. Las menciones reales de personas y roles se convierten en [etiquetas](/docs/owners-and-tags/#tags) y no se avisa a nadie.
- **Fechas de Discord escritas.** Una fecha de Discord en el mensaje, como `<t:1765213200:F>`, se convierte en una fecha escrita en tu zona horaria, para que no desaparezca.
- **Hasta 1000 caracteres**, el máximo de una tarea, enlace incluido. Un mensaje más largo se acorta con «…» y un mensaje que solo ves tú te lo dice.

La tarea no tiene propietario ni recordatorio: agrégalos con la [segunda fila](/docs/channel-tasks/#the-second-row) bajo la lista. La [notificación](/docs/configuration/#notification-mode) sale como con cualquier cambio en la lista. Con el historial activado, una línea en el hilo de la lista dice quién agregó una tarea desde un mensaje.

### Cuándo no se añade

TTM te dice por qué, en un mensaje que solo ves tú:

- **No hay ninguna lista en el canal.** Crea una con `/crear-lista`, o usa **Crear lista desde mensaje**. En un hilo nunca hay una: las listas no viven en hilos.
- **El mensaje no tiene texto**, solo una imagen, un embed o un sticker.
- **El mensaje es una lista de TTM.** Una lista no puede convertirse en una tarea.
- **La lista está llena**: no hay espacio para otra tarea.
- **Otra persona está editando la lista.** Inténtalo de nuevo cuando termine.
- **La lista está abierta en la Activity.** Agrega la tarea allí, o inténtalo más tarde.
- **La lista ya no existe**: se eliminó o se selló después de que el menú la mostrara.
- **El menú ya expiró.** Dura 15 minutos: vuelve a usar **Añadir a una lista** en el mensaje.
- **No puedes usar TTM en este canal**, por los [permisos](/docs/configuration/#sync-permissions) del servidor.

## Crear lista desde mensaje

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/es-419/from-message-new-mobile.png" width="454" height="939" />
  <img src="/screens/es-419/from-message-new-desktop.png" width="885" height="546" loading="lazy" alt="El mensaje de Leo en Discord, un título y una lista con una subtarea, con su menú abierto: Aplicaciones está resaltado y el puntero está sobre Crear lista desde mensaje. Después, el formulario Crea tu lista de actividades, rellenado con el mensaje: el título Torneo del sábado y una tarea por línea, la subtarea con sangría y el enlace de vuelta al mensaje en la primera tarea." />
</picture>

El mensaje se convierte en una lista nueva, una tarea por línea.

Se abre el formulario de creación de `/crear-lista`, rellenado con el mensaje. Corrige lo que necesites y envíalo: la lista aparece en el canal, como con `/crear-lista`. El formulario se abre enseguida, aunque tu servidor muestre antes la explicación: el texto ya está ahí.

Cómo se rellena el formulario:

- **El título.** Si el mensaje tiene varias líneas y la primera no es un elemento de lista, la primera línea pasa a ser el título, sin los dos puntos del final. Si no, el título queda vacío: escríbelo, el formulario lo exige. Un título de más de 90 caracteres se acorta.
- **Las tareas.** Cada una de las demás líneas que no esté vacía se convierte en una tarea. Las viñetas `*` y `•` y los números `1.` y `1)` pasan a ser un guion `-`; una línea que no lo tiene lo recibe.
- **Las subtareas.** Un elemento con sangría pasa a ser subtarea del de arriba, como en [Tareas y subtareas](/docs/writing-a-list/#tasks-and-subtasks). La primera tarea no puede ser una subtarea.
- **Los encabezados y las citas** pierden su signo. Las líneas vacías desaparecen.
- **Las menciones** de personas y roles se convierten en etiquetas. Una mención seguida de dos puntos al principio de una línea, como `@Ava: reservar la sala`, hace de esa persona el [propietario](/docs/writing-a-list/#owners-the-mention-with-a-colon): compruébalo en el formulario antes de guardar.
- **El enlace de vuelta** al mensaje cierra la primera tarea.

El texto se detiene en la última línea completa que cabe en los 4000 caracteres del formulario. Los demás límites de una lista, 50 tareas y la longitud de un mensaje, se comprueban al guardar, con sus mensajes de siempre.

### Cuándo no se abre el formulario

- **El mensaje no tiene texto.**
- **El mensaje es una lista de TTM.** Para copiarla, usa **Clonar lista** en **Más**.
- **El mensaje está en un hilo.** Las listas viven en canales de texto y en el chat de los canales de voz.
- **No puedes usar `/crear-lista` en este canal**, por los [permisos](/docs/configuration/#sync-permissions) del servidor. Quien gestiona el servidor también puede limitar los dos comandos en *Ajustes del servidor → Integraciones*.

## A dónde ir después

- [Editar una lista a mano](/docs/writing-a-list/) — qué puede contener el texto de una lista.
- [Editar una tarea en el canal](/docs/channel-tasks/) — propietario, etiquetas y recordatorio para la tarea nueva.
