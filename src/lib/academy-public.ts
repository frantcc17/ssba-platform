/**
 * Ficha pública de cada módulo e itinerario: lo que ve quien todavía no es
 * miembro (descripción, perfil del alumno, requisitos, objetivos medibles y una
 * línea por lección). El contenido completo sigue en el área de miembros.
 *
 * `lessons` se indexa por el título exacto de la lección; un test comprueba que
 * toda lección tenga su resumen.
 */
import type { Level } from "./academy";

export type CourseInfo = {
  level: Level;
  /** 2-3 frases: qué problema resuelve y por qué importa. */
  description: string;
  /** Perfil del alumno, en una línea. */
  audience: string;
  /** Qué conviene haber hecho antes. */
  prerequisites: string;
  /** Mes y año de la última revisión del contenido. */
  reviewed: string;
  /** Objetivos medibles (verbos de acción): sustituyen a los del currículo base. */
  outcomes: string[];
  /** Resumen de una línea por lección, indexado por título. */
  lessons?: Record<string, string>;
};

export const REVIEWED = "octubre 2026";

export const moduleInfo: Record<string, CourseInfo> = {
  "money-bitcoin": {
    level: "Intro",
    description:
      "Antes de Bitcoin, ningún dinero digital funcionaba sin un banco que llevara la cuenta. En este módulo entiendes qué es el dinero, por qué el doble gasto bloqueó durante décadas el efectivo digital y cómo Bitcoin lo resolvió con criptografía e incentivos económicos.",
    audience: "Cualquier perfil. Es el punto de partida de SSBA Academy.",
    prerequisites: "Ninguno.",
    reviewed: REVIEWED,
    outcomes: [
      "Distinguir las tres funciones del dinero y aplicarlas a Bitcoin",
      "Explicar el problema del doble gasto y por qué exigía un intermediario",
      "Resumir las piezas del whitepaper de Bitcoin y cómo encajan",
      "Seguir una transacción de Bitcoin desde sus entradas (UTXO) hasta sus salidas",
      "Calcular la emisión de un bloque tras cada halving",
      "Evaluar los riesgos de custodia de una wallet propia frente a un exchange",
    ],
    lessons: {
      "Breve historia del dinero":
        "Del trueque al dinero fiduciario: qué resolvió cada salto y qué confianza exigía a cambio.",
      "El problema del doble gasto":
        "Por qué copiar un archivo bloqueó el dinero digital y cómo lo resuelve un registro compartido.",
      "El whitepaper de Bitcoin":
        "Las nueve páginas de Nakamoto (2008): qué propone, qué piezas combina y qué sigue vigente.",
      "Claves, wallets y propiedad":
        "Cómo una clave privada demuestra la propiedad y qué implica ser tu propio banco.",
    },
  },
  blockchain: {
    level: "Intro",
    description:
      "Una blockchain es un registro que miles de desconocidos mantienen sin que nadie esté al mando. Aquí ves cómo se encadenan los bloques, cómo la red se pone de acuerdo aunque haya participantes deshonestos y qué significa que una transacción sea definitiva.",
    audience: "Cualquier perfil que quiera entender la tecnología por dentro.",
    prerequisites: "Dinero y Bitcoin y Criptografía.",
    reviewed: REVIEWED,
    outcomes: [
      "Explicar cómo el hash encadena los bloques y hace detectable cualquier cambio",
      "Comparar prueba de trabajo y prueba de participación en seguridad, coste y finalidad",
      "Describir el papel de nodos completos, ligeros y validadores en la red P2P",
      "Distinguir un soft fork de un hard fork con ejemplos reales",
      "Estimar cuántas confirmaciones necesita un pago según su importe",
    ],
    lessons: {
      "Bloques, hashing y encadenamiento":
        "Qué contiene un bloque y por qué cambiar uno obliga a rehacer todos los siguientes.",
      "Consenso: PoW vs PoS":
        "Dos formas de decidir quién escribe el siguiente bloque y qué cuesta atacar cada una.",
      "Nodos y la red P2P":
        "Quién guarda la cadena, quién la valida y cómo viajan las transacciones entre nodos.",
      "Forks y finalidad":
        "Qué pasa cuando la red no está de acuerdo y cuándo una transacción ya no se puede revertir.",
    },
  },
  ethereum: {
    level: "Intro",
    description:
      "Ethereum convirtió la blockchain en un ordenador mundial programable. Este módulo explica cuentas, gas y la máquina virtual (EVM), y cómo las redes de capa 2 han llevado su capacidad a millones de usuarios.",
    audience: "Cualquier perfil; imprescindible antes de Smart contracts o DeFi.",
    prerequisites: "Blockchain. Recomendado: Wallets y custodia.",
    reviewed: REVIEWED,
    outcomes: [
      "Diferenciar cuentas externas y cuentas de contrato",
      "Calcular el coste de una transacción a partir del gas usado, la tarifa base y la propina",
      "Explicar qué ejecuta la EVM y por qué su resultado es determinista",
      "Comparar rollups optimistas y ZK por seguridad y tiempo de retirada",
      "Leer una transacción en un explorador de bloques e identificar sus campos",
    ],
    lessons: {
      "Cuentas y la EVM":
        "Los dos tipos de cuenta de Ethereum y la máquina virtual que ejecuta el código de todos.",
      "Gas y transacciones":
        "Por qué cada operación tiene un precio y cómo se calcula lo que pagas desde EIP-1559.",
      "El modelo de world computer":
        "Qué significa un ordenador compartido por todo el mundo y cuáles son sus límites.",
      "De Ethereum a las L2":
        "Cómo los rollups ejecutan fuera de la cadena principal sin renunciar a su seguridad.",
    },
  },
  "smart-contracts": {
    level: "Intermedio",
    description:
      "Un smart contract es código que se ejecuta exactamente como se escribió, sin que nadie pueda pararlo. Aprendes los fundamentos de Solidity, los estándares de tokens y los errores que más dinero han costado al sector.",
    audience: "Perfiles técnicos y curiosos con ganas de leer código.",
    prerequisites: "Ethereum. Ayuda saber algo de programación.",
    reviewed: REVIEWED,
    outcomes: [
      "Leer un contrato sencillo en Solidity e identificar su estado y sus funciones",
      "Elegir entre ERC-20, ERC-721 y ERC-1155 según el activo",
      "Reconocer los patrones de reentrancy y de control de acceso deficiente",
      "Aplicar el patrón checks-effects-interactions a una función vulnerable",
      "Explicar por qué un contrato desplegado no se puede corregir sin un mecanismo previsto",
    ],
    lessons: {
      "Qué es un smart contract":
        "De la máquina expendedora de Nick Szabo al código que custodia miles de millones.",
      "Fundamentos de Solidity":
        "Tipos, almacenamiento, funciones y eventos: la anatomía de un contrato.",
      "Estándares ERC-20 / 721 / 1155":
        "Las interfaces comunes que permiten que cualquier wallet entienda cualquier token.",
      "Patrones y errores comunes":
        "Reentrancy, permisos mal puestos y otros fallos con nombre propio, y cómo evitarlos.",
    },
  },
  defi: {
    level: "Intermedio",
    description:
      "Las finanzas descentralizadas replican intercambio, préstamo y dinero estable con contratos públicos en lugar de entidades. Este módulo explica cómo funcionan los protocolos principales y, sobre todo, de dónde sale su rendimiento y qué riesgos asumes.",
    audience: "Perfiles de economía, finanzas e ingeniería.",
    prerequisites: "Smart contracts. Recomendado: Escalabilidad e interoperabilidad.",
    reviewed: REVIEWED,
    outcomes: [
      "Calcular el precio y el deslizamiento de un swap en un AMM de producto constante",
      "Explicar cuándo se liquida una posición a partir de su health factor",
      "Clasificar una stablecoin según lo que respalda su paridad",
      "Identificar la fuente real del rendimiento de un protocolo",
      "Enumerar los riesgos de contrato, oráculo y liquidez de una posición",
    ],
    lessons: {
      "AMMs y DEXs":
        "Cómo una fórmula sustituye al libro de órdenes y quién pone la liquidez.",
      "Lending y borrowing":
        "Préstamos sin banco: colateral, tipos por utilización y liquidaciones automáticas.",
      Stablecoins:
        "Dinero estable sobre una cadena volátil: reservas, colateral cripto y diseños fallidos.",
      "Rendimiento y riesgo":
        "De dónde sale cada punto de rentabilidad y cómo se evalúa lo que puede salir mal.",
    },
  },
  tokenization: {
    level: "Intermedio",
    description:
      "Bonos, fondos e inmuebles empiezan a registrarse como tokens en una blockchain. Este módulo explica qué se gana con ello (liquidación inmediata, fraccionamiento, programabilidad), qué estándares lo hacen posible y qué casos reales funcionan ya.",
    audience: "Perfiles de finanzas, derecho y empresa.",
    prerequisites: "Ethereum.",
    reviewed: REVIEWED,
    outcomes: [
      "Explicar qué cambia al representar un activo real como token y qué no cambia",
      "Distinguir un NFT de un token de valor con restricciones de transferencia",
      "Describir cómo ERC-3643 vincula la identidad del inversor a la transferencia",
      "Evaluar un caso de tokenización por sus ventajas reales frente al sistema actual",
    ],
    lessons: {
      "Activos del mundo real (RWA)":
        "Qué activos se están tokenizando, por qué ahora y cuánto valor hay ya en la cadena.",
      "NFTs más allá del arte":
        "Certificados, entradas, títulos y derechos: el NFT como prueba de propiedad.",
      "Representación on-chain":
        "Cómo se vincula un token al activo y al derecho legal que representa.",
      "Casos de uso reales":
        "Fondos monetarios, bonos y deuda privada tokenizados que ya operan.",
    },
  },
  regulation: {
    level: "Intermedio",
    description:
      "Desde el 1 de julio de 2026, operar con criptoactivos en la UE exige licencia MiCA. Este módulo explica el marco europeo, las obligaciones antiblanqueo, cómo se clasifica un token y qué supone el cumplimiento normativo en la práctica.",
    audience: "Perfiles de derecho, empresa y cualquiera que quiera emprender en el sector.",
    prerequisites: "Dinero y Bitcoin.",
    reviewed: REVIEWED,
    outcomes: [
      "Clasificar un token como ART, EMT, otro criptoactivo o instrumento financiero",
      "Explicar qué exige MiCA a un proveedor de servicios (CASP) para obtener licencia",
      "Aplicar la Travel Rule a una transferencia entre dos proveedores",
      "Identificar las obligaciones fiscales de un inversor residente en España",
      "Redactar el índice de un white paper conforme a MiCA",
    ],
    lessons: {
      "MiCA en perspectiva":
        "El primer marco integral del mundo para criptoactivos: alcance, fases y fin del periodo transitorio.",
      "AML / KYC":
        "Identificar al cliente y seguir el rastro del dinero: el paquete antiblanqueo de la UE.",
      "Clasificación de tokens":
        "La pregunta que decide qué ley se aplica: ¿qué es jurídicamente este token?",
      "Compliance en la práctica":
        "Lo que hace cada día un equipo de cumplimiento en un proveedor de criptoactivos.",
    },
  },
  building: {
    level: "Intermedio",
    description:
      "El módulo práctico: montas un entorno profesional con Foundry, escribes y pruebas un contrato, lo despliegas en una red de pruebas y publicas una pequeña dApp. Al terminar tienes un proyecto propio que enseñar.",
    audience: "Quien quiera construir; no hace falta ser ingeniero, sí tener paciencia.",
    prerequisites: "Smart contracts.",
    reviewed: REVIEWED,
    outcomes: [
      "Configurar un proyecto Foundry y compilarlo",
      "Escribir tests unitarios y de fuzzing para un contrato",
      "Desplegar y verificar un contrato en una testnet",
      "Conectar un frontend a un contrato desplegado",
      "Publicar una dApp y documentarla en un repositorio",
    ],
    lessons: {
      "Entorno de desarrollo con Foundry":
        "Instalar las herramientas, crear el proyecto y entender su estructura.",
      "Tu primer contrato":
        "De la idea al código: un contrato pequeño, legible y seguro.",
      "Tests y despliegue":
        "Demostrar que el contrato hace lo que dice y llevarlo a una red de pruebas.",
      "Publica una mini dApp":
        "Una interfaz web que cualquiera puede usar con su wallet.",
    },
  },
  cryptography: {
    level: "Intro",
    description:
      "Toda blockchain se apoya en tres piezas criptográficas: funciones hash, firmas digitales y árboles de Merkle. En este módulo entiendes cómo funcionan, qué garantizan y qué no, y por qué los ordenadores cuánticos son una amenaza a largo plazo que ya se está preparando.",
    audience: "Cualquier perfil; no hace falta saber matemáticas avanzadas.",
    prerequisites: "Dinero y Bitcoin.",
    reviewed: REVIEWED,
    outcomes: [
      "Calcular y verificar el hash de un dato y explicar el efecto avalancha",
      "Explicar qué demuestra una firma digital y qué no",
      "Comprobar a mano una prueba de Merkle",
      "Comparar una multifirma con una firma umbral (MPC)",
      "Evaluar el riesgo cuántico de una dirección según si su clave pública es visible",
    ],
  },
  custody: {
    level: "Intro",
    description:
      "En cripto, quien controla la clave controla el dinero. Este módulo explica los tipos de wallet, cómo funcionan y se guardan las frases semilla, cómo se monta una multifirma, qué exige MiCA a los custodios y cómo evitar el engaño que más dinero hace perder: firmar sin saber qué se firma.",
    audience: "Cualquier perfil. Imprescindible antes de usar DeFi con dinero real.",
    prerequisites: "Dinero y Bitcoin y Criptografía.",
    reviewed: REVIEWED,
    outcomes: [
      "Elegir el tipo de wallet adecuado según el importe y el uso",
      "Explicar cómo una frase semilla BIP-39 recupera todas las claves de una wallet",
      "Configurar una multifirma 2 de 3 en una red de pruebas",
      "Identificar las obligaciones de custodia del artículo 75 de MiCA",
      "Detectar una solicitud de firma maliciosa antes de aprobarla",
      "Diseñar un plan de recuperación y herencia comprensible para terceros",
    ],
  },
  scaling: {
    level: "Intermedio",
    description:
      "Las capas 2 han hecho que una transacción en Ethereum cueste céntimos, pero han fragmentado el ecosistema en decenas de redes conectadas por puentes. Este módulo explica los rollups, la disponibilidad de datos, cómo se clasifica el riesgo de una L2 y por qué los puentes han sufrido algunos de los mayores robos de la historia.",
    audience: "Perfiles técnicos y de producto, y cualquiera que use varias redes.",
    prerequisites: "Ethereum.",
    reviewed: REVIEWED,
    outcomes: [
      "Comparar rollups optimistas y ZK por seguridad, coste y tiempo de retirada",
      "Interpretar la etapa (0, 1 o 2) de una L2 en L2BEAT",
      "Explicar por qué la disponibilidad de datos es la pieza crítica de un rollup",
      "Evaluar el modelo de confianza de un puente antes de usarlo",
      "Distinguir mensajería por clientes ligeros de mensajería por validadores",
    ],
  },
  ecosystems: {
    level: "Intermedio",
    description:
      "Bitcoin y Ethereum no son las únicas redes relevantes. Este módulo recorre Solana, Cosmos y Polkadot, las capas que se construyen sobre Bitcoin y las redes permisionadas como Hyperledger, Alastria o EBSI, y termina con un marco de diez preguntas para comparar cualquier cadena con datos.",
    audience: "Cualquier perfil que tenga que elegir dónde construir o invertir.",
    prerequisites: "Blockchain y Ethereum.",
    reviewed: REVIEWED,
    outcomes: [
      "Explicar cómo ejecuta Solana transacciones en paralelo y qué exige a sus validadores",
      "Comparar el modelo de appchains de Cosmos con la seguridad compartida de Polkadot",
      "Identificar quién custodia los bitcoins en un producto de «DeFi sobre Bitcoin»",
      "Decidir cuándo un consorcio necesita una red permisionada y cuándo basta una base de datos",
      "Evaluar una cadena con un marco de diez preguntas y fuentes verificables",
    ],
  },
};

export const trackInfo: Record<string, CourseInfo & { hours: number }> = {
  developer: {
    level: "Avanzado",
    hours: 30,
    description:
      "El itinerario para quien quiere desarrollar contratos de nivel profesional: Solidity a fondo, testing con Foundry, integración con protocolos DeFi y, sobre todo, seguridad. Termina con un protocolo propio probado, desplegado y verificado.",
    audience: "Estudiantes de informática, telecomunicaciones o perfiles autodidactas con base de programación.",
    prerequisites: "Fundamentals completo, en especial Smart contracts y Construye tu dApp.",
    reviewed: REVIEWED,
    outcomes: [
      "Diseñar el almacenamiento de un contrato para minimizar el gas",
      "Escribir tests de fuzzing e invariantes con Foundry",
      "Integrar un swap, un préstamo y un oráculo sin romper sus supuestos",
      "Detectar las familias de vulnerabilidades más comunes en una revisión de código",
      "Desplegar un protocolo con cobertura de tests de al menos el 90 %",
    ],
  },
  defi: {
    level: "Intermedio",
    hours: 20,
    description:
      "Un itinerario para entender los mercados descentralizados como lo haría un analista: matemáticas de los AMMs, modelos de tipos de interés, diseño de stablecoins y un marco de riesgos para evaluar cualquier protocolo antes de poner dinero.",
    audience: "Perfiles de economía, finanzas, ADE e ingeniería.",
    prerequisites: "Fundamentals, en especial DeFi.",
    reviewed: REVIEWED,
    outcomes: [
      "Calcular la pérdida impermanente de una posición de liquidez",
      "Modelar el tipo de interés de un mercado de préstamo según su utilización",
      "Explicar qué rompe la paridad de una stablecoin en cada diseño",
      "Evaluar un protocolo con un marco de riesgos de contrato, oráculo, MEV y gobernanza",
      "Redactar un informe de due diligence de un protocolo real",
    ],
  },
  "token-engineering": {
    level: "Avanzado",
    hours: 25,
    description:
      "Diseñar un token es diseñar una economía: incentivos, emisión, gobernanza. Este itinerario aplica teoría de juegos y simulación por agentes para que una economía de token se pruebe antes de lanzarse, no después.",
    audience: "Perfiles de economía, matemáticas, ingeniería y producto.",
    prerequisites: "Fundamentals, en especial DeFi.",
    reviewed: REVIEWED,
    outcomes: [
      "Aplicar diseño de mecanismos a un problema de incentivos",
      "Construir un calendario de emisión y vesting y justificarlo",
      "Montar una simulación por agentes y hacer un barrido de parámetros",
      "Comparar mecanismos de gobernanza por su resistencia a la captura",
    ],
  },
  business: {
    level: "Intro",
    hours: 15,
    description:
      "Blockchain explicado para quien toma decisiones: qué problemas resuelve de verdad, qué modelos de negocio funcionan, cómo crear productos sobre activos tokenizados y cómo llevarlos al mercado dentro del marco regulatorio.",
    audience: "Perfiles de ADE, marketing, consultoría y emprendimiento. Sin requisitos técnicos.",
    prerequisites: "Recomendado: Dinero y Bitcoin, Blockchain y Tokenización de Fundamentals.",
    reviewed: REVIEWED,
    outcomes: [
      "Decidir con un marco objetivo si un problema necesita una blockchain",
      "Explicar cómo captura valor un protocolo frente a una aplicación",
      "Construir el caso de negocio de un producto tokenizado",
      "Elegir entre red pública y permisionada según requisitos y regulación",
    ],
  },
  legal: {
    level: "Intermedio",
    hours: 20,
    description:
      "El itinerario jurídico: MiCA título a título, el nuevo paquete antiblanqueo europeo, la clasificación de tokens y la hoja de ruta para obtener una licencia de proveedor de servicios. Con el foco puesto en España y la CNMV.",
    audience: "Estudiantes de Derecho, ADE y perfiles de compliance.",
    prerequisites: "Regulación, de Fundamentals.",
    reviewed: REVIEWED,
    outcomes: [
      "Localizar en MiCA la obligación aplicable a un caso concreto",
      "Explicar el papel de la AMLA y la Travel Rule en las transferencias cripto",
      "Razonar la clasificación de un token con el test de la ESMA",
      "Trazar la hoja de ruta de una licencia CASP ante la CNMV",
      "Redactar un memo de clasificación de un token",
    ],
  },
  bitcoin: {
    level: "Intermedio",
    hours: 20,
    description:
      "Bitcoin como lo entiende un desarrollador del protocolo: cómo se construyen y validan las transacciones, qué cambiaron SegWit y Taproot, por qué ejecutar tu propio nodo, cómo funciona Lightning y cómo se diseña una custodia multifirma con recuperación. Todo se practica en signet, la red de pruebas de Bitcoin.",
    audience: "Perfiles técnicos y curiosos que quieren entender Bitcoin por dentro; también juristas y financieros que trabajan con custodia.",
    prerequisites: "Dinero y Bitcoin, Criptografía y Wallets y custodia, de Fundamentals.",
    reviewed: REVIEWED,
    outcomes: [
      "Leer y validar a mano los scripts de una transacción de Bitcoin",
      "Explicar qué resolvieron SegWit y Taproot y cómo se activaron",
      "Ejecutar un nodo propio y distinguir reglas de consenso de política de mempool",
      "Abrir un canal de Lightning y explicar por qué los intermediarios no pueden robar",
      "Diseñar una custodia multifirma con ruta de recuperación usando miniscript",
    ],
  },
  security: {
    level: "Avanzado",
    hours: 30,
    description:
      "El oficio de auditor de contratos inteligentes: metodología de revisión, familias de vulnerabilidades con casos reales, análisis estático, fuzzing y verificación formal, ataques propios de DeFi y respuesta a incidentes. Termina con una auditoría completa y un informe profesional.",
    audience: "Developers con experiencia en Solidity que quieren dedicarse a la seguridad o participar en concursos de auditoría.",
    prerequisites: "Itinerario Desarrollo, o experiencia equivalente con Solidity y Foundry.",
    reviewed: REVIEWED,
    outcomes: [
      "Planificar una auditoría y escribir el modelo de amenazas de un protocolo",
      "Identificar las principales familias de vulnerabilidades y demostrarlas con pruebas de concepto",
      "Usar Slither, fuzzing de invariantes y ejecución simbólica en un flujo de trabajo real",
      "Analizar ataques DeFi basados en flash loans, oráculos y gobernanza",
      "Redactar un informe de auditoría con severidades justificadas",
    ],
  },
  institutional: {
    level: "Intermedio",
    hours: 20,
    description:
      "Cómo están entrando los activos digitales en la banca y los bancos centrales: capital y custodia según Basilea y MiCA, el debate entre stablecoins, depósitos tokenizados y CBDC, el euro digital, la liquidación de activos tokenizados con dinero de banco central y los productos que ya se venden a clientes.",
    audience: "Estudiantes de ADE, Economía, Finanzas y Derecho, y profesionales de banca.",
    prerequisites: "Fundamentals, en especial Tokenización y Regulación.",
    reviewed: REVIEWED,
    outcomes: [
      "Calcular el capital que exige a un banco una exposición a criptoactivos según Basilea",
      "Evaluar stablecoins, depósitos tokenizados y CBDC con las pruebas de unicidad, elasticidad e integridad",
      "Explicar el diseño del euro digital y en qué punto está su legislación",
      "Describir cómo se liquidan los activos tokenizados con dinero de banco central",
      "Preparar un informe para el comité de riesgos de un banco",
    ],
  },
  "zero-knowledge": {
    level: "Avanzado",
    hours: 25,
    description:
      "Demostrar sin revelar: las pruebas de conocimiento cero, las matemáticas que las sostienen, los grandes sistemas de prueba (Groth16, PLONK, STARK), cómo se escribe y audita un circuito y sus aplicaciones en escalabilidad, identidad y privacidad, incluido su encaje con la normativa antiblanqueo.",
    audience: "Perfiles de matemáticas, informática y telecomunicaciones, y developers con interés en criptografía.",
    prerequisites: "Criptografía y Smart contracts, de Fundamentals. Ayuda saber programar.",
    reviewed: REVIEWED,
    outcomes: [
      "Explicar completitud, solidez y conocimiento cero con ejemplos",
      "Operar en cuerpos finitos y entender por qué los sistemas ZK usan polinomios",
      "Comparar Groth16, PLONK y STARK por tamaño, coste y supuestos de seguridad",
      "Escribir un circuito en Noir y detectar restricciones insuficientes",
      "Analizar el equilibrio entre privacidad y cumplimiento en aplicaciones reales",
    ],
  },
};
