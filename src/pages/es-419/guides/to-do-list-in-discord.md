---
layout: ../../../layouts/Articolo.astro
invito: true
title: "Cómo hacer una lista de tareas en Discord"
seoTitle: "Cómo hacer una lista de tareas en Discord: 4 formas"
description: "Cuatro formas de llevar una lista de tareas en un servidor de Discord (mensaje fijado, foro, hilos o un bot), qué no puede hacer cada una y cómo elegir."
updated: "Última actualización: 15 de diciembre de 2026"
fonte: 1d5cb891fd2b
---

**Discord no tiene una lista de tareas integrada.** Puedes llevar una en un mensaje fijado, en un canal de foro con una publicación por tarea, en un hilo, o con un bot que convierta tu lista en una lista de verificación compartida en el canal. Las tres primeras no requieren instalar nada, pero nadie más puede marcar una tarea y a nadie le llega un recordatorio. Un bot puede hacer ambas cosas.

Esta página está en el sitio de Team Tasks Manager, el bot de la opción 4: lo hacemos nosotros, así que lee esa parte sabiendo quién la escribió.

## 1. Un mensaje fijado

Escribe la lista en un mensaje, una tarea por línea, y fíjalo: queda a un clic en los mensajes fijados del canal.

```
Torneo del sábado
- Reservar los canales de voz
- Preparar las llaves
- Publicar las reglas
```

- **Sirve para:** una lista corta que mantiene una sola persona, como las reglas de un evento o una lista de verificación que casi no cambias.
- **Lo que no puede hacer:** solo la persona que escribió el mensaje puede editarlo, así que nadie más puede marcar una tarea. El formato de Discord tampoco tiene casillas: "hecho" significa editar el texto, normalmente con ~~tachado~~ o un emoji. Nadie se entera cuando algo cambia, y nada le avisa a quien debe hacer una tarea que ya vence.

## 2. Un canal de foro, una publicación por tarea

Crea un canal de foro, agrega etiquetas como *Por hacer*, *En curso* y *Hecho*, y abre una publicación por tarea. Cierra la publicación cuando la tarea esté hecha.

- **Sirve para:** tareas que necesitan una conversación cada una, como reportes de errores, ideas o pedidos de tu comunidad.
- **Lo que no puede hacer:** un foro es una lista de publicaciones, no una lista de verificación: no puedes ver todo el proyecto en un solo lugar, en orden. Una publicación tiene autor pero no propietario, y tampoco fecha límite. El estado es una etiqueta que alguien tiene que cambiar a mano.

## 3. Un hilo por proyecto

Crea un hilo a partir de un mensaje y guarda ahí las tareas del proyecto y la conversación sobre ellas, fuera del canal principal.

- **Sirve para:** un proyecto pequeño con pocas personas que siguen el hilo.
- **Lo que no puede hacer:** la lista sigue siendo un mensaje que solo su autor puede editar. Un hilo se archiva solo después de un tiempo sin mensajes, y con él sale de la lista de hilos activos del canal.

## 4. Un bot de listas de tareas

Un bot puede publicar la lista como un mensaje propio y cambiarla para todos. Con [Team Tasks Manager](/docs/getting-started/):

- **Escribes la lista una sola vez.** Escribe `/crear-lista` y luego tus tareas, una por línea: se convierten en una lista de verificación en el canal. Los espacios antes de un guion crean una subtarea. ¿Ya tienes la lista en un mensaje, fijado o no? Haz clic derecho en él, abre **Aplicaciones** y elige **Crear lista desde mensaje**.
- **Cualquiera puede marcar una tarea** desde el menú bajo la lista, y el mensaje se actualiza solo. Una tarea con propietario solo puede marcarla su propietario, o quien tenga *Gestionar mensajes*.
- **Cada tarea puede tener un propietario**, una persona o un rol, y cualquiera puede tomar una tarea que no tenga.
- **Los recordatorios llegan por mensaje directo** al propietario de la tarea, el día y la hora que elijas: una vez, o de forma recurrente con Premium.
- **La Activity** abre la misma lista en una ventana dentro de Discord, donde varias personas la editan juntas y ven cada cambio en vivo.

TTM no lee los mensajes de tu chat y nunca pide Administrador: [los permisos que pide](/docs/core-concepts/#the-permissions-ttm-asks-for), uno por uno. Habla 8 idiomas.

Otros bots también llevan listas, cada uno con su propia idea de lo que es una lista: comparamos los que más se usan en [Bots de listas de tareas para Discord, comparados](/compare/discord-to-do-list-bots/).

## Cuál elegir

| | Mensaje fijado | Canal de foro | Hilo | Team Tasks Manager |
|---|---|---|---|---|
| Cualquiera puede marcar una tarea | No: solo edita el autor | Parcial: etiquetas, a mano | No: solo edita el autor | Sí |
| Toda la lista en un solo lugar | Sí | No: una publicación por tarea | Sí | Sí |
| Quién hace qué | No | No | No | Sí: una persona o un rol |
| Recordatorios | No | No | No | Sí, por mensaje directo |
| Configuración | Ninguna | Un canal de foro | Ninguna | Invitar al bot |

Si una persona lleva la lista y nadie necesita recordatorios, un mensaje fijado alcanza. Si el equipo comparte el trabajo, la lista tiene que ser algo que todos puedan cambiar: para eso sirve un bot.

## Pruébalo en un minuto

Pruébalo antes de instalar nada: [la demo](/#two-ways) es la interfaz real, en nuestra página de inicio.

1. [Agrega Team Tasks Manager a tu servidor](/invite).
2. Escribe `/crear-lista` en cualquier canal y pulsa **Crea tu lista**.
3. Escribe un título y tus tareas, una por línea, cada una empezando con `-`, y envía.

El recorrido completo, con recordatorios: [Primeros pasos](/docs/getting-started/).

¿Prefieres un video? [El tutorial en video](/videos/to-do-list-in-discord/) muestra los mismos pasos en 84 segundos, incluida la Activity.
