/** Comprobaciones de las etapas de los itinerarios nuevos (Bitcoin, Security, Institutional Finance, Zero-Knowledge). */
import type { QuizQuestion } from "./quizzes";

type Q = QuizQuestion;

const bitcoin: Q[][] = [
  [
    {
      q: "¿Qué comprueba un nodo en cada entrada de una transacción?",
      options: [
        "Que el remitente está identificado",
        "Que gasta un UTXO existente y no gastado, y que su script satisface la condición de esa salida",
        "Que la comisión es superior al 1 %",
        "Que la dirección de destino es nueva",
      ],
      answer: 1,
      explain: "El nodo valida la existencia del UTXO, la ausencia de doble gasto y el script de desbloqueo.",
    },
    {
      q: "¿Qué hace OP_CHECKSEQUENCEVERIFY (CSV)?",
      options: [
        "Exige que pase un número de bloques desde que se confirmó la salida",
        "Verifica una firma Schnorr",
        "Comprueba el saldo de la dirección",
        "Fija la comisión mínima",
      ],
      answer: 0,
      explain: "Es un timelock relativo; CLTV es el absoluto. Lightning depende de los relativos.",
    },
    {
      q: "¿Por qué Script no tiene bucles?",
      options: [
        "Por un error de diseño",
        "Para que cualquier nodo sepa de antemano cuánto cuesta verificar un script",
        "Porque Bitcoin no admite condiciones",
        "Para ahorrar espacio en disco",
      ],
      answer: 1,
      explain: "Sin bucles, la verificación siempre termina y su coste es predecible.",
    },
  ],
  [
    {
      q: "¿Qué problema resolvió SegWit en 2017?",
      options: [
        "La maleabilidad de las transacciones",
        "El consumo energético",
        "La privacidad de los importes",
        "El límite de 21 millones",
      ],
      answer: 0,
      explain: "Al separar las firmas, el identificador de la transacción ya no puede cambiarse sin invalidarla, algo que necesitaba Lightning.",
    },
    {
      q: "En una salida Taproot que se gasta por la ruta de clave, ¿qué ve la cadena?",
      options: [
        "Todas las condiciones alternativas",
        "La lista de firmantes",
        "Una única firma Schnorr",
        "El importe en texto claro y el nombre del titular",
      ],
      answer: 2,
      explain: "Las condiciones alternativas solo se revelan si se usan; si todo va bien, parece un pago normal.",
    },
    {
      q: "¿Cómo se activaron SegWit y Taproot?",
      options: [
        "Como hard forks",
        "Como soft forks compatibles con los nodos antiguos",
        "Por votación de una fundación",
        "Por decisión de los exchanges",
      ],
      answer: 1,
      explain: "Ambos endurecieron las reglas de forma compatible, aunque su proceso de activación fue muy distinto.",
    },
  ],
  [
    {
      q: "¿Qué ganas ejecutando tu propio nodo?",
      options: [
        "Recompensas de minería",
        "Verificar tú mismo los pagos y las reglas, y más privacidad",
        "Transacciones gratis",
        "Más bitcoins",
      ],
      answer: 1,
      explain: "No dependes de un tercero para saber si te han pagado ni revelas tus direcciones a un servidor ajeno.",
    },
    {
      q: "Cambiar la política de mempool de tu nodo:",
      options: [
        "Cambia las reglas de consenso de Bitcoin",
        "Solo cambia qué transacciones no confirmadas retransmite tu nodo",
        "Requiere permiso de Bitcoin Core",
        "Invalida los bloques antiguos",
      ],
      answer: 1,
      explain: "La política es local; un bloque válido se acepta aunque contenga transacciones que tu nodo no habría retransmitido.",
    },
    {
      q: "¿Qué cambió Bitcoin Core 30 (2025) que generó debate?",
      options: [
        "El límite de 21 millones",
        "El límite por defecto de los datos en salidas OP_RETURN",
        "El algoritmo de minería",
        "El tiempo entre bloques",
      ],
      answer: 1,
      explain: "Amplió el límite de retransmisión de datos OP_RETURN; parte de la comunidad pasó a usar Bitcoin Knots.",
    },
  ],
  [
    {
      q: "¿Qué ocurre si tu contraparte cierra un canal de Lightning con un estado antiguo?",
      options: [
        "Pierdes tus fondos",
        "Puedes reclamar todos los fondos del canal con una transacción de castigo",
        "El canal queda congelado para siempre",
        "Lightning devuelve el dinero a los mineros",
      ],
      answer: 1,
      explain: "Para eso hay que vigilar la cadena, tú o un watchtower.",
    },
    {
      q: "¿Qué impide que un nodo intermedio se quede con un pago enrutado?",
      options: [
        "La confianza",
        "Los HTLC: solo cobra si se revela el secreto del destinatario",
        "Un seguro",
        "La ley",
      ],
      answer: 1,
      explain: "El pago es atómico a lo largo de la ruta.",
    },
    {
      q: "¿Qué hace falta para recibir pagos por Lightning?",
      options: ["Nada", "Liquidez entrante: fondos de otros en tu lado del canal", "Un nodo minero", "Una dirección Taproot"],
      answer: 1,
      explain: "Un canal que abres tú solo tiene capacidad de envío al principio.",
    },
  ],
  [
    {
      q: "¿Qué protege una ruta de recuperación con timelock?",
      options: [
        "Frente a un robo de las claves principales",
        "Frente a la pérdida de las claves principales",
        "Frente a las comisiones altas",
        "Frente a la inflación",
      ],
      answer: 1,
      explain: "Si los fondos no se mueven en un plazo, basta una clave de respaldo. No protege de quien ya tiene las claves principales.",
    },
    {
      q: "¿Para qué sirve miniscript?",
      options: [
        "Para minar con menos energía",
        "Para escribir y analizar de forma segura políticas de gasto complejas",
        "Para comprimir bloques",
        "Para crear tokens",
      ],
      answer: 1,
      explain: "Permite comprobar automáticamente el coste y la corrección de una política.",
    },
    {
      q: "¿Qué hay que guardar además de las semillas en una wallet multifirma?",
      options: ["El descriptor de la wallet", "La contraseña del correo", "El PIN del móvil", "Nada"],
      answer: 0,
      explain: "Sin el descriptor (claves públicas y política) no se puede reconstruir la wallet.",
    },
  ],
];

const security: Q[][] = [
  [
    {
      q: "¿Qué se hace primero en una auditoría profesional?",
      options: [
        "Ejecutar todas las herramientas automáticas",
        "Fijar el alcance y entender el protocolo para construir el modelo de amenazas",
        "Escribir el informe",
        "Desplegar el contrato",
      ],
      answer: 1,
      explain: "Sin entender qué debe hacer el protocolo no se distingue un hallazgo real de un aviso irrelevante.",
    },
    {
      q: "¿Qué garantiza una auditoría?",
      options: [
        "Que el código no tiene fallos",
        "Que un equipo buscó fallos durante un tiempo limitado",
        "Que el protocolo está asegurado",
        "Que cumple la normativa",
      ],
      answer: 1,
      explain: "Reduce el riesgo; no lo elimina.",
    },
    {
      q: "¿De qué depende la severidad de un hallazgo?",
      options: ["De su longitud", "Del impacto y de la probabilidad de explotación", "Del autor del código", "Del precio del token"],
      answer: 1,
      explain: "La mayoría de las firmas combinan ambos factores en una matriz.",
    },
  ],
  [
    {
      q: "¿Cuál de estas familias causa más pérdidas según los informes del sector?",
      options: ["Errores tipográficos", "Control de acceso deficiente", "Comentarios incorrectos", "Variables mal nombradas"],
      answer: 1,
      explain: "Funciones críticas sin protección o inicializadores abiertos están detrás de muchos grandes robos.",
    },
    {
      q: "¿Qué explota un ataque de inflación en una bóveda ERC-4626?",
      options: [
        "La reentrancy",
        "El redondeo hacia abajo de las participaciones tras inflar los activos con una donación",
        "Un oráculo",
        "Una firma repetida",
      ],
      answer: 1,
      explain: "Se mitiga con participaciones virtuales o un depósito inicial.",
    },
    {
      q: "¿Qué debe incluir una firma fuera de la cadena para no poder reutilizarse?",
      options: ["Un emoji", "Un nonce, un plazo y el identificador de la cadena", "El nombre del usuario", "Nada"],
      answer: 1,
      explain: "Sin esos campos, la misma firma puede presentarse de nuevo o en otra red.",
    },
  ],
  [
    {
      q: "¿Qué necesita un fuzzer para encontrar fallos de lógica?",
      options: ["Más memoria", "Invariantes que expresen qué debe cumplirse siempre", "Acceso a la red principal", "Un oráculo"],
      answer: 1,
      explain: "El fuzzer busca entradas que rompan una propiedad; sin propiedad no sabe qué buscar.",
    },
    {
      q: "¿Qué ofrece la verificación formal frente al fuzzing?",
      options: [
        "Más velocidad",
        "Una demostración de que la propiedad se cumple para todas las entradas",
        "Menos falsos positivos de estilo",
        "Despliegue automático",
      ],
      answer: 1,
      explain: "El fuzzing prueba muchas entradas; la verificación formal las cubre todas, si la especificación es correcta.",
    },
    {
      q: "Slither no da ningún aviso. ¿Qué puedes concluir?",
      options: [
        "El código es seguro",
        "Que no contiene los patrones que Slither reconoce",
        "Que no hace falta auditoría",
        "Que el compilador falló",
      ],
      answer: 1,
      explain: "El análisis estático no entiende la intención del protocolo.",
    },
  ],
  [
    {
      q: "En un ataque con flash loan, ¿dónde está la vulnerabilidad?",
      options: [
        "En el protocolo que presta",
        "En el protocolo que confía en un precio o estado manipulable",
        "En Ethereum",
        "En la wallet del atacante",
      ],
      answer: 1,
      explain: "El flash loan solo financia el ataque.",
    },
    {
      q: "¿Cómo se defiende una DAO de que alguien pida prestados tokens para votar?",
      options: [
        "Prohibiendo votar",
        "Contando los votos con una instantánea anterior a la propuesta y con timelocks",
        "Subiendo el precio del token",
        "Eliminando la tesorería",
      ],
      answer: 1,
      explain: "Si el voto se mide antes de la propuesta, tokens prestados después no cuentan.",
    },
    {
      q: "¿Por qué un contrato no debería calcular precios a partir de su propio saldo de tokens?",
      options: [
        "Porque es más caro",
        "Porque cualquiera puede alterarlo con una transferencia directa (ataque de donación)",
        "Porque no se puede leer",
        "Porque lo prohíbe Solidity",
      ],
      answer: 1,
      explain: "La contabilidad interna evita que donaciones externas distorsionen los cálculos.",
    },
  ],
  [
    {
      q: "¿Qué es SEAL 911?",
      options: [
        "Un número de emergencias de la policía",
        "Un grupo de respuesta de investigadores de seguridad para protocolos atacados",
        "Un exchange",
        "Una auditora privada",
      ],
      answer: 1,
      explain: "Forma parte de la Security Alliance y coordina ayuda urgente.",
    },
    {
      q: "¿Qué enseñó el robo a Bybit sobre las multifirmas?",
      options: [
        "Que no sirven",
        "Que los firmantes deben verificar cada transacción con herramientas independientes de la interfaz",
        "Que basta con una firma",
        "Que hay que usar más dispositivos iguales",
      ],
      answer: 1,
      explain: "La interfaz manipulada mostraba una operación distinta de la que se firmaba.",
    },
    {
      q: "Durante un ataque en curso, ¿para qué sirve una función de pausa bien gobernada?",
      options: ["Para nada", "Para limitar el daño mientras se analiza el incidente", "Para cobrar comisiones", "Para cambiar el código sin aviso"],
      answer: 1,
      explain: "Debe estar en manos de una multifirma con procedimientos claros.",
    },
  ],
];

const institutional: Q[][] = [
  [
    {
      q: "Según el estándar de Basilea, ¿en qué grupo suelen quedar Bitcoin y Ether?",
      options: ["Grupo 1a", "Grupo 1b", "Grupo 2", "Están excluidos"],
      answer: 2,
      explain: "El Grupo 1 se reserva a activos tradicionales tokenizados y stablecoins que cumplen requisitos estrictos.",
    },
    {
      q: "¿Qué implica una ponderación de riesgo del 1.250 %?",
      options: [
        "Que no consume capital",
        "Que el banco debe mantener capital por el importe íntegro de la exposición",
        "Que se puede apalancar 12,5 veces",
        "Que está prohibida",
      ],
      answer: 1,
      explain: "1.250 % × 8 % = 100 %.",
    },
    {
      q: "Bajo MiCA, ¿qué necesita un banco para ofrecer custodia de criptoactivos?",
      options: ["Una licencia CASP nueva", "Notificarlo a su autoridad competente", "Nada", "Autorización del BCE"],
      answer: 1,
      explain: "Las entidades de crédito pueden prestar servicios de criptoactivos mediante notificación.",
    },
  ],
  [
    {
      q: "¿Qué tres pruebas usa el BIS para evaluar una forma de dinero?",
      options: [
        "Velocidad, coste y privacidad",
        "Unicidad, elasticidad e integridad",
        "Liquidez, solvencia y rentabilidad",
        "Seguridad, escala y descentralización",
      ],
      answer: 1,
      explain: "Su informe de 2025 concluye que las stablecoins no superan las tres.",
    },
    {
      q: "¿Qué es un depósito tokenizado?",
      options: [
        "Una stablecoin emitida por una fintech",
        "Dinero de banco comercial representado en un registro distribuido",
        "Una CBDC",
        "Un fondo monetario",
      ],
      answer: 1,
      explain: "Mantiene la regulación y la garantía de un depósito bancario.",
    },
    {
      q: "¿Por qué una stablecoin totalmente respaldada es poco «elástica»?",
      options: [
        "Porque cambia de precio",
        "Porque solo crece si alguien entrega antes los fondos equivalentes; no puede crear crédito",
        "Porque es ilegal",
        "Porque no se puede transferir",
      ],
      answer: 1,
      explain: "Los bancos aportan elasticidad al crear depósitos al prestar.",
    },
  ],
  [
    {
      q: "¿Qué sería el euro digital?",
      options: [
        "Una criptomoneda del BCE",
        "Dinero de banco central para el público en formato digital",
        "Una stablecoin privada",
        "Una tarjeta de crédito europea",
      ],
      answer: 1,
      explain: "Sería el equivalente digital del efectivo, emitido por el Eurosistema.",
    },
    {
      q: "¿Para qué se proponen los límites de tenencia del euro digital?",
      options: [
        "Para cobrar comisiones",
        "Para evitar una salida masiva de depósitos de los bancos",
        "Para controlar el gasto",
        "Para cumplir con DAC8",
      ],
      answer: 1,
      explain: "Protegen la financiación de la banca, sobre todo en momentos de crisis.",
    },
    {
      q: "A octubre de 2026, ¿en qué punto está el Reglamento del euro digital?",
      options: [
        "En vigor desde 2024",
        "En negociación entre Parlamento, Consejo y Comisión",
        "Rechazado definitivamente",
        "Sin propuesta legislativa",
      ],
      answer: 1,
      explain: "El Consejo fijó su posición en 2025 y el Parlamento su mandato en 2026; queda el acuerdo final.",
    },
  ],
  [
    {
      q: "¿Por qué la liquidación de activos tokenizados necesita dinero en la misma plataforma?",
      options: [
        "Por estética",
        "Para que activo y pago se intercambien a la vez (entrega contra pago)",
        "Para cobrar menos impuestos",
        "Porque lo exige el RGPD",
      ],
      answer: 1,
      explain: "Si el pago va por otro sistema, vuelve el riesgo de que una parte cumpla y la otra no.",
    },
    {
      q: "¿Qué es Pontes?",
      options: [
        "Una stablecoin del BCE",
        "La solución del Eurosistema para liquidar operaciones de plataformas DLT contra dinero de banco central",
        "Un exchange español",
        "Un protocolo de Bitcoin",
      ],
      answer: 1,
      explain: "Es la línea a corto plazo; Appia es la visión a largo plazo.",
    },
    {
      q: "¿Qué explora el Proyecto Agorá del BIS?",
      options: [
        "Una CBDC mundial",
        "Una plataforma común de depósitos tokenizados y dinero mayorista de banco central para pagos transfronterizos",
        "Prohibir las stablecoins",
        "Un nuevo índice bursátil",
      ],
      answer: 1,
      explain: "Reúne a siete bancos centrales y decenas de entidades privadas.",
    },
  ],
  [
    {
      q: "¿Qué tiene quien compra un ETF de bitcoin al contado?",
      options: [
        "Bitcoins que puede retirar a su wallet",
        "Participaciones de un fondo que custodia bitcoins",
        "Un derivado sobre bitcoin",
        "Acciones de una minera",
      ],
      answer: 1,
      explain: "El fondo custodia los bitcoins; el inversor tiene participaciones.",
    },
    {
      q: "¿Por qué en Europa no se venden ETF de bitcoin como los estadounidenses?",
      options: [
        "Porque bitcoin está prohibido",
        "Porque la normativa UCITS no permite invertir directamente en criptoactivos; se usan ETP y ETN",
        "Porque no hay demanda",
        "Porque lo impide MiCA",
      ],
      answer: 1,
      explain: "Los ETP y ETN tienen otra estructura jurídica y, en el caso de los ETN, riesgo de crédito del emisor.",
    },
    {
      q: "¿Qué permite la norma contable FASB ASU 2023-08?",
      options: [
        "Valorar ciertos criptoactivos a valor razonable",
        "No declarar criptoactivos",
        "Tratarlos como efectivo",
        "Amortizarlos en un año",
      ],
      answer: 0,
      explain: "Antes solo se reconocían las pérdidas por deterioro, lo que penalizaba a las empresas.",
    },
  ],
];

const zk: Q[][] = [
  [
    {
      q: "¿Qué garantiza la solidez de una prueba?",
      options: [
        "Que el probador honesto siempre convence",
        "Que no se puede demostrar algo falso salvo con probabilidad despreciable",
        "Que no se revela nada",
        "Que la prueba es pequeña",
      ],
      answer: 1,
      explain: "Es la propiedad de seguridad central de cualquier sistema de prueba.",
    },
    {
      q: "¿Para qué sirve la transformación de Fiat-Shamir?",
      options: [
        "Para cifrar la prueba",
        "Para convertir una prueba interactiva en no interactiva usando un hash",
        "Para comprimir circuitos",
        "Para generar claves",
      ],
      answer: 1,
      explain: "Sustituye las preguntas aleatorias del verificador por un hash de la conversación.",
    },
    {
      q: "En la cueva de Alí Babá, tras 20 rondas, ¿qué probabilidad tiene un tramposo de pasar?",
      options: ["La mitad", "Una entre 20", "Menos de una entre un millón", "Cero exactamente"],
      answer: 2,
      explain: "(1/2)^20 ≈ 1 entre 1.048.576.",
    },
  ],
  [
    {
      q: "En el cuerpo de 7 elementos, ¿cuánto vale 3 × 5?",
      options: ["15", "1", "8", "0"],
      answer: 1,
      explain: "15 mod 7 = 1, así que 5 es el inverso de 3.",
    },
    {
      q: "¿Qué permite el lema de Schwartz-Zippel?",
      options: [
        "Comprobar una identidad entre polinomios evaluándolos en un punto aleatorio",
        "Factorizar números grandes",
        "Generar claves privadas",
        "Ordenar transacciones",
      ],
      answer: 0,
      explain: "Dos polinomios distintos casi nunca coinciden en un punto aleatorio de un cuerpo grande.",
    },
    {
      q: "¿Qué ventaja tiene FRI frente a KZG?",
      options: [
        "Pruebas más pequeñas",
        "No necesita configuración de confianza y resiste ataques cuánticos",
        "Usa emparejamientos",
        "Es más antiguo",
      ],
      answer: 1,
      explain: "Se basa solo en funciones hash, a cambio de pruebas más grandes.",
    },
  ],
  [
    {
      q: "¿Qué inconveniente principal tiene Groth16?",
      options: [
        "Pruebas enormes",
        "Necesita una configuración de confianza específica para cada circuito",
        "No se puede verificar en Ethereum",
        "No es de conocimiento cero",
      ],
      answer: 1,
      explain: "A cambio, sus pruebas son las más pequeñas (unos 200 bytes).",
    },
    {
      q: "¿Qué aportó PLONK?",
      options: [
        "Una configuración de confianza universal y actualizable",
        "Pruebas sin hash",
        "La eliminación de los circuitos",
        "Resistencia cuántica",
      ],
      answer: 0,
      explain: "Una sola ceremonia sirve para cualquier circuito hasta cierto tamaño.",
    },
    {
      q: "¿Cuándo es segura una configuración de confianza multiparte?",
      options: [
        "Si todos los participantes son honestos",
        "Si al menos un participante destruye su secreto",
        "Si la organiza una empresa grande",
        "Nunca",
      ],
      answer: 1,
      explain: "Basta un participante honesto para que nadie conozca el secreto completo.",
    },
  ],
  [
    {
      q: "¿Cuál es el error más peligroso en un circuito?",
      options: [
        "Un nombre de variable confuso",
        "Una restricción que falta, que permite demostrar afirmaciones falsas",
        "Un comentario desactualizado",
        "Una prueba demasiado grande",
      ],
      answer: 1,
      explain: "El circuito compila y verifica, pero acepta pruebas de cosas falsas.",
    },
    {
      q: "En Circom, ¿qué hace el operador <--?",
      options: ["Asigna y restringe", "Solo asigna, sin restringir", "Solo restringe", "Compara"],
      answer: 1,
      explain: "Usarlo sin la restricción correspondiente es una fuente habitual de vulnerabilidades.",
    },
    {
      q: "¿Por qué los sistemas ZK suelen usar Poseidon en lugar de SHA-256?",
      options: [
        "Porque SHA-256 está roto",
        "Porque Poseidon cuesta muchas menos restricciones en un circuito",
        "Porque Poseidon es más antiguo",
        "Porque lo exige Ethereum",
      ],
      answer: 1,
      explain: "SHA-256 usa operaciones de bits, muy caras en aritmética de cuerpos finitos.",
    },
  ],
  [
    {
      q: "¿Usan los rollups ZK la propiedad de conocimiento cero para ocultar datos?",
      options: [
        "Sí, todos son privados",
        "En general no: usan la prueba para verificar de forma barata y publican sus datos",
        "Solo los optimistas",
        "No usan pruebas",
      ],
      answer: 1,
      explain: "El nombre viene de la técnica, no de la privacidad.",
    },
    {
      q: "¿Qué permite la divulgación selectiva con ZK?",
      options: [
        "Publicar todos los datos de un documento",
        "Demostrar una propiedad de un documento (por ejemplo, la mayoría de edad) sin revelar el resto",
        "Falsificar documentos",
        "Cifrar el documento",
      ],
      answer: 1,
      explain: "El verificador comprueba la firma del emisor dentro de la prueba sin ver el documento.",
    },
    {
      q: "Desde julio de 2027, el Reglamento (UE) 2024/1624 prohíbe a los proveedores de criptoactivos:",
      options: [
        "Usar pruebas ZK",
        "Gestionar cuentas anónimas y criptoactivos que mejoran el anonimato",
        "Operar con Ethereum",
        "Ofrecer stablecoins",
      ],
      answer: 1,
      explain: "No prohíbe la criptografía ZK, pero exige que el proveedor pueda identificar a sus clientes.",
    },
  ],
];

const byTrack: Record<string, Q[][]> = {
  bitcoin,
  security,
  institutional,
  "zero-knowledge": zk,
};

export const newStageQuizzes: Record<string, Q[]> = Object.fromEntries(
  Object.entries(byTrack).flatMap(([slug, stages]) => stages.map((qs, i) => [`${slug}#${i}`, qs])),
);
