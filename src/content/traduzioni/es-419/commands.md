---
title: "Referencia de comandos"
description: "Todos los comandos de barra en un solo lugar, con la página que los explica. La mayor parte de TTM vive en botones, no en comandos."
fonte: e6a07c1866dc
---

TTM mantiene los comandos al mínimo: una vez creada una lista, lo haces todo con botones y menús. Para ejecutar un comando, escribe `/` en el cuadro de mensajes y elígelo. También puedes abrir el **Lanzador de aplicaciones** en la barra de mensajes y elegir **Team Tasks Manager** en *Aplicaciones en este servidor*.

Si tu Discord está en otro idioma, algunos nombres están traducidos: consulta [Nombres de los comandos en tu idioma](#command-names-in-your-language) al final.

| Comando | Para qué sirve | Dónde se explica |
| :--- | :--- | :--- |
| `/crear-lista` | Crear una lista o una lista de listas, o reconstruir una lista a partir de un archivo | [Crea tu primera lista](/docs/getting-started/#2-create-your-first-list); sus opciones [más abajo](#create-list) |
| `/config` | Los tres comandos para quien se encarga de TTM en el servidor | [/config](/docs/config/) |
| `/config app` | La configuración del servidor: notificaciones, historial, consejos, recordatorios, zona horaria, permisos | [/config app](/docs/configuration/) |
| `/config lists` | Todas las listas del servidor: regenerar, sellar o eliminar varias a la vez | [/config lists](/docs/config-lists/) |
| `/config webhook` | Crear, ver, editar o eliminar un webhook | [/config webhook](/docs/config-webhook/) |
| `/my timezone` | Tu zona horaria, la misma en todos los servidores | [/my timezone](/docs/my-timezone/) |
| `/beta` | Qué significa la beta para tu servidor | [Cómo funciona la beta](/docs/beta/) |
| `/help` | Tu punto de partida dentro de Discord | [Más abajo](#help) |
| `/invite` | Una tarjeta para agregar TTM a otro servidor | [Más abajo](#invite) |
| `/news` | Las últimas novedades de TTM | [Más abajo](#news) |
| **Añadir a una lista** | En el menú de un mensaje: el mensaje se convierte en una tarea de una lista | [Del mensaje a la tarea](/docs/from-a-message/) |
| **Crear lista desde mensaje** | En el menú de un mensaje: el mensaje se convierte en una lista nueva | [Del mensaje a la tarea](/docs/from-a-message/) |

## `/crear-lista`

Para crear una lista desde cero, consulta [Crea tu primera lista](/docs/getting-started/#2-create-your-first-list). Esta sección trata de las dos opciones del comando, que puedes omitir: **`tipo`** y **`archivo`**.

**`tipo`** elige qué crear: **Lista de tareas**, la de siempre, o **Lista de listas**, un mensaje que reúne las listas del servidor. Consulta [Lista de listas en el canal](/docs/lists-of-lists/). Una lista de listas no puede venir de un archivo, así que TTM rechaza **Lista de listas** junto con `archivo`.

Con **`archivo`**, adjunta el archivo `.txt` que te da **Descargar** en una lista. Lleva el nombre de la lista y puede venir de otro servidor. TTM reconstruye entonces la lista a partir del archivo en lugar de abrir el formulario de creación.

La lista vuelve con sus tareas y su estado, propietarios, etiquetas, recordatorios y webhooks. Como cualquier lista nueva, necesita un lugar libre en tu plan (consulta [Cómo funcionan los tres lugares](/docs/premium/#how-the-three-places-work)).

→ Consulta [Reutiliza una lista en cualquier lugar](/docs/tips/#reuse-a-list-anywhere).

## `/help`

<picture class="screen-steps" data-schermata="command-help">
  <img alt="El panel de /help, que solo ves tú, en el inicio: el título TEAM TASKS MANAGER, una invitación a darle un impulso a tu equipo, luego Empezar, Configuración, Premium y Quiénes somos, cada uno con su icono azul y una línea. Al final, la última novedad, 2.8.0 — Un zumbido en un clic: Leída encima del título, la primera frase debajo y, al lado, el botón News gris. Debajo del panel, los cinco botones con sus iconos: Inicio está atenuado, porque es la pantalla que se ve." />
</picture>

Este comando es tu punto de partida dentro de Discord. Abre un panel con cinco botones:

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/home.png" alt="" /> | **Inicio** | Un resumen de la app. |
| <img class="inline-ic" src="/icons/start.png" alt="" /> | **Empezar** | Un inicio rápido, con un enlace a esta documentación. |
| <img class="inline-ic" src="/icons/config.png" alt="" /> | **Configuración** | Para qué sirven `/config app`, `/config lists` y `/config webhook`. |
| <img class="inline-ic" src="/icons/premium.png" alt="" /> | **Premium** | Cómo será el plan de pago cuando termine la beta, límites gratuitos incluidos. |
| <img class="inline-ic" src="/icons/aboutus.png" alt="" /> | **Quiénes somos** | Quién construye TTM. |

En el inicio, al final, la entrada **News** muestra la última novedad, con su título y su primera frase, cuando hay una. Encima, una línea dice si **tú** la leíste, *Sin leer* o *Leída*, y **News** está azul y animado hasta que la lees, gris con el icono quieto después. Es el mismo bloque que en [Más](/docs/the-task-list/#whats-inside-more). Presiónala para abrirla como con [`/news`](#news).

## `/invite`

Muestra una tarjeta para agregar Team Tasks Manager a otro servidor: la misma presentación que su página del App Directory (qué hace, cómo empezar), el botón **Agregar a Discord**, la guía y el servidor de soporte.

**Agregar a Discord** abre la página de autorización de Discord para el bot, con los mismos permisos que https://tasks.bitsplitters.app/invite.

La tarjeta es visible para todos en el canal, así que puedes ejecutarla donde la vean las personas que configurarán el otro servidor. No lee nada del servidor y no necesita ningún permiso.

## `/news`

<picture class="screen-steps" data-schermata="command-news">
  <img alt="El mensaje de /news, que solo ves tú, con la novedad de la 2.8.0: la imagen de la versión, el título 2.8.0 — Un zumbido en un clic, la fecha debajo, 1 de diciembre de 2026, luego el texto en secciones breves. Debajo del texto, los botones Servidor de Discord y Notas de la versión, con la flecha de los enlaces que salen de Discord. Debajo del mensaje, Anterior y Siguiente." />
</picture>

Las últimas novedades de Team Tasks Manager, en tu idioma: qué hay de nuevo en el bot y cómo usarlo. Las novedades se abren en un mensaje que solo ves tú, con su fecha debajo del título. También puedes abrirla desde **Más → News**, debajo de una lista, y desde el final del inicio de `/help`.

Debajo del texto, **Servidor de Discord** abre nuestro servidor de soporte y **Notas de la versión** abre esa versión en la página de [Notas de la versión](/docs/release-notes/). Cuando hay novedades más antiguas o más recientes, los botones **Anterior** y **Siguiente** te llevan a ellas.

Si retrocedes, encuentras todas las versiones desde la primera, la 1.0.0, cada una con el día en que salió. Funciona solo en servidores y no necesita ningún permiso.

## Desde un mensaje

Dos comandos no se escriben: están en el menú de un mensaje. Haz clic con el botón derecho en un mensaje, o mantenlo pulsado en el celular, y abre **Aplicaciones**:

- **Añadir a una lista** — el mensaje se convierte en una tarea al final de una lista del canal, con un enlace de vuelta al mensaje.
- **Crear lista desde mensaje** — el mensaje rellena el formulario de creación de `/crear-lista`, una tarea por línea.

→ Consulta [Del mensaje a la tarea](/docs/from-a-message/).

## Nombres de los comandos en tu idioma

Discord muestra cada comando en el idioma de tu app de Discord, y en inglés para un idioma al que TTM no está traducido. `/config app`, `/config lists`, `/config webhook` (con su opción `webhook`), `/my timezone`, `/beta`, `/help`, `/invite` y `/news` tienen el mismo nombre en todas partes.

| Idioma | `/create-list` | sus opciones | opciones de `/config webhook` |
| :--- | :--- | :--- | :--- |
| Inglés, y cualquier otro idioma | `/create-list` | `type` · `file` | `action` · `trigger` |
| Italiano | `/crea-lista` | `tipo` · `file` | `azione` · `evento` |
| Español | `/crear-lista` | `tipo` · `archivo` | `acción` · `evento` |
| Português (Brasil) | `/criar-lista` | `tipo` · `arquivo` | `ação` · `evento` |
| Français | `/creer-liste` | `type` · `fichier` | `action` · `événement` |
| Deutsch | `/liste-erstellen` | `typ` · `datei` | `aktion` · `ereignis` |
| 日本語 | `/リスト作成` | `種類` · `ファイル` | `操作` · `トリガー` |

Las elecciones dentro de las opciones (lista de tareas, lista de listas; ver, crear, editar, eliminar; finalización, reapertura) también aparecen en tu idioma.

Los dos comandos del menú de un mensaje también están traducidos:

| Idioma | Añadir a una lista | Crear lista desde mensaje |
| :--- | :--- | :--- |
| Inglés y cualquier otro idioma | **Add to a list** | **New list from message** |
| Italiano | **Aggiungi a una lista** | **Crea nuova lista da messaggio** |
| Español | **Añadir a una lista** | **Crear lista desde mensaje** |
| Português (Brasil) | **Adicionar a uma lista** | **Criar lista da mensagem** |
| Français | **Ajouter à une liste** | **Créer une liste du message** |
| Deutsch | **Zu einer Liste hinzufügen** | **Neue Liste aus Nachricht** |
| 日本語 | **リストに追加** | **メッセージから新しいリスト** |

## Límites y casos particulares

### Archivos que TTM rechaza

TTM rechaza un archivo de inmediato si no es un `.txt` o si pesa más de **64 KB**. Si no, TTM lee el archivo. Si algo no encaja, TTM no crea nada y enumera todos los problemas en un solo mensaje, cada uno con su línea o su tarea:

- **El formato**: el archivo no es texto UTF-8, o no empieza con `#!ttm/1`. Falta el título.

  Una línea no es una tarea, o un recordatorio está escrito en meses (`M`) o está mal escrito. Un webhook está vinculado a una tarea sin texto, la lista empieza con una subtarea, o no hay tareas.
- **El tamaño**: la lista es demasiado larga para un mensaje, o tiene más tareas de las que caben en una lista o de las que permite tu plan.
- **Los recordatorios**: un recordatorio no tiene propietario, no tiene fecha y una distancia de cero, o se repite más veces de las que permite tu plan. Un recordatorio recurrente se rechaza donde no se pueden crear nuevos (consulta [Recordatorios](/docs/reminders/#repeating-reminders-and-the-plan)). Habría demasiados recordatorios en espera a la vez.
- **Este servidor**: un rol, un canal o un webhook del archivo no existe aquí, o un usuario del archivo no es miembro.

Los recordatorios cuyos avisos están todos en el pasado no son un problema: vuelven en sus tareas y no envían nada más.

### La línea de novedades sin leer

Cuando hay novedades que nadie de tu servidor ha leído todavía, la última línea de los paneles del bot lo dice, en lugar del pie habitual: en `/help` (salvo su inicio), la Guía, `/config app` y la explicación que muestra `/crear-lista`. **Más** y el inicio de `/help` no llevan la línea: la novedad ya está ahí, con tu *Sin leer* o *Leída*.

En cuanto alguien del servidor abre `/news`, la línea desaparece para todos. Un servidor que agrega TTM después de una novedad no recibe la línea: la novedad está en `/news`.
