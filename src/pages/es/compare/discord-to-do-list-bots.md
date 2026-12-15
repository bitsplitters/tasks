---
layout: ../../../layouts/Articolo.astro
title: "Comparativa de bots de listas de tareas para Discord"
seoTitle: "Mejores bots de lista de tareas para Discord (2026)"
description: "Una comparación honesta de bots de Discord para listas de tareas: Team Tasks Manager, Todo Bot, To-Do List Bot, Task Manager y Apollo, con fuentes."
updated: "Del equipo que hace Team Tasks Manager. Última revisión: 15 de diciembre de 2026."
fonte: c1cf76ed2479
---

Hacemos Team Tasks Manager (TTM), así que no somos neutrales. Escribimos esta página para que sea útil de todos modos: indica dónde otros bots son la mejor opción, y cada afirmación sobre otro bot tiene una fuente pública y una fecha.

## La respuesta corta

Para una lista compartida que vive en un canal, con propietarios, recordatorios y una ventana en vivo dentro de Discord (una Activity), TTM está hecho para eso. Para una lista rápida con la mínima configuración, basta Todo Bot o To-Do List Bot. Para un tablero de proyecto completo dentro de Discord, mira Task Manager. Para eventos con inscripción, usa Apollo: es un bot de calendario, no de tareas.

## Tabla comparativa

Cómo leer la tabla:

- **Sí:** las páginas públicas del propio bot lo dicen.
- **No consta:** no lo mencionan, lo cual no prueba que falte.
- **No comprobado:** no lo hemos mirado.

| Función | TTM | Todo Bot | To-Do List Bot | Task Manager | Apollo |
|---|---|---|---|---|---|
| Lista de tareas compartida en un canal | Sí | Sí | Sí | Sí, como tablero | No consta |
| Lista personal | No | En parte: funciona en mensajes directos | Sí | No consta | No consta |
| Asignar una tarea a una persona o un rol | Sí | Sí | Sí | Sí, a miembros | No consta |
| Varios propietarios en una tarea | Sí, con Premium | Sí (equipos) | No consta | No consta | No consta |
| Subtareas y grupos de tareas | Sí | No consta | No consta | Proyectos e hitos | No consta |
| Recordatorios en una tarea | Sí, por mensaje directo | No consta | No consta | Sí, para plazos | Sí, para eventos |
| Recordatorios periódicos | Premium | No consta | No consta | Tareas periódicas | Sí, para eventos |
| Ventana dentro de Discord (Activity) | Sí | No | No | No | No comprobado |
| Calendario, inscripciones, confirmación de asistencia | No | No consta | No consta | No consta | Sí |
| Columnas estilo kanban | No | No consta | No consta | Sí, también en un tablero web | No consta |
| Webhook cuando cambia una tarea | Premium | No consta | No consta | No consta | No consta |
| Idiomas de la interfaz | 7 | Inglés | Varios | Más de 20 | No consta |
| Lee el texto de los mensajes o la lista de miembros | No | No | Lista de miembros | Lista de miembros | No comprobado |

De dónde salen los datos:

- **TTM:** nuestra documentación.
- **Los demás bots:** sus propias páginas, leídas el 15 de diciembre de 2026 ([todo-bot.com](https://www.todo-bot.com/), la página de To-Do List Bot en [app.xernerx.com](https://app.xernerx.com/bots/todo), la de Task Manager en [top.gg](https://top.gg/bot/602460094940184587) y [apollo.fyi](https://apollo.fyi/)).
- **Activity y lista de miembros:** los indicadores que cada app declara a Discord, tal como los mostraba [discord.watch](https://discord.watch/) el 18 de noviembre de 2026.
- **Idioma y límite de 13 tareas de Todo Bot:** nuestras notas del 17 de noviembre de 2026, que no se volvieron a leer.

TTM tiene límites según el plan, indicados en sus páginas de [Premium](/premium/) y [Límites conocidos](/docs/known-limits/).

## Facilidad de uso

Aquí no aparece Apollo: planifica eventos y no tiene listas de tareas.

| | TTM | Todo Bot | To-Do List Bot | Task Manager |
|---|---|---|---|---|
| Comandos para crear y usar una lista | Uno: `/crear-lista` | Uno: `/list` | `/list` y `/item`, con 12 subcomandos | `/task`, con 23 subcomandos |
| Marcar una tarea | La eliges en el menú bajo la lista | Un clic en la lista | `/item status` | `/task status` |
| Añadir tareas a una lista | **Actualización en bloque**: un formulario con una línea por tarea; o **Añadir a una lista** sobre un mensaje | **Add new item** en la lista | `/item add`, o **Add to List** sobre un mensaje | `/task create` |
| Nombres de los comandos en tu idioma | Sí: `/crear-lista` en seis idiomas | No consta | No consta; las respuestas siguen tu idioma | No consta; el bot habla más de 20 idiomas |

TTM y Todo Bot funcionan igual: un comando crea la lista y después el equipo hace clic en la propia lista. To-Do List Bot y Task Manager funcionan con comandos: hay más que aprender y todo se hace escribiendo. Task Manager también muestra las tareas en un tablero web, fuera de Discord.

De dónde salen los datos:

- **Comandos:** los cinco más usados que muestra la página de cada app en el App Directory de Discord ([TTM](https://discord.com/discovery/applications/1531611457152618516), [Todo Bot](https://discord.com/discovery/applications/1344124592616247409), [To-Do List Bot](https://discord.com/discovery/applications/782105629572464652), [Task Manager](https://discord.com/discovery/applications/602460094940184587)), leídos el 15 de diciembre de 2026.
- **Cómo se marca o se añade una tarea:** [todo-bot.com](https://www.todo-bot.com/), [app.xernerx.com](https://app.xernerx.com/bots/todo) y la página de Task Manager en [top.gg](https://top.gg/bot/602460094940184587), leídas el mismo día.
- **TTM:** [La lista en el canal](/docs/the-task-list/) y la [Referencia de comandos](/docs/commands/#command-names-in-your-language).

## Elige TTM si…

- la lista debe estar en un canal donde todos la vean, y actualizarse cuando alguien marca una casilla;
- después de `/crear-lista`, el equipo trabaja con clics y no tiene comandos que aprender;
- las tareas necesitan un propietario, y el propietario debe recibir un recordatorio a una hora fijada, con Hecho y Posponer en el mensaje;
- quieres abrir la lista en una ventana dentro de Discord y trabajar en ella en directo con tu equipo (la Activity);
- quieres tareas con subtareas, clones de una lista en distintos canales, o una lista exportada a un archivo;
- prefieres un bot sin intents privilegiados: TTM no lee los mensajes del chat ni la lista de miembros;
- tu equipo no habla inglés en primer lugar: el bot y la Activity vienen en siete idiomas.

TTM no es la mejor opción si quieres una lista personal en tus mensajes directos, un calendario de eventos o un tablero kanban. Una lista tiene como máximo 50 tareas, subtareas incluidas, y 4000 caracteres ([Límites conocidos](/docs/known-limits/)), así que los backlogs muy grandes son para otra herramienta.

## Elige Todo Bot si…

- quieres el inicio más sencillo: un solo comando, `/list`;
- quieres asignar una lista entera o tareas sueltas a usuarios, roles o equipos, y ver quién completó qué;
- quieres usarlo también en mensajes directos.

Todo Bot hace menos: su sitio no menciona recordatorios, y nuestras notas de noviembre de 2026 encontraron un límite de 13 tareas por lista y un solo idioma.

## Elige To-Do List Bot si…

- quieres a la vez una lista personal que te sigue entre servidores y listas para el servidor;
- necesitas asignar tareas a personas, en un bot que se adapta a tu idioma o al de tu servidor.

Su página pública indica la reordenación y las prioridades como «próximamente» y no menciona recordatorios ni fechas de vencimiento.

## Elige Task Manager si…

- necesitas un tablero de proyecto dentro de Discord: columnas, plazos con recordatorios, tareas periódicas, comentarios y archivos, proyectos e hitos;
- quieres además tus tareas en un tablero kanban web, fuera de Discord;
- al equipo no le importa un conjunto de comandos más amplio.

Eso es más de lo que ofrece TTM para el trabajo de proyecto.

## Elige Apollo si…

- planificas eventos: inscripciones, listas de espera, eventos periódicos, recordatorios de eventos, sincronización con Google Calendar.

El sitio de Apollo no menciona listas de tareas.

## También merece un vistazo

KanbanCord lleva tableros kanban a Discord, para equipos que piensan en columnas más que en listas de comprobación. Es de código abierto.

## Cómo comparamos

- Leímos el sitio público, la documentación o la ficha de directorio de cada bot el 15 de diciembre de 2026, sin iniciar sesión y sin datos privados. Cuando una página no dice nada sobre una función, la tabla pone «No consta», no «No».
- Los datos que no volvimos a leer están marcados, con la fecha de nuestras notas anteriores.
- Elegimos los bots con los que se topa la gente al buscar bots de listas de tareas en Discord, más un bot de calendario para mostrar dónde termina un bot de tareas.
- Dejamos fuera el número de servidores: los directorios muestran instalaciones, no uso.
- Actualizamos esta página cuando un bot cambia, y la retiramos cuando se queda anticuada. ¿Ves un error? [Cuéntanoslo](/docs/community/) y lo corregimos.

¿Empiezas con las listas en Discord? Lee [cómo hacer una lista de tareas en Discord](/guides/to-do-list-in-discord/). ¿Quieres probar TTM? [Añádelo a tu servidor](/invite) o lee los [Primeros pasos](/docs/getting-started/).
