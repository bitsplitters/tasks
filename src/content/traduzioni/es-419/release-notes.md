---
title: "Notas de la versión"
description: "Las novedades de Team Tasks Manager, de la más reciente a la más antigua."
fonte: fefffb922517
---

Aquí está cada cambio que ves en Discord, del más reciente al más antiguo. Cada entrada enlaza a la página que lo explica.

## 2.11.0 — TTM ya habla japonés

Released 2026-12-21

- **Japonés** — si tu Discord está en japonés, TTM también: comandos, botones, mensajes y la Activity, sin nada que configurar. El comando para crear una lista es `/リスト作成`. Consulta [Nombres de los comandos en tu idioma](/docs/commands/#command-names-in-your-language).

## 2.10.1 — La Activity y el canal, corregidos

Released 2026-12-18

- **La Activity abierta va a la lista** — con la Activity ya abierta en el canal, **Activity** bajo una lista, o **Entrar a la Activity**, lleva tu ventana a esa lista. Antes no cambiaba nada, y a los 30 segundos TTM decía que aún no veía la Activity. Consulta [Abrir una lista en la Activity](/docs/activity/#open-a-list-in-the-activity).
- **Donde Discord no ofrece la Activity** — el mensaje de TTM te llega aunque Discord pierda la primera respuesta: antes solo veías el error de Discord sobre una interacción fallida. Consulta [Cuando la lista no se abre](/docs/activity/#when-the-list-doesnt-open).
- **Dos cuentas en un mismo navegador** — en la Activity cada cuenta entra como sí misma. Con dos cuentas de Discord del mismo servidor en el mismo navegador, la segunda entraba como la primera y guardaba en su nombre. Consulta [Abrir una lista en la Activity](/docs/activity/#open-a-list-in-the-activity).
- **El zumbido en la Activity, en tu propia tarea** — el botón está gris en una tarea tuya, también cuando estás entre las personas de un rol creado por TTM. Antes parecía encendido y solo el bot lo rechazaba. Consulta [Quién puede recibir un Zumbido](/docs/activity-list/#who-can-be-nudged).
- **El zumbido con el estado mantenido** — con [Mantener el estado tras la selección](/docs/configuration/#keep-the-state-after-a-selection) activado, **Zumbido** sigue azul después de cada zumbido: puedes enviar otro enseguida a otra persona. Consulta [Zumbido](/docs/channel-tasks/#nudge).
- **Un rol que nadie puede mencionar** — un zumbido a ese rol ya no inicia la espera de 30 minutos: en cuanto el rol se pueda mencionar, puedes enviarle otro enseguida. Consulta [Reglas del zumbido](/docs/channel-tasks/#nudge-rules).
- **Una lista no se vacía por error** — **Actualización en bloque** guardada sin ninguna tarea da un aviso, te devuelve lo que habías escrito y desbloquea la lista. Antes la lista se guardaba vacía: recibías un error interno y desde entonces cada marca fallaba. Para eliminar una lista, usa **Más → Eliminar**. También en `/crear-lista` una lista necesita al menos una tarea. Consulta [Actualización en bloque](/docs/the-task-list/#bulk-update).
- **El segundo Enviar guarda** — cuando Discord deja abierto el formulario de **Actualización en bloque** después de **Enviar**, porque la primera respuesta llegó tarde, un segundo **Enviar** guarda. Antes TTM decía que el formulario era demasiado antiguo. Consulta [Actualización en bloque](/docs/the-task-list/#bulk-update).
- **Los formularios se abren limpios** — **Clonar**, la nueva fecha de **Reabrir todo** y el formulario del recordatorio muestran cada vez los valores de TTM. Discord volvía a poner lo que habías escrito en un formulario cerrado con **Cancelar**. Consulta [Clonar](/docs/list-actions/#clone).
- **Títulos con una mención** — una lista con `@everyone`, `@here` o una mención en el título mantiene su enlace en las notificaciones, en el historial y en `/config lists`. Antes la línea mostraba los corchetes y la dirección.
- **Un webhook nuevo conserva su nombre** — cuando creas un webhook con `/config webhook`, las sugerencias proponen el nombre que escribiste: Intro ya no lo cambia por un webhook existente. Consulta [Crear un webhook](/docs/config-webhook/#creating-a-webhook).
- **El Tutorial termina con una lección que puedes hacer** — sin *Gestionar mensajes*, la última lección te invita a escribir tu propia lista, en lugar de pedirte que elimines la lista de práctica desde **Más**, donde **Eliminar** solo lo ve quien tiene el permiso. Consulta [Tutorial](/docs/getting-started/#2-create-your-first-list).

## 2.10.0 — Todas tus listas de un vistazo

Released 2026-12-14

- **Lista de listas** (Premium) — un solo mensaje reúne listas de tareas del servidor, también de otros canales, sueltas o en grupos. Usa `/crear-lista` con **`tipo`** en **Lista de listas** y mueve las listas que quieras de **Listas sin usar** a **La lista de listas**. Cada línea muestra cuánto está hecho de su lista, del rojo al verde, y su ↗ te lleva a la lista con un clic. Una lista completa se ve pequeña y gris, como una tarea completada. **Actualizar** vuelve a dibujar el mensaje con las listas como están ahora; **Editar** la cambia, una sola persona a la vez. Consulta [Lista de listas en el canal](/docs/lists-of-lists/).
- **Lista de listas en la Activity** — **Activity**, bajo el mensaje, la abre en la Activity, donde la ordenas sin escribir: arrastras sus líneas a su lugar. Allí se actualiza sola mientras cambian sus listas. **Nueva lista**, en el inicio del canal, crea una desde cero, y el inicio muestra las listas de listas en su propia parte, encima de las listas de tareas. Consulta [Lista de listas en la Activity](/docs/activity-lists-of-lists/).
- **Listas de listas en /config lists** — van primero, por título. **Regenerar** vuelve a publicar el mensaje al final de su canal; **Eliminar** funciona como en una lista de tareas. Consulta [En /config lists](/docs/lists-of-lists/#in-config-lists).
- **Historial en un canal que elijas** — en `/config app`, **Seguimiento del historial** tiene una opción nueva, **En un canal que elijas**: los hilos del historial de todas las listas van al canal que elijas, y las listas de los canales de voz por fin tienen el suyo. Cada lista se mueve allí en su siguiente acción, con un enlace a su hilo anterior. Quien ve ese canal ve el historial de todas las listas: elige uno que solo vean las personas adecuadas. Consulta [Seguimiento del historial](/docs/configuration/#history-tracking).
- **Servidor de Discord en la novedad de la Activity** — la ventana de la novedad en la Activity tiene **Servidor de Discord** abajo a la izquierda, el mismo botón que hay bajo la novedad de `/news`: abre nuestro servidor de soporte. Consulta [El inicio del canal](/docs/activity/#the-home-of-the-channel).

## 2.9.0 — De un mensaje a una tarea

Released 2026-12-09

- **Añadir a una lista** — haz clic con el botón derecho en un mensaje, o mantenlo pulsado en el celular, abre **Aplicaciones** y elige **Añadir a una lista**: el mensaje se convierte en una tarea al final de una lista del canal, con un enlace de vuelta. Si hay varias listas en el canal, TTM pregunta cuál. Consulta [Añadir a una lista](/docs/from-a-message/#add-to-a-list).
- **Crear lista desde mensaje** — desde el mismo menú se abre el formulario de creación de `/crear-lista`, relleno con el mensaje: la primera línea es el título, las demás son tareas y los elementos con sangría, subtareas. Corrige lo que haga falta y guarda. Consulta [Crear lista desde mensaje](/docs/from-a-message/#new-list-from-message).
- **Hecho y Posponer en el recordatorio** — el mensaje directo de un recordatorio tiene **Hecho**, que completa la tarea como cuando la marcas en el canal, y **Posponer…**, que mueve el recordatorio 15 minutos, 1 hora, 3 horas o 1 día. Un recordatorio repetido solo tiene **Hecho**, que detiene la serie; un recordatorio a un rol no cambia. Consulta [Hecho y Posponer en el mensaje directo](/docs/reminders/#done-and-snooze-in-the-direct-message).
- **La Activity se abre más rápido** — desde la segunda vez en el mismo dispositivo, la Activity reutiliza durante 7 días tu acceso a Discord de la vez anterior. La lista aparece enseguida, sin esperar al mensaje del canal: en el celular, cerca de un segundo en lugar de cinco. Los nombres que TTM no recuerda llegan un momento después. Consulta [Abrir una lista en la Activity](/docs/activity/#open-a-list-in-the-activity).

## 2.8.0 — Un zumbido en un clic

Released 2026-12-01

- **Zumbido** — la segunda fila empieza con **Zumbido**, en lugar de **Contenido**. Haz clic hasta que se ponga azul y elige una tarea con propietario: TTM publica en el canal un mensaje que menciona al propietario, con la tarea. Un zumbido cada 30 minutos para la misma persona en una lista; la limpieza de notificaciones deja el mensaje en su lugar hasta que la tarea se marca o se elimina. Consulta [Zumbido](/docs/channel-tasks/#nudge).
- **El zumbido en la Activity** — el panel de la tarea también tiene **Zumbido**, activo cuando la tarea tiene un propietario que no eres tú y no está hecha. El mensaje va al canal de la lista, con la misma espera de 30 minutos. Consulta [Zumbido](/docs/activity-list/#nudge).
- **Contenido deja el canal** — para cambiar o eliminar una tarea en el canal, usa **Actualización en bloque**; en la Activity, **Contenido** se queda. En una lista publicada antes de la 2.8.0, el botón anterior redibuja la fila nueva y te dice adónde ir. El tutorial y la Guía también usan **Actualización en bloque**. Consulta [Actualización en bloque](/docs/the-task-list/#bulk-update).
- **Enlaces y emojis por nombre** — en **Actualización en bloque**, en **Editar la lista** y en **Contenido** de la Activity, un enlace se lee `[texto](🔗1)` y un emoji del servidor `:nombre:`; al guardar vuelven a ser la dirección y el código. Una lista con muchos enlaces que no cabía en el formulario ahora se abre y se guarda. Consulta [Enlaces y emojis por nombre](/docs/writing-a-list/#links-and-emoji-by-name).
- **Más en dos secciones** — **Más** se abre con **Info**: la última novedad, con su título y su primera frase, y luego la **Guía**. Después vienen las **Acciones**: Desbloquear, Clonar, Descargar, Sellar y Eliminar. **News** abre la novedad en un mensaje nuevo, y el panel se queda. Consulta [Qué hay en Más](/docs/the-task-list/#whats-inside-more).
- **Novedades que no te pierdes** — cuando sale una novedad, **Más** bajo las listas se ilumina hasta que alguien del servidor la abre. En el panel, una línea dice si la leíste: **News** está azul y animado hasta que la lees, gris después. La página de inicio de `/help` muestra la misma novedad abajo. En la Activity, la novedad tiene su propio botón **News** arriba a la derecha, con un cometa alrededor hasta que la lees. Para que **Más** se quede quieto, desactiva [Aviso de novedades](/docs/configuration/#news-notification) en `/config app`.

### Errores corregidos

- **Las fechas de Discord ya no desaparecen** — una fecha de Discord pegada en el texto de una tarea, como `<t:1765213200:F>`, se convierte en la fecha escrita con la zona horaria de quien guarda, en vez de desaparecer. Pasa lo mismo en un archivo importado con `/crear-lista`. Consulta [Enlaces y emojis por nombre](/docs/writing-a-list/#links-and-emoji-by-name).

## 2.7.0 — Agrégate con un clic

Released 2026-11-27

- **Agrégate con un clic** — en el canal, haz clic en **Etiqueta** hasta que se ponga azul y elige una tarea sin elegir a nadie: entras en sus etiquetas, después de las que ya tiene. Si eliges una tarea en la que ya estás, sales de ella: solo tú, las demás se quedan. Antes, el menú vacío se rechazaba. El canal muestra lo que hiciste sin mencionarte. Con [Mantener el estado tras la selección](/docs/configuration/#keep-the-state-after-a-selection) activada, una tarea elegida con el menú vacío carga sus etiquetas en el menú, como antes. Consulta [Etiqueta](/docs/channel-tasks/#tag).
- **En la Activity, Etiqueta te agrega** — presiona **Etiqueta** en una tarea en la que no estás: tu nombre ya está agregado después de los demás, así que **Guardar** te agrega. Para etiquetar a otra persona, toca su nombre: ocupa el lugar del tuyo. Si alguien cambia las etiquetas mientras miras, **Guardar** te agrega igual a las nuevas. Consulta [Etiqueta](/docs/activity-list/#tag).
- **Pregunta quién se anima** — escribe una pregunta como una tarea, por ejemplo *¿Quién se anima a un 1v1 esta noche?*, y agrégate a sus etiquetas. Quien se anime marca la tarea, y la notificación te menciona. Consulta [Pregunta quién se anima](/docs/tips/#ask-whos-in).

## 2.6.1 — La guía en tu idioma

Released 2026-11-26

- **La guía en tu idioma** — los enlaces de los mensajes de TTM abren el sitio en el idioma en que TTM te habla. En italiano, alemán, francés, español o portugués, la guía, estas notas de la versión y las páginas Beta y Premium se abren en ese idioma, sea cual sea el idioma de tu navegador.
- **También se van las notificaciones antiguas** — cuando el modo de notificación elimina notificaciones, ahora también se van las de más de 14 días. Discord se negaba a eliminarlas en bloque, así que se quedaban en el canal: ahora TTM las quita unas pocas cada vez, con cada notificación nueva. Consulta [Modo de notificación](/docs/configuration/#notification-mode).
- **Los archivos antiguos se vuelven a importar** — un archivo de **Descargar** de una lista creada antes del 4 de octubre de 2026, con un título de más de 90 caracteres, ya no detiene `/crear-lista`: TTM acorta el título a 90 caracteres. Cuando un canal del archivo es una publicación archivada de un foro, el mensaje te dice que la vuelvas a abrir. Consulta [/crear-lista](/docs/commands/#create-list).
- **`@nombre:` en medio de una tarea queda como texto** — un nombre seguido de dos puntos fija el propietario solo al principio de la tarea. En el resto queda tal como lo escribiste: nadie pasa a ser propietario por error. Para mencionar a alguien ahí, deja un espacio antes de los dos puntos: `@Ava :`. Consulta [Propietarios: la mención con dos puntos](/docs/writing-a-list/#owners-the-mention-with-a-colon).

## 2.6.0 — Tu zona horaria, en todas partes

Released 2026-11-24

- **Elige tu zona horaria una sola vez** — **/my timezone**, en cualquier servidor, muestra tu zona horaria y de dónde viene. **Elegir** fija la tuya, y TTM te la propone en todos los servidores, en el canal y en la Activity. **Quitar mi zona horaria** vuelve a la propuesta. Consulta [/my timezone](/docs/my-timezone/).
- **Una zona distinta se aplica solo a esa fecha** — la zona que dejes en un recordatorio ya no pasa a ser la tuya, y TTM olvida las que había aprendido así: te propone la tuya solo cuando la eliges. Bajo la zona horaria de **Cuándo**, una línea te dice de dónde viene la zona y cómo elegir la tuya. Consulta [/my timezone](/docs/my-timezone/).
- **También en la Activity** — el engranaje muestra tu zona horaria en **Para ti, en todas partes**, igual que `/my timezone`. Bajo la zona horaria de un recordatorio, la línea enlaza a ella. Consulta [Tu configuración](/docs/activity/#your-settings).

## 2.5.0 — Nombres en vez de códigos

Released 2026-11-23

- **Personas, roles y canales por su nombre** — **Actualización en bloque** muestra `@Ava`, `@Moderadores` y `#general` en vez de los códigos de Discord, y el formulario **Contenido** muestra los canales por su nombre. Escribe `@` y un nombre para cada rol y cada canal, y para cualquiera que ya esté en la lista. Agrega a alguien nuevo con **Propietario** o **Etiqueta**, o escribe su código. Un nombre que TTM no conoce se queda como texto, salvo como propietario: entonces TTM te avisa y no guarda nada. Consulta [Personas, roles y canales por su nombre](/docs/writing-a-list/#people-roles-and-channels-by-name).
- **Contenido es solo el texto** — el formulario **Contenido** ya no muestra las etiquetas de la tarea, igual que en la Activity: se quedan en la tarea, y **Etiqueta** las cambia. Una etiqueta escrita en el formulario se quita, y TTM te avisa. Consulta [Contenido](/docs/activity-list/#content).
- **Fechas de recordatorio que se leen** — en el texto de una lista, la fecha de un recordatorio es `2026-12-08 18:00`, en tu zona horaria, en vez de un código. Cámbiala y guarda, y el recordatorio se mueve. Para conservar una hora que alguien te dio en su zona, escribe la zona detrás: `2026-12-08 18:00 America/New_York`. Consulta [Recordatorios en el texto](/docs/writing-a-list/#reminders-in-the-text).
- **La guía a un clic** — bajo el texto de **Actualización en bloque** y de `/crear-lista`, una línea explica cómo agregar a alguien nuevo y enlaza a la guía. Cuando un nombre o una fecha no se puede guardar, el mensaje enlaza a la parte de la guía que lo explica. Consulta [Personas, roles y canales por su nombre](/docs/writing-a-list/#people-roles-and-channels-by-name).
- **También en la Activity** — **Editar la lista** muestra los nombres y las fechas en tu zona horaria. Bajo el texto, **Editar la lista** y **Nueva lista** tienen la misma línea, con el enlace a la guía. Ahora los enlaces se abren, en el texto de una tarea y en los mensajes: Discord te pregunta antes de sacarte de la Activity. Consulta [Editar la lista](/docs/activity-list/#edit-the-list).
- **Los códigos siguen funcionando** — un código que escribes o pegas se guarda tal cual, y el archivo de Descargar conserva los códigos, así que los archivos de antes se importan como están. Consulta [Los códigos detrás de los nombres](/docs/writing-a-list/#the-codes-behind-the-names).

## 2.4.1 — Webhooks y fechas, corregidos

Released 2026-11-21

- **Webhooks con comillas en el texto** — una tarea, una variable o un nombre con comillas, una barra invertida o un salto de línea ya no rompe el cuerpo de la llamada: TTM escapa el valor, así que el servicio recibe un JSON válido. Consulta [Tokens](/docs/config-webhook/#tokens).
- **Todos los formatos de `@time` fijan el recordatorio** — las fechas en los estilos `s` y `S` de Discord, la fecha corta con la hora, ahora cuentan como la fecha del recordatorio. `S` es el primer formato del menú de `@time`: hasta ahora TTM no lo veía, así que el recordatorio se contaba desde que guardabas y la fecha se quedaba en el texto. Consulta [Recordatorios en el texto](/docs/writing-a-list/#reminders-in-the-text).

## 2.4.0 — La segunda fila te muestra el camino

Released 2026-11-20

- **El rojo solo muestra lo que puedes quitar** — con **Propietario**, **Etiqueta**, **Recordatorio** o **Webhook** en rojo, el selector de tareas lista solo las tareas que tienen un propietario, etiquetas, un recordatorio o un webhook que quitar. Si ninguna lo tiene, el selector está apagado y lo dice, por ejemplo *Ningún propietario que quitar*, y recibes una nota con lo que puedes hacer en su lugar. Consulta [La segunda fila](/docs/channel-tasks/#the-second-row).
- **La Activity también lo dice** — en modo rojo, el panel de una tarea sin nada que quitar lo dice arriba, y **Eliminar** queda apagado. Consulta [El panel de una tarea](/docs/activity-list/#the-panel-of-a-task).
- **Contenido y Recordatorio te dicen qué sigue** — presiona **Contenido** o **Recordatorio** y un mensaje que solo ves tú te dice qué tarea elegir en el selector sobre los botones, con un botón que te devuelve a la lista. Deja de aparecer cuando ya elegiste una tarea así, en cualquier servidor. Consulta [La segunda fila](/docs/channel-tasks/#the-second-row).

## 2.3.0 — Las listas nuevas se anuncian solas

Released 2026-11-19

- **Una lista nueva se anuncia sola** — crear, importar o clonar una lista publica una notificación debajo, con un enlace a la lista. Menciona a los propietarios de las tareas, así que Discord les avisa. Con el historial activado, el hilo empieza con la lista. Consulta [Cuando se crea una lista](/docs/configuration/#when-a-list-is-created).
- **Una explicación por lista** — con los consejos activados, la primera notificación de una lista nueva explica una sola vez por qué TTM publica notificaciones y dónde configurarlas. Consulta [Consejos](/docs/configuration/#tips).
- **`/config app` en un orden nuevo** — **Consejos** va primero, con un botón verde o gris. **Comportamiento** reúne las notificaciones push legibles, mantener el estado tras la selección y la nueva opción **Mencionar a los propietarios en listas nuevas**, activada por defecto. Los recordatorios recurrentes muestran el emoji de Premium. Consulta [/config app](/docs/configuration/).
- **Cada tarea que cambia dispara su webhook** — marca la última subtarea y el grupo también se completa: ahora los dos disparan sus webhooks. Marca un grupo y sus subtareas disparan los suyos. Las llamadas salen en el orden de la lista, y toda la marca cuenta como un solo clic. Consulta [Cuándo se dispara un webhook](/docs/webhooks/#when-a-webhook-fires).
- **Reabrir todo dispara los webhooks de reapertura** — de las tareas que reabre, en el canal y en la Activity. Consulta [Cuándo se dispara un webhook](/docs/webhooks/#when-a-webhook-fires).
- **Un aviso por webhook** — cuando el mismo webhook está en varias tareas que cambian juntas y la llamada falla, recibes un solo aviso. Consulta [Cuándo falla un webhook](/docs/webhooks/#when-a-webhook-fails).
- **Los recordatorios empiezan en tu zona horaria** — hasta que elijas una zona horaria, el formulario **Cuándo** propone la de tu idioma de Discord: `America/Sao_Paulo` en portugués de Brasil, `Europe/Rome` en italiano. Los recordatorios que escribes en el texto de una lista también la usan, en el canal y en la Activity. Un idioma que se habla en varias zonas, como el inglés (EE. UU.), conserva la zona del servidor. Consulta [Tu zona horaria](/docs/reminders/#your-time-zone).
- **Invitar desde la Activity** — **Invitar**, arriba a la derecha del inicio y de cada lista, abre la ventana de Discord para invitar a amigos o enviar la invitación a un canal. Consulta [Únete a los demás](/docs/activity/#join-the-others).
- **Tu estado de Discord muestra la Activity** — mientras estás en ella, tu perfil dice *Planificando tareas con el equipo*, en tu idioma, y nada sobre la lista. Discord te pregunta antes: si dices que no, la Activity se abre igualmente. Consulta [Tu estado en Discord](/docs/activity/#your-status-on-discord).

## 2.2.0 — Toma una tarea

Released 2026-11-18

- **Quédate tú con una tarea** — haz clic en **Propietario** hasta que se ponga azul y elige una tarea sin elegir a nadie: es tuya, y el canal muestra quién la tomó. Una tarea que ya tiene propietario se queda como está: para sustituirlo, elígete antes en el menú. Con **Mantener el estado tras la selección**, toma una tarea tras otra sin volver a hacer clic en **Propietario**. Consulta [Propietario](/docs/channel-tasks/#owner).
- **Toma una tarea en la Activity** — en una tarea sin propietario, **Propietario** se abre con tu nombre ya elegido: **Guardar** la hace tuya. Consulta [Propietario](/docs/activity-list/#owner).
- **Quien recibe una tarea se entera** — da una tarea a otra persona, o a un rol, y la notificación del canal los menciona, así que Discord les avisa. Cuando tomas tú una tarea, no se menciona a nadie. Consulta [Propietario](/docs/channel-tasks/#owner).

## 2.1.0 — Novedades en el bot

Released 2026-11-17

- **`/news`** — las últimas novedades de Team Tasks Manager, en tu idioma, en un mensaje que solo ves tú. Bajo cada novedad, **Servidor de Discord** abre nuestro servidor de soporte y **Notas de la versión** abre esa versión en esta página. Los botones **Anterior** y **Siguiente** van a las novedades más antiguas y más nuevas. Consulta [`/news`](/docs/commands/#news).
- **Todas las versiones en `/news`** — desde la 1.0.0, cada una con el día en que salió: retrocede con **Anterior**. Consulta [`/news`](/docs/commands/#news).
- **Una línea para las novedades que nadie ha leído** — cuando hay novedades que nadie de tu servidor ha abierto todavía, la última línea de los paneles del bot lo dice hasta que alguien abre `/news`: entonces desaparece para todo el servidor. Consulta [`/news`](/docs/commands/#news).

## 2.0.1 — Modo Activity en el Tutorial

Released 2026-11-16

- **Una lección sobre el modo Activity** — la lista de práctica del Tutorial tiene siete lecciones: antes de la última, marca una tarea en modo Activity, más fluido y libre de los límites de los canales de texto. Consulta [Primeros pasos](/docs/getting-started/#2-create-your-first-list).

## 2.0.0 — La Activity

Released 2026-11-15

- **La Activity** — una lista se abre en una ventana dentro de Discord, en la computadora y en el celular. Varias personas trabajan en ella a la vez, y todas ven cada cambio en el momento. Cuando sale la última persona, la lista vuelve a su canal, con un resumen de los cambios. Consulta [La Activity](/docs/activity/).
- **Un primer botón nuevo** — **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" /> lleva la lista a la Activity, en canales de texto y en el chat de los canales de voz. Necesita el permiso de Discord *Usar actividades* en el canal. Una lista que ya esté en tus canales lo recibe la próxima vez que cambie. Consulta [Abrir una lista en la Activity](/docs/activity/#open-a-list-in-the-activity).
- **Clonar lista está en Más** — encima de **Descargar**, y ahí también con la lista bloqueada. La Guía también lo dice. Consulta [Qué hay dentro de Más](/docs/the-task-list/#whats-inside-more).
- **Mientras una lista está en la Activity** — su mensaje en el canal solo tiene **Entrar a la Activity**, y la lista no se puede cambiar ahí. Consulta [Únete a los demás](/docs/activity/#join-the-others).
- **Launch** — el **Lanzador de aplicaciones** de Discord, o el botón de actividades de una llamada de voz, abre las listas del canal. Únete a una, lleva otra a la Activity o crea una nueva. Consulta [El inicio del canal](/docs/activity/#the-home-of-the-channel).
- **`/config lists`** — una lista en la Activity se marca como *en la Activity*. **Eliminar** la quita para todos, y **Sellar** primero la devuelve al canal. Consulta [Qué se queda en el canal](/docs/activity/#what-stays-in-the-channel).
- **La oferta Founder** — durante un tiempo limitado antes de que termine la beta, cada servidor puede desbloquear la insignia Founder; los primeros 5000 Founder que compren (1000 desde el 22 de noviembre de 2026) obtienen el plan anual a 20 € en vez de 36 €, sin IVA. Consulta [Founder](/premium/#founder).
- **Recordatorios de rol por mensaje directo** — cuando el bot no puede escribir en el canal de la lista, el aviso que acompaña al recordatorio está en el idioma de quien eligió a las personas del rol.

## 1.5.0 — Recurrencia desde menús

Released 2026-11-07

- **Elige la recurrencia desde menús** — **Editar recurrencia** abre un formulario con tres menús en vez de dos campos para escribir: **Cuántas veces, en total**, **Cada** y **Unidad** (minutos, horas o días). No hay ningún intervalo que escribir ni formato que equivocar: para cuatro avisos eliges 4. Consulta [Los campos de repetición](/docs/reminders/#the-repetition-fields).
- **La insignia cuenta cada aviso** — en la línea de la tarea, `↻1d ×4` ahora significa cuatro avisos, uno al día, el primero incluido. Antes, `×` contaba las repeticiones posteriores al primero. Una lista escrita antes de esta versión muestra el número antiguo hasta que alguien la cambie. Consulta [Leer un recordatorio en la tarea](/docs/reminders/#reading-a-reminder-on-the-task).
- **Hasta 50 veces en total** — en Premium un recordatorio llega como máximo 50 veces, el primero incluido, y uno que ya tenía más las conserva. En **Actualización en bloque** el triplete sigue contando las repeticiones posteriores al primero: como máximo 49. Consulta [Límites conocidos](/docs/known-limits/#reminders).

## 1.4.0 — Tutorial y listas en canales de voz

Released 2026-11-05

- **Un tutorial para tu primera lista** — la explicación que muestra `/crear-lista` tiene un botón **Tutorial** junto a **Crea tu lista**. Convierte la explicación en una lista de práctica de seis lecciones, en tu idioma, y te envía la Guía, la misma de **Más** → **Guía**, en un mensaje que solo ves tú. La lista de práctica es una lista normal: elimínala desde **Más** cuando termines. El botón aparece con los consejos activados, y la tarjeta de bienvenida y `/help` apuntan a él. Consulta [Primeros pasos](/docs/getting-started/#2-create-your-first-list).
- **Los emoji de los botones tienen nombres cortos** — en **Actualización en bloque**, en el formulario del texto de una tarea y en el archivo de Descargar, el emoji de un botón de la lista, como los de las lecciones del Tutorial, se muestra como `:owner:`, `:reminder:`, `:content:` y `:more:` en vez de un código largo. Escribe uno de estos nombres en una tarea y la lista muestra el emoji. Consulta [Emoji de los botones](/docs/writing-a-list/#button-emoji).
- **Listas en canales de voz** — `/crear-lista` funciona en el chat de un canal de voz, y **Clonar lista** también ofrece canales de voz. Una lista ahí hace todo lo que hace en un canal de texto, salvo la cronología de actividad, porque Discord no permite hilos en los canales de voz: quien crea una recibe un mensaje corto que lo explica. En un canal de voz TTM necesita *Conectar* en lugar de los dos permisos de la cronología. Consulta [Canales de voz](/docs/known-limits/#voice-channels).

## 1.3.0 — Espacio entre grupos

Released 2026-11-03

- **Espacio entre grupos** — una opción nueva de `/config app`: desactívala y tus listas pierden las líneas en blanco encima y debajo de las tareas que tienen subtareas, para una lista más compacta. Activada por defecto: consulta [Espacio entre grupos](/docs/configuration/#space-around-groups).
- **El aspecto de la lista es un solo desplegable** — **Consejos**, **Tareas completadas atenuadas** y **Espacio entre grupos** son ahora opciones del mismo desplegable de `/config app`: marca las que quieras activar. Consulta [Aspecto de las listas](/docs/configuration/#list-appearance).
- **La Guía explica cómo marcar una tarea** — su primera página y la página de los botones de tarea ahora lo dicen en negrita: para marcar o desmarcar una tarea, todos los botones de la segunda fila deben estar apagados. Consulta [El selector de marcado](/docs/the-task-list/#the-check-selector).
- **Una lista bloqueada dice quién la está editando** — mientras alguien edita la lista, su última línea dice quién, y cómo desbloquearla si se queda bloqueada: **Más → Desbloquear lista**. Ocupa el lugar de la línea de consejos y se muestra incluso con los consejos ocultos. Consulta [Cuando la lista está bloqueada](/docs/the-task-list/#when-the-list-is-locked).

## 1.2.1 — Marcar una tarea

Released 2026-11-01

- **El menú de tareas dice *Marcar tarea*** — con todos los botones de tarea en gris, el menú sobre los botones dice para qué sirve, en vez de mostrar el título de la lista. Consulta [La segunda fila](/docs/channel-tasks/#the-second-row).
- **Los formularios que bloquean la lista dicen cómo desbloquearla** — **Actualización en bloque** y el formulario del texto de una tarea terminan con una línea: cerrarlos con **Cancelar** o con la ✕ deja la lista bloqueada, y **Más → Desbloquear lista** la desbloquea. Consulta [Presioné Cancelar y la lista sigue bloqueada](/docs/troubleshooting/#i-pressed-cancel-and-the-list-stays-locked).

## 1.2.0 — Consejos, barra de progreso y lista completada

Released 2026-11-01

- **El menú de tareas te dice qué viene después** — mientras un botón de tarea está azul o rojo, el menú sobre los botones muestra la acción, como *Editar tarea* o *Eliminar tarea*: elige la tarea ahí. Con todos los botones en gris vuelve a mostrar el título de la lista. Consulta [La segunda fila](/docs/channel-tasks/#the-second-row).
- **Consejos bajo cada lista** — una pequeña última línea apunta a **Guía**, en **Más**, y a este sitio. El ajuste de la leyenda de `/config app` ahora se llama **Consejos**, y apaga tanto la línea como la explicación que muestra `/crear-lista`: consulta [Consejos](/docs/configuration/#tips).
- **Una barra de progreso** — una barra verde fina al final de cada lista, en pasos del 5 %. Solo está llena cuando todas las casillas están marcadas, y una lista sellada la conserva: consulta [Bajo la lista](/docs/the-task-list/#under-the-list).
- **Lista completada** — la marca que completa una lista lo dice en su notificación y en el hilo del historial: consulta [Modo de notificación](/docs/configuration/#notification-mode).
- **La Guía** dice qué hacer después de presionar un botón de tarea: elegir la tarea en el menú.
- **Más** empieza con **Guía** y **Descargar**, luego **Sellar lista** y **Eliminar lista**. En una lista bloqueada, **Desbloquear lista** se queda arriba: consulta [Qué hay dentro de Más](/docs/the-task-list/#whats-inside-more).

## 1.1.0 — Tarjeta de invitación, mensaje de bienvenida y consejos en el estado

Released 2026-10-26

- **`/invite`** — una tarjeta pública con el logotipo, qué hace el bot y cómo empezar (la misma presentación que su página del App Directory) y tres botones: agregarlo a otro servidor (la página de autorización de Discord, directamente desde el bot), la guía y el servidor de soporte. El mismo nombre en todos los idiomas: consulta [Referencia de comandos](/docs/commands/).
- **Una tarjeta de bienvenida al entrar por primera vez** — una vez en la vida de un servidor, en su canal del sistema: qué hace el bot, tres pasos para empezar con `/crear-lista` y `/config app`, qué permisos pide y por qué: consulta [Conceptos básicos](/docs/core-concepts/#the-permissions-ttm-asks-for). Nunca por mensaje directo. No se envía nada cuando el servidor no tiene canal del sistema, oculta ahí los avisos de entrada o el bot no puede escribir en él.
- **`/help` dice quién ve los comandos de configuración** — la página de Configuración ahora dice que Discord muestra los tres subcomandos de `/config` solo a quien tiene *Administrar servidor*, y dónde puede cambiarlo un administrador.
- **`/config app` te avisa cuando la zona horaria sigue siendo la predeterminada** — una línea bajo la zona actual, hasta que elijas la de tu equipo.
- **Consejos en el estado del bot** — la línea bajo el nombre del bot cambia cada diez minutos.
- **El panel Más** termina con el pie de página, como todas las demás páginas.

## 1.0.1 — Traducciones revisadas

Released 2026-10-24

- **Español, portugués, francés y alemán, revisados por completo** — una palabra para cada función, un mismo tono en todo, y los nombres de los permisos tal como los muestra Discord. El español latinoamericano ahora dice *tú*, no *vos*.
- **Opciones de `/config webhook` con tildes** en los idiomas que las usan, como *acción*, *événement* o *löschen*: consulta [/config webhook](/docs/config-webhook/).

## 1.0.0 — Primera versión pública

Released 2026-10-23

La primera versión de Team Tasks Manager de **bitsplitters**. Lo que trae:

### Listas

- **Listas de tareas compartidas** — escribes una lista como texto sencillo, con tareas, subtareas y grupos de tareas: consulta [Primeros pasos](/docs/getting-started/#2-create-your-first-list).
- **El panel de botones** — una fila actúa sobre toda la lista, una fila de botones de tres estados sobre una sola tarea. Consulta [La lista en el canal](/docs/the-task-list/).
- **Limpiar lista** quita las tareas completadas, tras una confirmación que te dice cuántas son y qué se va con ellas: consulta [Limpiar lista](/docs/the-task-list/#clean-list).
- **Reabrir todo** devuelve todas las tareas completadas a pendientes, y puede mover los recordatorios a una fecha nueva: consulta [Reabrir todo](/docs/the-task-list/#reopen-all).
- **Sellar lista** conserva una lista terminada en el canal como registro, sin botones, y **Eliminar lista** la quita para siempre: consulta [Qué hay dentro de Más](/docs/the-task-list/#whats-inside-more).
- **Desbloquear lista** — una lista que se queda bloqueada, porque alguien cerró un formulario con la ✕, se desbloquea desde **Más**: consulta [Cuando la lista está bloqueada](/docs/the-task-list/#when-the-list-is-locked).
- **Propietarios** — el propietario de una tarea puede ser una persona, un rol o varias personas que comparten un rol que crea TTM (Premium): consulta [Propietarios y etiquetas](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).
- **Solo el propietario marca una tarea** — o un miembro del rol propietario, o quien tenga *Gestionar mensajes* en el canal. Consulta [Quién puede marcar una tarea](/docs/core-concepts/#who-can-tick-a-task).
- **Todos los errores de una actualización en bloque a la vez** — cuando una actualización en bloque no se puede guardar, un solo mensaje lista todos los problemas. Consulta [Cuando el texto no se puede guardar](/docs/writing-a-list/#when-the-text-cant-be-saved).
- **`/config lists`** muestra todas las listas del servidor, y regenera, sella o elimina varias a la vez: consulta [/config lists](/docs/config-lists/).

### Descarga e importación

- **Descargar** te envía la lista como un archivo `.txt`, en un mensaje que solo ves tú: consulta [Qué hay dentro de Más](/docs/the-task-list/#whats-inside-more).
- **Importa una lista desde un archivo** — la opción `archivo` de `/crear-lista` reconstruye una lista a partir de ese archivo, incluso en otro servidor: consulta [`/crear-lista`](/docs/commands/#create-list).

### Recordatorios

- **Los recordatorios** llegan al propietario de la tarea en el minuto exacto. Una persona recibe un mensaje directo, un rol una mención en el canal de la lista: consulta [Recordatorios](/docs/reminders/).
- **Los recordatorios recurrentes** (Premium) agregan un intervalo y repeticiones, y un servidor los activa en `/config app`: consulta [Recordatorios repetidos](/docs/reminders/#repeating-reminders).
- **Guarda solo lo que cambió** — en la tarjeta resumen de un recordatorio existente, **Guardar** se activa cuando cambias algo. Un recordatorio guardado sin cambios no envía ninguna notificación: consulta [Editar o quitar](/docs/channel-tasks/#editing-or-removing).
- **Los recordatorios se quedan hasta que los quitas** — TTM nunca quita un recordatorio por su cuenta. Uno cuyos avisos ya pasaron se queda en su tarea. Uno sin propietario o sin fecha, o que no se puede leer, detiene el guardado, y el mensaje nombra la tarea que hay que corregir: consulta [Leer un recordatorio en la tarea](/docs/reminders/#reading-a-reminder-on-the-task). Quitar el propietario de una tarea cuyo recordatorio aún no se envió te pide confirmación, porque el recordatorio se va con él.

### Planes, configuración y webhooks

- **El plan Free y Premium** — tras la beta, el plan Free tiene límites y Premium los levanta: consulta [Qué desbloquea Premium](/docs/premium/). Lo que construyes durante la beta: consulta [Cómo funciona la beta](/docs/beta/).
- **Configuración** — `/config app` fija las notificaciones, la cronología de actividad, los recordatorios, la zona horaria y los permisos del servidor: consulta [/config app](/docs/configuration/).
- **Los webhooks** (Premium) envían una petición HTTP que defines cuando una tarea se completa o se reabre. Admiten tokens `{{ }}`, y solo direcciones `https` públicas: consulta [/config webhook](/docs/config-webhook/).
- **Avisado donde importa** — cuando TTM no puede publicar en el canal de una lista, se lo dice en privado a quien actuó. Un webhook que falla también recibe un aviso: consulta [El bot dice que falta un permiso](/docs/troubleshooting/#the-bot-says-a-permission-is-missing) y [Cuándo falla un webhook](/docs/webhooks/#when-a-webhook-fails).
- **Interfaz localizada** — los textos del bot y algunos nombres de comandos aparecen en tu idioma: consulta [Nombres de los comandos en tu idioma](/docs/commands/#command-names-in-your-language). Este sitio funciona con la traducción de tu navegador.

---

<div class="callout"><div class="callout-t">Próximamente</div>Una vista de tareas solo del propietario y un panel de progreso están en camino. Esta página seguirá cada paso.</div>
