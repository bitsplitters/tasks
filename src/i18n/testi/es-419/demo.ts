// Los textos de la demo en español de América Latina: las claves de src/i18n/testi/en/demo.ts. `{n}` y `{nome}` son marcadores.
export const fonte = '076360bfccf0';

export const testi = {
  // Qué hacen los botones, en los tooltips: la primera fila del canal
  'tooltip.activity': 'Abre la lista en una ventana dentro de Discord para trabajar en ella juntos.',
  'tooltip.bulk': 'Edita el título y todas las tareas a la vez.',
  'tooltip.clean': 'Quita las tareas completadas.',
  'tooltip.reopen': 'Devuelve a pendiente todas las tareas completadas.',
  'tooltip.more': 'La última novedad y la guía de cada botón; luego clona, descarga, sella o elimina la lista.',
  // La segunda fila y el panel de la Activity
  'tooltip.nudge': 'Recuerda la tarea a su propietario: un mensaje en el canal lo menciona y la lista no cambia.',
  'tooltip.content': 'Edita o elimina una tarea.',
  'tooltip.owner': 'Asigna un propietario a una tarea: una persona, un rol o varias personas.',
  'tooltip.tag': 'Elige a quién se avisa cuando se completa la tarea.',
  'tooltip.reminder': 'Fija cuándo se le recuerda al propietario.',
  'tooltip.webhook': 'Avisa a tus otros sistemas cuando se marca o se reabre la tarea.',
  'tooltip.colori': 'El azul edita, el rojo elimina.',
  // La Activity
  'tooltip.guide': 'Qué hace cada botón.',
  'tooltip.exit': 'Sal de la Activity. Quien sale al final devuelve la lista al canal, con un resumen.',
  'tooltip.home': 'Mira las otras listas de este canal.',
  'tooltip.invite': 'Trae a alguien a la Activity: Discord abre su ventana para elegir a quién.',
  'tooltip.people.nome': 'Quién está aquí',
  'tooltip.people': 'Quién está trabajando en la lista ahora mismo.',
  'tooltip.settings': 'Tu tema y el tamaño del texto, solo para ti.',
  'tooltip.news': 'La última novedad de TTM. El cometa gira hasta que la leas.',

  // El cliente de Discord en este idioma
  'discord.annulla': 'Cancelar',
  'discord.invia': 'Enviar',
  'discord.chiudi': 'Cerrar',
  'discord.obbligatorio': 'Este campo es obligatorio.',
  'discord.almeno': 'Debe tener {n} o más caracteres.',
  'discord.togli': 'Quitar {nome}',
  'discord.nessuno': 'No se encontraron resultados',
  'discord.soloTu': 'Solo tú puedes ver esto',
  'discord.dismiss': 'Descartar mensaje',
  'discord.scrivi': 'Enviar mensaje a #{nome}',
  'discord.app': 'Aplicaciones',
  // From a message: il messaggio di Mia che diventa un task
  'messaggio.aggiungi': 'No se olviden de pedir pizza para la final',

  'avviso': 'Solo ilustrativo: esta demo no reproduce del todo cómo funciona TTM.',

  // La voce News del pannello More: il titolo e la prima frase di una news d'esempio, sul Trillo (2.8.0)
  'news.titolo': '2.8.0 — Un zumbido en un clic',
  'news.frase': '🤔 Una tarea esperaba a alguien, y para recordárselo tenías que escribir en el chat y señalar la lista…',
  'news.corpo': '> 🤔 **Una tarea esperaba a alguien, y para recordárselo tenías que escribir en el chat y señalar la lista.**\n\nAhora basta un clic.\n\n### 📳 Zumbido\nEn el canal, presiona **Zumbido** bajo una lista hasta que esté azul y elige una tarea con propietario. En la Activity, presiona **Zumbido** en el panel de una tarea con propietario. TTM menciona al propietario en el canal, con la tarea.\nUn zumbido cada 30 minutos para la misma persona en una lista, y la limpieza de notificaciones lo deja ahí hasta que la tarea esté hecha.\n👉 **Manda uno ahora:** dale un propietario a una tarea y presiona **Zumbido**.\n\n### ✏️ Contenido\n**En el canal** deja su lugar al **Zumbido**: desde que **Actualización en bloque** muestra nombres, fechas, enlaces y emojis de forma legible, cambiar una tarea a la vez desde el canal se había vuelto casi redundante. Preferimos darle su lugar al **Zumbido**, que creemos que llena un vacío: para cambiar o eliminar una tarea en el canal, usa **Actualización en bloque**.\n**En la Activity** se queda: el panel de la tarea tiene **Contenido** junto a **Zumbido**.\n\n### 🔗 Formas más cortas\nEn **Actualización en bloque**, los enlaces se leen `[texto](🔗1)` y los emojis del servidor `:nombre:`; vuelven completos al guardar.\n\n### 📰 Las novedades\n**Más** se abre con **Info**: la última novedad con su botón **News**, luego la **Guía**; después vienen las **Acciones**. La página de inicio de `/help` también muestra la novedad.\nCuando sale una novedad, **Más** bajo las listas se ilumina hasta que alguien la abre, y **News** sigue animado hasta que la lees. En la Activity la novedad tiene su propio botón **News** arriba a la derecha, que se ilumina hasta que la lees.\n¿Prefieres **Más** quieto? Desactiva **Aviso de novedades** en `/config app`.\n\n-# ¿**Más** o **News** se iluminó para traerte aquí? Es la señal nueva: esta es la primera novedad que la usa.',
  // L'Activity, il Trillo partito dal pannello del task
  'nudgeSent': 'Zumbido enviado',

  // La lista de la demo y de los videos, con los nombres del servidor
  'lista.titolo': 'Alineación y scrims — semana 12',
  'lista.task.1': 'Confirmar la alineación de cinco para los scrims del sábado',
  'lista.task.2': 'Cerrar los scrims contra Nova Collective',
  'lista.task.2.1': 'Recortar las tres peleas para la revisión',
  'lista.task.3': 'Revisión del VOD: rotaciones, partida 3',
  'lista.task.4': 'Publicar el gráfico del día de partido',
  'lista.webhook.risultati': 'Resultados de scrims',
  'lista.webhook.staff': 'Alertas del staff',
  'lista.ruolo': 'Entrenadores',
};
