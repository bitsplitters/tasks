---
title: Lista de listas
description: "Un mensaje que reúne listas de tareas del servidor, también de otros canales, con cuánto está hecho en cada una."
fonte: 1bd5205f1833
---

Un equipo con muchas listas las pierde de vista: cada una vive en su canal y nadie ve el conjunto. Una **lista de listas** es un mensaje que las reúne, sueltas o en grupos, con cuánto está hecho en cada una. Cada línea te lleva a su lista con un clic. En la [Activity](#in-the-activity) la ordenas arrastrando las líneas.

Es una función Premium: consulta [Premium](#premium) al final.

## Crear una

<picture class="screen-steps" data-schermata="lists-create">
  <img alt="El campo de mensaje de Discord con /crear-lista y la opción tipo por completar. Encima, la descripción de la opción, Qué crear: una lista de tareas, la de siempre, o una lista de listas, y luego sus dos valores, Lista de tareas y Lista de listas. El puntero está sobre Lista de listas. Luego, con el comando enviado, el formulario Nueva lista de listas tal como se abre: Título, vacío, con la indicación Por ejemplo: Proyecto Alfa; las reglas de las líneas; La lista de listas, vacío; Listas sin usar, que no se guarda, con las listas del servidor. Primero las tres del canal, Torneo del sábado, Liga mensual y Premios y patrocinadores, luego Lista de prueba y Borrador, con · #staff después del título. Cada línea es una lista con su número después de 📋, como - [Liga mensual](📋2)." />
</picture>

Usa `/crear-lista` y pon su opción **`tipo`** en **Lista de listas**. El formulario se abre de inmediato, con tres campos:

- **Título** — hasta 90 caracteres, como en una lista de tareas.
- **La lista de listas** — las listas que muestra, en orden. Empieza vacío.
- **Listas sin usar** — las listas de tareas del servidor que todavía no están en ella. Primero las del canal, luego las demás, de la modificada más recientemente a la más antigua. Una lista de otro canal lleva el nombre del canal después de su título.

Mueve las líneas que quieras de **Listas sin usar** a **La lista de listas** y envía: la lista de listas aparece en el canal. **Listas sin usar** nunca se guarda: solo sirve para tomar las líneas.

También puedes crear una en la Activity, sin escribir: consulta [Crear una desde el inicio](#create-one-from-the-home).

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

<picture class="screen-steps" data-schermata="lists-message">
  <img alt="La lista de listas Eventos en el canal. Debajo del título, el grupo Torneos en negrita, con una batería roja. Sus dos listas van con sangría debajo: Torneo del sábado con una casilla vacía y Liga mensual con una batería naranja. Luego Premios y patrocinadores sola, pequeña y gris, con una casilla marcada, porque está completa. Cada lista termina con una pequeña ↗. La última línea dice Actualizada hace 5 minutos. Más abajo, la barra llena al 40 % y cuatro botones azules: Activity, Editar, Actualizar y Más." />
</picture>

Cada línea es una lista: un icono, su título y luego una pequeña ↗ que te lleva a su mensaje, aunque esté en otro canal. Un grupo es su nombre en negrita, con sus listas con sangría debajo. Los títulos vienen siempre de las propias listas: si cambias el nombre de una lista, la lista de listas lo sigue en el siguiente redibujado.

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

En la Activity, en cambio, sí se actualiza sola: consulta [Allí se actualiza sola](#it-updates-by-itself-there).

El mensaje también se redibuja cuando se crea, cuando alguien guarda **Editar** y con **Regenerar** en `/config lists`. Una lista eliminada pierde su línea, y un grupo que se queda sin listas desaparece.

## Los botones

|  | Botón | Qué hace |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Abre la lista de listas en la Activity, para ordenarla arrastrando: consulta [En la Activity](#in-the-activity). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Editar** | El título y las listas, en el mismo formulario que al crearla, con las líneas que tiene ahora. |
| <img class="inline-ic" src="/icons/refresh.png" alt="" /> | **Actualizar** | Redibuja el mensaje con las listas como están ahora, títulos y progreso. No cambia nada, así que puede presionarlo cualquiera que vea el mensaje. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Más** | La Guía y las novedades, y luego **Desbloquear** y **Eliminar** cuando corresponden. |

### Editar y el bloqueo

Mientras alguien tiene abierto el formulario de **Editar**, **Editar** y **Activity** están apagados para los demás, como bajo una lista de tareas. **Actualizar** y **Más** siguen encendidos. Si el formulario se cerró sin guardar, cualquiera puede volver a encender **Editar** con **Desbloquear**, en **Más**.

Si mientras tanto la lista de listas cambió, TTM no guarda tu formulario: el mensaje muestra la lista de listas como está ahora. Abre **Editar** otra vez y rehaz tus cambios desde ahí.

Quien puede editar una lista de tareas en el canal puede editar también una lista de listas, según los [permisos](/docs/configuration/#sync-permissions) del servidor.

### Eliminar<img class="inline-ic" src="/icons/delete.png" alt="" />

**Eliminar**, en **Más**, pide una confirmación y luego quita el mensaje y la lista de listas. Necesita *Gestionar mensajes*, como en una lista de tareas. Las listas reunidas quedan intactas en sus canales.

Eliminar el mensaje a mano no es lo mismo: la lista de listas se queda en TTM. [`/config lists`](/docs/config-lists/) puede recuperarla con **Regenerar**, o eliminarla.

## En la Activity

La [Activity](/docs/activity/) es donde ordenas una lista de listas sin escribir: arrastras sus líneas a su lugar. La abres allí para cambiarla; para leerla basta con el mensaje del canal.

### Cómo entrar

- **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, bajo la lista de listas — la Activity se abre directamente en ella, en el editor si está libre.
- **El inicio del canal** — las listas de listas tienen su propia parte, **Listas de listas**, encima de las listas de tareas, por título, con su icono y las tareas hechas de todas sus listas. Toca una para verla, con **Editar** debajo para empezar a organizarla. Una que se está editando en el canal se ve, pero no se abre.
- **Entrar a la Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, bajo una lista de listas que alguien está ordenando — entras y la ves bloqueada hasta que termine.

La Activity pertenece al canal desde el que se abre, y su inicio solo muestra las listas de ese canal: una lista de listas es la forma de ver las listas de todo el servidor desde un solo canal. Consulta [Límites conocidos](/docs/known-limits/#the-activity).

### Una persona cada vez

Quien abre una lista de listas libre desde **Activity** bajo su mensaje, o pulsa **Editar**, se la queda, y la página pasa a ser el editor. Los demás ven sus líneas en solo lectura, siempre al día, con *Marco la está editando* debajo.

Mientras tanto, el mensaje del canal mantiene sus líneas y enlaces, con solo **Entrar a la Activity** debajo, y su última línea dice *En edición en la Activity: Marco*.

Cuando la lista de listas vuelve a estar libre, **Editar** se enciende para todos los que la miran: el primero que lo presiona se la queda. El turno termina con **Guardar** o **Cancelar**, tras 30 segundos sin tocar nada (a los 20 llega un aviso), o cuando la conexión se cae y no vuelve en 30 segundos. Quien termina se queda en la lista de listas, e **Inicio** <img class="inline-ic" src="/icons/home.png" alt="" /> vuelve al inicio.

Este bloqueo no tiene **Desbloquear**: termina solo.

### Ordenarla

- **El título** es el campo de arriba, de hasta 90 caracteres.
- **Arrastra** una línea por su asa, a la izquierda, con el mouse o con el dedo. Con el teclado, pon el foco en el asa y usa ↑ y ↓. Una línea muestra dónde cae, con sangría cuando la lista entra en un grupo. Un grupo se lleva sus listas consigo. Una lista que sueltas bajo el nombre de un grupo entra en el grupo; al final de un grupo, muévela a la izquierda para sacarla.
- **Agrega** una lista desde **Listas sin usar**: al lado de las líneas en una ventana ancha, o en el celular en una hoja que abre el botón con una hoja y un más, abajo junto a **Cancelar**. Busca por título o canal y arrastra la lista a su lugar, o presiona **+** para ponerla al final.
- El botón con una **carpeta y un más**, a su lado, agrega un grupo y abre su nombre. Los dos siguen a la vista abajo con **Cancelar** y **Guardar** mientras las líneas se desplazan.
- **×** quita una línea. Una lista vuelve a las sin usar; un grupo deja sus listas fuera de los grupos.

Aquí una línea nunca se parte en dos: en una pantalla angosta, un título largo termina en «…», y la ↗ que lo sigue sigue a la vista. Como en el canal, la ↗ te lleva al mensaje de la lista, también en otro canal: Discord pregunta antes de salir de la Activity.

**Guardar** sigue apagado mientras nada cambie o alguna regla no se cumpla. Las reglas son las de [Cuando no se guarda](#when-it-doesnt-save), y un grupo sin listas dice por qué en su línea. Al guardar, TTM redibuja el mensaje del canal.

### Crear una desde el inicio

**Nueva lista**, en el inicio del canal, pide primero el **Tipo de lista**: **Lista de tareas** o **Lista de listas**. Para una lista de listas tienes el título y el mismo editor, vacío, con las listas del servidor debajo. Presiona **Crear**: la lista de listas nace libre en el canal de la Activity, y la página pasa a ella.

### Allí se actualiza sola

Mientras la Activity está abierta, las líneas siguen a sus listas: iconos y títulos cambian cuando las listas se marcan o se renombran, en el editor, en solo lectura y en el inicio. El orden que elegiste nunca cambia. Una lista eliminada mientras tanto sale de las líneas, y la franja de arriba la nombra.

## En /config lists

Las listas de listas van primero en `/config lists`, por título, con **📋 lista de listas** junto a su canal. **Regenerar** vuelve a publicar el mensaje al final de su canal, dibujado desde TTM, y quita el antiguo si todavía existe. **Eliminar** funciona como en una lista de tareas, sola o con otras. Una lista de listas no se puede sellar, así que su botón se salta **Sellar**.

## Si la base de datos no está disponible

TTM se niega a crear, editar o actualizar una lista de listas y dice por qué: la lista de listas y el progreso de sus listas están en la base de datos. Vuelve a intentarlo en unos minutos. El mensaje se queda en el canal como estaba.

En la Activity, una lista de listas no se abre ni se puede crear. Un editor ya abierto se queda como está, sin actualizaciones, y no puede guardar hasta que vuelva la base de datos.

## Premium

TTM está **totalmente desbloqueado durante la beta**, así que esto todavía no se aplica. Después de la beta, en el plan Free, no puedes crear ni editar una lista de listas, ni abrirla en la Activity. Las que tienes se quedan: puedes seguir viéndolas, seguir sus enlaces, actualizarlas y eliminarlas.

Una lista de listas no ocupa ningún lugar de tu plan, y mostrar una lista no cuenta como trabajar en ella: consulta [Cómo funcionan los tres lugares](/docs/premium/#how-the-three-places-work).

## A dónde ir después

- [`/config lists`](/docs/config-lists/) — recuperar una lista de listas cuyo mensaje se eliminó.
- [Límites conocidos](/docs/known-limits/#lists-of-lists) — 40 listas, y títulos acortados para que quepan.
