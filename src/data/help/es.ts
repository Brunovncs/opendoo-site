import type { HelpTexts } from "./index";

export const es: HelpTexts<"es"> = {
  "ai-that-controls-your-pc": {
    title: "IA que controla la PC: qué puede hacer en Windows",
    metaTitle: "IA que controla la PC en Windows 11: cómo funciona",
    description: "Cómo usar la IA que ya tienes para cuidar Windows 10 y 11: qué puede hacer, qué necesita tu permiso y cuánto cuesta.",
    answer:
      "Existe: OpenDoo es una app gratuita y de código abierto para Windows 10 y 11 que usa la IA que ya tienes (ChatGPT, Gemini, Claude y otras) para ejecutar acciones listas en tu PC. Cada acción dice qué herramientas puede usar la IA, y nada cambia en la computadora sin que lo confirmes.",
    steps: [
      "Descarga OpenDoo desde el sitio e instálalo. Windows te pide permiso de administrador, porque la app se instala para todos los usuarios de la PC.",
      "La primera vez que la abres, elige la IA: la que ya usas (ChatGPT, Gemini, Claude, GitHub Copilot, Cursor u OpenCode), una IA local que funciona en tu PC (LM Studio u Ollama), OpenRouter o una clave de API.",
      "Si quieres ver algo antes de conectar una IA, haz clic en Ver mi PC ahora: OpenDoo te muestra la memoria, los discos, los programas que se abren con Windows y los apagados inesperados, sin IA.",
      "En Inicio, escribe lo que está pasando o abre la Tienda, elige una acción, haz clic en Agregar y después en Empezar.",
      "Cuando la IA quiere cambiar algo, aparece una tarjeta o un plan con lo que va a pasar. El cambio solo ocurre cuando haces clic en Permitir o cuando marcas y confirmas los elementos del plan.",
    ],
    sections: [
      {
        heading: "Cuánto cuesta",
        body: [
          "OpenDoo es gratuito y tiene licencia MIT: el código está abierto en GitHub. No te cobra nada y no se pone en medio entre tú y la IA.",
          "La IA es tuya. Si ya pagas ChatGPT, Claude u otra, se usa con tu cuenta. Gemini tiene un plan gratis con una cuenta de Google. Una IA local, como LM Studio u Ollama, es gratuita y funciona en tu PC, pero necesita una computadora con mucha memoria para responder bien.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede hacer",
        body: [
          "La IA no recibe acceso libre a la computadora. No toma el control del mouse ni del teclado: trabaja solo con las herramientas que cada acción indica, como leer el historial de errores de Windows, medir carpetas o analizar un enlace.",
          "Leer puede pasar solo. Cambiar, no: antes de cualquier cambio aparece una tarjeta o un plan con lo que va a pasar, y eres tú quien lo confirma. Los archivos personales que se quitan van a la Papelera de reciclaje, de donde se pueden restaurar, y los cambios en Windows se pueden revertir con la acción Deshacer un cambio.",
          "Algunas acciones usan herramientas hechas fuera del equipo de OpenDoo, que OpenDoo todavía no revisó. La página de la acción te avisa cuáles son, y la primera vez la app te pregunta si quieres usarlas.",
        ],
      },
      {
        heading: "Lo que sale de tu computadora",
        body: [
          "Lo que la IA lee para responder va al servicio de IA que elegiste, igual que cuando conversas con ella en el navegador. Con una IA local, eso se queda en la PC.",
          "Las claves de API se guardan en el Administrador de credenciales de Windows. Una vez al día, la app envía una señal de uso anónimo (versión, idioma, Windows y cuántas acciones se ejecutaron o fallaron), sin lo que pediste, las respuestas ni tus archivos. Puedes desactivarla en Configuración, con la opción Enviar uso anónimo.",
        ],
      },
      {
        heading: "Cuándo no es la herramienta adecuada",
        body: [
          "OpenDoo es solo para Windows 10 y 11. No repara piezas dañadas: si el problema es físico, como un SSD que está fallando o un sobrecalentamiento, te ayuda a identificarlo, pero la reparación le corresponde a un técnico.",
        ],
      },
    ],
  },

  "slow-pc": {
    title: "PC lenta: qué hacer para que vaya más rápido",
    metaTitle: "¿PC lenta? Qué hacer para que vaya más rápido",
    description: "Descubre qué hace lento a Windows (programas que se abren solos, disco lleno, poca memoria) y qué resolver primero, con o sin IA.",
    answer:
      "Casi siempre la PC se pone lenta por tres motivos: demasiados programas que se abren con Windows, un disco casi lleno o poca memoria para lo que usas. Empieza por el Administrador de tareas (Ctrl + Mayús + Esc) para ver qué pesa, desactiva lo que se abre solo y libera espacio antes de pensar en formatear.",
    steps: [
      "En OpenDoo, abre la acción Analizar mi PC. Solo mira: lee el procesador, la memoria, los discos, los programas que se abren con Windows y el historial de bloqueos, y te dice las tres cosas más importantes, sin términos técnicos.",
      "Para resolverlo, usa la acción ¿Por qué mi PC está lenta?. La IA señala lo que más pesa, en orden, y arma un plan.",
      "En el plan, marca lo que quieres cambiar. Ves la vista previa antes, y solo se aplica lo que marcaste cuando haces clic en Aplicar.",
      "Si algo empeora, la acción Deshacer un cambio revierte lo que se modificó.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        body: [
          "Abre el Administrador de tareas con Ctrl + Mayús + Esc. En la pestaña Procesos, haz clic en la columna Memoria o CPU para ver qué consume más en este momento.",
          "En la pestaña Aplicaciones de arranque (en Windows 10, Inicio), haz clic derecho en lo que no necesitas apenas enciendes la PC y elige Deshabilitar. Un programa deshabilitado ahí sigue instalado y se abre con normalidad cuando lo necesites.",
        ],
        list: [
          "Libera espacio: con el disco casi lleno, Windows se vuelve lento. Míralo en Configuración > Sistema > Almacenamiento.",
          "Reinicia de verdad de vez en cuando: apagar con el inicio rápido activado no limpia todo.",
          "Instala las actualizaciones de Windows y reinicia cuando te lo pida.",
          "Haz un examen completo con Seguridad de Windows si la lentitud apareció de la nada.",
        ],
      },
      {
        heading: "Cuando la lentitud es del hardware",
        body: [
          "Si la computadora tiene un disco duro mecánico (no SSD) o 4 GB de memoria, los ajustes ayudan poco. Cambiar el disco duro por un SSD o agregar memoria suele hacer más diferencia que cualquier limpieza, y es trabajo para un técnico si no tienes experiencia.",
          "Si el ventilador suena fuerte todo el tiempo y la PC se calienta, puede ser polvo o pasta térmica vieja: también es un caso para un técnico.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede tocar",
        body: [
          "En la acción Analizar mi PC, la IA no cambia ninguna configuración y no borra archivos. En la acción ¿Por qué mi PC está lenta?, puede desactivar programas que se abren con Windows y otras configuraciones pesadas, pero solo lo que marques y confirmes, con vista previa. Esta acción usa agenticdisk, una herramienta hecha fuera del equipo de OpenDoo que OpenDoo todavía no revisó; la primera vez, la app te pregunta si quieres usarla.",
        ],
      },
    ],
  },

  "clean-pc": {
    title: "Cómo limpiar la PC sin formatear y liberar espacio",
    metaTitle: "Cómo limpiar la PC sin formatear: archivos inútiles",
    description: "Limpia archivos temporales, cachés e instaladores olvidados en Windows 10 y 11 sin formatear, viendo qué se borra antes, con o sin IA.",
    answer:
      "Puedes liberar bastante espacio sin formatear: borra los archivos temporales y los cachés de Windows y quita los archivos grandes y los instaladores olvidados en tus carpetas. El propio Windows hace la primera parte en Configuración > Sistema > Almacenamiento > Archivos temporales.",
    steps: [
      "En OpenDoo, abre la acción Limpieza segura del disco. La IA encuentra cachés, archivos temporales y carpetas que los programas de programación vuelven a crear solos, con el tamaño de cada elemento.",
      "Marca lo que se puede ir y haz clic en Liberar. Antes ves la vista previa de todo.",
      "Después, abre la acción Liberar espacio en mis carpetas. Mide Descargas, Documentos, Imágenes, Videos, Música y el Escritorio, y te muestra los archivos más grandes y los instaladores viejos.",
      "Marca lo que ya no quieres y haz clic en Enviar a la Papelera. Si te arrepientes, lo restauras desde la Papelera de reciclaje.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        list: [
          "Configuración > Sistema > Almacenamiento > Archivos temporales: marca lo que quieres borrar y haz clic en Quitar archivos.",
          "Activa el Sensor de almacenamiento en esa misma pantalla, para que Windows limpie los temporales solo de vez en cuando.",
          "Abre el Liberador de espacio en disco (escribe liberador de espacio en el menú Inicio) y haz clic en Limpiar archivos del sistema para incluir restos de actualizaciones.",
          "En la carpeta Descargas, ordena por tamaño y borra los instaladores (.exe y .msi) de programas que ya tienes instalados.",
          "Vacía la Papelera de reciclaje solo cuando estés seguro: después de eso, los archivos no vuelven.",
        ],
        body: [],
      },
      {
        heading: "Qué es seguro borrar",
        body: [
          "Los cachés y los temporales son seguros: Windows y los programas los vuelven a crear cuando los necesitan. En la Limpieza segura del disco se borran para siempre, sin pasar por la Papelera de reciclaje. En cambio, los archivos de tus carpetas van a la Papelera en la acción Liberar espacio en mis carpetas, de donde se pueden restaurar.",
          "No borres a mano carpetas de Windows, como System32 o WinSxS, ni archivos de programas instalados: eso puede impedir que Windows arranque.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede tocar",
        body: [
          "En la limpieza, la IA no toca tus documentos, fotos, música ni videos, y no vacía la Papelera de reciclaje ni limpia Descargas sin que tú lo elijas. Esta acción usa agenticdisk, una herramienta hecha fuera del equipo de OpenDoo que OpenDoo todavía no revisó; la primera vez, la app te pregunta si quieres usarla.",
          "En Liberar espacio en mis carpetas, ve el tamaño y la fecha de los archivos, pero no abre su contenido, y no borra nada para siempre.",
        ],
      },
      {
        heading: "Cuando limpiar no alcanza",
        body: [
          "Si el disco se vuelve a llenar en pocos días, algún programa está guardando demasiado. Y si el disco es pequeño (128 GB o menos), un SSD más grande o un disco externo para fotos y videos resuelve más que cualquier limpieza.",
        ],
      },
    ],
  },

  "duplicate-files": {
    title: "Cómo encontrar y borrar archivos duplicados en la PC",
    metaTitle: "Archivos duplicados en la PC: cómo encontrarlos",
    description: "Encuentra copias repetidas de fotos, videos y documentos en Windows comparando el contenido, no solo el nombre, y envía a la Papelera solo lo que elijas.",
    answer:
      "Windows no tiene un buscador de duplicados propio. La forma confiable es comparar el contenido de los archivos, no el nombre, porque las copias suelen tener nombres distintos, como foto (1).jpg. La acción Encontrar archivos duplicados de OpenDoo hace esa comparación en tus carpetas y envía a la Papelera de reciclaje solo lo que marques.",
    steps: [
      "En OpenDoo, abre la acción Encontrar archivos duplicados.",
      "La IA compara los archivos de Descargas, Escritorio, Documentos, Imágenes, Videos y Música, incluso si esas carpetas están en OneDrive.",
      "En cada grupo de copias, OpenDoo ya sugiere cuál se queda: la más antigua que no está en Descargas ni en el Escritorio.",
      "Revisa las copias marcadas y haz clic en Enviar a la Papelera. Para otra carpeta, como un disco externo, pídelo en la conversación indicando la ruta completa, por ejemplo D:\\Fotos.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        body: [
          "En el Explorador de archivos, abre la carpeta, cambia la vista a Detalles y ordena por Tamaño. Los archivos con el mismo tamaño y nombres parecidos, como informe.pdf e informe (1).pdf, son posibles copias.",
          "Antes de borrar, abre los dos y comprueba que son iguales. Este método sirve para pocas carpetas, pero no encuentra copias con nombres distintos ni compara miles de fotos.",
        ],
      },
      {
        heading: "De dónde salen tantas copias",
        body: [
          "Las copias aparecen cuando la misma foto llega por WhatsApp y por la copia de seguridad del celular, cuando un archivo se descarga dos veces (Windows lo guarda como archivo (1)) o cuando una carpeta se copia a otro lugar y la original se queda. Las fotos y los videos son lo que más espacio ocupa, así que conviene empezar por ellos.",
        ],
      },
      {
        heading: "Precauciones antes de borrar",
        list: [
          "Las fotos editadas no son duplicados: un recorte o un filtro cambia el archivo, y la comparación por contenido no junta las dos.",
          "Los archivos que están solo en la nube de OneDrive no se descargan para compararlos. OpenDoo te avisa cuando eso pasa.",
          "Vacía la Papelera de reciclaje solo después de comprobar que no se fue nada importante.",
        ],
        body: [],
      },
      {
        heading: "Lo que la IA puede y no puede tocar",
        body: [
          "La IA compara los archivos de tus carpetas personales y mueve a la Papelera de reciclaje las copias que apruebes. Nunca vacía la Papelera ni borra archivos para siempre. La herramienta que hace la comparación es del propio OpenDoo.",
        ],
      },
    ],
  },

  "organize-files-with-ai": {
    title: "IA que organiza archivos en la PC: cómo ordenar carpetas",
    metaTitle: "IA que organiza archivos en la PC: ordenar carpetas",
    description: "Organiza Documentos y Descargas en Windows con IA: separa cuentas, contratos y comprobantes, o instaladores y multimedia, viendo todo antes de mover.",
    answer:
      "Una IA puede leer lo que está suelto en tus carpetas y proponer una organización, pero decides tú. En OpenDoo, la acción Organizar mis documentos separa cuentas, contratos, comprobantes y documentos personales, y la acción Organizar mis Descargas separa los archivos por tipo. No se borra nada, y solo se mueve después de que confirmas.",
    steps: [
      "En OpenDoo, abre la acción Organizar mis documentos. La IA lee los documentos sueltos en la carpeta Documentos, entiende qué es cada uno y te muestra la organización propuesta, con cuántos archivos van a cada grupo.",
      "Si estás de acuerdo, confirma. La IA crea las carpetas y mueve los archivos dentro de Documentos.",
      "Para la carpeta Descargas, abre la acción Organizar mis Descargas. Agrupa los archivos sueltos por tipo: documentos, imágenes, videos, música, comprimidos e instaladores.",
      "Marca los tipos que quieres guardar y haz clic en Guardar en sus carpetas. Los instaladores vienen sin marcar. Si no te gusta el resultado, usa Deshacer.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        body: [
          "Crea pocas carpetas con nombres claros, como Cuentas, Contratos, Comprobantes y Personal. Demasiadas carpetas se convierten en otro desorden.",
          "En el Explorador de archivos, haz clic derecho en un espacio vacío y elige Agrupar por > Tipo: los archivos parecidos quedan juntos y puedes seleccionarlos y arrastrarlos de una vez. En Descargas, hazlo una vez al mes.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede tocar",
        body: [
          "En Organizar mis documentos, la IA lee los documentos de la carpeta Documentos y crea carpetas y mueve archivos ahí dentro, solo con tu confirmación. No toca carpetas fuera de Documentos y no borra archivos.",
          "En Organizar mis Descargas, ve los archivos sueltos y guarda en carpetas dentro de Descargas los tipos que marques. No borra ni sobrescribe archivos.",
          "Las herramientas de estas dos acciones son de OpenDoo y del proyecto oficial de Model Context Protocol.",
        ],
      },
      {
        heading: "Lo que debes saber antes",
        body: [
          "Para entender un documento, la IA lee su texto. Ese texto va al servicio de IA que conectaste, como pasaría si pegaras el documento en una conversación. Si la carpeta tiene documentos sensibles, usa una IA local, que funciona en la PC, u organiza esa parte a mano.",
          "La IA no organiza fotos por rostro o lugar y no les cambia el nombre a los archivos. Para las copias repetidas, usa la acción Encontrar archivos duplicados antes de organizar.",
        ],
      },
    ],
  },

  "remove-bloatware": {
    title: "Cómo quitar el bloatware de Windows 11 de forma segura",
    metaTitle: "Cómo quitar el bloatware de Windows 11 sin riesgos",
    description: "Quita pruebas gratis, juegos y anuncios que vinieron con la PC en Windows 10 y 11, sabiendo qué es cada elemento antes de eliminarlo.",
    answer:
      "El bloatware son los programas que vienen instalados sin que los pidas: pruebas de antivirus, juegos, apps del fabricante y anuncios en el menú Inicio. Puedes quitar la mayoría en Configuración > Aplicaciones > Aplicaciones instaladas y desactivar los anuncios en Personalización. La clave es saber qué hace cada elemento antes de quitarlo.",
    steps: [
      "En OpenDoo, abre la acción Quitar los programas que vinieron con la PC.",
      "La IA lista lo que vino de fábrica, las apps que Windows instala solo y los anuncios del menú Inicio y de la pantalla de bloqueo, y te dice qué es cada elemento.",
      "Marca solo lo que quieres quitar. Ves la vista previa antes de cualquier cambio.",
      "Haz clic en Aplicar. Si algún elemento necesita permisos de administrador, aparece el botón Ejecutar como administrador, y Windows te pide que lo confirmes.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        list: [
          "Configuración > Aplicaciones > Aplicaciones instaladas: haz clic en los tres puntos junto al programa y luego en Desinstalar.",
          "Configuración > Personalización > Inicio: desactiva las recomendaciones y las sugerencias de apps.",
          "Configuración > Personalización > Pantalla de bloqueo: desactiva los datos curiosos y los consejos.",
          "Configuración > Privacidad y seguridad > General: desactiva la opción que usa tu id. de publicidad para mostrarte anuncios personalizados.",
          "Antes de quitar muchas cosas, crea un punto de restauración: escribe crear un punto de restauración en el menú Inicio y haz clic en Crear.",
        ],
        body: ["Si no sabes qué hace un programa, busca su nombre antes de desinstalarlo."],
      },
      {
        heading: "Lo que no conviene quitar",
        body: [
          "Los drivers y utilidades del fabricante que usas, como los del touchpad, del audio o de las teclas de función de las laptops, pueden parecer inútiles y hacer falta después. Lo mismo vale para Microsoft Visual C++ y .NET: muchos programas dependen de ellos.",
          "Si tienes dudas, déjalo: un programa que no se abre solo ocupa espacio, pero no hace más lenta la PC. Algunas actualizaciones grandes de Windows pueden volver a instalar apps que quitaste. Basta con quitarlas otra vez.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede tocar",
        body: [
          "La IA ve los programas instalados y las configuraciones de anuncios de Windows, y elimina solo lo que marques y confirmes. Esta acción usa agenticdisk, una herramienta hecha fuera del equipo de OpenDoo que OpenDoo todavía no revisó; la primera vez, la app te pregunta si quieres usarla.",
        ],
      },
    ],
  },

  "blue-screen": {
    title: "Pantalla azul en Windows 11: cómo encontrar la causa y resolverla",
    metaTitle: "Pantalla azul en Windows 11: cómo resolverla",
    description: "Descubre qué causa la pantalla azul y los bloqueos en Windows 10 y 11 con el historial de errores, qué probar primero y cuándo es una pieza dañada.",
    answer:
      "La pantalla azul es Windows deteniéndose para no dañar nada, y su código de error te dice por dónde empezar. Revisa el historial en el Monitor de confiabilidad, actualiza Windows y los drivers y deshaz lo que cambió poco antes de las caídas. Si siguen después de eso, puede ser una falla de la memoria, del disco o un sobrecalentamiento.",
    steps: [
      "En OpenDoo, abre la acción Pantallas azules y bloqueos.",
      "La IA lee el historial de pantallas azules con el código de cada error, los apagados inesperados, los errores de hardware que Windows registra y los servicios que fallan al encender.",
      "Te explica el patrón de las caídas (cuándo, cuántas veces, con qué código) y la causa más probable.",
      "Si hay algo que debas hacer, los pasos aparecen en pantalla, con la pregunta ¿Dejó de caerse? para seguir hasta resolverlo.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        list: [
          "Escribe confiabilidad en el menú Inicio y abre Ver historial de confiabilidad. Cada X roja es una falla; haz clic en ella para ver los detalles y el código.",
          "Anota el código de la pantalla azul, como MEMORY_MANAGEMENT o IRQL_NOT_LESS_OR_EQUAL, y búscalo junto con el modelo de tu PC.",
          "Instala las actualizaciones de Windows y descarga los drivers de video y del chipset desde el sitio del fabricante.",
          "Si las caídas empezaron después de instalar un driver o un programa, desinstálalo o vuelve a la versión anterior del driver en el Administrador de dispositivos.",
          "Ejecuta el Diagnóstico de memoria de Windows (escribe mdsched en el menú Inicio) para probar la memoria.",
        ],
        body: [],
      },
      {
        heading: "Cuándo es un caso para un técnico",
        body: [
          "Las caídas con códigos siempre distintos, los errores de hardware en el historial o la PC que se apaga sola cuando se calienta suelen ser una pieza: la memoria, el SSD, la fuente de alimentación o la refrigeración. En esos casos, llévala a un técnico y muéstrale el historial.",
          "No borres los archivos de volcado de memoria, que Windows guarda cuando se bloquea: ayudan al técnico a encontrar la causa.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede tocar",
        body: [
          "La IA lee el historial de errores de Windows y la lista de drivers. No toca los drivers por su cuenta. Esta acción usa agenticdisk, una herramienta hecha fuera del equipo de OpenDoo que OpenDoo todavía no revisó; la primera vez, la app te pregunta si quieres usarla. Para los programas que se cierran solos con error, usa la acción Analizar mi PC.",
        ],
      },
    ],
  },

  "can-my-pc-run-it": {
    title: "¿Mi PC puede con este juego? Cómo compararla con los requisitos",
    metaTitle: "¿Mi PC aguanta este juego? Compara los requisitos",
    description: "Mira el procesador, la memoria y la tarjeta de video de tu PC y compáralos con los requisitos mínimos y recomendados de un juego antes de comprarlo.",
    answer:
      "Para saber si tu PC puede con un juego, compara cuatro cosas con los requisitos oficiales: procesador, memoria, tarjeta de video y espacio libre, además de la versión de Windows. Encuentras las tuyas en el Administrador de tareas, pestaña Rendimiento, y las del juego en su página oficial o en la tienda, en Requisitos del sistema.",
    steps: [
      "En OpenDoo, abre la acción ¿Mi PC aguanta este juego o programa? y escribe el nombre del juego o programa.",
      "La IA lee el procesador, la memoria, el espacio libre, la versión de Windows y las tarjetas de video de esta computadora.",
      "Busca los requisitos mínimos y recomendados. Antes de abrir cada página, OpenDoo te muestra la dirección y te pide permiso.",
      "Recibes la comparación punto por punto y el veredicto: funciona bien, funciona con lo mínimo o no funciona, con lo que más limita y de qué página salieron los requisitos.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        list: [
          "Abre el Administrador de tareas (Ctrl + Mayús + Esc), pestaña Rendimiento: ahí están el procesador, la memoria y la GPU, que es la tarjeta de video.",
          "En Configuración > Sistema > Información, mira la versión de Windows.",
          "En el Explorador de archivos, en Este equipo, mira el espacio libre en el disco.",
          "Abre la página del juego en la tienda (Steam, Epic, Microsoft Store) y compara con los requisitos del sistema, mínimos y recomendados.",
        ],
        body: [
          "Si la PC tiene dos tarjetas de video, una integrada y una dedicada, compara con la dedicada, que es la que mueve los juegos.",
        ],
      },
      {
        heading: "Los límites de la comparación",
        body: [
          "Comparar procesadores y tarjetas de generaciones distintas es aproximado. La IA te dice cuando no está segura en lugar de adivinar, y no inventa cifras de rendimiento. Funcionar con lo mínimo suele significar gráficos en bajo y una resolución menor.",
          "Una laptop en modo de ahorro de batería rinde menos: juega con el cargador conectado.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede hacer",
        body: [
          "La IA ve el procesador, la memoria, los discos y la tarjeta de video, y busca los requisitos en internet. No instala ni descarga el juego o programa. La búsqueda usa DuckDuckGo Search, una herramienta de la comunidad que OpenDoo todavía no revisó; la primera vez, la app te pregunta si quieres usarla.",
        ],
      },
    ],
  },

  "slow-wifi": {
    title: "Wi-Fi lento en la PC: cómo encontrar la causa y resolverlo",
    metaTitle: "¿Wi-Fi lento en la PC? Cómo encontrar la causa",
    description: "Descubre si el Wi-Fi lento es por señal débil, banda equivocada, el router o tu compañía de internet, y qué probar primero en Windows 10 y 11.",
    answer:
      "El Wi-Fi lento tiene tres causas comunes: señal débil, la banda de 2.4 GHz saturada o una conexión de tu compañía de internet que entrega menos de lo contratado. Prueba cerca del router y, si puedes, con cable: si con cable también va lento, el problema es la compañía; si solo el Wi-Fi va lento, es la señal o el router.",
    steps: [
      "En OpenDoo, abre la acción Descubrir por qué el Wi-Fi está lento. Si lo sabes, indica cuántos megas contratas.",
      "La IA lee la señal del Wi-Fi, la banda (2.4, 5 o 6 GHz) y el canal, mide la respuesta y la velocidad, y las compara con lo que contratas.",
      "Recibes la causa más probable y qué probar primero, con los pasos en pantalla y la pregunta ¿Se resolvió?.",
      "Si internet se corta del todo o no abre nada, usa la acción Diagnosticar mi internet, que revisa el adaptador de red, el router, el DNS y la velocidad.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        list: [
          "Reinicia el router: desconéctalo de la corriente, espera 30 segundos y vuelve a conectarlo.",
          "Acércate al router y prueba de nuevo. Las paredes, los espejos y el microondas interfieren con la señal.",
          "Si tu red tiene un nombre con 5G o 5 GHz, conéctate a ella cuando estés cerca del router: es más rápida, pero llega menos lejos.",
          "Haz una prueba de velocidad con la PC conectada por cable y otra por Wi-Fi, y compáralas con el plan que figura en tu factura de internet.",
          "Fíjate si otro dispositivo está descargando algo pesado al mismo tiempo.",
        ],
        body: [],
      },
      {
        heading: "Cuándo es cosa de la compañía o de un técnico",
        body: [
          "Si con cable la velocidad queda muy por debajo de lo contratado a distintas horas, llama a tu compañía de internet con los resultados de las pruebas. Si el router es viejo y no tiene la banda de 5 GHz, cambiarlo suele resolver más que cualquier ajuste en la PC.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede tocar",
        body: [
          "La IA ve la señal, la banda y el canal del Wi-Fi y mide la respuesta y la velocidad de internet. No cambia la configuración de red ni la del router. Las herramientas de esta acción son del propio OpenDoo.",
          "Si no dices cuánto contratas, no lo adivina: te dice dónde encontrar ese número y compara solo con la velocidad de la conexión con el router.",
        ],
      },
    ],
  },

  "scam-message": {
    title: "Cómo saber si un mensaje es una estafa en WhatsApp o SMS",
    metaTitle: "¿Es una estafa? Cómo saberlo en WhatsApp o SMS",
    description: "Las señales de estafa en un mensaje de WhatsApp, SMS o correo, cómo comprobarlo sin hacer clic en el enlace y qué hacer si ya caíste.",
    answer:
      "Desconfía de cualquier mensaje con prisa, que te pida una transferencia inmediata o un código, o de alguien que dice que cambió de número. No hagas clic en el enlace y no respondas: confírmalo llamando a la persona o a la empresa a un número que ya tenías. Una estafa bien hecha parece real, así que la regla es comprobar por otro camino.",
    steps: [
      "En OpenDoo, abre la acción Revisar si un mensaje es una estafa y pega el mensaje completo.",
      "La IA busca las señales de estafa en el texto: urgencia, pedido de transferencia o de un código, remitente genérico, errores de escritura.",
      "Analiza cada enlace sin contactar al sitio: el nombre verdadero del sitio, letras cambiadas que imitan a un banco o a una tienda, acortadores y la antigüedad del dominio.",
      "Si el mensaje menciona una empresa, busca si esa estafa ya fue reportada. Al final, recibes el nivel de riesgo y qué hacer.",
    ],
    sections: [
      {
        heading: "Las señales más comunes",
        list: [
          "Prisa: tu cuenta será bloqueada hoy, última oportunidad, paga ahora.",
          "Pedido de una transferencia inmediata, de un código que te llegó por SMS o de una foto de tu documento.",
          "Cambié de número, guarda este: la estafa del falso familiar.",
          "Enlace con letras cambiadas o palabras de más, como banco-seguro-app.",
          "Oferta demasiado buena: trabajo fácil, un premio, un producto muy barato.",
        ],
        body: [],
      },
      {
        heading: "Cómo comprobarlo sin OpenDoo",
        body: [
          "Llama a la persona a su número de siempre o habla con la empresa por la app o el sitio oficial que tú mismo abres. Nunca compartas el código de seis dígitos de WhatsApp: con él, el estafador se queda con tu cuenta. En los ajustes de la cuenta de WhatsApp, activa la verificación en dos pasos.",
        ],
      },
      {
        heading: "Si ya caíste",
        body: [
          "Si hiciste una transferencia, llama a tu banco de inmediato y pregunta si se puede detener o revertir: cuanto antes, más posibilidades hay. Denúncialo a la policía. Si diste una contraseña o un código, cambia la contraseña y avisa a tus contactos.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede hacer",
        body: [
          "La IA lee el texto que pegas, analiza los enlaces sin tocar el sitio y busca si la estafa ya fue reportada. No visita los enlaces sin que aceptes: visitarlos le avisa al dueño del sitio, y en una estafa eso puede confirmar que el mensaje llegó a una persona real. Nunca dice que algo es 100% seguro.",
          "La búsqueda usa DuckDuckGo Search, una herramienta de la comunidad que OpenDoo todavía no revisó; la primera vez, la app te pregunta si quieres usarla. El texto que pegas va a la IA que conectaste.",
        ],
      },
    ],
  },

  "safe-link": {
    title: "Cómo saber si un enlace es seguro antes de hacer clic",
    metaTitle: "Cómo saber si un enlace es seguro antes de abrirlo",
    description: "Cómo leer una dirección para saber si el enlace es de confianza: el dominio verdadero, letras cambiadas, acortadores y sitios creados hace poco.",
    answer:
      "Mira el nombre del sitio que va justo antes de la primera / y comprueba que sea exactamente el de la empresa, sin letras cambiadas ni palabras de más. Los acortadores esconden el destino, y el candado solo indica que la conexión está cifrada, no que el sitio sea honesto. Si tienes dudas, escribe tú mismo la dirección de la empresa.",
    steps: [
      "En OpenDoo, abre la acción Revisar un enlace antes de hacer clic y pega el enlace.",
      "La IA analiza la dirección sin contactar al sitio.",
      "Te explica cuál es el sitio real detrás del enlace, si el nombre imita a otro, si es un acortador y si el dominio se creó hace poco.",
      "Recibes el veredicto: parece confiable, tiene señales de alerta o tiene pinta de estafa. Si quieres saber adónde lleva el enlace, solo visita el sitio después de que aceptes.",
    ],
    sections: [
      {
        heading: "Cómo comprobarlo sin OpenDoo",
        list: [
          "Encuentra el dominio: en https://www.mibanco.com.pago-seguro.net/login, el sitio real es pago-seguro.net, no el banco.",
          "Busca letras cambiadas: rn en lugar de m, 1 en lugar de l, 0 en lugar de o.",
          "Desconfía de palabras de más pegadas al nombre, como seguro, app, actualizar o soporte.",
          "Los acortadores (bit.ly y similares) esconden el destino: no los abras si no sabes quién te los mandó.",
          "Para los dominios de un país, la consulta del registro de ese país muestra la fecha de creación; para los demás, usa una consulta WHOIS. Un sitio de banco o tienda creado hace pocos días es señal de estafa.",
        ],
        body: [],
      },
      {
        heading: "Por qué no basta con abrirlo para ver",
        body: [
          "Abrir el enlace ya le avisa al dueño del sitio que alguien hizo clic. En una estafa, eso confirma que el número o el correo es de una persona real. Por eso la acción analiza la dirección sin visitarla y te explica el riesgo antes de visitarla.",
          "Ningún análisis garantiza que un sitio sea seguro. Un sitio honesto también puede ser hackeado. Para el banco y las compras, mejor usa la app oficial.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede hacer",
        body: [
          "La IA analiza la dirección sin tocar el sitio y solo visita el sitio si aceptas. Nunca llena ni envía nada en el sitio. La herramienta es del propio OpenDoo.",
        ],
      },
    ],
  },

  "password-leaked": {
    title: "Cómo saber si mi contraseña se filtró",
    metaTitle: "Cómo saber si mi contraseña se filtró (sin exponerla)",
    description: "Comprueba si una contraseña aparece en filtraciones conocidas sin enviarla a nadie, y qué cambiar primero si aparece.",
    answer:
      "Puedes comprobar si una contraseña aparece en filtraciones conocidas en la base de Have I Been Pwned sin enviarla: solo salen de la computadora los 5 primeros caracteres de un código calculado a partir de ella. Si la contraseña aparece, cámbiala en todos los lugares donde la usas.",
    steps: [
      "En OpenDoo, abre la acción Ver si mis contraseñas se filtraron.",
      "Escribe la contraseña en la caja protegida de OpenDoo. Nunca escribas la contraseña en la conversación.",
      "OpenDoo calcula un código a partir de la contraseña y consulta solo los 5 primeros caracteres de ese código. La contraseña no va a la IA ni a internet.",
      "Ves cuántas veces apareció en filtraciones, y la IA te explica qué cambiar primero.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        body: [
          "En el sitio haveibeenpwned.com, la página Passwords hace la misma consulta desde el navegador, también con solo el comienzo del código. En la página principal puedes ver si tu correo apareció en alguna filtración.",
          "El administrador de contraseñas de Google Chrome, de Microsoft Edge y de apps como Bitwarden también avisa cuando una contraseña guardada aparece en filtraciones.",
        ],
      },
      {
        heading: "Cómo se puede comprobar sin enviar la contraseña",
        body: [
          "La computadora convierte la contraseña en un código de 40 caracteres, y a partir del código no se puede volver a la contraseña. Solo los 5 primeros caracteres van a la base, que devuelve todos los códigos filtrados que empiezan igual, cientos de ellos. La comparación final ocurre en tu PC, así que la base nunca sabe qué contraseña comprobaste.",
        ],
      },
      {
        heading: "Si la contraseña apareció",
        list: [
          "Cambia primero la de tu correo principal: quien entra en él puede cambiar las demás.",
          "Después, las del banco y las tiendas, y todas las cuentas donde repetiste esa contraseña.",
          "Usa una contraseña distinta en cada lugar, guardada en un administrador de contraseñas.",
          "Activa la verificación en dos pasos donde se pueda.",
        ],
        body: [],
      },
      {
        heading: "Los límites",
        body: [
          "Que no aparezca no significa que la contraseña sea fuerte ni que nunca se haya filtrado: significa que no está en las filtraciones que conoce la base. La acción comprueba una contraseña, no tu correo. Y si alguien ya entró en una de tus cuentas, cambia la contraseña y cierra las demás sesiones en la configuración de esa cuenta.",
        ],
      },
      {
        heading: "Lo que la IA puede y no puede hacer",
        body: [
          "La IA no ve tu contraseña: solo recibe cuántas veces apareció. La consulta usa los 5 primeros caracteres de un código de la contraseña, y la contraseña no sale de la computadora.",
        ],
      },
    ],
  },

  "summarize-youtube-video": {
    title: "Cómo resumir un video de YouTube con IA, gratis",
    metaTitle: "Resumir un video de YouTube con IA: cómo hacerlo gratis",
    description: "Resume un video de YouTube en texto a partir de sus subtítulos, con los puntos principales en orden, usando la IA que ya tienes o una IA gratuita.",
    answer:
      "Una IA resume un video de YouTube leyendo sus subtítulos, incluso los automáticos. Puedes abrir la transcripción en el propio YouTube y pegarla en una IA, o usar la acción Resumir un video de YouTube de OpenDoo, que trae los subtítulos y te da los puntos principales en orden. Es gratis si usas una IA gratuita.",
    steps: [
      "En OpenDoo, abre la acción Resumir un video de YouTube y pega el enlace del video.",
      "OpenDoo te muestra la dirección y te pide permiso antes de traer los subtítulos.",
      "La IA lo resume en hasta 6 puntos principales, en el orden en que aparecen, y te dice para quién vale la pena el video.",
      "En los videos largos, te avisa hasta dónde llega el resumen.",
    ],
    sections: [
      {
        heading: "Cómo hacerlo sin OpenDoo",
        body: [
          "En YouTube desde la computadora, abre la descripción del video, haz clic en más y después en Mostrar transcripción. Copia el texto, pégalo en una IA y pide un resumen en puntos. En los videos largos, pégalo por partes.",
        ],
      },
      {
        heading: "Cuándo vale la pena",
        body: [
          "El resumen funciona mejor en videos donde lo que se dice es el contenido: clases, charlas, tutoriales, noticias y reseñas de productos. En un video de música, de videojuegos o en un vlog con poca conversación, el resumen dice poco, porque los subtítulos tienen poco que resumir.",
        ],
      },
      {
        heading: "Cuánto cuesta",
        body: [
          "OpenDoo es gratuito. El resumen lo hace la IA que conectes: con una IA local, como LM Studio u Ollama, o con el plan gratis de Gemini, no tiene costo. Con una suscripción, usa tu cuenta.",
        ],
      },
      {
        heading: "Los límites",
        list: [
          "Solo funciona en videos con subtítulos, aunque sean automáticos. Sin subtítulos, la IA te avisa y no inventa el contenido.",
          "El resumen sale de lo que se dice. Lo que solo aparece en la imagen, como un gráfico, queda fuera.",
          "En videos muy largos, lee una parte y te dice hasta dónde llega el resumen.",
          "Los subtítulos se obtienen por un camino interno de YouTube, que puede cambiar. Si cambia, la acción puede dejar de funcionar hasta una actualización de OpenDoo.",
        ],
        body: [],
      },
      {
        heading: "Lo que la IA puede y no puede hacer",
        body: [
          "La IA trae los subtítulos del video por internet y no envía nada más que la dirección del video. La herramienta que trae los subtítulos es del propio OpenDoo.",
        ],
      },
    ],
  },
};
