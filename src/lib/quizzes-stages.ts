/**
 * Comprobaciones de las etapas de los itinerarios (3 preguntas por etapa de
 * contenido; el proyecto final no lleva). Clave = `<itinerario>#<índice>`.
 */
import type { QuizQuestion } from "./quizzes";

type Q = QuizQuestion;

const developer: Q[][] = [
  [
    {
      q: "¿Qué variable de un contrato cuesta más leer y escribir?",
      options: ["Una variable en memory", "Una variable de storage", "Un parámetro en calldata", "Una constante"],
      answer: 1,
      explain: "storage es persistente: todos los nodos lo guardan para siempre, de ahí su coste.",
    },
    {
      q: "¿Por qué se prefiere msg.sender a tx.origin para el control de acceso?",
      options: [
        "Porque tx.origin no existe en Solidity 0.8",
        "Porque msg.sender es más barato",
        "Porque tx.origin permite que un contrato intermedio actúe en nombre de la víctima",
        "Son equivalentes",
      ],
      answer: 2,
      explain: "Con tx.origin, un contrato malicioso al que llama la víctima pasaría la comprobación.",
    },
    {
      q: "¿Qué ventaja tienen los errores personalizados frente a require con texto?",
      options: ["Ocupan menos bytes y pueden devolver datos", "Se ejecutan antes", "Evitan la reentrancy", "No cuestan gas"],
      answer: 0,
      explain: "Un error personalizado se codifica con 4 bytes de selector más sus parámetros, en lugar de una cadena de texto.",
    },
  ],
  [
    {
      q: "¿Qué comprueba un test de invariante?",
      options: [
        "Que una función devuelve un valor concreto",
        "Que una propiedad se cumple tras cualquier secuencia de llamadas",
        "Que el código compila",
        "Que el gas no supera un límite",
      ],
      answer: 1,
      explain: "El fuzzer llama al contrato en secuencias aleatorias y comprueba que la propiedad nunca se rompe.",
    },
    {
      q: "¿Para qué sirve un test de fork?",
      options: [
        "Para dividir la cadena",
        "Para probar en una copia local del estado real de una red",
        "Para desplegar en dos redes a la vez",
        "Para medir el gas",
      ],
      answer: 1,
      explain: "Permite interactuar con contratos reales, como Uniswap o Aave, sin gastar dinero.",
    },
    {
      q: "¿Por qué hay que fijar el número de bloque en un test de fork?",
      options: [
        "Porque si no el test es más lento",
        "Porque es obligatorio",
        "Para que el resultado no cambie a medida que avanza la red",
        "Para ahorrar gas",
      ],
      answer: 2,
      explain: "El estado de la red cambia en cada bloque; sin fijarlo, el test puede fallar o pasar sin motivo.",
    },
  ],
  [
    {
      q: "Tu contrato hace un swap con amountOutMinimum = 0. ¿Qué riesgo asume?",
      options: ["Ninguno", "Que la transacción falle siempre", "Aceptar cualquier precio, incluido el de un ataque sándwich", "Pagar el doble de gas"],
      answer: 2,
      explain: "Sin un mínimo de salida, un atacante puede empeorar el precio todo lo que quiera.",
    },
    {
      q: "¿Qué debe comprobar un contrato antes de usar un precio de Chainlink?",
      options: ["Que el precio es par", "Que el dato no es demasiado antiguo", "Que lo ha publicado un usuario verificado", "Nada"],
      answer: 1,
      explain: "Si el feed lleva tiempo sin actualizarse, el precio puede no reflejar el mercado.",
    },
    {
      q: "¿Por qué el precio instantáneo de un pool es peligroso como oráculo?",
      options: [
        "Porque se puede manipular con un préstamo flash en la misma transacción",
        "Porque cambia cada hora",
        "Porque solo existe en Ethereum",
        "Porque es siempre más bajo",
      ],
      answer: 0,
      explain: "El atacante mueve el pool, usa el precio falso en tu contrato y lo devuelve en la misma transacción.",
    },
  ],
  [
    {
      q: "¿Qué encuentran mejor las herramientas automáticas como Slither?",
      options: ["Fallos de lógica de negocio", "Patrones de código vulnerables conocidos", "Errores en la economía del token", "Problemas legales"],
      answer: 1,
      explain: "Detectan patrones; los fallos de lógica requieren entender qué debería hacer el protocolo.",
    },
    {
      q: "¿Qué debe incluir un buen informe de hallazgo?",
      options: [
        "Solo el nombre de la vulnerabilidad",
        "Severidad, impacto, prueba de concepto y corrección",
        "El nombre del desarrollador responsable",
        "Una estimación del precio del token",
      ],
      answer: 1,
      explain: "La prueba de concepto demuestra que el fallo es explotable y facilita corregirlo.",
    },
    {
      q: "¿Qué protege el patrón checks-effects-interactions?",
      options: ["La privacidad", "El gas", "Contra la reentrancy", "Contra el front-running"],
      answer: 2,
      explain: "Actualizar el estado antes de llamar a contratos externos impide que estos reentren con un estado obsoleto.",
    },
  ],
  [
    {
      q: "¿Cuántos slots ocupan uint128 a; uint128 b; uint256 c; declarados en ese orden?",
      options: ["Uno", "Dos", "Tres", "Cuatro"],
      answer: 1,
      explain: "a y b se empaquetan en un slot de 32 bytes; c ocupa otro.",
    },
    {
      q: "¿Para qué es ideal el almacenamiento transitorio (EIP-1153)?",
      options: [
        "Para guardar saldos de usuarios",
        "Para datos que solo deben durar una transacción, como un cerrojo de reentrancy",
        "Para guardar el código del contrato",
        "Para los eventos",
      ],
      answer: 1,
      explain: "Se borra al terminar la transacción y cuesta 100 de gas por operación.",
    },
    {
      q: "¿Qué ocurre con las variables declaradas constant o immutable?",
      options: ["Ocupan un slot cada una", "Se guardan en memory", "Se incrustan en el bytecode y no ocupan storage", "Se pueden cambiar con un proxy"],
      answer: 2,
      explain: "Su valor forma parte del código, así que leerlas es muy barato.",
    },
  ],
];

const defi: Q[][] = [
  [
    {
      q: "¿Cuándo se materializa la pérdida impermanente?",
      options: [
        "Siempre que se aporta liquidez",
        "Al retirar la liquidez con un precio distinto del de entrada",
        "Solo en stablecoins",
        "Nunca, es teórica",
      ],
      answer: 1,
      explain: "Si el precio vuelve al de entrada desaparece; si retiras con otro precio, se convierte en real.",
    },
    {
      q: "¿Qué ventaja tiene la liquidez concentrada de Uniswap v3?",
      options: [
        "No tiene pérdida impermanente",
        "Más comisiones por capital mientras el precio está en el rango elegido",
        "No necesita oráculos",
        "Es gratuita",
      ],
      answer: 1,
      explain: "El capital trabaja solo en un rango; fuera de él, la posición deja de cobrar.",
    },
    {
      q: "¿Para qué está optimizado StableSwap (Curve)?",
      options: ["Para tokens muy volátiles", "Para NFTs", "Para activos que deberían cotizar casi igual, como stablecoins", "Para préstamos"],
      answer: 2,
      explain: "Su curva es casi plana cerca del equilibrio, lo que reduce el deslizamiento entre activos similares.",
    },
  ],
  [
    {
      q: "¿Qué pasa con el tipo de interés cuando la utilización de un mercado supera el punto óptimo?",
      options: ["Baja", "No cambia", "Sube con mucha más pendiente", "Se fija en cero"],
      answer: 2,
      explain: "La curva por tramos encarece el préstamo para atraer depósitos y desincentivar nuevos préstamos.",
    },
    {
      q: "¿Quién ejecuta las liquidaciones en Aave?",
      options: ["Un empleado de Aave", "Cualquiera, a cambio de un descuento sobre el colateral", "El banco central", "Nadie: se cancelan solas"],
      answer: 1,
      explain: "Los liquidadores compiten por cerrar las posiciones en riesgo y se quedan una bonificación.",
    },
    {
      q: "¿Qué es la deuda incobrable en un protocolo de préstamo?",
      options: [
        "Deuda que no se ha pagado a tiempo",
        "Deuda cuyo colateral ya vale menos que ella y no se liquidó a tiempo",
        "Deuda de usuarios anónimos",
        "Deuda en stablecoins",
      ],
      answer: 1,
      explain: "Si el colateral cae demasiado rápido, la liquidación no cubre la deuda y el protocolo asume la pérdida.",
    },
  ],
  [
    {
      q: "¿Por qué USDC perdió brevemente su paridad en marzo de 2023?",
      options: [
        "Por un hackeo de su contrato",
        "Porque parte de sus reservas estaban en Silicon Valley Bank, que quebró",
        "Por un fallo de Ethereum",
        "Porque se dejó de emitir",
      ],
      answer: 1,
      explain: "El mercado dudó de que esas reservas estuvieran disponibles; la paridad se recuperó al garantizarse los depósitos.",
    },
    {
      q: "¿Qué sostiene la paridad de una stablecoin con colateral cripto como DAI?",
      options: [
        "Reservas en un banco",
        "Un colateral superior a la deuda y las liquidaciones automáticas",
        "Un algoritmo sin colateral",
        "La garantía de un Estado",
      ],
      answer: 1,
      explain: "Cada unidad está respaldada por más valor en cripto, y las posiciones se liquidan si el margen se reduce.",
    },
    {
      q: "¿Qué rompió el diseño de TerraUSD?",
      options: [
        "Un error de código",
        "Una espiral: cada canje emitía más LUNA, cuyo precio caía y debilitaba la confianza",
        "Una prohibición regulatoria",
        "Un ataque del 51 %",
      ],
      answer: 1,
      explain: "El mecanismo funcionó como estaba programado; el diseño económico era frágil bajo presión.",
    },
  ],
  [
    {
      q: "Un protocolo está auditado. ¿Qué puedes concluir?",
      options: [
        "Que no tiene vulnerabilidades",
        "Que alguien revisó su código en un momento dado; el riesgo se reduce, no desaparece",
        "Que está asegurado",
        "Que está regulado",
      ],
      answer: 1,
      explain: "Muchos hackeos se produjeron en protocolos auditados o tras cambios posteriores a la auditoría.",
    },
    {
      q: "¿Qué riesgo añade operar con un protocolo en otra cadena a través de un puente?",
      options: ["Ninguno", "El riesgo del propio puente", "Solo un mayor coste de gas", "Riesgo fiscal"],
      answer: 1,
      explain: "Si el puente falla, los tokens puenteados pueden perder su respaldo.",
    },
    {
      q: "¿En qué consiste un ataque de gobernanza?",
      options: [
        "En hackear la web del protocolo",
        "En reunir votos suficientes, a veces prestados, para aprobar una propuesta maliciosa",
        "En denunciar al protocolo",
        "En votar en contra de todo",
      ],
      answer: 1,
      explain: "Por eso los protocolos serios usan timelocks y umbrales de quórum.",
    },
  ],
  [
    {
      q: "¿Para qué sirve la tasa de financiación de un futuro perpetuo?",
      options: [
        "Para pagar al exchange",
        "Para mantener su precio cerca del precio del activo subyacente",
        "Para cubrir el gas",
        "Para pagar dividendos",
      ],
      answer: 1,
      explain: "Si el perpetuo cotiza por encima, los largos pagan a los cortos, y al revés.",
    },
    {
      q: "Con un apalancamiento de 10×, ¿qué caída aproximada liquida un largo?",
      options: ["Un 1 %", "Algo menos de un 10 %", "Un 50 %", "Un 100 %"],
      answer: 1,
      explain: "Con 10× el margen es del 10 %, y las comisiones y el margen de mantenimiento acercan aún más la liquidación.",
    },
    {
      q: "En la UE, ¿qué norma rige los derivados sobre criptoactivos?",
      options: ["MiCA", "MiFID II", "DAC8", "Ninguna"],
      answer: 1,
      explain: "Son instrumentos financieros; MiCA no cubre los derivados.",
    },
  ],
];

const tokenEngineering: Q[][] = [
  [
    {
      q: "¿Qué es un ataque Sybil en un airdrop?",
      options: [
        "Robar la clave de un usuario",
        "Crear muchas identidades falsas para recibir varias asignaciones",
        "Vender el token nada más recibirlo",
        "Votar dos veces",
      ],
      answer: 1,
      explain: "Si recibir tokens es gratis, compensa crear miles de wallets.",
    },
    {
      q: "En diseño de mecanismos, ¿para quién se diseñan las reglas?",
      options: [
        "Para el usuario ideal",
        "Para el participante que optimiza su propio beneficio",
        "Para los fundadores",
        "Para el regulador",
      ],
      answer: 1,
      explain: "Un buen mecanismo funciona aunque cada participante busque su interés.",
    },
    {
      q: "¿Qué suele pasar con los usuarios atraídos solo por incentivos altos?",
      options: ["Se quedan para siempre", "Se van cuando el incentivo baja", "Compran más tokens", "Se convierten en desarrolladores"],
      answer: 1,
      explain: "Es el capital mercenario: sigue al rendimiento, no al producto.",
    },
  ],
  [
    {
      q: "¿Qué dato anticipa mejor la presión vendedora sobre un token?",
      options: ["Su oferta máxima", "El calendario de desbloqueos de la oferta no circulante", "Su logo", "Su número de seguidores"],
      answer: 1,
      explain: "Los desbloqueos aumentan la oferta disponible para vender.",
    },
    {
      q: "¿Cuándo crea valor la quema de tokens?",
      options: [
        "Siempre",
        "Cuando procede de ingresos reales del protocolo",
        "Cuando la decide la gobernanza",
        "Nunca",
      ],
      answer: 1,
      explain: "Quemar tokens emitidos para quemarlos no cambia nada; quemar con ingresos reduce la oferta con una fuente real.",
    },
    {
      q: "En una economía de token, un «sumidero» es:",
      options: ["Una fuente de emisión", "Un mecanismo que retira tokens de la circulación", "Un exchange", "Un tipo de wallet"],
      answer: 1,
      explain: "Quema, bloqueo o staking retiran oferta; la emisión la añade.",
    },
  ],
  [
    {
      q: "¿Qué ofrece una simulación por agentes de una economía de token?",
      options: ["La predicción del precio", "La exploración de escenarios y del comportamiento del sistema bajo distintos supuestos", "Una auditoría del código", "Una licencia"],
      answer: 1,
      explain: "Muestra cómo responde el diseño, no qué precio tendrá.",
    },
    {
      q: "¿Para qué sirve un barrido de parámetros?",
      options: [
        "Para borrar el modelo",
        "Para ver cómo cambia el resultado al variar los parámetros y encontrar los críticos",
        "Para ahorrar gas",
        "Para elegir el nombre del token",
      ],
      answer: 1,
      explain: "Identifica a qué parámetros es más sensible el sistema y dónde se rompe.",
    },
    {
      q: "¿Qué herramienta de simulación usa BlockScience?",
      options: ["Foundry", "cadCAD", "Remix", "Slither"],
      answer: 1,
      explain: "cadCAD es un marco de simulación de sistemas complejos usado en token engineering.",
    },
  ],
  [
    {
      q: "¿Qué problema tiene «un token, un voto»?",
      options: ["Es demasiado lento", "Da el poder a quien más tokens tiene", "No funciona en Ethereum", "Es ilegal"],
      answer: 1,
      explain: "Es una gobernanza plutocrática.",
    },
    {
      q: "En el voto cuadrático, el coste de emitir n votos es:",
      options: ["n", "n²", "√n", "Fijo"],
      answer: 1,
      explain: "Cada voto adicional cuesta más, lo que da más peso a la intensidad de muchas personas que al capital de pocas.",
    },
    {
      q: "¿Qué defiende la «minimización de la gobernanza»?",
      options: [
        "Votar todo en la cadena",
        "Reducir al mínimo lo que se decide por votación para no crear puntos de captura",
        "Eliminar los tokens",
        "Dar el control a los fundadores",
      ],
      answer: 1,
      explain: "Cuantas menos palancas haya, menos se pueden capturar.",
    },
  ],
  [
    {
      q: "¿Qué tenían en común OlympusDAO y Terra-LUNA?",
      options: [
        "Eran stablecoins",
        "Un rendimiento financiado con emisión que dependía de que entrara capital nuevo",
        "Estaban en Bitcoin",
        "Estaban reguladas",
      ],
      answer: 1,
      explain: "Funcionaron mientras crecían; cuando dejó de entrar capital, la emisión hundió el precio.",
    },
    {
      q: "¿Qué da veCRV a quien bloquea CRV?",
      options: ["Intereses fijos", "Poder de voto para dirigir las emisiones de Curve", "Acciones de Curve", "Un NFT"],
      answer: 1,
      explain: "Por eso los protocolos compitieron por acumular voto: las Curve wars.",
    },
    {
      q: "¿Qué premia la financiación retroactiva de Optimism?",
      options: ["Lo que un proyecto promete", "El impacto que un proyecto ya ha aportado", "La antigüedad", "El número de tokens"],
      answer: 1,
      explain: "Invierte la lógica habitual de financiar por promesas.",
    },
  ],
];

const business: Q[][] = [
  [
    {
      q: "¿Cuándo no hace falta una blockchain?",
      options: [
        "Cuando varias partes desconfían entre sí",
        "Cuando existe un tercero en el que todos confían para llevar el registro",
        "Cuando hay que compartir datos",
        "Nunca",
      ],
      answer: 1,
      explain: "Con un tercero de confianza, una base de datos es más barata y rápida.",
    },
    {
      q: "¿Qué garantiza una blockchain sobre los datos que registra?",
      options: ["Que son verdaderos", "Que no se han alterado después de registrarse", "Que son privados", "Que son gratis"],
      answer: 1,
      explain: "Garantiza integridad, no veracidad: registra lo que se le introduce.",
    },
    {
      q: "¿Qué diagrama ayuda a decidir si un caso necesita blockchain?",
      options: ["El de Gantt", "El de Wüst y Gervais (2018)", "El de Pareto", "El de Porter"],
      answer: 1,
      explain: "Su artículo «Do you need a blockchain?» propone un árbol de decisión.",
    },
  ],
  [
    {
      q: "¿Qué propone la tesis de los «fat protocols» (Monegro, 2016)?",
      options: [
        "Que las aplicaciones capturan más valor que los protocolos",
        "Que en cripto el valor se acumula en la capa de protocolo más que en las aplicaciones",
        "Que los protocolos deben ser privados",
        "Que no hay valor en cripto",
      ],
      answer: 1,
      explain: "Es la inversa de internet, donde el valor se lo quedaron las aplicaciones.",
    },
    {
      q: "Un protocolo genera muchas comisiones pero nada llega a los titulares del token. ¿Qué ocurre?",
      options: ["El token captura todo el valor", "Las comisiones no se traducen en valor para el token", "Es ilegal", "Nada"],
      answer: 1,
      explain: "Hay que mirar quién cobra las comisiones: proveedores de liquidez, tesorería o titulares.",
    },
    {
      q: "¿Qué es difícil de copiar en un protocolo de código abierto?",
      options: ["Su código", "Su liquidez, su marca y sus efectos de red", "Su interfaz", "Su licencia"],
      answer: 1,
      explain: "Cualquiera puede bifurcar el código; no la comunidad ni la liquidez.",
    },
  ],
  [
    {
      q: "¿De dónde viene el ahorro de la tokenización?",
      options: ["De la blockchain por sí sola", "De rediseñar el proceso y eliminar pasos e intermediarios", "De pagar menos impuestos", "De la publicidad"],
      answer: 1,
      explain: "Tokenizar el proceso actual sin cambiarlo apenas ahorra.",
    },
    {
      q: "¿Puede cualquier persona invertir en un valor tokenizado?",
      options: ["Sí, siempre", "Solo si la regulación de valores lo permite para ese perfil de inversor", "Solo con bitcoins", "Solo en EE. UU."],
      answer: 1,
      explain: "La tokenización no cambia las normas de protección del inversor.",
    },
    {
      q: "¿Qué ventaja operativa tiene un fondo tokenizado?",
      options: ["No tiene gestora", "Suscripciones y transferencias casi inmediatas, a cualquier hora", "No paga impuestos", "Garantiza rentabilidad"],
      answer: 1,
      explain: "El registro en la cadena permite liquidar sin los ciclos de los sistemas tradicionales.",
    },
  ],
  [
    {
      q: "¿Qué favorece una red permisionada frente a una pública?",
      options: ["La apertura", "La privacidad y el control de quién participa", "La censura cero", "El anonimato"],
      answer: 1,
      explain: "A cambio, pierde la neutralidad y la interoperabilidad de una red pública.",
    },
    {
      q: "En un sector regulado, ¿qué riesgo tiene ir demasiado pronto?",
      options: ["Ninguno", "Tener que rehacer el producto cuando llegue la regulación", "Pagar menos", "Atraer más clientes"],
      answer: 1,
      explain: "Diseñar con la regulación en mente evita reconstruir.",
    },
    {
      q: "¿Qué autorización necesita en España una empresa que custodia cripto de sus clientes?",
      options: ["Ninguna", "Autorización como CASP bajo MiCA, ante la CNMV", "Una licencia bancaria", "Un registro mercantil especial"],
      answer: 1,
      explain: "La custodia es un servicio de criptoactivos regulado por MiCA.",
    },
  ],
  [
    {
      q: "¿Qué ventaja ofrecen las stablecoins en pagos internacionales?",
      options: ["Garantía del Estado", "Liquidación en minutos, a cualquier hora y con comisiones bajas", "Anonimato total", "Ausencia de impuestos"],
      answer: 1,
      explain: "Evitan los plazos y comisiones de las transferencias transfronterizas tradicionales.",
    },
    {
      q: "Bajo MiCA, ¿qué stablecoins puede ofrecer un proveedor en la UE?",
      options: ["Todas", "Solo las de emisores autorizados", "Solo las de dólar", "Ninguna"],
      answer: 1,
      explain: "Por eso algunos exchanges europeos retiraron stablecoins de emisores no autorizados.",
    },
    {
      q: "¿Qué es un depósito tokenizado?",
      options: [
        "Un depósito en bitcoins",
        "Dinero de banco comercial que circula en una blockchain, con garantía de depósitos",
        "Una stablecoin algorítmica",
        "Un NFT bancario",
      ],
      answer: 1,
      explain: "Combina la protección de una cuenta bancaria con la programabilidad de un token.",
    },
  ],
];

const legal: Q[][] = [
  [
    {
      q: "¿Qué título de MiCA regula a los proveedores de servicios de criptoactivos?",
      options: ["El título II", "El título III", "El título V", "El título VI"],
      answer: 2,
      explain: "El título V regula la autorización y las obligaciones de los CASP.",
    },
    {
      q: "¿Regula MiCA los NFT?",
      options: ["Sí, todos", "No, salvo que en la práctica sean fungibles", "Solo los de arte", "Solo los emitidos en la UE"],
      answer: 1,
      explain: "Los criptoactivos únicos y no fungibles quedan excluidos, con matices para las colecciones fraccionadas o masivas.",
    },
    {
      q: "Si un token es un instrumento financiero, ¿qué norma se aplica?",
      options: ["MiCA", "MiFID II y la normativa de valores", "Ninguna", "El RGPD"],
      answer: 1,
      explain: "MiCA solo cubre los criptoactivos que no son ya instrumentos financieros.",
    },
  ],
  [
    {
      q: "En la UE, ¿desde qué importe se aplica la Travel Rule entre proveedores?",
      options: ["Desde 1.000 €", "Desde 10.000 €", "Desde el primer euro", "No se aplica"],
      answer: 2,
      explain: "El Reglamento (UE) 2023/1113 no fija umbral mínimo entre proveedores.",
    },
    {
      q: "¿Qué es la AMLA?",
      options: [
        "Una asociación de exchanges",
        "La nueva Autoridad europea de lucha contra el blanqueo, con sede en Fráncfort",
        "Una stablecoin",
        "Un modelo tributario",
      ],
      answer: 1,
      explain: "Coordinará a los supervisores nacionales y supervisará directamente a algunas entidades.",
    },
    {
      q: "Una retirada de 3.000 € a una wallet no alojada del propio cliente exige:",
      options: ["Nada", "Prohibirla", "Verificar que la wallet pertenece al cliente", "Avisar a la policía"],
      answer: 2,
      explain: "A partir de 1.000 € hay que verificar la titularidad de la wallet no alojada.",
    },
  ],
  [
    {
      q: "¿Qué decide si un token es un instrumento financiero?",
      options: ["El nombre que le da el emisor", "Su sustancia económica y los derechos que otorga", "Su precio", "La cadena en la que se emite"],
      answer: 1,
      explain: "Las directrices de la ESMA miran la realidad económica, no la etiqueta.",
    },
    {
      q: "Un token referenciado 1:1 al euro y canjeable a la par es:",
      options: ["Un ART", "Un EMT", "Un instrumento financiero", "Un NFT"],
      answer: 1,
      explain: "Es un token de dinero electrónico: referenciado a una sola divisa oficial.",
    },
    {
      q: "¿Es definitiva la clasificación de un token?",
      options: ["Sí, para siempre", "No, puede cambiar si cambian sus derechos o su uso", "Solo la decide el emisor", "Solo cambia con una ley nueva"],
      answer: 1,
      explain: "Hay que revisarla cuando el proyecto evoluciona.",
    },
  ],
  [
    {
      q: "¿Ante quién se solicita en España la autorización como CASP?",
      options: ["El Banco de España", "La CNMV", "La Agencia Tributaria", "El SEPBLAC"],
      answer: 1,
      explain: "La CNMV es la autoridad competente para los proveedores de servicios de criptoactivos.",
    },
    {
      q: "¿Qué permite el pasaporte europeo de una licencia MiCA?",
      options: ["Operar en todo el mundo", "Prestar servicios en los 27 Estados de la UE", "No pagar impuestos", "Emitir euros"],
      answer: 1,
      explain: "Una autorización en un Estado miembro vale para toda la UE, previa notificación.",
    },
    {
      q: "Tras obtener la licencia, el CASP:",
      options: [
        "No tiene más obligaciones",
        "Mantiene obligaciones continuas de capital, información y gobierno corporativo",
        "Debe renovarla cada mes",
        "Puede operar sin supervisión",
      ],
      answer: 1,
      explain: "La autorización abre una relación de supervisión permanente.",
    },
  ],
  [
    {
      q: "Desde enero de 2026, DAC8 obliga a los proveedores de criptoactivos a:",
      options: [
        "Pagar los impuestos de sus clientes",
        "Comunicar a la administración tributaria los datos y operaciones de sus clientes",
        "Cerrar las cuentas de no residentes",
        "Publicar las operaciones en la blockchain",
      ],
      answer: 1,
      explain: "La administración las intercambia con la del país de residencia del cliente.",
    },
    {
      q: "¿Cómo se suele conciliar el RGPD con una blockchain pública?",
      options: [
        "Guardando los datos personales en la cadena cifrados",
        "Guardando los datos personales fuera de la cadena y solo una prueba en ella",
        "Ignorando el RGPD",
        "Usando solo redes privadas",
      ],
      answer: 1,
      explain: "Así el dato original puede borrarse y la prueba en la cadena deja de ser útil.",
    },
    {
      q: "¿Quién presenta el modelo 721?",
      options: ["El exchange extranjero", "El contribuyente con más de 50.000 € en cripto en el extranjero", "La CNMV", "El banco del contribuyente"],
      answer: 1,
      explain: "Es una declaración informativa del propio contribuyente; los modelos 172 y 173 los presentan los proveedores residentes.",
    },
  ],
];

const byTrack: Record<string, Q[][]> = {
  developer,
  defi,
  "token-engineering": tokenEngineering,
  business,
  legal,
};

export const stageQuizzes: Record<string, Q[]> = Object.fromEntries(
  Object.entries(byTrack).flatMap(([slug, stages]) => stages.map((qs, i) => [`${slug}#${i}`, qs])),
);
