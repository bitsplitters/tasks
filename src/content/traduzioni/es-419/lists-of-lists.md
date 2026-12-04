---
title: Lista de listas
description: "Un mensaje que reúne listas de tareas del servidor, también de otros canales, con cuánto está hecho en cada una."
fonte: 6f4fe16893bc
---

Un equipo con muchas listas las pierde de vista: cada una vive en su canal y nadie ve el conjunto. Una **lista de listas** es un mensaje que las reúne, sueltas o en grupos, con cuánto está hecho en cada una. Cada línea te lleva a su lista con un clic.

Es una función Premium: consulta [Premium](#premium) al final.

## Crear una

Usa `/crear-lista` y pon su opción **`tipo`** en **Lista de listas**. El formulario se abre de inmediato, con tres campos:

- **Título** — hasta 90 caracteres, como en una lista de tareas.
- **La lista de listas** — las listas que muestra, en orden. Empieza vacío.
- **Listas sin usar** — las listas de tareas del servidor que todavía no están en ella. Primero las del canal, luego las demás, de la modificada más recientemente a la más antigua. Una lista de otro canal lleva el nombre del canal después de su título.

Mueve las líneas que quieras de **Listas sin usar** a **La lista de listas** y envía: la lista de listas aparece en el canal. **Listas sin usar** nunca se guarda: solo sirve para tomar las líneas.

## Cómo se escriben las líneas

- **Una lista** se ve así: `- [Backend](📋4)`. El número después de 📋 es el número de la lista en el servidor. El texto entre corchetes solo está ahí para que lo leas: al guardar, TTM escribe el título real.
- **Una lista por su enlace.** Pega el enlace del mensaje de una lista: clic derecho en el mensaje y luego *Copiar enlace del mensaje*. Funciona solo o dentro de un enlace markdown, con o sin `- ` delante.
- **Un grupo** es una línea sin enlace, con o sin `- ` delante, de hasta 90 caracteres. Las listas con sangría debajo de él forman parte de él.
- **La sangría** es un espacio o un tabulador al principio de la línea, como en las [subtareas](/docs/writing-a-list/#tasks-and-subtasks).
- **Las líneas vacías** se omiten.

```
Sprint 12
  - [Backend](📋4)
  - [Frontend](📋5)
- [Ideas](📋7)
```

Aquí **Sprint 12** es un grupo con dos listas, e **Ideas** es una lista suelta. Cuando el servidor tiene más listas de las que caben en **Listas sin usar**, su última línea dice cuántas faltan: agrégalas por su enlace. La misma lista puede estar en varias listas de listas.

### Cuando no se guarda

TTM no guarda nada e indica cada problema con su línea. El mensaje te devuelve tu texto, con las líneas erróneas marcadas, para que no lo pierdas:

- un grupo sin listas debajo;
- un grupo con sangría: los grupos no van uno dentro de otro;
- una lista con sangría sin un grupo encima;
- una línea que no es una lista de este servidor, o que es una lista de listas;
- la misma lista dos veces;
- ninguna lista, o más de **40**;
- un nombre de grupo de más de 90 caracteres;
- un mensaje demasiado largo incluso con los títulos acortados: consulta [Límites conocidos](/docs/known-limits/#lists-of-lists).

## Qué muestra el mensaje

Cada línea es una lista: un icono y luego su título, que te lleva a su mensaje, aunque esté en otro canal. Un grupo es su nombre en negrita, con sus listas con sangría debajo. Los títulos vienen siempre de las propias listas: si cambias el nombre de una lista, la lista de listas lo sigue en el siguiente redibujado.

El icono muestra cuánto está hecho de la lista:

| Hecho | Icono |
| :--- | :--- |
| Nada | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>casilla vacía</span> |
| 10–20 % | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> rojo |
| 30–40 % | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> naranja |
| 50–70 % | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> amarillo |
| 80–90 % | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> verde |
| Todo | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>casilla marcada</span> |

El icono redondea hacia abajo: una lista al 99 % muestra el 90 %, y una lista con al menos una tarea hecha muestra al menos el 10 %. Un grupo suma las tareas de sus listas, así que su casilla solo se marca cuando todas están completas.

La barra de abajo cuenta las tareas hechas de todas las listas frente a su total. La última línea dice cuándo se dibujó el mensaje, como *Actualizada hace 5 minutos*.

## No se actualiza sola

En el canal, una lista de listas muestra las listas como estaban cuando se dibujó. Una lista marcada, renombrada o eliminada después se ve como estaba hasta que alguien presiona **Actualizar**. Redibujar cada lista de listas en cada cambio gastaría peticiones que Discord limita para todo el bot, en todos sus servidores.

El mensaje también se redibuja cuando se crea, cuando alguien guarda **Editar** y con **Regenerar** en `/config lists`. Una lista eliminada pierde su línea, y un grupo que se queda sin listas desaparece.

## Los botones

- **Editar** <img class="inline-ic" src="/icons/edit.png" alt="" /> — el título y las listas, en el mismo formulario que al crearla, con las líneas que tiene ahora.
- **Actualizar** <img class="inline-ic" src="/icons/refresh.png" alt="" /> — redibuja el mensaje con las listas como están ahora, títulos y progreso. No cambia nada, así que puede presionarlo cualquiera que vea el mensaje.
- **Más** <img class="inline-ic" src="/icons/other.png" alt="" /> — la Guía y las novedades, y luego **Desbloquear lista de listas** y **Eliminar lista de listas** cuando corresponden.

### Editar y el bloqueo

Mientras alguien tiene abierto el formulario de **Editar**, **Editar** está apagado para los demás, como bajo una lista de tareas. **Actualizar** y **Más** siguen encendidos. Si el formulario se cerró sin guardar, cualquiera puede volver a encender **Editar** con **Desbloquear lista de listas**, en **Más**.

Si mientras tanto la lista de listas cambió, TTM no guarda tu formulario: el mensaje muestra la lista de listas como está ahora. Abre **Editar** otra vez y rehaz tus cambios desde ahí.

Quien puede editar una lista de tareas en el canal puede editar también una lista de listas, según los [permisos](/docs/configuration/#sync-permissions) del servidor.

### Eliminar

**Eliminar lista de listas**, en **Más**, pide una confirmación y luego quita el mensaje y la lista de listas. Necesita *Gestionar mensajes*, como en una lista de tareas. Las listas que contiene se quedan como están, en sus canales.

Eliminar el mensaje a mano no es lo mismo: la lista de listas se queda en TTM. [`/config lists`](/docs/config-lists/) puede recuperarla con **Regenerar**, o eliminarla.

## En /config lists

Las listas de listas van primero en `/config lists`, por título, con **📋 lista de listas** junto a su canal. **Regenerar** vuelve a publicar el mensaje al final de su canal, dibujado desde TTM, y quita el antiguo si todavía existe. **Eliminar** funciona como en una lista de tareas, sola o con otras. Una lista de listas no se puede sellar, así que su botón se salta **Sellar**.

## Si la base de datos no está disponible

TTM se niega a crear, editar o actualizar una lista de listas y dice por qué: la lista de listas y el progreso de sus listas están en la base de datos. Vuelve a intentarlo en unos minutos. El mensaje se queda en el canal como estaba.

## Premium

TTM está **totalmente desbloqueado durante la beta**, así que esto todavía no se aplica. Después de la beta, en el plan Free, no puedes crear ni editar una lista de listas. Las que tienes se quedan: puedes seguir viéndolas, seguir sus enlaces, actualizarlas y eliminarlas.

Una lista de listas no ocupa ningún lugar de tu plan, y mostrar una lista no cuenta como trabajar en ella: consulta [Cómo funcionan los tres lugares](/docs/premium/#how-the-three-places-work).

## A dónde ir después

- [`/config lists`](/docs/config-lists/) — recuperar una lista de listas cuyo mensaje se eliminó.
- [Límites conocidos](/docs/known-limits/#lists-of-lists) — 40 listas, y títulos acortados para que quepan.
