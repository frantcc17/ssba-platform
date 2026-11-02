import { s } from "../../academy-subtopics/helpers";
import type { NewTrack } from "./types";

export const securityTrack: NewTrack = {
  slug: "security",
  title: "Seguridad",
  tagline: "Auditar contratos como un profesional: metodología, vulnerabilidades, herramientas e incidentes.",
  sources:
    "A partir del curso de seguridad de Cyfrin Updraft, Secureum, la guía «Building Secure Contracts» de Trail of Bits, el Smart Contract Security Field Guide, el OWASP Smart Contract Top 10, los informes públicos de Code4rena e Immunefi y el marco de respuesta de SEAL 911.",
  overview: [
    "Los contratos inteligentes custodian cientos de miles de millones y no se pueden parar para corregirlos. Por eso la seguridad es la especialidad más demandada del sector: auditoras, programas de bug bounty y concursos de auditoría pagan a quien encuentra fallos antes que los atacantes.",
    "Este itinerario enseña el oficio de forma sistemática. Empieza por la metodología (cómo se aborda una revisión y cómo se modela qué puede salir mal), recorre las familias de vulnerabilidades con casos reales, aprende las herramientas profesionales (análisis estático, fuzzing, verificación formal), se adentra en los ataques propios de DeFi y termina con la seguridad operativa y la respuesta a incidentes, porque muchos robos no rompen código, sino claves y procesos.",
    "El proyecto final es una auditoría completa de un repositorio con fallos plantados, con un informe en el formato que usan las firmas profesionales.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "La seguridad es un problema económico: un atacante racional ataca cuando el beneficio esperado supera el coste. Por eso los protocolos ofrecen recompensas de bug bounty proporcionales al dinero en riesgo, de modo que a quien encuentra un fallo le compense más reportarlo que explotarlo. El mercado de la seguridad (auditorías, concursos, seguros) existe porque el coste de un hackeo, en fondos perdidos y en confianza, suele ser muy superior al de prevenirlo.",
    },
    {
      lens: "Legal",
      text: "Explotar un fallo no deja de ser un delito porque el código lo permita: varios atacantes de protocolos DeFi han sido procesados por fraude o manipulación. Los programas de bug bounty definen un marco de puerto seguro para quien investiga de buena fe, y en la UE, el reglamento DORA obliga a las entidades financieras a gestionar el riesgo tecnológico de sus proveedores, incluidas las infraestructuras blockchain que usen. Un auditor debe conocer los límites legales de su trabajo y de sus pruebas.",
    },
    {
      lens: "Ingeniería",
      text: "La ingeniería de seguridad de contratos combina técnicas de la seguridad clásica (modelado de amenazas, revisión de código, pruebas de penetración) con herramientas propias: fuzzers que buscan violaciones de invariantes, analizadores estáticos que reconocen patrones de la EVM y verificadores formales que demuestran propiedades para todas las entradas. Ninguna basta sola; un auditor competente sabe cuándo usar cada una y, sobre todo, entender qué debería hacer el protocolo.",
    },
    {
      lens: "Cypherpunk",
      text: "«Code is law» solo es defendible si el código es correcto. La cultura de la seguridad abierta (informes de auditoría públicos, post-mortems detallados, concursos en los que cualquiera puede participar) es la forma cypherpunk de construir confianza: no se pide fe en una empresa, se publica el código y se invita a todo el mundo a romperlo. Los grupos de respuesta voluntaria como SEAL 911 encarnan esa ética de responsabilidad compartida.",
    },
    {
      lens: "Banca y finanzas",
      text: "Para la banca, los hackeos del sector son una cuestión de riesgo operativo y de reputación. Cuando una entidad integra un protocolo, custodia activos o emite tokens, los supervisores esperan auditorías independientes, controles de acceso a las claves, planes de respuesta y pruebas de continuidad. Los informes anuales de Chainalysis o Immunefi sobre fondos robados son lectura habitual en los comités de riesgos que evalúan la exposición a cripto.",
    },
  ],
  concepts: [
    {
      term: "Modelo de amenazas",
      definition: "Análisis de qué activos protege un sistema, quién podría atacarlo, con qué capacidades y qué controles lo impiden.",
    },
    {
      term: "Invariante",
      definition: "Propiedad que debe cumplirse siempre en un protocolo, por ejemplo, que la suma de saldos no supere los fondos del contrato.",
    },
    {
      term: "Severidad",
      definition: "Clasificación de un hallazgo según su impacto y su probabilidad: crítica, alta, media, baja o informativa.",
    },
    {
      term: "Bug bounty",
      definition: "Programa que recompensa a quien reporta una vulnerabilidad de forma responsable en lugar de explotarla.",
    },
    {
      term: "Post-mortem",
      definition: "Análisis público de un incidente: qué pasó, por qué, cómo se respondió y qué se cambia para que no vuelva a ocurrir.",
    },
  ],
  stages: [
    {
      title: "Modelo de amenazas y metodología",
      detail: "Cómo se aborda una auditoría: alcance, lectura del código, hipótesis de ataque e informe.",
      question: "Te dan 2.000 líneas de Solidity y una semana. ¿Cuál es tu plan para el primer día?",
      content: [
        "Una auditoría profesional empieza antes de leer código. Primero se fija el alcance (qué contratos, qué versión, qué dependencias) y se entiende el protocolo: qué hace, quiénes son sus actores, qué activos custodia y qué supuestos hace sobre el mundo exterior, como los oráculos o los tokens que acepta. El resultado es un modelo de amenazas: una lista de lo que cada actor podría querer hacer y lo que no debería poder hacer.",
        "Después viene la revisión en varias pasadas. Una lectura rápida para entender el flujo, una lectura detallada función por función buscando violaciones de los supuestos, la ejecución de herramientas automáticas y, finalmente, la escritura de pruebas de concepto para cada hipótesis de ataque. Muchos auditores llevan un cuaderno de preguntas abiertas que van cerrando a medida que entienden el código.",
        "El entregable es el informe: cada hallazgo con su severidad, una descripción, el impacto, una prueba de concepto y la recomendación de corrección. Tras la corrección, el auditor revisa los cambios. Una auditoría no garantiza la ausencia de fallos, solo que un equipo competente buscó durante un tiempo limitado.",
      ],
      practice: [
        "Elige un informe público de auditoría (de Trail of Bits, OpenZeppelin o Cyfrin) y analiza su estructura.",
        "Para un protocolo pequeño del repositorio de ejemplos de tu curso, escribe su modelo de amenazas: actores, activos y amenazas.",
        "Formula cinco hipótesis de ataque y cómo comprobarías cada una.",
      ],
      mistakes: [
        "«Lo primero es ejecutar las herramientas.» Sin entender el protocolo, no sabrás distinguir los avisos importantes.",
        "«Si no encuentro nada, el código es seguro.» Solo significa que no lo has encontrado en ese tiempo.",
      ],
      subtopics: [
        s("Clasificación de severidad", [
          "La mayoría de las firmas combinan impacto (pérdida de fondos, bloqueo, fallo de una función) y probabilidad (quién puede explotarlo y con qué coste).",
          "Los concursos de auditoría publican sus criterios: leerlos ayuda a calibrar tus propias clasificaciones.",
        ]),
        s("Preguntas que hacer al equipo", [
          "Qué propiedades consideran críticas, qué partes del código les preocupan, qué ha cambiado desde la última auditoría y qué supuestos hacen sobre los tokens externos.",
          "Las respuestas suelen señalar dónde están los fallos.",
        ]),
        s("Auditoría frente a concurso", [
          "En una auditoría privada, un equipo pequeño revisa el código durante semanas. En un concurso, cientos de investigadores compiten durante días y se paga por hallazgo.",
          "Son complementarios: muchos protocolos hacen ambos.",
        ]),
      ],
    },
    {
      title: "Familias de vulnerabilidades",
      detail: "Reentrancy, control de acceso, aritmética, validación de entradas, oráculos y lógica de negocio.",
      question: "¿Qué tienen en común casi todos los grandes hackeos de contratos?",
      content: [
        "Las vulnerabilidades de contratos se agrupan en familias. El control de acceso deficiente (funciones críticas que cualquiera puede llamar, inicializadores sin proteger) sigue siendo de las causas más frecuentes de pérdidas. La reentrancy aparece cuando un contrato llama a otro antes de actualizar su estado. Los errores de validación de entradas permiten pasar direcciones, cantidades o datos que el código no esperaba.",
        "Otras familias son más sutiles. Los errores de redondeo y precisión permiten, repetidos muchas veces, extraer fondos poco a poco; son la causa de ataques a bóvedas y mercados de préstamo. La manipulación de oráculos explota precios que se pueden mover con poco capital. Y los fallos de lógica de negocio, que no encajan en ningún patrón, son los más difíciles de detectar: el código hace lo que dice, pero lo que dice no es lo que el protocolo necesita.",
        "El OWASP Smart Contract Top 10 y las clasificaciones de las firmas de auditoría ordenan estas familias por frecuencia e impacto. Estudiarlas con casos reales es la forma más rápida de desarrollar intuición: ante una función nueva, el auditor se pregunta qué familia podría aplicarse y lo comprueba.",
      ],
      example: {
        title: "Un error de redondeo en una bóveda",
        steps: [
          "Una bóveda calcula las participaciones como depósito × totalParticipaciones / totalActivos, redondeando hacia abajo.",
          "El atacante es el primero en depositar: deposita 1 wei y recibe 1 participación.",
          "Después transfiere directamente al contrato 1.000 tokens, inflando totalActivos sin emitir participaciones.",
          "El siguiente usuario deposita 999 tokens: 999 × 1 / (1.000 tokens + 1 wei) es menor que 1 y se redondea a 0 participaciones.",
          "El atacante, dueño de la única participación, retira todo el saldo, incluido el depósito de la víctima.",
        ],
      },
      practice: [
        "Lee el OWASP Smart Contract Top 10 y asocia cada categoría a un hackeo real de rekt.news.",
        "Resuelve los niveles de Damn Vulnerable DeFi correspondientes a control de acceso y a oráculos.",
        "Reproduce en Foundry el ataque de inflación del ejemplo y aplica una mitigación (participaciones virtuales o depósito inicial).",
      ],
      mistakes: [
        "«La reentrancy es la vulnerabilidad más común.» Es la más famosa; los fallos de control de acceso y de lógica causan más pérdidas.",
        "«Solidity 0.8 elimina los problemas aritméticos.» Elimina los desbordamientos, no los errores de redondeo.",
      ],
      subtopics: [
        s("Reentrancy de solo lectura", [
          "Un contrato puede leer el estado de otro mientras este está a mitad de una operación, obteniendo un valor inconsistente aunque no haya escrito nada.",
          "Ha afectado a protocolos que leían precios de pools en mitad de una retirada.",
        ]),
        s("Tokens con comportamiento especial", [
          "Tokens con comisión en la transferencia, con rebase, con decimales poco habituales o que no devuelven un valor en transfer rompen supuestos de muchos contratos.",
          "Un protocolo debe declarar qué tokens admite y probarlos.",
        ]),
        s("Firmas y repetición", [
          "Una firma fuera de la cadena que no incluye un nonce, un plazo y el identificador de la cadena puede reutilizarse.",
          "EIP-712 y los permits correctamente implementados evitan este tipo de ataque.",
        ]),
      ],
    },
    {
      title: "Herramientas",
      detail: "Análisis estático, fuzzing de invariantes y verificación formal en un flujo de trabajo real.",
      question: "¿Qué herramienta habría encontrado el fallo que acabas de explotar?",
      content: [
        "El análisis estático examina el código sin ejecutarlo. Slither, de Trail of Bits, detecta en segundos decenas de patrones conocidos y genera gráficos de herencia y de llamadas que ayudan a entender un proyecto grande. Su límite es que no entiende la intención del protocolo y produce falsos positivos que hay que revisar.",
        "El fuzzing genera miles de entradas o secuencias de llamadas para intentar romper una propiedad. Foundry y Echidna permiten escribir invariantes (por ejemplo, «el precio de la participación nunca baja») y buscar contraejemplos. Es la técnica con mejor relación entre esfuerzo y hallazgos para un auditor, porque convierte el modelo de amenazas en pruebas ejecutables.",
        "La verificación formal demuestra matemáticamente que una propiedad se cumple para todas las entradas posibles. Herramientas como Certora, Halmos o el SMTChecker de Solidity se usan en los componentes más críticos. Exigen especificar con precisión qué debe cumplirse, lo que a menudo revela fallos de diseño antes incluso de ejecutarlas.",
      ],
      practice: [
        "Ejecuta Slither sobre un repositorio de ejemplo y clasifica sus avisos en reales y falsos positivos.",
        "Escribe tres invariantes para una bóveda ERC-4626 y ejecútalas con el fuzzer de Foundry.",
        "Prueba Halmos sobre una función sencilla y compara su resultado con el del fuzzing.",
      ],
      mistakes: [
        "«Si Slither no da avisos, el código es seguro.» Solo no tiene los patrones que Slither conoce.",
        "«El fuzzing sin invariantes sirve.» El fuzzer necesita saber qué propiedad comprobar.",
      ],
      subtopics: [
        s("Fuzzing con estado", [
          "Un fuzzer con estado llama a varias funciones en secuencia, como lo haría un usuario o un atacante, y comprueba el invariante tras cada llamada.",
          "Los handlers acotan qué llamadas tienen sentido para que el fuzzer no pierda el tiempo con entradas absurdas.",
        ]),
        s("Ejecución simbólica", [
          "En lugar de valores concretos, la ejecución simbólica trata las entradas como variables y explora todos los caminos del código.",
          "Halmos y Mythril la aplican a contratos de la EVM.",
        ]),
        s("Integración continua", [
          "Los equipos maduros ejecutan análisis estático y fuzzing en cada cambio del repositorio.",
          "Así, una regresión de seguridad se detecta antes de llegar a una auditoría.",
        ]),
      ],
    },
    {
      title: "Vulnerabilidades DeFi",
      detail: "Flash loans, manipulación de precios, MEV, puentes y ataques de gobernanza.",
      question: "¿Cómo pide prestado un atacante cien millones sin colateral para robar otros diez?",
      content: [
        "DeFi añade vulnerabilidades económicas a las de código. Con un flash loan, un atacante obtiene sin colateral una cantidad enorme durante una sola transacción. Con ella puede mover el precio de un pool poco líquido, usar ese precio falso como referencia en otro protocolo (para pedir prestado más de lo que debería o liquidar a otros) y devolver el préstamo en la misma transacción, quedándose el beneficio.",
        "La composabilidad multiplica los riesgos: un protocolo hereda los fallos de los que integra. Un cambio en un token, un oráculo o un pool del que depende puede romper supuestos que eran válidos cuando se auditó. Los puentes, que custodian grandes cantidades con modelos de validación a menudo débiles, han sufrido algunos de los mayores robos.",
        "La gobernanza también es superficie de ataque. Si los tokens de voto se pueden pedir prestados, un atacante puede reunir votos suficientes para aprobar una propuesta que vacíe la tesorería. Los protocolos se defienden con instantáneas de votos anteriores a la propuesta, quórums, timelocks y consejos de seguridad con poder de veto.",
      ],
      practice: [
        "Lee el post-mortem de un ataque con flash loan en rekt.news y dibuja la secuencia de llamadas.",
        "Reproduce en un test de fork una manipulación de precio de un pool con poca liquidez.",
        "Revisa la gobernanza de un protocolo y comprueba si sus votos se cuentan con una instantánea previa.",
      ],
      mistakes: [
        "«El flash loan es la vulnerabilidad.» Es solo la financiación del ataque; el fallo está en el protocolo que confía en un precio manipulable.",
        "«Una auditoría vale para siempre.» Las integraciones y los cambios posteriores invalidan sus conclusiones.",
      ],
      subtopics: [
        s("Ataques de donación", [
          "Transferir tokens directamente a un contrato, sin pasar por sus funciones, puede alterar sus cálculos de precio o de participaciones.",
          "Los contratos deben llevar la contabilidad interna en lugar de leer su saldo.",
        ]),
        s("Liquidaciones y oráculos", [
          "Un oráculo lento en un mercado volátil puede impedir liquidaciones a tiempo y dejar deuda incobrable, o permitir liquidaciones injustas si se manipula.",
          "Los protocolos combinan varios oráculos y límites de variación para protegerse.",
        ]),
        s("Exploits entre cadenas", [
          "Los mensajes falsificados en un puente pueden emitir tokens sin respaldo en la cadena de destino.",
          "Revisar cómo se verifica cada mensaje es la parte central de la auditoría de un puente.",
        ]),
      ],
    },
    {
      title: "Seguridad operativa y respuesta a incidentes",
      detail: "Claves, despliegues, monitorización y qué hacer en las primeras horas de un hackeo.",
      question: "Son las tres de la mañana y tu protocolo está siendo vaciado. ¿Qué haces en los próximos diez minutos?",
      content: [
        "Muchos de los mayores robos no explotan el código, sino las operaciones: claves de administración en un portátil comprometido, multifirmas con firmantes que aprueban sin verificar, despliegues con parámetros equivocados o interfaces web manipuladas. La seguridad operativa cubre todo eso: dónde y cómo se guardan las claves, quién puede desplegar o actualizar, cómo se verifican las transacciones antes de firmar y cómo se protege la web y el DNS.",
        "La monitorización permite reaccionar a tiempo. Servicios como Forta, OpenZeppelin Defender o paneles propios vigilan transacciones sospechosas: grandes retiradas, cambios de propietario, llamadas a funciones de pausa. Un protocolo maduro tiene un plan de respuesta escrito: quién decide pausar, cómo se coordina el equipo, cómo se comunica a los usuarios y con quién se contacta.",
        "SEAL 911, de la Security Alliance, es un grupo de respuesta de emergencia formado por investigadores de seguridad que ayudan a los protocolos atacados. Su marco de puerto seguro permite, en algunos casos, que investigadores autorizados rescaten fondos antes que el atacante. Tras el incidente, un buen post-mortem público explica qué pasó y qué se ha cambiado.",
      ],
      practice: [
        "Lee el marco de puerto seguro de SEAL y anota qué condiciones debe cumplir un rescate.",
        "Redacta el plan de respuesta de un protocolo ficticio: roles, primeros pasos, comunicación y contactos.",
        "Elige un post-mortem reciente y evalúa la calidad de su respuesta en las primeras 24 horas.",
      ],
      mistakes: [
        "«La función de pausa es centralización innecesaria.» Bien gobernada, es la herramienta que limita el daño de un ataque en curso.",
        "«Comunicar el incidente empeora la situación.» El silencio genera pánico y rumores; la comunicación clara protege a los usuarios.",
      ],
      subtopics: [
        s("Gestión de claves de administración", [
          "Las claves con poder sobre un protocolo deben estar en multifirmas con dispositivos hardware, firmantes independientes y verificación de cada transacción con herramientas distintas de la interfaz habitual.",
          "El caso Bybit (2025) es el ejemplo de referencia de lo que ocurre si no se hace.",
        ]),
        s("Seguridad del frontend", [
          "Ataques a proveedores de DNS, a librerías de JavaScript o a servicios de despliegue han servido páginas falsas desde dominios legítimos.",
          "Los protocolos usan bloqueos de registro, revisiones de dependencias y versiones de la web verificables.",
        ]),
        s("Ingeniería social", [
          "Ofertas de empleo falsas, documentos con malware y perfiles profesionales inventados son la puerta de entrada más habitual de los grupos más sofisticados.",
          "La formación del equipo es un control de seguridad tan importante como una auditoría.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Auditoría completa de un repositorio con fallos plantados e informe profesional.",
      question: "¿Podrías firmar un informe de auditoría que un protocolo publicara con tu nombre?",
      content: [
        "El proyecto final es una auditoría completa. Recibes un repositorio de un protocolo DeFi de tamaño medio con vulnerabilidades plantadas de distintas familias y severidades. Tu trabajo es encontrar el máximo número posible, demostrarlas con pruebas de concepto en Foundry y documentarlas en un informe con el formato de una firma profesional.",
        "La evaluación compara tus hallazgos con la lista de fallos plantados, pero también valora la calidad del informe: claridad, severidades bien justificadas, pruebas reproducibles y recomendaciones útiles. Un informe de este nivel es un portfolio válido para concursos de auditoría y procesos de selección.",
      ],
      practice: [
        "Día 1: lee la documentación, fija el alcance y escribe el modelo de amenazas.",
        "Días 2-6: revisión manual, herramientas e invariantes; una prueba de concepto por hallazgo.",
        "Día 7: redacta el informe y revisa la severidad de cada hallazgo.",
      ],
      mistakes: [
        "«Reportar todo como crítico.» Las severidades infladas restan credibilidad.",
        "«Un hallazgo sin prueba de concepto.» Sin PoC, el equipo puede descartarlo.",
      ],
      project: {
        brief:
          "Audita un repositorio de un protocolo DeFi con vulnerabilidades plantadas: encuentra, demuestra y documenta los fallos con el formato de una firma profesional.",
        deliverable:
          "Informe de auditoría (resumen, alcance, metodología, hallazgos con severidad, PoC y recomendaciones) y repositorio con las pruebas de concepto en Foundry.",
        rubric: [
          { criterion: "Hallazgos", excellent: "Encuentra los fallos críticos y altos y la mayoría de los medios." },
          { criterion: "Pruebas de concepto", excellent: "Cada hallazgo relevante tiene una PoC reproducible en Foundry." },
          { criterion: "Severidad", excellent: "Clasificaciones justificadas por impacto y probabilidad." },
          { criterion: "Informe", excellent: "Claro, estructurado y con recomendaciones aplicables." },
        ],
      },
      subtopics: [
        s("Formato del informe", [
          "Resumen ejecutivo, alcance y versión revisada, metodología, tabla de hallazgos y, para cada uno: título, severidad, descripción, impacto, PoC y recomendación.",
          "Los informes públicos de las grandes firmas son la mejor plantilla.",
        ]),
        s("De la práctica a los concursos", [
          "Tras el proyecto, participa en un concurso de Code4rena, Sherlock o Cantina. Al principio importa más aprender de los informes finales que ganar premios.",
          "Comparar tus hallazgos con los de otros es la forma más rápida de mejorar.",
        ]),
        s("Ética profesional", [
          "Un auditor no explota los fallos que encuentra, respeta la confidencialidad del cliente y comunica de forma responsable.",
          "La reputación es el principal activo de un profesional de la seguridad.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [
    { url: "https://www.youtube.com/watch?v=pUWmJ86X_do", source: "Cyfrin · Patrick Collins", lang: "en" },
    { url: "https://www.youtube.com/watch?v=BdSiiBIHOP0", source: "EthCC · Trail of Bits", lang: "en" },
  ],
  bibliography: [
    {
      title: "Smart Contract Security Course",
      author: "Cyfrin Updraft",
      year: 2025,
      publisher: "Cyfrin",
      url: "https://updraft.cyfrin.io",
      tier: "industria",
      required: true,
      note: "El curso gratuito de auditoría más completo, con auditorías guiadas.",
    },
    {
      title: "Building Secure Contracts",
      author: "Trail of Bits",
      year: 2025,
      publisher: "secure-contracts.com",
      url: "https://secure-contracts.com",
      tier: "industria",
      required: true,
      note: "Guías de desarrollo seguro y de uso de Slither, Echidna y otras herramientas.",
    },
    {
      title: "Smart Contract Security Field Guide",
      author: "Dominik Muhs",
      year: 2025,
      publisher: "scsfg.io",
      url: "https://scsfg.io",
      tier: "industria",
      note: "Referencia de vulnerabilidades con ejemplos de código y mitigaciones.",
    },
    {
      title: "OWASP Smart Contract Top 10",
      author: "OWASP Foundation",
      year: 2025,
      publisher: "owasp.org",
      url: "https://owasp.org/www-project-smart-contract-top-10/",
      tier: "industria",
      note: "Las diez categorías de vulnerabilidad más relevantes, ordenadas por impacto.",
    },
    {
      title: "Slither: static analyzer for Solidity",
      author: "Trail of Bits / Crytic",
      year: 2025,
      publisher: "GitHub",
      url: "https://github.com/crytic/slither",
      tier: "primaria",
      note: "La herramienta de análisis estático de referencia.",
    },
    {
      title: "Damn Vulnerable DeFi",
      author: "The Red Guild (@tinchoabbate)",
      year: 2025,
      publisher: "damnvulnerabledefi.xyz",
      url: "https://www.damnvulnerabledefi.xyz",
      tier: "industria",
      note: "Retos prácticos de seguridad DeFi.",
    },
    {
      title: "Code4rena audit reports",
      author: "Code4rena",
      year: 2026,
      publisher: "code4rena.com",
      url: "https://code4rena.com/reports",
      tier: "industria",
      note: "Cientos de informes públicos de concursos de auditoría.",
    },
    {
      title: "Security Alliance (SEAL) · SEAL 911 y Safe Harbor",
      author: "Security Alliance",
      year: 2025,
      publisher: "securityalliance.org",
      url: "https://securityalliance.org",
      tier: "industria",
      note: "Respuesta de emergencia y marco de puerto seguro para rescates.",
    },
    {
      title: "Reglamento (UE) 2022/2554 (DORA)",
      author: "Parlamento Europeo y Consejo",
      year: 2022,
      publisher: "Diario Oficial de la Unión Europea",
      url: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
      tier: "normativa",
      note: "Las obligaciones de resiliencia operativa digital del sector financiero.",
    },
    {
      title: "Crypto hacking and stolen funds 2025",
      author: "Chainalysis",
      year: 2025,
      publisher: "Chainalysis",
      url: "https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2025/",
      tier: "industria",
      note: "Datos del año sobre robos, actores y vectores de ataque.",
    },
  ],
};
