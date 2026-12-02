export type WhatsNewChangeType = "new" | "improved" | "fixed";

export type WhatsNewChange = {
  type: WhatsNewChangeType;
  /** Short bolded lead-in, e.g. "Discord Rich Presence". */
  title: string;
  /** One or two sentences of detail rendered after the title. */
  text: string;
};

export type WhatsNewEntry = {
  /** Semver string, e.g. "0.2.0", matched against the running app version. */
  version: string;
  /** Display date, pre-formatted so there's no locale work at runtime. */
  date: string;
  /**
   * One-line summary shown as the entry's title on the timeline, both
   * collapsed and expanded. No trailing period.
   */
  summary: string;
  /**
   * Bundled hero image served from `/public`, e.g.
   * "/whats-new/0.2.0.jpg". Entries without one render no preview box
   * at all.
   */
  image?: string;
  /**
   * Which edge of the image survives the object-cover crop. Defaults
   * to center; use "top" when the subject sits at the top of the shot.
   */
  imageAlign?: "top";
  /**
   * Typed change list, rendered in order as one flat list. The type
   * only picks the bullet colour: `new` and `improved` get the accent
   * dot, `fixed` a muted one.
   */
  changes: WhatsNewChange[];
  /**
   * Prose message rendered as a soft note panel below the changes. Use
   * for a personal note from the developer rather than a change list.
   */
  note?: string;
  /**
   * Short call-to-action rendered as a yellow alert panel at the
   * bottom. Use for a must-read instruction, e.g. signing in again
   * after an update.
   */
  alert?: string;
};

/**
 * Curated release notes for the What's New dialog, newest first. The
 * dialog renders the whole list as a timeline with the relevant entry
 * expanded. Add an entry here for every user-facing release; keep the
 * copy free of em/en dashes.
 */
export const WHATS_NEW: WhatsNewEntry[] = [
  {
    version: "0.5.1",
    date: "11 de septiembre de 2026",
    summary: "Correcciones de inicio de sesión",
    changes: [
      {
        type: "fixed",
        title: "Sesión desconectada",
        text: "Se corrigió un error que hacía que la aplicación apareciera desconectada tras permanecer cerrada un tiempo.",
      },
      {
        type: "fixed",
        title: "Biblioteca vacía",
        text: "Se corrigió un error que hacía que la biblioteca y los favoritos aparecieran vacíos al restaurarse la sesión.",
      },
    ],
  },
  {
    version: "0.5.0",
    date: "6 de septiembre de 2026",
    summary: "Nueva interfaz, reproductor a pantalla completa y ajustes de reproducción",
    image: "/whats-new/0.5.0.jpg",
    changes: [
      {
        type: "new",
        title: "Nueva interfaz",
        text: "Se rediseñaron todas las pantallas con un mismo sistema visual, desde el reproductor y la barra lateral hasta los menús, diálogos, ajustes y el tema claro.",
      },
      {
        type: "new",
        title: "Reproductor a pantalla completa",
        text: "Una vista ampliada de lo que se está reproduciendo, con tres diseños para elegir.",
      },
      {
        type: "new",
        title: "Ajustes de reproducción",
        text: "Fundido entre canciones, normalización del volumen, ecualizador con preajustes, dispositivo de salida y mucho más.",
      },
      {
        type: "new",
        title: "Selecciona varias canciones a la vez",
        text: "Pulsa Mayús y haz clic en las filas de cualquier lista para guardarlas en una lista de reproducción, reproducirlas a continuación o añadirlas a la cola.",
      },
      {
        type: "improved",
        title: "Inicio renovado",
        text: "Actualiza el contenido, cambia el orden u oculta secciones y reproduce álbumes o listas directamente desde sus tarjetas.",
      },
      {
        type: "new",
        title: "Fuente de la interfaz",
        text: "Elige la fuente que utiliza toda la aplicación en Apariencia.",
      },
      {
        type: "new",
        title: "Botones «Me gusta» y «No me gusta»",
        text: "Sustituye el corazón por botones para indicar si te gusta o no una canción, como en YouTube Music.",
      },
      {
        type: "new",
        title: "Portada de «Me gusta»",
        text: "Elige una portada para la lista de canciones que te gustan.",
      },
      {
        type: "new",
        title: "Windows en ARM",
        text: "Se añadió una versión para arm64.",
      },
      {
        type: "fixed",
        title: "Discord",
        text: "La actividad ahora muestra el título de la canción en lugar del nombre de la aplicación.",
      },
    ],
  },
  {
    version: "0.4.7",
    date: "22 de agosto de 2026",
    summary: "Enlaces para abrir contenido en ARMORY",
    changes: [
      {
        type: "new",
        title: "Los enlaces compartidos abren la aplicación",
        text: "Al compartir una canción, álbum, lista o artista se copia un enlace que lo abre directamente en ARMORY o en YouTube Music si la aplicación no está instalada.",
      },
      {
        type: "fixed",
        title: "Se podía quedar bloqueado el acceso",
        text: "La ventana ahora completa el inicio de sesión de Google y se cierra automáticamente.",
      },
    ],
  },
  {
    version: "0.4.6",
    date: "20 de agosto de 2026",
    summary: "Correcciones de reproducción y biblioteca",
    changes: [
      {
        type: "fixed",
        title: "No se reproducían las canciones que no estaban en caché",
        text: "Corregido. Es una solución temporal, pero la reproducción debería volver a funcionar.",
      },
      {
        type: "fixed",
        title: "La biblioteca no mostraba todas las listas",
        text: "Había un límite de 25. Ahora deberías ver toda tu biblioteca.",
      },
      {
        type: "fixed",
        title: "Discord mostraba canciones en reproducción aunque estuvieran pausadas",
        text: "Al pausar se elimina el estado de reproducción y al reanudarlo vuelve a aparecer.",
      },
      {
        type: "fixed",
        title: "La barra de progreso no aparecía en el tema claro",
        text: "Corregido en ambos temas.",
      },
    ],
    note: "Gracias a TavoNiievez, victoria-rose y Kxsumi, que investigaron los problemas de reproducción y biblioteca antes de esta versión.",
  },
  {
    version: "0.4.5",
    date: "19 de agosto de 2026",
    summary: "Enlaces compartidos, menús de álbum y correcciones para macOS",
    changes: [
      {
        type: "new",
        title: "Compartir",
        text: "Ahora puedes copiar un enlace de YouTube Music a una canción desde su menú.",
      },
      {
        type: "new",
        title: "Menús de álbum",
        text: "Haz clic derecho en la portada de un álbum para reproducirlo, añadirlo a la cola, mezclarlo o iniciar una radio basada en él.",
      },
      {
        type: "fixed",
        title: "El corazón de «Me gusta» no se actualizaba",
        text: "Al marcar una canción como favorita desde el menú contextual poco después de iniciar la aplicación, el corazón podía quedar vacío aunque se hubiera guardado.",
      },
      {
        type: "improved",
        title: "macOS",
        text: "La reproducción ahora comienza en menos de un segundo, en lugar de tardar hasta medio minuto, y por fin funcionan las teclas multimedia de anterior y siguiente.",
      },
    ],
    note: "Todas las mejoras de esta versión llegaron mediante contribuciones de la comunidad. ¡Gracias a mihaimetal, wakamex y script8888!",
  },
  {
    version: "0.4.4",
    date: "15 de agosto de 2026",
    summary: "Corrección de un cierre inesperado al iniciar Windows",
    changes: [
      {
        type: "fixed",
        title: "Cierre inesperado al iniciar Windows",
        text: "En raras ocasiones, la aplicación no se iniciaba y se cerraba inmediatamente.",
      },
    ],
  },
  {
    version: "0.4.3",
    date: "2 de agosto de 2026",
    summary: "Controles multimedia en la barra de tareas y mejoras visuales",
    changes: [
      {
        type: "new",
        title: "Controles multimedia en la barra de tareas",
        text: "Pasa el cursor por el botón de la barra de tareas para mezclar, saltar, reproducir, repetir y marcar como favorita la canción actual sin abrir la ventana.",
      },
      {
        type: "new",
        title: "Haz clic derecho en la portada del reproductor",
        text: "Abre el mismo menú de las canciones de una lista, con una opción adicional para descargar la mejor portada disponible.",
      },
      {
        type: "improved",
        title: "Lyrics",
        text: "La letra ahora sigue el control de progreso al arrastrarlo y las líneas ya no se cortan en los bordes de la columna.",
      },
      {
        type: "improved",
        title: "Interfaz",
        text: "Los menús comparten el efecto de cristal esmerilado de los diálogos; las portadas, tarjetas y el campo de búsqueda de listas ahora tienen esquinas más suaves y contornos más limpios.",
      },
      {
        type: "fixed",
        title: "El contenido se desplazaba",
        text: "El contenido quedaba descentrado cuando una página tenía barra de desplazamiento y volvía a moverse cuando no la tenía.",
      },
    ],
  },
  {
    version: "0.4.2",
    date: "1 de agosto de 2026",
    summary: "Renovación de las letras y pequeñas correcciones",
    changes: [
      {
        type: "improved",
        title: "Letras",
        text: "Se renovó y mejoró el sistema para elegir letras y relacionarlas con canciones. También se añadió YouTube Music como fuente, por lo que ahora deberían encontrarse e identificarse correctamente más canciones.",
      },
      {
        type: "fixed",
        title: "La opción para añadir a una lista estaba desalineada",
        text: "Su icono en el menú contextual de las canciones estaba unos píxeles desviado respecto al resto de las opciones.",
      },
    ],
  },
  {
    version: "0.4.1",
    date: "30 de julio de 2026",
    summary: "Corrección del inicio de sesión tras reiniciar el equipo",
    changes: [
      {
        type: "fixed",
        title: "Cierre de sesión inesperado",
        text: "ARMORY podía mostrar un botón de inicio de sesión tras reiniciar, bloquear la pantalla o dejar el equipo inactivo, aunque la cuenta siguiera activa. Ahora no confunde un error de comprobación con un cierre de sesión y renueva correctamente la sesión tras suspender el equipo.",
      },
      {
        type: "fixed",
        title: "Aparecía un aviso de Premium con cada canción",
        text: "El mismo error hacía que ARMORY olvidara que tenías Premium y mostrara un aviso de suscripción con cada canción.",
      },
    ],
  },
  {
    version: "0.4.0",
    date: "23 de julio de 2026",
    summary: "ARMORY llega a Linux y macOS",
    image: "/whats-new/0.4.0.jpg",
    imageAlign: "top",
    changes: [
      {
        type: "new",
        title: "Compatibilidad con Linux y macOS",
        text: "ARMORY ya funciona en Linux y macOS en fase beta. Descarga la versión para tu plataforma desde la página de versiones.",
      },
      {
        type: "improved",
        title: "Páginas de artistas",
        text: "Rediseñadas desde cero: botón para suscribirse, desplazamiento y encabezados renovados en toda la aplicación, y listas completas de canciones, álbumes y lanzamientos en cada enlace «Ver más».",
      },
      {
        type: "improved",
        title: "Diseño ajustable",
        text: "Arrastra para cambiar el tamaño de la barra lateral y del panel del reproductor.",
      },
      {
        type: "fixed",
        title: "Sugerencias de listas",
        text: "Las canciones sugeridas ya no se mezclan con tus listas. Aparecen en una sección propia al final, con un botón para actualizar las sugerencias.",
      },
      {
        type: "fixed",
        title: "Reproducción aleatoria completa",
        text: "Al mezclar una lista ahora se incluyen todas sus canciones, no solo las que ya se habían cargado.",
      },
      {
        type: "fixed",
        title: "Quitar canciones de una lista",
        text: "Elimina canciones de tus propias listas directamente desde el menú de cada canción.",
      },
      {
        type: "fixed",
        title: "Avatar de Last.fm",
        text: "La foto de perfil de Last.fm ahora aparece en la pestaña Integraciones.",
      },
      {
        type: "fixed",
        title: "Barra lateral contraída",
        text: "Se corrigieron los clics que no llegaban al botón Biblioteca y la desalineación del botón de inicio de sesión.",
      },
    ],
    note: "Necesito ayuda con las versiones para macOS y Linux. Las preparé a partir de las contribuciones de [ameenalasady](https://github.com/NUber-dev/YTubic/pull/1) y [yuvrajangadsingh](https://github.com/NUber-dev/YTubic/pull/33), pero no puedo ejecutarlas ni probarlas, así que quizá no funcionen correctamente. He creado un servidor de Discord para hablar de futuras correcciones, sugerencias y mejoras: https://discord.gg/4gccUpZyYH",
  },
  {
    version: "0.3.2",
    date: "11 de julio de 2026",
    summary: "Conexión con Last.fm corregida",
    changes: [
      {
        type: "fixed",
        title: "Conexión con Last.fm",
        text: 'La conexión con Last.fm mostraba el error «Clave de API no válida» en las versiones 0.3.0 y 0.3.1 porque el proceso de publicación dañaba las credenciales de la API. Ve a Integraciones y conecta tu cuenta.',
      },
    ],
  },
  {
    version: "0.3.1",
    date: "11 de julio de 2026",
    summary: "Registro de reproducciones de Last.fm reactivado",
    changes: [
      {
        type: "fixed",
        title: "Credenciales de Last.fm",
        text: "La versión 0.3.0 se publicó con el registro de reproducciones de Last.fm desactivado porque faltaban las credenciales de la API. Esta versión lo vuelve a activar.",
      },
    ],
  },
  {
    version: "0.3.0",
    date: "11 de julio de 2026",
    summary: "Actividad de Discord y registro de reproducciones de Last.fm",
    image: "/whats-new/0.3.0.jpg",
    changes: [
      {
        type: "new",
        title: "Actividad de Discord",
        text: "Muestra en tu perfil de Discord lo que estás escuchando, con la portada del álbum y una barra de progreso. Actívala en la nueva pestaña Integraciones de Ajustes.",
      },
      {
        type: "new",
        title: "Registro de reproducciones de Last.fm",
        text: "Conecta tu cuenta de Last.fm para registrar las canciones que reproduces. Al marcar una canción como favorita en ARMORY, también se marca como favorita en Last.fm; al quitarla, se elimina de allí.",
      },
      {
        type: "improved",
        title: "Cola de reproducciones sin conexión",
        text: "Las reproducciones registradas sin conexión se ponen en cola y se envían automáticamente cuando vuelves a conectarte.",
      },
      {
        type: "fixed",
        title: "Inicio del minirreproductor",
        text: "El minirreproductor flotante ya no falla al abrirse después de la versión 0.2.2.",
      },
    ],
  },
  {
    version: "0.2.2",
    date: "10 de julio de 2026",
    summary: "Listas en la barra lateral y corrección de sesión",
    changes: [
      {
        type: "new",
        title: "Tus listas en la barra lateral",
        text: "La barra lateral ahora muestra todas las listas de tu biblioteca, no solo las fijadas. Fija una lista para mantenerla arriba u oculta las que nunca abres.",
      },
      {
        type: "improved",
        title: "Ajustes de almacenamiento",
        text: "La pestaña Almacenamiento ahora muestra el título de cada canción en caché y cuándo se realizará la próxima limpieza automática.",
      },
      {
        type: "fixed",
        title: "Caducidad de sesión",
        text: "Se corrigió el error que hacía desaparecer todas las canciones y listas de la biblioteca después de dos horas y mostraba la sesión como caducada.",
      },
      {
        type: "fixed",
        title: "Panel multimedia de Windows",
        text: 'El panel «En reproducción» ya no muestra «Aplicación desconocida» en lugar del nombre y el icono de ARMORY.',
      },
      {
        type: "fixed",
        title: "Fiabilidad de la reproducción",
        text: "Se corrigió un error que impedía cargar algunas canciones o hacía que no se cargaran al primer intento.",
      },
    ],
    alert:
      "Vuelve a iniciar sesión en tu cuenta después de actualizar para renovar la sesión.",
  },
  {
    version: "0.2.1",
    date: "8 de julio de 2026",
    summary: "Corrección de la desconexión de sesión",
    changes: [
      {
        type: "fixed",
        title: "Desconexión de sesión",
        text: "La versión 0.2.0 tenía un error que desconectaba la sesión en silencio después de unas horas: la biblioteca, las listas y el estado Premium desaparecían hasta volver a iniciar sesión. Esta versión corrige la causa. Gracias a quienes lo reportaron.",
      },
    ],
  },
  {
    version: "0.2.0",
    date: "7 de julio de 2026",
    summary: "Diálogo de ajustes y cambio de cuenta",
    image: "/whats-new/0.2.0.png",
    changes: [
      {
        type: "new",
        title: "Ajustes",
        text: "Un diálogo de ajustes completo con pestañas de General, Apariencia y Almacenamiento: inicio con el sistema, notificaciones de reproducción y una carpeta de caché que puedes cambiar.",
      },
      {
        type: "new",
        title: "Cuentas",
        text: "Cambia entre los canales de YouTube de una cuenta de Google; la biblioteca y los favoritos dependen del canal elegido. Inicia sesión desde la barra lateral cuando se cierre la sesión.",
      },
    ],
    note: "No quería limitar la reproducción, pero las condiciones del servicio de YouTube exigen que se muestren anuncios y ARMORY no puede hacerlo. Para mantener el proyecto sin incumplir esas condiciones, la reproducción y la caché requerían una suscripción activa a YouTube Music Premium. La navegación y la búsqueda seguían abiertas para todo el mundo, y ARMORY continuaba siendo gratuita y de código abierto. Gracias por comprenderlo.",
  },
  {
    version: "0.1.0",
    date: "5 de julio de 2026",
    summary: "Primera versión pública de ARMORY",
    image: "/whats-new/0.1.0.jpg",
    imageAlign: "top",
    changes: [
      {
        type: "new",
        title: "ARMORY para escritorio",
        text: "Escucha toda tu biblioteca de YouTube Music en una aplicación de escritorio: reproducción, búsqueda, listas y favoritos, con una interfaz oscura y rápida.",
      },
    ],
  },
];

/** The entry for a specific version, if one exists. */
export function whatsNewFor(version: string): WhatsNewEntry | undefined {
  return WHATS_NEW.find((e) => e.version === version);
}
