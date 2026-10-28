/**
 * Tests de autoevaluación de Blockchain Fundamentals.
 * Un aprobado (≥ 70 %) marca el módulo como completado en el Passport.
 */
import { extraQuizzes } from "./quizzes-bank";
import { newQuizzes } from "./quizzes-new";
import { stageQuizzes } from "./quizzes-stages";
import { newStageQuizzes } from "./quizzes-stages-new";

export type QuizQuestion = {
  q: string;
  options: string[];
  /** Índice de la opción correcta. */
  answer: number;
  explain: string;
};

/** Nota mínima para aprobar (fracción de aciertos). */
export const PASS_RATIO = 0.7;

const baseQuizzes: Record<string, QuizQuestion[]> = {
  "money-bitcoin": [
    {
      q: "¿Qué problema resuelve Bitcoin que el dinero digital anterior no podía sin un intermediario?",
      options: [
        "El cifrado de las comunicaciones",
        "El doble gasto",
        "La inflación de las divisas fiat",
        "La lentitud de las transferencias SWIFT",
      ],
      answer: 1,
      explain:
        "Bitcoin ordena las transacciones en un registro público único, así una unidad no se puede gastar dos veces sin un tercero de confianza.",
    },
    {
      q: "¿Cuál es el límite máximo de bitcoins que existirán?",
      options: ["100 millones", "21 millones", "No hay límite", "210.000"],
      answer: 1,
      explain:
        "El subsidio por bloque se reduce a la mitad cada 210.000 bloques (~4 años) hasta que la emisión se agota cerca de 21 millones.",
    },
    {
      q: "¿Cómo se demuestra la propiedad de unos fondos en Bitcoin?",
      options: [
        "Con usuario y contraseña en un banco",
        "Firmando la transacción con la clave privada asociada a la dirección",
        "Con el DNI del titular",
        "Mediante un notario",
      ],
      answer: 1,
      explain:
        "La red verifica la firma digital contra la dirección de origen: quien controla la clave privada controla los fondos.",
    },
  ],
  blockchain: [
    {
      q: "¿Qué vincula un bloque con el anterior en una blockchain?",
      options: [
        "Su número de orden",
        "El hash criptográfico del bloque anterior, incluido en la cabecera",
        "La dirección IP del minero",
        "La marca de tiempo del reloj local",
      ],
      answer: 1,
      explain:
        "Como el hash depende de todo el contenido, alterar un bloque antiguo rompe el encadenamiento de todos los posteriores.",
    },
    {
      q: "Diferencia principal entre Proof of Work y Proof of Stake:",
      options: [
        "PoW bloquea capital; PoS gasta energía",
        "PoW gasta energía en cómputo; PoS bloquea capital y penaliza (slashing) el mal comportamiento",
        "Son exactamente lo mismo",
        "PoS no tiene validadores",
      ],
      answer: 1,
      explain:
        "Ethereum pasó a PoS en 2022, reduciendo el consumo ~99,9 % y habilitando finalidad explícita.",
    },
    {
      q: "¿Qué es la finalidad en Proof of Work?",
      options: [
        "Instantánea al incluir la transacción",
        "Probabilística: más confirmaciones, menos probable una reversión",
        "Nunca se alcanza",
        "La decide un comité",
      ],
      answer: 1,
      explain:
        "En PoW la seguridad crece con el trabajo acumulado encima del bloque; en el PoS de Ethereum la finalidad es explícita cada dos épocas.",
    },
  ],
  ethereum: [
    {
      q: "¿Qué distingue una cuenta externa (EOA) de una cuenta de contrato?",
      options: [
        "Solo se diferencian en el saldo",
        "La EOA la controla una clave privada y puede iniciar transacciones; la de contrato la controla su código",
        "La de contrato puede iniciar transacciones por sí sola",
        "Las EOA no pueden recibir ether",
      ],
      answer: 1,
      explain: "Toda acción en Ethereum arranca en una transacción firmada por una EOA.",
    },
    {
      q: "¿Para qué sirve el gas?",
      options: [
        "Para cifrar la transacción",
        "Para medir y pagar el coste computacional y frenar bucles infinitos",
        "Para elegir el validador",
        "Para nada, es simbólico",
      ],
      answer: 1,
      explain:
        "Si la transacción se queda sin gas, revierte. Coste total = gas usado × (base fee + priority fee).",
    },
    {
      q: "¿Qué introdujo EIP-1559?",
      options: [
        "Bloques de 2 minutos",
        "Una base fee que se quema más una propina al validador",
        "La prueba de trabajo",
        "Las direcciones multifirma",
      ],
      answer: 1,
      explain:
        "Hace las comisiones más predecibles y liga el uso de la red a la reducción de la oferta de ether.",
    },
  ],
  "smart-contracts": [
    {
      q: "¿Qué estándar define un token fungible en Ethereum?",
      options: ["ERC-721", "ERC-20", "ERC-1155", "ERC-4626"],
      answer: 1,
      explain:
        "ERC-20 fija una interfaz común (transfer, approve, balanceOf) que hace intercambiables los tokens entre aplicaciones.",
    },
    {
      q: "La vulnerabilidad de reentrancy se mitiga sobre todo con:",
      options: [
        "Usar más gas",
        "El patrón checks-effects-interactions: actualizar el estado antes de llamar a contratos externos",
        "Desplegar en una L2",
        "Hacer el contrato más grande",
      ],
      answer: 1,
      explain:
        "El caso The DAO (2016) explotó una llamada externa hecha antes de actualizar el saldo.",
    },
    {
      q: "¿Por qué se usan proxies en algunos contratos?",
      options: [
        "Para ocultar el código",
        "Para poder actualizar la lógica separándola del almacenamiento",
        "Para pagar menos gas siempre",
        "Para evitar los estándares ERC",
      ],
      answer: 1,
      explain:
        "El código desplegado es inmutable; el patrón proxy añade actualizabilidad a cambio de complejidad y superficie de ataque.",
    },
  ],
  defi: [
    {
      q: "En un AMM de producto constante, ¿cómo se fija el precio?",
      options: [
        "Con un libro de órdenes",
        "Por la proporción de reservas de los dos activos del pool (x·y = k)",
        "Lo fija un oráculo central",
        "Lo vota la DAO cada hora",
      ],
      answer: 1,
      explain:
        "El precio se mueve al cambiar las reservas; de ahí el deslizamiento y la pérdida impermanente.",
    },
    {
      q: "¿Qué es la sobrecolateralización en préstamos DeFi?",
      options: [
        "Pedir prestado más de lo que se deposita",
        "Depositar más valor del que se pide prestado para absorber la volatilidad",
        "Un tipo de stablecoin",
        "Un vector de ataque",
      ],
      answer: 1,
      explain: "Si el health factor cae por debajo de 1, la posición se liquida.",
    },
    {
      q: "¿Por qué es crítico el oráculo en un protocolo DeFi?",
      options: [
        "Solo sirve para mostrar gráficos",
        "Si el precio que aporta es manipulable, todo el protocolo que depende de él es vulnerable",
        "Decide quién puede usar el protocolo",
        "Cobra las comisiones",
      ],
      answer: 1,
      explain:
        "Muchos exploits combinan préstamos relámpago con la manipulación de un oráculo débil.",
    },
  ],
  tokenization: [
    {
      q: "¿Qué es la liquidación atómica (DvP) en activos tokenizados?",
      options: [
        "Pagar en varios plazos",
        "La entrega del activo y el pago ocurren en la misma transacción, o no ocurren",
        "Un impuesto sobre la transacción",
        "Liquidar solo los fines de semana",
      ],
      answer: 1,
      explain:
        "Elimina el riesgo de contraparte en la fase de liquidación, sin cámara de compensación.",
    },
    {
      q: "Para valores regulados se suelen usar tokens del tipo:",
      options: [
        "ERC-20 sin restricciones",
        "Permisionados (p. ej. EIP-3643), que solo circulan entre carteras verificadas",
        "NFTs de arte",
        "Ninguno, no se pueden tokenizar",
      ],
      answer: 1,
      explain: "Incorporan controles de identidad y de transferencia on-chain.",
    },
    {
      q: "¿Cuándo aporta menos valor tokenizar?",
      options: [
        "Cuando la liquidación actual es lenta y cara",
        "Cuando solo se añade una capa técnica sobre un proceso que ya funciona bien",
        "Cuando el fraccionamiento abre mercado",
        "Cuando hay que automatizar el pago de cupones",
      ],
      answer: 1,
      explain:
        "McKinsey y el BIS describen un despliegue gradual y selectivo, no una sustitución inmediata de la infraestructura.",
    },
  ],
  regulation: [
    {
      q: "¿Qué regula MiCA?",
      options: [
        "Solo el minado de Bitcoin",
        "La emisión de criptoactivos y la prestación de servicios sobre ellos en la UE",
        "El IVA de las criptomonedas",
        "Únicamente los contratos inteligentes",
      ],
      answer: 1,
      explain:
        "Reglamento (UE) 2023/1114. Deja fuera los instrumentos financieros (MiFID II) y los NFT genuinamente únicos.",
    },
    {
      q: "Un e-money token (EMT) según MiCA está referenciado a:",
      options: [
        "Una cesta de materias primas",
        "Una única moneda oficial",
        "Otro criptoactivo",
        "El oro",
      ],
      answer: 1,
      explain:
        "Los asset-referenced tokens (ART) se referencian a una cesta de monedas, activos o cripto.",
    },
    {
      q: "La travel rule obliga a:",
      options: [
        "Publicar todas las transacciones en un boletín",
        "Transmitir datos de ordenante y beneficiario en las transferencias de criptoactivos",
        "Viajar para abrir una cuenta",
        "Pagar una tasa por transferencia",
      ],
      answer: 1,
      explain: "En la UE se aplica mediante el Reglamento (UE) 2023/1113, sin umbral mínimo.",
    },
  ],
  building: [
    {
      q: "En Foundry, ¿con qué herramienta se ejecutan las pruebas?",
      options: ["cast", "forge", "anvil", "npm"],
      answer: 1,
      explain:
        "forge compila y testea (en Solidity); cast interactúa con contratos y anvil es el nodo local.",
    },
    {
      q: "¿Qué es una prueba de invariante?",
      options: [
        "Un test que solo se ejecuta una vez",
        "Una propiedad que debe cumplirse en cualquier estado y que el fuzzer intenta violar",
        "Una prueba de rendimiento",
        "Un despliegue en mainnet",
      ],
      answer: 1,
      explain: 'Ejemplo: "la suma de balances es igual al totalSupply".',
    },
    {
      q: "¿Dónde se despliega un contrato antes de pasar a mainnet?",
      options: [
        "En producción directamente",
        "En una testnet (p. ej. Sepolia), con las claves en variables de entorno",
        "En un PDF",
        "En IPFS",
      ],
      answer: 1,
      explain:
        "Las claves privadas y las API keys nunca van en el código ni en el control de versiones.",
    },
  ],
};

/** Pregunta tal como llega al navegador: sin la respuesta ni la explicación. */
export type PublicQuestion = Pick<QuizQuestion, "q" | "options">;

/** Hash FNV-1a de 32 bits: semilla estable a partir del texto de la pregunta. */
function seedOf(text: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Baraja las opciones de forma determinista (siempre igual para la misma
 * pregunta) y recalcula `answer`. Así en los datos se puede escribir la
 * correcta en cualquier posición sin que el test sea predecible, y la
 * corrección en el servidor coincide con el orden que ve el alumno.
 */
function shuffled(question: QuizQuestion): QuizQuestion {
  let state = seedOf(question.q);
  const random = () => {
    // mulberry32
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = question.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...question,
    options: order.map((i) => question.options[i]),
    answer: order.indexOf(question.answer),
  };
}

/**
 * Examen completo de cada módulo (preguntas base + banco ampliado) y
 * comprobaciones de las etapas de itinerario (clave `<itinerario>#<i>`).
 */
export const quizzes: Record<string, QuizQuestion[]> = {
  ...stageQuizzes,
  ...newStageQuizzes,
  ...Object.fromEntries(
    [...new Set([...Object.keys(baseQuizzes), ...Object.keys(extraQuizzes), ...Object.keys(newQuizzes)])].map(
      (slug) => [slug, [...(baseQuizzes[slug] ?? []), ...(extraQuizzes[slug] ?? []), ...(newQuizzes[slug] ?? [])]],
    ),
  ),
};

const shuffledQuizzes: Record<string, QuizQuestion[]> = Object.fromEntries(
  Object.entries(quizzes).map(([slug, qs]) => [slug, qs.map(shuffled)]),
);

/** Test del módulo con las opciones barajadas (incluye respuestas: solo en el servidor). */
export const getQuiz = (slug: string): QuizQuestion[] => shuffledQuizzes[slug] ?? [];

/** Lo que se puede enviar al navegador antes de corregir. */
export const getPublicQuiz = (slug: string): PublicQuestion[] =>
  getQuiz(slug).map(({ q, options }) => ({ q, options }));

/** Corrige un intento. Devuelve null si las respuestas no encajan con el test. */
export function gradeQuiz(slug: string, answers: number[]) {
  const questions = getQuiz(slug);
  if (questions.length === 0 || answers.length !== questions.length) return null;
  if (answers.some((a, i) => !Number.isInteger(a) || a < 0 || a >= questions[i].options.length)) {
    return null;
  }
  const correct = answers.filter((a, i) => a === questions[i].answer).length;
  return { correct, total: questions.length, passed: correct / questions.length >= PASS_RATIO };
}
