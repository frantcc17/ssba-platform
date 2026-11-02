import { s } from "../../academy-subtopics/helpers";
import type { NewModule } from "./types";

export const ecosystems: NewModule = {
  slug: "ecosystems",
  title: "Más allá de Ethereum",
  summary: "Solana, Cosmos, Polkadot, las capas sobre Bitcoin y las redes permisionadas: cómo comparar cadenas con criterio.",
  duration: "3 h",
  sources:
    "A partir de los whitepapers de Solana (2017), Cosmos y Polkadot (2016), el artículo de Hyperledger Fabric (EuroSys 2018), el whitepaper de BitVM (2023), la documentación de Alastria y EBSI y el informe anual de desarrolladores de Electric Capital.",
  overview: [
    "Bitcoin y Ethereum no son las únicas redes relevantes. Cada gran ecosistema ha nacido de una respuesta distinta al trilema: Solana busca el máximo rendimiento en una sola cadena; Cosmos y Polkadot, una red de cadenas especializadas que se comunican entre sí; los proyectos sobre Bitcoin intentan añadir funcionalidad sin tocar su capa base; y las redes permisionadas renuncian a la apertura a cambio de control y privacidad.",
    "El objetivo de este módulo no es elegir una ganadora, sino aprender a comparar. Una cadena se evalúa por su modelo de seguridad, por cuánto cuesta verificarla, por su historial de incidentes, por quién la gobierna y por la actividad real que tiene, no por las transacciones por segundo de su página web.",
    "El módulo cierra con un marco de evaluación que podrás aplicar a cualquier red nueva y que es la base de las decisiones que toman fondos, empresas y desarrolladores cuando eligen dónde construir.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "La competencia entre cadenas es, en buena medida, competencia por desarrolladores y por liquidez, dos recursos con fuertes efectos de red: los desarrolladores van donde están los usuarios y los usuarios donde están las aplicaciones. Por eso las redes nuevas financian programas de incentivos y por eso la cuota de mercado tiende a concentrarse. El informe anual de Electric Capital sobre desarrolladores es una de las mejores métricas adelantadas de qué ecosistemas crecen de verdad.",
    },
    {
      lens: "Legal",
      text: "MiCA exige que el white paper de un criptoactivo describa su tecnología, su mecanismo de consenso y su impacto ambiental. Para un proveedor, esto significa que no puede listar un token sin entender la red en la que vive. En redes permisionadas, la cuestión es distinta: hay un operador identificable, a menudo un consorcio, que asume responsabilidades sobre los datos que se registran, lo que facilita cumplir el RGPD pero acerca la red a una base de datos compartida tradicional.",
    },
    {
      lens: "Ingeniería",
      text: "Las grandes diferencias técnicas entre cadenas están en tres decisiones: cómo se ejecutan las transacciones (en serie, como la EVM, o en paralelo, como Solana), cómo se alcanza el consenso (Nakamoto, BFT clásico o variantes) y dónde se pone el límite de hardware de un nodo. Ninguna es mejor en abstracto: una cadena que exige servidores potentes puede ser muy rápida, pero la verifican menos personas.",
    },
    {
      lens: "Cypherpunk",
      text: "Desde la óptica cypherpunk, la pregunta ante cualquier red es quién puede detenerla. Una cadena que se ha parado varias veces porque sus validadores tuvieron que coordinarse para reiniciarla, o una red permisionada en la que un consorcio decide quién participa, ofrecen garantías muy distintas a las de Bitcoin. No es una descalificación: es entender qué se gana y qué se cede en cada diseño.",
    },
    {
      lens: "Banca y finanzas",
      text: "La banca ha probado sobre todo redes permisionadas: Hyperledger Fabric, Corda o Canton, y en España el consorcio Alastria, donde se sabe quién opera cada nodo y los datos pueden ser privados. La tendencia reciente es más mixta: grandes gestoras emiten fondos en cadenas públicas como Ethereum o Solana, y los bancos estudian redes públicas con capas de privacidad. Para una entidad, la elección depende del regulador, de la confidencialidad de los datos y de con quién necesita interoperar.",
    },
  ],
  concepts: [
    {
      term: "Appchain",
      definition: "Blockchain diseñada para una sola aplicación o caso de uso, con sus propias reglas y validadores, conectada a otras cadenas.",
    },
    {
      term: "Proof of History",
      definition:
        "Reloj verificable de Solana: una secuencia de hashes encadenados que demuestra que ha pasado tiempo entre dos eventos y permite ordenar las transacciones antes del consenso.",
    },
    {
      term: "Red permisionada",
      definition: "Blockchain en la que solo participan nodos autorizados por un operador o consorcio. Suele ofrecer más privacidad y control, y menos apertura.",
    },
    {
      term: "Coeficiente de Nakamoto",
      definition:
        "Número mínimo de entidades que tendrían que coludir para comprometer una red (por ejemplo, para superar un tercio del staking). Cuanto más alto, más descentralizada.",
    },
    {
      term: "Ejecución en paralelo",
      definition:
        "Procesar a la vez transacciones que no tocan los mismos datos. Exige saber de antemano qué cuentas usará cada transacción.",
    },
  ],
  lessons: [
    {
      title: "Solana",
      summary: "Una sola cadena muy rápida: ejecución en paralelo, Proof of History y sus contrapartidas.",
      question: "¿Cómo procesa Solana miles de transacciones por segundo en una sola cadena?",
      content: [
        "Solana, cuya red principal arrancó en 2020, apuesta por escalar la capa base sin capas 2. Su whitepaper de 2017, firmado por Anatoly Yakovenko, introduce Proof of History: un reloj criptográfico basado en aplicar SHA-256 una y otra vez, de forma que la secuencia demuestra el paso del tiempo y permite ordenar las transacciones antes de votar sobre ellas. El consenso lo alcanzan los validadores con un mecanismo de prueba de participación de tipo BFT.",
        "Su otra gran pieza es la ejecución en paralelo (Sealevel). Cada transacción declara de antemano qué cuentas va a leer y escribir, así que el sistema puede ejecutar a la vez todas las que no se pisan. En Solana, además, el código de un programa y sus datos viven en cuentas separadas, un modelo distinto del de Ethereum que obliga a pensar los contratos de otra forma. Los programas se escriben sobre todo en Rust.",
        "La contrapartida es el hardware: un validador de Solana necesita un servidor potente y mucho ancho de banda, lo que limita quién puede ejecutarlo. La red sufrió varias paradas en sus primeros años, la más larga de unas 17 horas en septiembre de 2021, y la última grande en febrero de 2024, de unas cinco horas. Desde entonces su estabilidad ha mejorado, y la llegada de clientes independientes como Firedancer reduce el riesgo de depender de una sola implementación.",
      ],
      practice: [
        "Abre explorer.solana.com y consulta el número de transacciones por segundo y la duración de los slots.",
        "Abre una transacción y localiza la lista de cuentas que declara: esa lista es la que permite ejecutarla en paralelo.",
        "Consulta en solanabeach.io o en un panel similar cuántos validadores tiene la red y el coeficiente de Nakamoto.",
      ],
      mistakes: [
        "«Solana es una L2 de Ethereum.» Es una capa 1 independiente con su propio consenso y su propia máquina virtual.",
        "«Las transacciones por segundo anunciadas son las reales.» Una gran parte del tráfico son votos de los validadores; mira las transacciones de usuarios.",
      ],
      subtopics: [
        s("El modelo de cuentas de Solana", [
          "En Solana, un programa no guarda su estado dentro de sí mismo: el estado vive en cuentas de datos que el programa posee. Los tokens, por ejemplo, se gestionan con un programa común (SPL Token) y una cuenta por cada titular y token.",
          "Este diseño facilita la ejecución en paralelo, pero obliga a pasar explícitamente todas las cuentas implicadas en cada instrucción.",
        ]),
        s("Diversidad de clientes en Solana", [
          "Durante años casi todos los validadores ejecutaban el mismo cliente, de modo que un fallo de software podía parar la red entera.",
          "Firedancer, desarrollado por Jump Crypto, es un cliente escrito desde cero que reduce ese riesgo.",
        ]),
        s("Comisiones y prioridad", [
          "Solana tiene comisiones base muy bajas y comisiones de prioridad que se pagan por unidad de cómputo. Los mercados de comisiones son locales: la congestión en un programa popular no tiene por qué encarecer todo lo demás.",
          "Es una diferencia de diseño respecto al mercado de gas global de Ethereum.",
        ]),
      ],
    },
    {
      title: "Appchains: Cosmos y Polkadot",
      summary: "Una red de cadenas especializadas que se comunican, en lugar de una cadena para todo.",
      question: "¿Y si cada aplicación tuviera su propia blockchain?",
      content: [
        "Cosmos parte de una idea simple: cada aplicación debería poder tener su propia cadena, con sus propias reglas, sus propios validadores y su propio token, y conectarse con las demás. Para ello ofrece el Cosmos SDK, para construir cadenas, el motor de consenso CometBFT (antes Tendermint), con finalidad en pocos segundos, y el protocolo IBC para comunicarlas mediante clientes ligeros. dYdX, uno de los mayores exchanges descentralizados de derivados, migró en 2023 desde Ethereum a su propia cadena de Cosmos.",
        "Polkadot, propuesto por Gavin Wood en 2016, comparte la idea de muchas cadenas especializadas, pero con seguridad compartida: una cadena central (relay chain) valida a las demás, de modo que una cadena nueva no tiene que reunir su propio conjunto de validadores. Polkadot ha evolucionado hacia un modelo en el que las cadenas compran tiempo de cómputo (coretime) de forma flexible, en lugar de ganar un hueco fijo en una subasta.",
        "La ventaja de las appchains es la soberanía: la aplicación controla sus comisiones, su rendimiento y su gobernanza sin competir con otras por el espacio de bloque. El coste es la seguridad (en Cosmos, cada cadena debe atraer suficiente staking) y la fragmentación de la liquidez entre muchas cadenas.",
      ],
      practice: [
        "En mintscan.io, elige una cadena de Cosmos y anota su número de validadores y el tiempo de bloque.",
        "Busca en el mismo explorador los canales IBC de esa cadena y con qué otras está conectada.",
        "Compara la seguridad de una cadena pequeña de Cosmos con la de un rollup de Ethereum: ¿quién la protege en cada caso?",
      ],
      mistakes: [
        "«Cosmos es una blockchain.» Es un ecosistema de cadenas independientes; Cosmos Hub es solo una de ellas.",
        "«Una appchain es automáticamente más segura.» Su seguridad depende de su propio staking, que puede ser pequeño.",
      ],
      subtopics: [
        s("Seguridad compartida en Cosmos", [
          "Para no obligar a cada cadena a reunir sus propios validadores, Cosmos ha introducido mecanismos en los que los validadores del Cosmos Hub aseguran también otras cadenas.",
          "Es la misma idea que el restaking de Ethereum, aplicada dentro de un ecosistema.",
        ]),
        s("Avalanche y sus L1", [
          "Avalanche permite crear cadenas propias (antes llamadas subnets) que se comunican con la red principal y pueden tener reglas propias, incluso requisitos de identidad para sus validadores.",
          "Varios proyectos institucionales han elegido este modelo para tener redes semiprivadas conectadas a una pública.",
        ]),
        s("Rollups frente a appchains", [
          "Un rollup hereda la seguridad de Ethereum pero depende de sus reglas; una appchain de Cosmos es soberana pero se asegura sola.",
          "Los marcos de rollups personalizables (OP Stack, Arbitrum Orbit) han acercado ambos mundos.",
        ]),
      ],
    },
    {
      title: "Capas sobre Bitcoin",
      summary: "Cómo añadir funcionalidad a Bitcoin sin cambiar su capa base.",
      question: "¿Se puede hacer DeFi con bitcoins sin entregárselos a nadie?",
      content: [
        "Bitcoin cambia muy despacio a propósito, así que la innovación se construye encima. Lightning es la capa más madura: una red de canales para pagos instantáneos y baratos, liquidados en Bitcoin. Liquid, lanzada por Blockstream en 2018, es una sidechain federada: un grupo de entidades conocidas custodia los bitcoins que se mueven a ella, a cambio de bloques más rápidos y activos confidenciales.",
        "En los últimos años han surgido propuestas más ambiciosas. BitVM, presentado por Robin Linus en 2023, permite verificar cálculos arbitrarios en Bitcoin con un esquema optimista: alguien afirma un resultado y, si es falso, cualquiera puede demostrarlo en la cadena. Es la base de varios intentos de construir rollups y puentes con menos confianza sobre Bitcoin. Otros proyectos permiten hacer staking de bitcoins para asegurar redes de prueba de participación sin sacarlos de Bitcoin.",
        "El patrón que conviene vigilar es dónde está el bitcoin real. En muchos productos de «DeFi sobre Bitcoin», los bitcoins se depositan con un custodio o en una multifirma federada y lo que circula es una representación. Las propuestas con menos confianza todavía están madurando.",
      ],
      practice: [
        "En mempool.space, sección Lightning, consulta la capacidad total de la red y el número de nodos.",
        "En liquid.network (explorador de Liquid), localiza los miembros de la federación o la documentación que los describe.",
        "Busca un producto de «Bitcoin DeFi» y averigua quién custodia los bitcoins depositados.",
      ],
      mistakes: [
        "«WBTC es bitcoin en Ethereum.» Es un token emitido contra bitcoins custodiados por un tercero.",
        "«Una sidechain federada hereda la seguridad de Bitcoin.» Su seguridad es la de la federación que custodia los fondos.",
      ],
      subtopics: [
        s("Ordinals, BRC-20 y Runes", [
          "Desde 2023 se pueden inscribir datos e incluso tokens en transacciones de Bitcoin mediante convenciones de indexadores externos.",
          "No son contratos inteligentes: las reglas las interpretan programas fuera de la cadena.",
        ]),
        s("Propuestas de nuevos opcodes", [
          "Hay propuestas para añadir a Bitcoin operaciones que permitan restricciones sobre cómo se gastan los fondos (covenants), como OP_CHECKTEMPLATEVERIFY u OP_CAT.",
          "Facilitarían bóvedas de seguridad, canales más eficientes y puentes con menos confianza, pero ninguna se ha activado.",
        ]),
        s("Ark y los pagos fuera de la cadena", [
          "Ark es un protocolo que busca pagos baratos fuera de la cadena sin la gestión de liquidez de los canales de Lightning, apoyándose en un operador que no puede robar los fondos.",
          "Es un ejemplo de cómo se sigue explorando la escalabilidad de Bitcoin sin cambiar su consenso.",
        ]),
      ],
    },
    {
      title: "Redes permisionadas: Hyperledger, Alastria y EBSI",
      summary: "Blockchains para consorcios y administraciones: cuándo tienen sentido y qué se pierde.",
      question: "¿Para qué querría un banco o un ministerio una blockchain en la que solo participan entidades conocidas?",
      content: [
        "Una red permisionada solo admite nodos autorizados. Se sabe quién valida, los datos pueden ser privados entre subconjuntos de participantes y el consenso puede ser más rápido porque no hay que defenderse de identidades falsas. Hyperledger Fabric, nacido en la Linux Foundation con impulso de IBM, es el ejemplo más extendido: organiza la red en canales privados y separa la ejecución, el orden y la validación de las transacciones.",
        "En España, Alastria es el consorcio de referencia: reúne desde 2017 a empresas, universidades y administraciones, y opera redes en las que sus socios ejecutan nodos, además de trabajar en identidad digital. A escala europea, la Comisión impulsa EBSI (European Blockchain Services Infrastructure), una red operada por los Estados miembros para servicios públicos transfronterizos, como la verificación de títulos académicos y credenciales.",
        "La crítica habitual es que una red permisionada se parece a una base de datos compartida con firmas. La respuesta de sus defensores es que eso es precisamente lo que necesitan muchos consorcios: un registro que ninguno de ellos controla en solitario. La pregunta útil no es si es «una verdadera blockchain», sino si el problema necesita que nadie, ni siquiera el consorcio, pueda alterar el registro.",
      ],
      practice: [
        "Lee la página de EBSI sobre credenciales verificables y anota qué tipo de documentos permite verificar.",
        "En la web de Alastria, busca dos casos de uso de sus socios y el sector al que pertenecen.",
        "Para cada caso, contesta: ¿haría falta una blockchain pública, una permisionada o bastaría una base de datos?",
      ],
      mistakes: [
        "«Permisionada significa privada y segura.» Significa que se controla quién participa; la seguridad depende de esos participantes.",
        "«Una red permisionada no tiene nada que ver con las públicas.» Muchas usan el mismo software (por ejemplo, clientes de Ethereum como Hyperledger Besu) con otras reglas de acceso.",
      ],
      subtopics: [
        s("Credenciales verificables", [
          "Una credencial verificable es un documento firmado digitalmente por un emisor (una universidad, por ejemplo) que el titular guarda y presenta a quien quiera, que comprueba la firma sin preguntar al emisor.",
          "Es la base de la identidad digital europea y de la certificación de títulos en blockchain, como la que SSBA prepara con Smart Degrees.",
        ]),
        s("Canton y Corda", [
          "Canton (de Digital Asset) y Corda (de R3) son redes pensadas para el sector financiero, donde cada parte solo ve las operaciones que le afectan.",
          "Varios grandes bancos y operadores de mercado las usan para pilotos de activos tokenizados.",
        ]),
        s("Cuándo no hace falta una blockchain", [
          "Si hay una entidad en la que todos confían para llevar el registro, una base de datos con auditoría es más barata y rápida.",
          "La blockchain aporta valor cuando varias partes que no confían plenamente entre sí necesitan un registro común que nadie pueda alterar solo.",
        ]),
      ],
    },
    {
      title: "Cómo evaluar una cadena",
      summary: "Un marco de diez preguntas para comparar cualquier red con datos.",
      question: "Te piden elegir la blockchain para un proyecto. ¿Qué miras antes de decidir?",
      content: [
        "La primera pregunta es de seguridad: ¿qué tendría que pasar para revertir una transacción o detener la red? Eso lleva a mirar el mecanismo de consenso, el número de validadores, el coeficiente de Nakamoto, la diversidad de clientes y el historial de paradas y reorganizaciones. La segunda es de verificabilidad: ¿qué hardware hace falta para ejecutar un nodo y cuántas personas independientes lo hacen?",
        "Después vienen las preguntas prácticas: tiempo hasta la finalidad, coste y estabilidad de las comisiones, herramientas para desarrolladores, ecosistema de wallets y custodios, liquidez disponible, actividad real (usuarios activos, no solo transacciones) y tendencia de desarrolladores. Y, por último, las de gobernanza y regulación: quién decide las actualizaciones, si existe una fundación con poder de facto y cómo encaja el token en MiCA.",
        "El resultado de la evaluación no es una nota, sino un perfil de riesgos que hay que contrastar con el proyecto. Una aplicación de pagos pequeños puede aceptar más centralización a cambio de comisiones bajas; un registro de títulos de propiedad necesita, ante todo, que el historial no se pueda reescribir dentro de veinte años.",
      ],
      example: {
        title: "Diez preguntas para evaluar una red",
        steps: [
          "Seguridad: ¿cuántas entidades tendrían que coludir para atacarla?",
          "Historial: ¿cuántas paradas o reorganizaciones graves ha tenido y cómo se resolvieron?",
          "Verificabilidad: ¿qué hardware necesita un nodo y cuántos nodos independientes hay?",
          "Finalidad: ¿cuánto hay que esperar para considerar un pago irreversible?",
          "Comisiones: ¿cuánto cuesta una operación típica y cómo varía en momentos de congestión?",
          "Actividad real: usuarios activos, valor asegurado y volumen, frente a transacciones automáticas.",
          "Desarrolladores: tendencia en el informe de Electric Capital y calidad de las herramientas.",
          "Ecosistema: wallets, custodios regulados, oráculos y puentes disponibles.",
          "Gobernanza: quién decide las actualizaciones y quién puede detener la red.",
          "Regulación: cómo se clasifica su token y qué proveedores autorizados lo admiten.",
        ],
      },
      practice: [
        "Elige dos redes de este módulo y aplica las diez preguntas, con una fuente para cada respuesta.",
        "Resume el resultado en una tabla de dos columnas.",
        "Escribe una recomendación de tres líneas para un caso concreto (por ejemplo, emitir entradas de conciertos).",
      ],
      mistakes: [
        "«La red con más TPS es la mejor.» El rendimiento es una dimensión entre diez, y la más fácil de exagerar.",
        "«El TVL mide la adopción.» Puede estar inflado por incentivos temporales o por el mismo capital contado varias veces.",
      ],
      subtopics: [
        s("El coeficiente de Nakamoto", [
          "Propuesto en 2017 por Balaji Srinivasan y Leland Lee, mide cuántas entidades harían falta para controlar un subsistema crítico de una red, como la producción de bloques.",
          "Es una métrica imperfecta, porque una entidad puede esconderse tras varios validadores, pero obliga a mirar la concentración real.",
        ]),
        s("Métricas que engañan", [
          "Las transacciones por segundo incluyen votos de validadores y bots; el número de direcciones no es el de personas; el TVL cuenta dos veces el capital que se reutiliza.",
          "Un buen analista contrasta cada cifra con su definición y su fuente.",
        ]),
        s("El riesgo de la fundación", [
          "En muchas redes jóvenes, una fundación o empresa controla una parte grande del token, financia el desarrollo y coordina las actualizaciones.",
          "No es necesariamente malo, pero es un punto de dependencia que hay que identificar.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [{ url: "https://www.youtube.com/watch?v=rywOYfGu4EA", source: "Solana", lang: "en" }],
  bibliography: [
    {
      title: "Solana: A new architecture for a high performance blockchain",
      author: "Anatoly Yakovenko",
      year: 2017,
      publisher: "solana.com",
      url: "https://solana.com/solana-whitepaper.pdf",
      tier: "primaria",
      required: true,
      note: "El whitepaper que introduce Proof of History.",
    },
    {
      title: "Cosmos whitepaper",
      author: "Jae Kwon, Ethan Buchman",
      year: 2016,
      publisher: "GitHub · Cosmos",
      url: "https://github.com/cosmos/cosmos/blob/master/WHITEPAPER.md",
      tier: "primaria",
      note: "La propuesta original de una red de cadenas interconectadas.",
    },
    {
      title: "Polkadot: Vision for a heterogeneous multi-chain framework",
      author: "Gavin Wood",
      year: 2016,
      publisher: "Web3 Foundation",
      url: "https://assets.polkadot.network/Polkadot-whitepaper.pdf",
      tier: "primaria",
      note: "El diseño de seguridad compartida de Polkadot.",
    },
    {
      title: "Hyperledger Fabric: A Distributed Operating System for Permissioned Blockchains",
      author: "Elli Androulaki et al.",
      year: 2018,
      publisher: "EuroSys 2018 · arXiv:1801.10228",
      url: "https://arxiv.org/abs/1801.10228",
      tier: "académica",
      required: true,
      note: "El artículo académico de la red permisionada más extendida.",
    },
    {
      title: "BitVM: Compute Anything on Bitcoin",
      author: "Robin Linus",
      year: 2023,
      publisher: "bitvm.org",
      url: "https://bitvm.org/bitvm.pdf",
      tier: "primaria",
      note: "La propuesta de verificación optimista sobre Bitcoin.",
    },
    {
      title: "European Blockchain Services Infrastructure (EBSI)",
      author: "Comisión Europea",
      year: 2026,
      publisher: "Digital Building Blocks",
      url: "https://ec.europa.eu/digital-building-blocks/sites/display/EBSI/Home",
      tier: "normativa",
      note: "La red blockchain de los Estados miembros para servicios públicos.",
    },
    {
      title: "Alastria",
      author: "Alastria",
      year: 2026,
      publisher: "alastria.io",
      url: "https://alastria.io",
      tier: "industria",
      note: "El consorcio blockchain español: socios, redes y casos de uso.",
    },
    {
      title: "Crypto Developer Report",
      author: "Electric Capital",
      year: 2025,
      publisher: "developerreport.com",
      url: "https://www.developerreport.com",
      tier: "industria",
      note: "La referencia anual sobre desarrolladores activos por ecosistema.",
    },
  ],
  caseStudy: {
    title: "Las paradas de Solana (2021-2024)",
    content: [
      "En septiembre de 2021, una avalancha de transacciones de bots durante una venta de tokens saturó a los validadores de Solana, que dejaron de ponerse de acuerdo. La red estuvo parada unas 17 horas, hasta que los operadores coordinaron un reinicio desde un punto común. Hubo más incidentes en 2022 y, en febrero de 2024, una parada de unas cinco horas por un fallo en la caché del cliente.",
      "Desde la ingeniería, cada parada llevó a cambios concretos: un mercado de comisiones con prioridad, mecanismos de control de calidad del tráfico entrante y, sobre todo, el impulso a un segundo cliente independiente, Firedancer, para que un fallo de software no afecte a toda la red. Desde la economía, el precio y la actividad se recuperaron, lo que sugiere que el mercado valoró más las comisiones bajas que el riesgo de parada.",
      "Desde la perspectiva cypherpunk, la imagen de cientos de validadores coordinándose por chat para reiniciar la cadena es incómoda: muestra que, en ese momento, la red dependía de una coordinación humana. Sus defensores responden que una parada es preferible a confirmar transacciones incorrectas, una elección de seguridad sobre vivacidad.",
      "Desde la banca y el derecho, el caso es un ejemplo de riesgo operativo que cualquier entidad debe evaluar antes de usar una red. Con DORA, las entidades financieras europeas deben analizar la resiliencia de sus proveedores tecnológicos críticos, y una blockchain pública no es una excepción.",
    ],
  },
};
