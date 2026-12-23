---
title: Mantén tus objetivos de Año Nuevo más allá de enero
seoTitle: Bot de Discord para objetivos y propósitos de Año Nuevo
name: Objetivos de Año Nuevo
description: "Cuatro amigos escriben sus objetivos de 2027 en una sola lista de su servidor: cada uno toma los suyos, un repaso les avisa cada domingo del año y un objetivo cumplido se publica solo en #logros."
highlights: "Una lista importada desde un archivo, objetivos que se toman y se dan, una etiqueta para unirse a un objetivo, un objetivo añadido desde un mensaje, recordatorios cada día y cada domingo, un webhook para los logros."
result: "Cuatro amigos repasan sus objetivos cada domingo del año."
intro: |
  Mia, Noah, Priya y Theo son amigos desde el colegio y **Night Owls** (los búhos nocturnos) es su servidor: juegan allí casi todas las noches. Cada enero juran que este es el año y en febrero nadie se acuerda de lo que juró. Esta vez Mia pone los objetivos donde ya hablan, con un aviso cada domingo por la tarde. Parte de la lista de esta página, que puedes <a href="/templates/nuestros-objetivos-para-2027.txt" download>descargar</a> e importar tú también. Esta es la semana del lunes 28 de diciembre de 2026 al domingo 3 de enero de 2027.
order: 7
weekOf: 2026-12-28
team:
  guild: Night Owls
  zone: America/Los_Angeles
  people:
    - { id: "11879044175621001", name: Mia, username: mia.owl, color: "#eb459e", about: "Fundó el servidor. Trae la lista." }
    - { id: "11879044175621002", name: Noah, username: noah.plays, color: "#3ba55c", about: "Encuentra los vuelos más baratos. Quiere aprender guitarra." }
    - { id: "11879044175621003", name: Priya, username: priya.moves, color: "#f0b232", about: "Quiere moverse más este año." }
    - { id: "11879044175621004", name: Theo, username: theo.builds, color: "#5865f2", about: "Tiene una estantería a medio montar desde marzo." }
  roles:
    - { id: "11879044175622001", name: Owls, about: "Los cuatro.", members: ["11879044175621001", "11879044175621002", "11879044175621003", "11879044175621004"] }
  channels:
    - { id: "11879044175623001", name: objetivos, about: "Donde vive la lista y donde hablan de ella." }
    - { id: "11879044175623002", name: logros, about: "Donde se publica solo un objetivo cumplido." }
list:
  title: Nuestros objetivos para 2027
  channel: "11879044175623001"
  at: 2027-01-01T12:00
  spaced: true
  look: |
    Cada área es un grupo, con una línea en blanco alrededor; el repaso cierra la plantilla y el objetivo de Theo, añadido desde su mensaje, va después. «Cancelar las suscripciones que nadie usa» está hecho y atenuado, con **Logros** en la línea de arriba: el webhook que lo publicó en #logros. La guitarra y el repaso muestran sus recordatorios y cada cuánto vuelven: cada día, 30 veces; cada 7 días, 50 veces. «Leer un libro al mes» es de Mia y termina con los dos amigos que se han unido.
  text: |
    - [] Salud
     - [] <@11879044175621003>: Moverse 30 minutos, tres veces por semana
     - [] Más agua, menos refrescos
     - [] <@11879044175621004>: A la cama antes de medianoche entre semana
    - [] Aprender
     - [] <@11879044175621001>: Leer un libro al mes <@11879044175621004> <@11879044175621003>
     - [] <t:1798858800> [0m,1d,29] <@11879044175621002>: Guitarra, 20 minutos al día
    - [] Dinero
     - [] Ahorrar un poco cada mes
     - [X] {{wb=Logros}} <@11879044175621002>: Cancelar las suscripciones que nadie usa
    - [] Juntos
     - [] Una noche de juegos cada mes
     - [] <@11879044175621002>: Planear un viaje con el grupo
     - [] Vernos en persona al menos una vez
    - [] <t:1799035200> [0m,7d,49] <@&11879044175622001>: Repaso del domingo: ¿qué ha avanzado esta semana?
    - [] {{wb=Logros}} <@11879044175621004>: Terminar la estantería que empecé en marzo. Esta vez, sin excusas. ([link](https://discord.com/channels/1187904417562000000/11879044175623001/1187904417562399001))
webhooks:
  - name: Logros
    service: discord
    trigger: completion
    method: POST
    url: https://discord.com/api/webhooks/<id>/<token>
    headers: "Content-Type: application/json"
    body: |
      {"content": "🎉 **¡Objetivo cumplido!**\n{{task}}", "allowed_mentions": {"parse": []}}
    postsAs: { name: Logros, channel: "11879044175623002", color: "#f0b232" }
    setup: |
      Mia abre los ajustes de #logros, luego *Integraciones → Webhooks → Nuevo webhook*. Le pone el nombre Logros y pulsa **Copiar URL del webhook**: esa es la URL de arriba. La URL es como una contraseña del canal: cualquiera que la tenga puede publicar ahí, así que la pega solo en `/config webhook`.

      `{{task}}` es el objetivo con su propietario delante, así que el mensaje dice de quién es el logro. `allowed_mentions` con un `parse` vacío significa que el mensaje no avisa a nadie: el nombre se ve y los móviles siguen en silencio. El evento es solo la finalización: desmarcar un objetivo por error no publica nada.
settings:
  - setting: Espacio entre grupos
    choice: Activado
    why: "Cada área es un grupo: una línea en blanco muestra dónde acaba Salud y empieza Aprender."
  - setting: Tareas y listas completadas atenuadas
    choice: Activado
    why: "Un objetivo cumplido se desvanece y destaca lo que sigue abierto. En una lista que dura un año, eso es lo que más miran."
  - setting: Recordatorios recurrentes
    choice: Recurrentes activados
    why: "El repaso vuelve cada domingo y la guitarra cada tarde. Con el ajuste desactivado, cada recordatorio llega una sola vez."
    premium: true
  - setting: Seguimiento del historial
    choice: Junto a cada lista
    why: "El hilo de la lista guarda una línea por cada objetivo tomado, cambiado o cumplido, con quién lo hizo y cuándo. En diciembre es el diario de su año."
week:
  - at: 2026-12-28T21:00
    text: "Mia descarga la lista de esta página y ejecuta `/crear-lista` en #objetivos, con el archivo en su opción **archivo**. TTM crea «Nuestros objetivos para 2027»: cuatro áreas con sus objetivos y un repaso del domingo, todavía sin propietarios. Luego crea el webhook **Logros** para #logros con `/config webhook` y escribe bajo la lista: «Elegid los vuestros y añadid los que queráis.»"
  - at: 2026-12-28T21:20
    text: "Priya **se queda con** «Moverse 30 minutos, tres veces por semana»: pulsa **Propietario** hasta que se pone azul, luego elige el objetivo sin elegir a nadie. El canal dice que lo ha tomado y no menciona a nadie: ella ya lo sabe."
    card: { kind: notice, type: claimed, by: "11879044175621003", task: "1.1" }
  - at: 2026-12-29T22:30
    text: "Theo escribe su propio objetivo en #objetivos: «Terminar la estantería que empecé en marzo. Esta vez, sin excusas.» Abre **Aplicaciones** en su mensaje y elige **Añadir a una lista** <img class=\"inline-ic\" src=\"/icons/task.png\" alt=\"\" />: el mensaje pasa a ser la última tarea de la lista, con un enlace de vuelta a él. Se la queda con **Propietario** y la vincula a Logros con **Webhook** <img class=\"inline-ic\" src=\"/icons/api.png\" alt=\"\" />."
  - at: 2026-12-29T22:45
    text: "Mia se queda con «Leer un libro al mes»: ella elegirá los libros. Theo y Priya quieren unirse y **se etiquetan**: **Etiqueta** en azul, luego el objetivo, sin elegir a nadie. Cada clic añade solo a quien lo pulsa. El objetivo sigue siendo de Mia: las etiquetas dicen quién participa, no quién lo marca."
  - at: 2026-12-30T20:00
    text: "Noah siempre encuentra los vuelos más baratos, así que Mia le **da** «Planear un viaje con el grupo»: lo elige en el menú bajo **Propietario**, luego elige el objetivo. La notificación lo menciona, así que Discord le avisa."
    card: { kind: notice, type: assigned, by: "11879044175621001", task: "4.2" }
  - at: 2026-12-31T23:20
    text: "Nochevieja, en una llamada de voz. Mia abre la lista con **Activity** <img class=\"inline-ic\" src=\"/icons/activity.png\" alt=\"\" /> y los demás entran con **Entrar en la Activity**. Noah se queda con «Cancelar las suscripciones que nadie usa» y la vincula a Logros. Con **Contenido** convierte «Aprender algo nuevo, 20 minutos al día» en «Guitarra, 20 minutos al día» y le pone un **Recordatorio** cada tarde a las 19:00 desde el 1 de enero, 30 veces: al guardarlo, él pasa a ser el propietario. Theo se queda con «A la cama antes de medianoche entre semana». En un servidor que se llama Night Owls, nadie se lo cree."
  - at: 2026-12-31T23:45
    text: "Mia da el repaso a @Owls, con un recordatorio los domingos a las 20:00, cada 7 días, 50 veces: el último llega el 12 de diciembre. A medianoche salen de la Activity. La lista vuelve a #objetivos con un resumen de lo que han cambiado y su hilo registra cada cambio con quién lo hizo."
  - at: 2027-01-01T11:00
    text: "Día de Año Nuevo. Noah cancela tres servicios de streaming que nadie veía y marca «Cancelar las suscripciones que nadie usa». Logros lo publica en #logros, con el nombre del webhook."
    card: { kind: webhook, webhook: Logros, task: "3.2", by: "11879044175621002" }
  - at: 2027-01-01T19:00
    text: "El primer recordatorio de la guitarra llega a Noah por mensaje directo. Vuelve cada tarde, hasta el 30 de enero."
    card: { kind: reminder, task: "2.2" }
  - at: 2027-01-03T20:00
    text: "El primer repaso llega a #objetivos como respuesta a la lista y menciona a @Owls: los cuatro reciben el aviso. Debajo, cada uno cuenta qué ha avanzado esta semana. El domingo que viene vuelve solo."
    card: { kind: reminder, task: "5" }
fonte: b47bc4179339
---

## La próxima vez

El 31 de diciembre de 2027 los cuatro vuelven a reunirse en la Activity y repasan el año. Luego Mia pulsa **Descargar** <img class="inline-ic" src="/icons/download.png" alt="" /> en **Más** <img class="inline-ic" src="/icons/other.png" alt="" />: el archivo conserva los objetivos, los propietarios, las marcas y los recordatorios. Con **Sellar** <img class="inline-ic" src="/icons/seal.png" alt="" /> la lista se queda en #objetivos como recuerdo de 2027, sin botones: sus recordatorios se detienen y su plaza se libera. Una lista sellada no se puede descargar, así que primero va el archivo. Consulta [Sellar](/docs/list-actions/#seal).

Para 2028 Mia importa el archivo con `/crear-lista`. Una marca sigue siendo una marca y un recordatorio con la fecha pasada vuelve sin enviarse: cambia `[X]` por `[]` en el archivo y da al repaso una fecha nueva con **Recordatorio**. Consulta [Reutiliza una lista en cualquier sitio](/docs/tips/#reuse-a-list-anywhere).

## Lo que TTM no hace aquí

TTM no cuenta rachas ni dibuja gráficos. El recordatorio de la guitarra llega cada tarde, haya tocado Noah o no. Nada registra las tardes en que lo hizo. Un objetivo está abierto o cumplido y el hilo de la lista dice quién hizo qué y cuándo. Para rachas y gráficos hay apps de hábitos: TTM guarda los objetivos donde los amigos ya hablan.

## Preguntas

### ¿Podemos partir de la lista de Mia?

Sí: <a href="/templates/nuestros-objetivos-para-2027.txt" download>descárgala</a> y ejecuta `/crear-lista` en el canal donde la quieras, con el archivo en su opción **archivo**. Solo contiene los objetivos: sin propietarios, recordatorios ni webhooks, que pertenecen a las personas y a los webhooks de Night Owls. Es un archivo de texto: cambia los objetivos antes de importarlo, o después con **Actualización en bloque** <img class="inline-ic" src="/icons/edit.png" alt="" />. Consulta [Reutiliza una lista en cualquier sitio](/docs/tips/#reuse-a-list-anywhere).

### ¿Por qué Noah no pulsa Hecho después de practicar?

En un recordatorio repetido, el mensaje directo solo tiene **Hecho** y Hecho completa la tarea: la serie se detiene. La guitarra es un objetivo de todo enero, así que después de practicar Noah deja el mensaje como está y el recordatorio vuelve la tarde siguiente. Pulsará Hecho el 30 de enero. Consulta [Hecho y Posponer: las excepciones](/docs/reminders/#done-and-snooze-the-exceptions).

### ¿Por qué el repaso avisa a todos y la guitarra solo a Noah?

Un recordatorio llega al propietario de su tarea. El repaso es de @Owls, así que es un mensaje en #objetivos que menciona al rol: todos sus miembros reciben el aviso. La guitarra es de Noah, así que le llega por mensaje directo. Los recordatorios repetidos son una función [Premium](/premium/), desbloqueada para todos los servidores durante la beta. Consulta [Recordatorios repetidos](/docs/reminders/#repeating-reminders).

### ¿Puede Priya marcar «Leer un libro al mes»?

No: una etiqueta dice quién participa, no quién puede marcar. El objetivo es de Mia y ella lo marca en diciembre. Para compartir un objetivo, dalo a varias personas con **Propietario**: TTM crea un rol para ellas y lo convierte en propietario. Un propietario de varias personas es una función [Premium](/premium/), desbloqueada para todos los servidores durante la beta. Consulta [Propietarios y etiquetas](/docs/owners-and-tags/).
