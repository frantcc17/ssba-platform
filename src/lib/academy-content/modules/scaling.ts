import { s } from "../../academy-subtopics/helpers";
import type { NewModule } from "./types";

export const scaling: NewModule = {
  slug: "scaling",
  title: "Escalabilidad e interoperabilidad",
  summary: "Rollups, disponibilidad de datos y puentes: cómo crecen las blockchains y dónde se rompen al conectarse.",
  duration: "4 h",
  sources:
    "A partir de la guía de rollups de Vitalik Buterin (2021), las especificaciones EIP-4844 y EIP-7594, el marco de riesgos de L2BEAT, el artículo de Lightning de Poon y Dryja (2016), la especificación IBC y la documentación de Chainlink CCIP.",
  overview: [
    "Una blockchain que todo el mundo puede verificar es, por diseño, lenta: si cada nodo tiene que procesar cada transacción, la red no puede ir más rápido que el más modesto de ellos. Escalar consiste en procesar más sin perder esa propiedad, y la respuesta dominante hoy son las capas 2: redes que ejecutan fuera de la cadena principal pero dejan en ella lo necesario para que cualquiera pueda comprobar el resultado.",
    "El crecimiento ha traído un problema nuevo: la fragmentación. Hay decenas de cadenas y rollups, cada uno con sus propios activos y usuarios, y moverse entre ellos exige puentes. Los puentes han sido el punto más vulnerable del sector: algunos de los mayores robos de la historia han sido contra ellos.",
    "Este módulo explica los dos tipos de rollup, por qué la disponibilidad de datos es la pieza crítica, cómo se clasifica el riesgo de una L2, cómo funcionan los puentes y la mensajería entre cadenas, y qué preguntas hacer antes de mover dinero de una red a otra.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "Las capas 2 han cambiado la economía de Ethereum. Una transacción que costaba varios dólares en la red principal cuesta céntimos en una L2, lo que abre casos de uso como los pagos pequeños o los juegos. A cambio, una parte del valor que antes capturaban los validadores de Ethereum lo capturan ahora los operadores de las L2, que cobran a sus usuarios y pagan a Ethereum por publicar sus datos. Cuánto valor debe quedarse cada capa es uno de los grandes debates económicos del ecosistema.",
    },
    {
      lens: "Legal",
      text: "Un rollup con un secuenciador único y un consejo capaz de actualizar sus contratos se parece mucho a un intermediario identificable, y eso tiene consecuencias regulatorias. Si un puente es hackeado, ¿quién responde: los desarrolladores, los validadores del puente o nadie? Las autoridades europeas han empezado a analizar estas infraestructuras desde la óptica de la resiliencia operativa (DORA) cuando las usan entidades financieras, y los proveedores que operan puentes para sus clientes pueden quedar dentro del perímetro de MiCA.",
    },
    {
      lens: "Ingeniería",
      text: "El principio de diseño de un rollup es que el usuario no tenga que confiar en el operador: si este desaparece o miente, el usuario debe poder salir con sus fondos usando solo Ethereum. Eso exige dos cosas: que los datos estén publicados (disponibilidad) y que exista un mecanismo para demostrar que un estado es incorrecto (prueba de fraude) o correcto (prueba de validez). L2BEAT clasifica los rollups en etapas según cuánto de esto está ya implementado y cuánto depende todavía de un consejo de seguridad.",
    },
    {
      lens: "Cypherpunk",
      text: "Para la cultura cypherpunk, la pregunta clave de cualquier L2 es si puedes salir sin permiso. Una red rápida en la que un operador puede censurar tus transacciones o congelar tus retiradas reproduce el problema que Bitcoin quiso resolver. Por eso los defensores de la descentralización miran con lupa los secuenciadores centralizados y celebran mecanismos como la inclusión forzosa, que permite enviar una transacción directamente a Ethereum si el operador la ignora.",
    },
    {
      lens: "Banca y finanzas",
      text: "La fragmentación es uno de los problemas que más preocupan a las entidades financieras que exploran la tokenización: un activo en una red no puede liquidarse contra dinero que está en otra. Proyectos como Agorá, del BIS con bancos centrales y entidades privadas, estudian una infraestructura común para depósitos tokenizados y dinero de banco central. Al mismo tiempo, los bancos que prueban activos en blockchains públicas usan protocolos de mensajería entre cadenas para mover sus tokens, con evaluaciones de riesgo similares a las de cualquier proveedor tecnológico crítico.",
    },
  ],
  concepts: [
    {
      term: "Rollup",
      definition:
        "Red de capa 2 que ejecuta transacciones fuera de la cadena principal y publica en ella los datos y un compromiso del nuevo estado, de forma que su seguridad deriva de la capa 1.",
    },
    {
      term: "Prueba de fraude / de validez",
      definition:
        "Fraude: cualquiera puede impugnar un estado incorrecto durante un periodo (rollups optimistas). Validez: cada lote incluye una prueba criptográfica de que es correcto (rollups ZK).",
    },
    {
      term: "Secuenciador",
      definition: "El operador que ordena las transacciones de un rollup y las publica en la capa 1. Hoy suele ser una sola entidad.",
    },
    {
      term: "Disponibilidad de datos (DA)",
      definition:
        "Garantía de que los datos de un lote se han publicado y cualquiera puede descargarlos para reconstruir el estado o impugnarlo.",
    },
    {
      term: "Puente (bridge)",
      definition:
        "Sistema que permite mover activos o mensajes entre cadenas, normalmente bloqueando el activo en una y emitiendo una representación en la otra.",
    },
  ],
  quote: {
    text: "In the medium to long term ZK rollups will win out in all use cases as ZK-SNARK technology improves.",
    author: "Vitalik Buterin",
    source: "An Incomplete Guide to Rollups (2021)",
  },
  lessons: [
    {
      title: "El trilema de escalabilidad",
      summary: "Por qué no basta con hacer bloques más grandes, y las rutas que se han probado.",
      question: "Si Visa procesa miles de pagos por segundo, ¿por qué Bitcoin procesa unos pocos?",
      content: [
        "La forma más directa de escalar es hacer bloques más grandes o más frecuentes. El problema es que entonces ejecutar un nodo exige más disco, más ancho de banda y más cómputo, y menos personas pueden hacerlo. Con menos nodos que verifiquen, la red depende cada vez más de unos pocos operadores. Es el trilema: seguridad, descentralización y escalabilidad tiran en direcciones distintas.",
        "Las cadenas han elegido caminos diferentes. Bitcoin mantiene bloques pequeños y escala con capas superiores como Lightning, una red de canales de pago entre usuarios. Solana apuesta por la capa base de alto rendimiento, asumiendo hardware de validador exigente. Ethereum ha elegido un camino intermedio: una capa base que se mantiene verificable por hardware modesto y rollups encima que ejecutan la mayor parte de las transacciones.",
        "Otras ideas, como las sidechains (cadenas paralelas con su propio consenso) o Plasma (que publica solo compromisos y no los datos), se exploraron antes que los rollups. Su punto débil común era la seguridad: o dependían de otro conjunto de validadores, o los usuarios no podían reconstruir su estado si el operador ocultaba los datos.",
      ],
      practice: [
        "En L2BEAT, sección Activity, compara las operaciones por segundo de Ethereum con la suma de todas sus L2.",
        "Busca los requisitos de hardware de un nodo de Ethereum y de un validador de Solana en su documentación oficial.",
        "Escribe en cinco líneas qué ha priorizado cada red y qué ha sacrificado.",
      ],
      mistakes: [
        "«Más transacciones por segundo es siempre mejor.» Depende de quién puede verificarlas; una red rápida que solo verifican diez entidades es otra cosa.",
        "«Lightning es una blockchain.» Es una red de canales de pago fuera de la cadena que se liquida en Bitcoin.",
      ],
      subtopics: [
        s("Canales de pago y Lightning", [
          "Dos usuarios bloquean fondos en una transacción de Bitcoin y después intercambian, fuera de la cadena, actualizaciones firmadas del reparto. Solo la apertura y el cierre tocan la cadena.",
          "Lightning enlaza canales en una red, de modo que se puede pagar a alguien con quien no se tiene canal directo, a través de intermediarios que no pueden quedarse los fondos.",
        ]),
        s("Sidechains", [
          "Una sidechain es una blockchain independiente conectada con otra mediante un puente. Puede ser rápida y barata, pero su seguridad es la de sus propios validadores.",
          "Muchas redes que se presentan como L2 son, técnicamente, sidechains.",
        ]),
        s("Sharding", [
          "El sharding reparte el trabajo de la red entre grupos de nodos. Ethereum abandonó el sharding de ejecución y se quedó con una versión centrada en los datos (danksharding), que complementa a los rollups.",
          "Otras redes, como NEAR, sí reparten la ejecución.",
        ]),
      ],
    },
    {
      title: "Rollups optimistas y ZK",
      summary: "Dos formas de demostrar que una L2 no miente, y cómo evaluar el riesgo de cada una.",
      question: "Si una L2 dice que tienes 5 ETH, ¿cómo sabes que es verdad?",
      content: [
        "Un rollup agrupa cientos de transacciones, las ejecuta fuera de Ethereum y publica en un contrato de Ethereum los datos del lote y el nuevo estado resultante. La diferencia entre los dos grandes tipos es cómo se garantiza que ese estado es correcto.",
        "Los rollups optimistas, como Arbitrum, OP Mainnet o Base, asumen que el estado es correcto salvo que alguien lo impugne. Durante un periodo de disputa, de unos siete días, cualquiera puede presentar una prueba de fraude; si prospera, se revierte el lote. Por eso las retiradas nativas a Ethereum tardan una semana. Los rollups ZK, como zkSync, Starknet, Scroll o Linea, publican con cada lote una prueba de validez que el contrato verifica: si la prueba es correcta, el estado lo es, y las retiradas no esperan el periodo de disputa.",
        "En la práctica, la seguridad de un rollup depende tanto de su madurez como de su tipo. L2BEAT clasifica cada L2 en etapas: en la etapa 0 el sistema depende en gran medida de sus operadores; en la etapa 1 hay pruebas funcionando, pero un consejo de seguridad puede intervenir; en la etapa 2 el consejo solo puede actuar ante fallos demostrables en la cadena. A octubre de 2026, buena parte del valor de las L2 sigue en sistemas de etapa 0 o 1.",
      ],
      practice: [
        "En L2BEAT, ordena los rollups por valor asegurado y anota la etapa de los cinco primeros.",
        "Abre la ficha de uno optimista y otra de uno ZK y compara su periodo de retirada y quién puede actualizar sus contratos.",
        "Busca en cada ficha el apartado «Exit window»: cuánto tiempo tienes para salir si se anuncia una actualización que no te gusta.",
      ],
      mistakes: [
        "«Una retirada por un puente rápido es una retirada nativa.» Los puentes rápidos adelantan el dinero con su propia liquidez y añaden su propio riesgo.",
        "«ZK significa privado.» En los rollups ZK la prueba sirve para comprimir la verificación; los datos suelen ser públicos.",
      ],
      subtopics: [
        s("Secuenciadores e inclusión forzosa", [
          "Casi todos los rollups tienen hoy un único secuenciador que ordena las transacciones. Si cae, el rollup se detiene; si censura, puede ignorar a un usuario.",
          "La inclusión forzosa permite enviar una transacción directamente al contrato del rollup en Ethereum para que el secuenciador esté obligado a incluirla.",
        ]),
        s("Pruebas de fraude interactivas", [
          "En lugar de reejecutar todo el lote en Ethereum, el impugnador y el operador van dividiendo el cálculo en mitades hasta aislar un único paso en desacuerdo, que sí se ejecuta en la cadena.",
          "Así una disputa sobre millones de operaciones se resuelve con un coste pequeño.",
        ]),
        s("zkEVM", [
          "Un zkEVM genera pruebas de validez de la ejecución de la máquina virtual de Ethereum, de modo que los contratos existentes funcionan sin reescribirse.",
          "Hay distintos grados de compatibilidad: desde equivalencia total con Ethereum hasta compatibilidad solo a nivel de lenguaje.",
        ]),
      ],
    },
    {
      title: "Disponibilidad de datos y blobs",
      summary: "La pieza que de verdad cuesta en un rollup, y las alternativas a publicarla en Ethereum.",
      question: "¿Qué pasa con tus fondos en una L2 si su operador desaparece mañana?",
      content: [
        "Para poder salir de un rollup sin la ayuda de su operador, el usuario necesita reconstruir el estado, y para eso necesita los datos de todas las transacciones. Si el operador publicara solo el nuevo estado y ocultara los datos, nadie podría demostrar sus saldos ni impugnar un fraude. Garantizar que los datos se han publicado es el problema de la disponibilidad de datos, y publicarlos es el principal coste de un rollup.",
        "Desde Dencun (marzo de 2024), los rollups publican sus datos en blobs (EIP-4844): bloques de unos 128 KB que viajan con los bloques de Ethereum, tienen su propio mercado de comisiones y se borran tras unas dos semanas. El coste de las L2 cayó de inmediato. Desde Fusaka (diciembre de 2025), PeerDAS permite a los nodos comprobar la disponibilidad muestreando fragmentos, lo que abre la puerta a muchos más blobs por bloque.",
        "Algunas redes publican sus datos fuera de Ethereum, en capas de disponibilidad especializadas como Celestia, EigenDA o Avail, o en un comité de entidades que se compromete a guardarlos. Son más baratas, pero su seguridad depende de esa otra capa. Cuando los datos no están en Ethereum, L2BEAT ya no clasifica la red como rollup, sino como validium u optimium.",
      ],
      example: {
        title: "Por qué los blobs abarataron las L2",
        steps: [
          "Antes de Dencun, un rollup pagaba sus datos como calldata, a 16 unidades de gas por byte, compitiendo con todas las transacciones de Ethereum.",
          "Con EIP-4844, los blobs tienen su propio mercado: mientras haya menos blobs que el objetivo, su precio baja de forma exponencial hasta casi cero.",
          "Como los rollups pasaron de competir con todo Ethereum a competir solo entre ellos por los blobs, el coste de publicar datos cayó en muchos casos más de un 90 %.",
          "Cuando la demanda de blobs supera el objetivo, su precio sube: por eso la capacidad de blobs es la palanca de la escalabilidad.",
        ],
      },
      practice: [
        "En blobscan.com, consulta el número de blobs del último bloque y el precio actual del blob.",
        "Identifica qué rollups han publicado más blobs en las últimas 24 horas.",
        "En L2BEAT, sección Data Availability, anota qué redes usan Ethereum y cuáles otra capa.",
      ],
      mistakes: [
        "«Si los blobs se borran, se pierden los datos del rollup.» Basta con que hayan estado disponibles durante el periodo de verificación; nodos de archivo y exploradores los conservan.",
        "«Validium y rollup son lo mismo.» Un validium no publica sus datos en Ethereum, así que su seguridad depende de quien los guarda.",
      ],
      subtopics: [
        s("Muestreo de disponibilidad", [
          "Con códigos de borrado, un dato se amplía con redundancia de forma que basta con la mitad de los fragmentos para reconstruirlo. Si muchos nodos piden fragmentos al azar y todos los reciben, es casi seguro que el dato completo está disponible.",
          "Es la idea en la que se basan PeerDAS y las capas de disponibilidad especializadas.",
        ]),
        s("Comités de disponibilidad", [
          "Algunas redes confían los datos a un comité de entidades conocidas que firman que los tienen.",
          "Es barato y rápido, pero vuelve a introducir confianza en unos pocos actores.",
        ]),
        s("Rollups soberanos", [
          "Un rollup soberano publica sus datos en una capa de disponibilidad pero no tiene un contrato de liquidación: sus propios nodos deciden qué estado es válido.",
          "Gana independencia a costa de no heredar la seguridad de ejecución de otra cadena.",
        ]),
      ],
    },
    {
      title: "Puentes y sus hackeos",
      summary: "Cómo funcionan los puentes, por qué han concentrado los mayores robos y cómo evaluarlos.",
      question: "Cuando mueves USDC de Ethereum a otra red, ¿qué estás recibiendo realmente?",
      content: [
        "La mayoría de los puentes siguen el modelo de bloquear y emitir: el activo original queda bloqueado en un contrato de la cadena de origen y en la de destino se emite una representación (un token «envuelto»). Esa representación vale lo mismo solo mientras el contrato de origen siga teniendo los fondos y el puente funcione. Otros modelos queman el token en un lado y lo emiten en el otro (cuando el emisor lo permite, como hace Circle con USDC) o usan redes de liquidez que adelantan el dinero.",
        "El punto crítico es quién verifica que el depósito ocurrió. En muchos puentes lo hace un grupo de validadores que firman los mensajes: si un atacante consigue suficientes claves, puede liberar todos los fondos bloqueados. En marzo de 2022, el puente Ronin perdió unos 625 millones de dólares cuando los atacantes, atribuidos por el FBI a Corea del Norte, obtuvieron cinco de las nueve claves. En febrero de 2022, Wormhole perdió unos 320 millones por un fallo en la verificación de firmas.",
        "Los puentes más seguros verifican el estado de la otra cadena con clientes ligeros o con pruebas criptográficas en lugar de confiar en firmantes. Para un usuario, la evaluación se resume en tres preguntas: quién puede liberar los fondos bloqueados, cuántas claves harían falta para robarlos y qué pasa si el puente se detiene.",
      ],
      practice: [
        "En L2BEAT, sección Bridges, elige dos puentes y compara su modelo de validación.",
        "Busca en rekt.news el informe del hackeo de Ronin y anota el número de firmas que exigía el puente y cómo se obtuvieron.",
        "En Etherscan, busca el contrato de un token envuelto (por ejemplo, WBTC) y localiza quién puede emitir nuevas unidades.",
      ],
      mistakes: [
        "«El token puenteado es el mismo token.» Es una representación respaldada por el puente; si el puente cae, puede perder su valor.",
        "«Un puente con muchas firmas es seguro.» Importa también quién controla esas claves y si están realmente separadas.",
      ],
      subtopics: [
        s("Tokens nativos frente a envueltos", [
          "Algunos emisores despliegan su token de forma nativa en varias cadenas y lo mueven quemando y emitiendo, sin depender de un puente de terceros. Es el caso del protocolo CCTP de Circle para USDC.",
          "Cuando existe la versión nativa, suele ser preferible a la envuelta.",
        ]),
        s("Intents", [
          "En lugar de mover el activo por un puente, el usuario expresa su intención («quiero 100 USDC en Base a cambio de mis 100 USDC en Arbitrum») y un intermediario la cumple con su propia liquidez.",
          "Es rápido para el usuario; el intermediario asume el riesgo de cobrar después.",
        ]),
        s("Puentes y sanciones", [
          "Tras el hackeo de Ronin, los fondos se movieron a través de mezcladores, y el Tesoro estadounidense sancionó en 2022 a Tornado Cash, una decisión que un tribunal de apelación anuló después.",
          "El caso muestra que los puentes y la trazabilidad de fondos robados son también una cuestión jurídica.",
        ]),
      ],
    },
    {
      title: "Mensajería entre cadenas",
      summary: "Más allá de mover tokens: aplicaciones que funcionan a la vez en varias redes.",
      question: "¿Puede un contrato en Ethereum ejecutar una acción en otra cadena sin un intermediario de confianza?",
      content: [
        "Un puente de tokens es un caso particular de algo más general: enviar un mensaje verificable de una cadena a otra. Con mensajería entre cadenas, un contrato puede pedir un préstamo en una red con colateral depositado en otra, o una DAO puede votar en una cadena y ejecutar en varias.",
        "El protocolo IBC del ecosistema Cosmos es el ejemplo más puro: cada cadena ejecuta un cliente ligero de la otra y verifica sus cabeceras y pruebas de Merkle, sin firmantes intermedios. Funciona muy bien entre cadenas con finalidad rápida y diseñadas para ello. En el mundo de Ethereum y las cadenas heterogéneas dominan protocolos como Chainlink CCIP, LayerZero, Wormhole o Hyperlane, que usan redes de oráculos o validadores, a menudo con capas adicionales de gestión de riesgo.",
        "Elegir un protocolo de mensajería es elegir un modelo de confianza. Antes de usar uno conviene saber quién valida los mensajes, si existe un mecanismo independiente que pueda detenerlos ante una anomalía, qué límites de valor aplica y si la aplicación puede configurar su propio nivel de seguridad.",
      ],
      practice: [
        "En la documentación de Chainlink CCIP, localiza la descripción de su red de gestión de riesgos y anota qué puede hacer ante una anomalía.",
        "En la especificación de IBC, busca qué es un «light client» y qué verifica.",
        "Elige una aplicación que funcione en varias cadenas y averigua qué protocolo de mensajería usa.",
      ],
      mistakes: [
        "«La mensajería entre cadenas es instantánea.» Depende de la finalidad de la cadena de origen: no se puede confiar en un mensaje de un bloque que todavía puede revertirse.",
        "«Todos los protocolos de mensajería son equivalentes.» Sus modelos de seguridad son muy distintos.",
      ],
      subtopics: [
        s("Clientes ligeros en la cadena", [
          "Verificar otra cadena dentro de un contrato es caro si sus firmas o su consenso son complejos. Las pruebas ZK permiten comprimir esa verificación.",
          "Varios proyectos construyen puentes que verifican el consenso de Ethereum con pruebas ZK.",
        ]),
        s("Límites de velocidad", [
          "Muchos protocolos imponen un máximo de valor que puede salir por unidad de tiempo. No evitan un ataque, pero limitan su daño.",
          "Es la misma lógica que el límite diario de una tarjeta bancaria.",
        ]),
        s("Interoperabilidad institucional", [
          "En 2023 SWIFT probó con varios bancos y Chainlink CCIP el envío de instrucciones sobre activos tokenizados en distintas blockchains desde su infraestructura actual.",
          "Para la banca, el objetivo es conectar las redes nuevas sin abandonar la mensajería que ya usa.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [
    { url: "https://www.youtube.com/watch?v=d5Ri3uPVA5w", source: "Bit2Me Academy", lang: "es" },
    { url: "https://www.youtube.com/watch?v=2yS96A4GAFo", source: "a16z", lang: "en" },
  ],
  bibliography: [
    {
      title: "An Incomplete Guide to Rollups",
      author: "Vitalik Buterin",
      year: 2021,
      publisher: "vitalik.eth.limo",
      url: "https://vitalik.eth.limo/general/2021/01/05/rollup.html",
      tier: "primaria",
      required: true,
      note: "La explicación de referencia de los rollups y sus dos variantes.",
    },
    {
      title: "L2BEAT: The state of the layer two ecosystem",
      author: "L2BEAT",
      year: 2026,
      publisher: "l2beat.com",
      url: "https://l2beat.com",
      tier: "industria",
      required: true,
      note: "El marco de etapas y riesgos de cada L2, con datos actualizados.",
    },
    {
      title: "EIP-4844: Shard Blob Transactions",
      author: "V. Buterin, D. Feist, D. Loerakker, G. Kadianakis, M. Garnett, M. Taiwo, A. Dietrichs",
      year: 2022,
      publisher: "Ethereum Improvement Proposals",
      url: "https://eips.ethereum.org/EIPS/eip-4844",
      tier: "primaria",
      note: "La especificación de los blobs que abarataron las L2.",
    },
    {
      title: "EIP-7594: PeerDAS",
      author: "D. Ryan, D. Feist, F. D'Amato, G. Kadianakis, V. Buterin",
      year: 2024,
      publisher: "Ethereum Improvement Proposals",
      url: "https://eips.ethereum.org/EIPS/eip-7594",
      tier: "primaria",
      note: "El muestreo de disponibilidad de datos activado en Fusaka.",
    },
    {
      title: "Scaling · Bridges",
      author: "Ethereum.org",
      year: 2026,
      publisher: "ethereum.org",
      url: "https://ethereum.org/en/developers/docs/bridges/",
      tier: "primaria",
      required: true,
      note: "Tipos de puentes y sus riesgos, explicados por la documentación oficial.",
    },
    {
      title: "The Bitcoin Lightning Network: Scalable Off-Chain Instant Payments",
      author: "Joseph Poon, Thaddeus Dryja",
      year: 2016,
      publisher: "lightning.network",
      url: "https://lightning.network/lightning-network-paper.pdf",
      tier: "primaria",
      note: "El artículo original de Lightning.",
    },
    {
      title: "Inter-Blockchain Communication Protocol (IBC) specification",
      author: "Cosmos / Interchain Foundation",
      year: 2025,
      publisher: "GitHub",
      url: "https://github.com/cosmos/ibc",
      tier: "primaria",
      note: "La especificación de la mensajería por clientes ligeros.",
    },
    {
      title: "Cross-Chain Interoperability Protocol (CCIP)",
      author: "Chainlink",
      year: 2026,
      publisher: "Chainlink Documentation",
      url: "https://docs.chain.link/ccip",
      tier: "industria",
      note: "Documentación de un protocolo de mensajería con red de gestión de riesgos.",
    },
    {
      title: "Project Agorá",
      author: "BIS Innovation Hub",
      year: 2024,
      publisher: "Bank for International Settlements",
      url: "https://www.bis.org/about/bisih/topics/fmis/agora.htm",
      tier: "normativa",
      note: "La visión de los bancos centrales para interconectar dinero tokenizado.",
    },
  ],
  caseStudy: {
    title: "Ronin: el puente de 625 millones con cinco claves (2022)",
    content: [
      "Ronin era la sidechain del juego Axie Infinity. Su puente con Ethereum lo validaban nueve nodos y bastaban cinco firmas para liberar fondos. En marzo de 2022, un atacante robó unos 173.600 ETH y 25,5 millones de USDC, unos 625 millones de dólares de entonces. Había conseguido cuatro claves comprometiendo a la empresa desarrolladora, y la quinta a través de un permiso antiguo concedido a otro validador que nadie había revocado. El robo se descubrió seis días después, cuando un usuario no pudo retirar sus fondos.",
      "Desde la ingeniería, el caso reúne casi todos los errores posibles: un umbral bajo, claves concentradas en una misma organización, permisos olvidados y ausencia de monitorización. Desde la economía, mostró que el valor de un token puenteado depende por completo de la seguridad del puente: los usuarios de Ronin tenían representaciones de ETH sin ETH detrás.",
      "Desde el derecho y la banca, el FBI atribuyó el ataque a un grupo vinculado a Corea del Norte, y el caso se convirtió en un argumento central de los reguladores para exigir controles de seguridad a cualquier infraestructura que custodie fondos de terceros. La empresa reembolsó a los usuarios con una ronda de financiación.",
      "Desde la perspectiva cypherpunk, Ronin es el contraejemplo de la descentralización: una red que parecía blockchain pero cuya seguridad dependía de unas pocas claves controladas por casi las mismas personas. La lección para cualquier usuario es preguntar siempre quién puede mover los fondos bloqueados.",
    ],
  },
};
