import { s } from "../../academy-subtopics/helpers";
import type { NewTrack } from "./types";

export const bitcoinTrack: NewTrack = {
  slug: "bitcoin",
  title: "Bitcoin",
  tagline: "El protocolo por dentro: Script, Taproot, nodos, Lightning y autocustodia avanzada.",
  sources:
    "A partir de «Mastering Bitcoin» (3ª ed., 2023), «Mastering the Lightning Network» (2021), los BIPs 141 y 341, los seminarios de Chaincode Labs, los cursos de Plan ₿ Network y el boletín técnico de Bitcoin Optech.",
  overview: [
    "Este itinerario es para quien quiere entender Bitcoin como lo entiende un desarrollador del protocolo, no como un activo financiero. Empieza por cómo se construyen y validan las transacciones, sigue con las dos grandes actualizaciones de la última década (SegWit y Taproot) y termina con las capas y prácticas que lo hacen útil: un nodo propio, la red Lightning y la custodia multifirma.",
    "El enfoque es práctico. Cada etapa se trabaja en signet, la red de pruebas de Bitcoin en la que los bitcoins no tienen valor, con herramientas que usan los profesionales: Bitcoin Core, Sparrow, exploradores de bloques y nodos de Lightning. El proyecto final consiste en montar tu propio nodo y abrir un canal de Lightning.",
    "Bitcoin cambia despacio y por consenso, así que también aprenderás cómo se discute una mejora: dónde se proponen los BIPs, cómo se debate una política de mempool como la de OP_RETURN y por qué la prudencia es, en este protocolo, una característica de diseño.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "Bitcoin es el único activo digital con una política monetaria fija y verificable por cualquiera. Desde la economía, el itinerario permite entender qué sostiene esa promesa: un mercado de comisiones que pagará la seguridad cuando el subsidio desaparezca, unos incentivos que hacen más rentable minar honestamente que atacar y una red de nodos que rechaza cualquier bloque que viole las reglas. Conocer el protocolo es la mejor herramienta para valorar las tesis de inversión que se hacen sobre él.",
    },
    {
      lens: "Legal",
      text: "Para el derecho, Bitcoin es un caso singular: no tiene emisor, ni fundación con control, ni domicilio. MiCA lo trata como «otro criptoactivo» y regula a quien presta servicios sobre él, no al protocolo. Conocer su funcionamiento ayuda a responder preguntas jurídicas reales: cuándo una transacción es definitiva a efectos de un contrato, qué significa custodiar si las claves están repartidas en una multifirma o cómo se acredita la titularidad en una herencia.",
    },
    {
      lens: "Ingeniería",
      text: "Bitcoin es un ejemplo de ingeniería conservadora: un lenguaje de script limitado a propósito, cambios que se activan solo como soft forks compatibles con los nodos antiguos y años de revisión antes de cualquier actualización. Taproot tardó de su propuesta (2018) a su activación (2021) más de tres años. Esa lentitud es la contrapartida de un sistema que asegura cientos de miles de millones sin poder parar para corregir un error.",
    },
    {
      lens: "Cypherpunk",
      text: "Bitcoin es la culminación del proyecto cypherpunk: dinero sin permiso, resistente a la censura y verificable por cada usuario. El itinerario pone en práctica sus ideas con dos herramientas: ejecutar tu propio nodo, para no depender de nadie al verificar tus pagos, y custodiar tus claves con una multifirma, para que nadie pueda congelarlas. «Don't trust, verify» deja de ser un lema y pasa a ser un procedimiento.",
    },
    {
      lens: "Banca y finanzas",
      text: "Desde la aprobación de los ETF al contado en Estados Unidos en 2024, gestoras y bancos custodian bitcoins por cuenta de sus clientes. Para ellos, entender el protocolo es una cuestión de riesgo operativo: cómo se generan y guardan las claves, cuántas confirmaciones esperar antes de abonar un depósito, qué hacer ante una actualización de red o cómo verificar las reservas que declara un custodio. El estándar prudencial de Basilea, en vigor desde 2026, exige precisamente ese conocimiento.",
    },
  ],
  concepts: [
    {
      term: "Script",
      definition: "El lenguaje de pila, deliberadamente limitado, con el que se escriben las condiciones para gastar cada salida de Bitcoin.",
    },
    {
      term: "SegWit",
      definition:
        "Soft fork de 2017 que separa las firmas (testigo) del resto de la transacción, corrige la maleabilidad y aumenta la capacidad efectiva de los bloques.",
    },
    {
      term: "Taproot",
      definition:
        "Soft fork de 2021 (BIPs 340-342) que introduce firmas Schnorr y permite esconder condiciones de gasto alternativas en un árbol que solo se revela si se usa.",
    },
    {
      term: "Canal de Lightning",
      definition: "Acuerdo entre dos partes, anclado en una transacción de Bitcoin, que les permite pagarse sin límite fuera de la cadena y liquidar solo el saldo final.",
    },
    {
      term: "Miniscript",
      definition: "Lenguaje estructurado que permite escribir y analizar de forma segura políticas de gasto complejas (multifirma, timelocks, recuperación) en Script.",
    },
  ],
  quote: {
    text: "The root problem with conventional currency is all the trust that's required to make it work.",
    author: "Satoshi Nakamoto",
    source: "P2P Foundation, 11 de febrero de 2009",
  },
  stages: [
    {
      title: "Transacciones y Script",
      detail: "Cómo se construye, firma y valida una transacción, y qué condiciones puede expresar Script.",
      question: "¿Qué comprueba exactamente un nodo antes de aceptar tu transacción?",
      content: [
        "Una transacción de Bitcoin es una lista de entradas, cada una referida a una salida anterior no gastada (UTXO), y una lista de salidas nuevas, cada una con una cantidad y una condición de gasto. Para validarla, el nodo comprueba que cada UTXO existe y no se ha gastado, que la suma de las entradas es al menos la de las salidas y que el script de cada entrada satisface la condición de la salida que gasta.",
        "Script es un lenguaje de pila sin bucles. Una condición típica (P2WPKH) dice: «muéstrame una clave pública cuyo hash sea este y una firma válida con ella». Otras dicen «hacen falta 2 de estas 3 firmas» (multifirma), «no se puede gastar antes del bloque N» (CLTV) o «no antes de N bloques desde que se confirmó» (CSV). Combinando estas piezas se construyen canales de pago, bóvedas y planes de herencia.",
        "Las condiciones se expresan como direcciones de distintos tipos: las antiguas que empiezan por 1 o 3, las SegWit nativas (bc1q) y las Taproot (bc1p). Cada tipo cambia cuánto ocupa la transacción y, por tanto, cuánto paga de comisión.",
      ],
      example: {
        title: "Validar una entrada P2WPKH",
        steps: [
          "La salida que se gasta dice: OP_0 <hash160 de la clave pública>.",
          "La entrada aporta en su testigo una firma y una clave pública.",
          "El nodo calcula HASH160 de la clave pública y comprueba que coincide con el de la salida.",
          "Después verifica la firma con esa clave sobre los datos de la transacción. Si todo cuadra, la entrada es válida.",
        ],
      },
      practice: [
        "Instala Bitcoin Core en modo signet (bitcoind -signet) o usa un explorador de signet.",
        "Con bitcoin-cli decoderawtransaction, decodifica una transacción real y localiza sus entradas, salidas y scripts.",
        "Identifica en mempool.space una transacción con una salida multifirma y lee su script.",
      ],
      mistakes: [
        "«Script es como Solidity pero más simple.» No tiene bucles ni estado: solo expresa condiciones de gasto.",
        "«Un timelock bloquea los fondos de la cartera.» Bloquea una salida concreta hasta una fecha o altura de bloque.",
      ],
      subtopics: [
        s("Los timelocks absolutos y relativos", [
          "CLTV (BIP-65) impide gastar una salida antes de una fecha o altura de bloque absoluta; CSV (BIP-112) exige que pase un número de bloques desde que la salida se confirmó.",
          "Los canales de Lightning y las bóvedas dependen sobre todo de los relativos.",
        ]),
        s("Tipos de firma (sighash)", [
          "Cada firma indica qué parte de la transacción compromete: todas las entradas y salidas (SIGHASH_ALL, la habitual) o solo algunas.",
          "Las variantes permiten construcciones como aportar una entrada a una transacción que otros completan.",
        ]),
        s("Transacciones no estándar", [
          "Los nodos solo retransmiten por defecto transacciones de tipos estándar, aunque el consenso admita más.",
          "Un minero puede incluir una transacción no estándar en su bloque si alguien se la hace llegar directamente.",
        ]),
      ],
    },
    {
      title: "SegWit y Taproot",
      detail: "Las dos grandes actualizaciones de la última década: qué resolvieron y cómo se activaron.",
      question: "¿Cómo se cambia un protocolo de cientos de miles de millones sin dividirlo?",
      content: [
        "SegWit (BIP-141), activado en agosto de 2017, movió las firmas a una estructura separada, el testigo. Con ello resolvió la maleabilidad, un problema que permitía cambiar el identificador de una transacción sin invalidarla y que bloqueaba los canales de pago. Además, al contar los datos del testigo con un peso menor, aumentó la capacidad efectiva de los bloques sin romper la compatibilidad con los nodos antiguos.",
        "Taproot, activado en noviembre de 2021, reunió tres propuestas: firmas Schnorr (BIP-340), un nuevo tipo de salida (BIP-341) y un script actualizado (BIP-342). Una salida Taproot puede gastarse de dos formas: con una única firma que puede agregar a varios participantes, o revelando una de las condiciones alternativas guardadas en un árbol de Merkle (MAST). Si todo va bien, la cadena solo ve una firma normal, lo que mejora la privacidad y abarata las transacciones complejas.",
        "Ambos cambios fueron soft forks, compatibles con los nodos antiguos, pero su activación fue muy distinta. SegWit llegó tras la llamada guerra de los bloques, con un largo bloqueo de los mineros y la escisión de Bitcoin Cash. Taproot se activó con el mecanismo Speedy Trial, en el que los mineros señalizaron su apoyo durante un periodo acotado, sin apenas oposición.",
      ],
      practice: [
        "En mempool.space, compara el peso (WU) y el tamaño virtual (vB) de una transacción antigua y de una SegWit con las mismas entradas y salidas.",
        "Busca una transacción Taproot que gaste por la ruta de script y localiza el bloque de control que revela la rama usada.",
        "Lee el resumen de BIP-341 y explica con tus palabras qué es la clave interna y qué es el tweak.",
      ],
      mistakes: [
        "«SegWit duplicó el tamaño del bloque.» Introdujo el peso: el límite es de 4 millones de unidades, y el efecto depende del tipo de transacciones.",
        "«Taproot hace Bitcoin anónimo.» Mejora la privacidad de los gastos complejos, pero las transacciones siguen siendo públicas y rastreables.",
      ],
      subtopics: [
        s("La guerra de los bloques", [
          "Entre 2015 y 2017, la comunidad se dividió sobre cómo escalar: aumentar el tamaño del bloque o mantenerlo y escalar con capas superiores. Prevaleció la segunda opción y en agosto de 2017 se escindió Bitcoin Cash.",
          "El episodio demostró que los usuarios que ejecutan nodos, no solo los mineros, deciden qué reglas se siguen.",
        ]),
        s("Mecanismos de activación", [
          "BIP-9 pedía a los mineros que señalizaran su apoyo; BIP-8 permite activar al final de un plazo aunque no lo hagan; Speedy Trial combinó una señal rápida con un plazo corto.",
          "Cómo activar futuras mejoras sigue siendo uno de los debates más delicados del protocolo.",
        ]),
        s("Direcciones bech32 y bech32m", [
          "Las direcciones SegWit usan bech32, con detección de errores y solo minúsculas. Taproot usa bech32m, una variante que corrige un fallo del formato original.",
          "Una wallet antigua puede no saber enviar a direcciones bc1p si no implementa bech32m.",
        ]),
      ],
    },
    {
      title: "Nodo propio y política de mempool",
      detail: "Ejecutar tu nodo, entender qué decide y cómo se debaten las políticas como OP_RETURN.",
      question: "Si usas la wallet de otro, ¿quién está comprobando que te han pagado de verdad?",
      content: [
        "Un nodo completo descarga toda la cadena y verifica por sí mismo cada bloque y cada transacción contra las reglas de consenso. Ejecutarlo te da la máxima garantía de que los pagos que recibes son reales y de que las reglas son las que crees, sin depender de un servidor ajeno. Además, mejora tu privacidad, porque no revelas a terceros qué direcciones te interesan.",
        "Más allá del consenso, cada nodo aplica una política de mempool: qué transacciones no confirmadas acepta y retransmite. Incluye la comisión mínima, el tamaño máximo, las reglas para sustituir transacciones (RBF) y los límites a los datos arbitrarios. Bitcoin Core 30 (octubre de 2025) amplió el límite por defecto de los datos en salidas OP_RETURN, y una parte de los usuarios respondió pasándose a Bitcoin Knots, que aplica filtros más estrictos.",
        "El debate ilustra una distinción clave: la política es una decisión local de cada nodo, mientras que el consenso es común. Un nodo puede negarse a retransmitir una transacción, pero si un minero la incluye en un bloque válido, todos los nodos aceptarán el bloque. Entender esa diferencia es imprescindible para leer con criterio las polémicas de la comunidad.",
      ],
      practice: [
        "Instala Bitcoin Core en signet (unos pocos GB) o en modo podado en la red principal y espera a que sincronice.",
        "Conecta Sparrow Wallet a tu propio nodo y comprueba que ya no depende de servidores públicos.",
        "Consulta en tu nodo bitcoin-cli getmempoolinfo y anota el tamaño de la mempool y la comisión mínima.",
      ],
      mistakes: [
        "«Un nodo podado no es un nodo completo.» Verifica todo igual; solo borra los bloques antiguos tras validarlos.",
        "«Cambiar la política de tu nodo cambia las reglas de Bitcoin.» Solo cambia lo que tu nodo retransmite.",
      ],
      subtopics: [
        s("Hardware y opciones", [
          "Un nodo puede funcionar en un portátil, en un miniordenador o en distribuciones preparadas como Umbrel o Start9.",
          "La sincronización inicial es lo más exigente; después basta una conexión modesta.",
        ]),
        s("Replace-by-fee", [
          "RBF permite sustituir una transacción no confirmada por otra que pague más. Desde 2024, Bitcoin Core acepta por defecto sustituciones de cualquier transacción (full RBF).",
          "Por eso los comercios no deben dar por buena una transacción sin confirmar.",
        ]),
        s("Bitcoin Optech", [
          "El boletín semanal de Bitcoin Optech resume los cambios en el software y los debates técnicos en un lenguaje accesible.",
          "Es la mejor forma de seguir la evolución del protocolo sin leer todas las listas de correo.",
        ]),
      ],
    },
    {
      title: "Lightning Network",
      detail: "Canales, enrutamiento, liquidez y los compromisos de seguridad de los pagos instantáneos.",
      question: "¿Cómo se paga un café con bitcoins en un segundo sin que nadie pueda quedarse el dinero?",
      content: [
        "Un canal de Lightning empieza con una transacción en la cadena que bloquea fondos en una multifirma 2 de 2 entre dos personas. A partir de ahí, se pagan intercambiando transacciones firmadas que actualizan el reparto, sin publicarlas. Si una de las partes intenta cerrar el canal con un estado antiguo que le favorece, la otra puede reclamar todos los fondos con una transacción de castigo. Solo la apertura y el cierre tocan la cadena.",
        "Los canales se enlazan en una red. Para pagar a alguien con quien no tienes canal, el pago viaja por varios nodos intermedios mediante contratos HTLC: cada salto solo cobra si el destinatario revela un secreto, así que los intermediarios no pueden quedarse el dinero. El reto práctico es la liquidez: para recibir hace falta que otros hayan puesto fondos en tu lado del canal.",
        "Lightning hace posibles los micropagos y los pagos instantáneos, pero exige que tu nodo (o un vigilante, watchtower) esté atento para responder a un cierre fraudulento. Por eso muchos usuarios usan wallets que gestionan los canales por ellos, a costa de cierta confianza en el proveedor.",
      ],
      practice: [
        "Instala una wallet de Lightning en modo de pruebas (por ejemplo, Phoenix en testnet o un nodo LND en signet).",
        "Abre un canal, haz un pago a otro participante del curso y comprueba que la cadena solo muestra la transacción de apertura.",
        "En mempool.space, sección Lightning, consulta la capacidad de la red y los nodos con más canales.",
      ],
      mistakes: [
        "«Lightning es otra blockchain.» Es una red de canales que se liquida en Bitcoin.",
        "«En Lightning no hay comisiones.» Son muy bajas, pero los nodos intermedios cobran por enrutar y abrir canales tiene coste en la cadena.",
      ],
      subtopics: [
        s("HTLC", [
          "Un HTLC (hash time-locked contract) paga a quien revele un secreto antes de un plazo; si no, devuelve los fondos.",
          "Encadenando HTLC con el mismo hash, el pago atraviesa varios nodos de forma atómica.",
        ]),
        s("Gestión de liquidez", [
          "Cada canal tiene capacidad de envío y de recepción. Los nodos usan técnicas como abrir canales con nodos bien conectados o comprar liquidez entrante.",
          "Es la parte más operativa y menos automática de Lightning.",
        ]),
        s("Watchtowers", [
          "Un watchtower vigila la cadena en nombre de un usuario y publica la transacción de castigo si su contraparte intenta un cierre fraudulento.",
          "Permiten tener el móvil desconectado sin poner en riesgo los fondos de los canales.",
        ]),
      ],
    },
    {
      title: "Custodia avanzada",
      detail: "Multifirma, miniscript, timelocks de recuperación y planes de herencia con Bitcoin.",
      question: "¿Cómo diseñas una custodia que sobreviva a perder una clave, a un robo y a tu propia desaparición?",
      content: [
        "La custodia avanzada combina las herramientas de las etapas anteriores. Una multifirma 2 de 3 tolera perder una clave y que roben otra. Con un timelock se puede añadir una ruta de recuperación: si los fondos no se mueven durante un año, basta una clave de respaldo, que puede tener un familiar o un abogado.",
        "Miniscript permite escribir esas políticas de forma estructurada (por ejemplo, «2 de 3 claves, o bien la clave de recuperación tras 52.560 bloques») y comprobar automáticamente qué cuesta gastarlas y que no tienen agujeros. Wallets como Liana o la integración de miniscript en Bitcoin Core lo hacen accesible sin escribir Script a mano.",
        "Un buen diseño se documenta y se ensaya. Hay que guardar el descriptor de la wallet, probar la recuperación con una cantidad pequeña y revisar el plan cada vez que cambia algo: un dispositivo nuevo, un firmante que deja de estar disponible o una reforma legal que afecte a la herencia.",
      ],
      practice: [
        "En Liana (o Sparrow) en signet, crea una wallet con una ruta principal de 2 de 3 y una ruta de recuperación con timelock.",
        "Gasta por la ruta principal y espera (o simula en regtest) a que se active la de recuperación.",
        "Exporta el descriptor y explica cada parte en un párrafo.",
      ],
      mistakes: [
        "«El timelock protege de un robo.» Protege de la pérdida; un atacante con las claves principales puede gastar antes.",
        "«Una vez configurada, la custodia no hay que revisarla.» Las claves, las personas y las leyes cambian.",
      ],
      subtopics: [
        s("Descriptores", [
          "Un descriptor de salida describe de forma completa y portable qué scripts genera una wallet: tipo, claves y política.",
          "Con el descriptor y las claves, cualquier software compatible puede reconstruir la wallet.",
        ]),
        s("Bóvedas (vaults)", [
          "Una bóveda impone que los fondos pasen por una dirección intermedia con un retraso, durante el cual se puede cancelar un movimiento no autorizado.",
          "Hoy se construyen con transacciones prefirmadas; propuestas como OP_CHECKTEMPLATEVERIFY las simplificarían.",
        ]),
        s("Custodia colaborativa", [
          "Servicios especializados guardan una de las claves de una multifirma y ayudan a recuperar o a heredar, sin poder mover los fondos solos.",
          "Es un punto intermedio para quien no quiere asumir toda la operativa.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Tu propio nodo de Bitcoin y un canal de Lightning en signet, documentados.",
      question: "¿Podrías verificar y enviar pagos de Bitcoin sin confiar en ningún tercero?",
      content: [
        "El proyecto final consiste en montar una infraestructura de Bitcoin propia en signet: un nodo completo de Bitcoin Core, una wallet conectada a él con una política de custodia con multifirma y recuperación, y un nodo de Lightning con al menos un canal abierto con el que hacer y recibir pagos.",
        "Se entrega una guía que otra persona pueda seguir para replicar tu montaje, con las decisiones tomadas y los riesgos asumidos. El objetivo es demostrar que entiendes cada pieza, no solo que la has instalado.",
      ],
      practice: [
        "Semana 1: instala y sincroniza Bitcoin Core en signet; conecta una wallet propia.",
        "Semana 2: configura la wallet con miniscript (multifirma y recuperación) y prueba ambas rutas.",
        "Semana 3: instala un nodo de Lightning, abre un canal y haz pagos de ida y vuelta.",
        "Semana 4: redacta la guía y el análisis de riesgos.",
      ],
      mistakes: [
        "«Copiar una guía de internet y entregarla.» Se valora que expliques tus decisiones y sus alternativas.",
        "«Saltarse el análisis de riesgos.» Es la parte que distingue un montaje de un diseño.",
      ],
      project: {
        brief:
          "Monta en signet un nodo de Bitcoin Core, una wallet con política de multifirma y recuperación por timelock, y un nodo de Lightning con un canal operativo.",
        deliverable:
          "Guía replicable (máximo 10 páginas) con capturas, el descriptor de la wallet, los identificadores de las transacciones de prueba y un análisis de riesgos.",
        rubric: [
          { criterion: "Nodo y wallet", excellent: "Nodo sincronizado y wallet conectada a él, sin servidores de terceros." },
          { criterion: "Política de custodia", excellent: "Multifirma y recuperación probadas, con el descriptor explicado." },
          { criterion: "Lightning", excellent: "Canal abierto, pagos en ambos sentidos y gestión de liquidez razonada." },
          { criterion: "Documentación y riesgos", excellent: "Guía replicable y análisis honesto de lo que podría fallar." },
        ],
      },
      subtopics: [
        s("Signet frente a testnet", [
          "Signet es una red de pruebas en la que los bloques los firma una autoridad, lo que la hace estable y predecible. Testnet es abierta y a veces caótica.",
          "Para un proyecto docente, signet evita esperas y reorganizaciones inesperadas.",
        ]),
        s("Seguridad del montaje", [
          "Aunque los bitcoins de signet no valgan nada, trata las claves como si valieran: es el hábito que importa.",
          "Documenta dónde está cada clave y quién podría acceder a ella.",
        ]),
        s("Del proyecto a la red principal", [
          "Si quieres llevar el montaje a la red principal, empieza con cantidades pequeñas y repite las pruebas de recuperación.",
          "Las diferencias principales son el tiempo de sincronización y el coste real de las comisiones.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [
    { url: "https://www.youtube.com/watch?v=W-crsLbYsMs", source: "Bitcoin Magazine", lang: "en" },
    { url: "https://www.youtube.com/watch?v=KbF6daItSrw", source: "CoinDesk", lang: "en" },
  ],
  bibliography: [
    {
      title: "Mastering Bitcoin (3ª ed.)",
      author: "Andreas M. Antonopoulos, David A. Harding",
      year: 2023,
      publisher: "O'Reilly Media",
      url: "https://github.com/bitcoinbook/bitcoinbook",
      tier: "académica",
      required: true,
      note: "El manual de referencia del protocolo, libre en GitHub.",
    },
    {
      title: "Mastering the Lightning Network",
      author: "Andreas M. Antonopoulos, Olaoluwa Osuntokun, René Pickhardt",
      year: 2021,
      publisher: "O'Reilly Media",
      url: "https://github.com/lnbook/lnbook",
      tier: "académica",
      required: true,
      note: "El libro técnico de referencia sobre Lightning.",
    },
    {
      title: "BIP-141: Segregated Witness (Consensus layer)",
      author: "Eric Lombrozo, Johnson Lau, Pieter Wuille",
      year: 2015,
      publisher: "Bitcoin Improvement Proposals",
      url: "https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki",
      tier: "primaria",
      note: "La especificación de SegWit.",
    },
    {
      title: "BIP-341: Taproot: SegWit version 1 spending rules",
      author: "Pieter Wuille, Jonas Nick, Anthony Towns",
      year: 2020,
      publisher: "Bitcoin Improvement Proposals",
      url: "https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki",
      tier: "primaria",
      note: "La especificación de las salidas Taproot.",
    },
    {
      title: "Chaincode Labs: Bitcoin Protocol Development seminars",
      author: "Chaincode Labs",
      year: 2025,
      publisher: "learning.chaincode.com",
      url: "https://learning.chaincode.com",
      tier: "industria",
      note: "Lecturas y preguntas de los seminarios con los que se forman los desarrolladores del protocolo.",
    },
    {
      title: "Plan ₿ Network",
      author: "Plan ₿ Network",
      year: 2026,
      publisher: "planb.network",
      url: "https://planb.network",
      tier: "industria",
      note: "Cursos gratuitos de Bitcoin, también en español.",
    },
    {
      title: "Bitcoin Optech Newsletter",
      author: "Bitcoin Optech",
      year: 2026,
      publisher: "bitcoinops.org",
      url: "https://bitcoinops.org",
      tier: "industria",
      note: "El resumen semanal de los cambios técnicos del ecosistema.",
    },
    {
      title: "Bitcoin Core 30.0 release notes",
      author: "Bitcoin Core",
      year: 2025,
      publisher: "bitcoincore.org",
      url: "https://bitcoincore.org/en/releases/30.0/",
      tier: "primaria",
      note: "Las notas de la versión que cambió la política de OP_RETURN.",
    },
    {
      title: "Miniscript",
      author: "Pieter Wuille, Andrew Poelstra, Sanket Kanjalkar",
      year: 2019,
      publisher: "bitcoin.sipa.be",
      url: "https://bitcoin.sipa.be/miniscript/",
      tier: "primaria",
      note: "La referencia y el compilador interactivo de miniscript.",
    },
  ],
};
