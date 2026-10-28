/**
 * Lecciones nuevas de los módulos 01-04 del currículo base. Cada una indica
 * tras qué lección existente se inserta (`after`), para no alterar el orden ni
 * los subtemas de las lecciones que ya había.
 */
import type { LessonSection } from "../academy";
import { s } from "../academy-subtopics/helpers";

export type ExtraLesson = { after: string; lesson: LessonSection };

export const extraLessonsA: Record<string, ExtraLesson[]> = {
  "money-bitcoin": [
    {
      after: "El whitepaper de Bitcoin",
      lesson: {
        title: "Transacciones y UTXO",
        summary: "Cómo se construye una transacción: entradas, salidas, cambio y comisión.",
        question: "Si tienes un billete de 50 € y pagas 30 €, te devuelven 20 €. ¿Cómo hace eso Bitcoin sin cajero?",
        content: [
          "Bitcoin no lleva saldos por cuenta. Lleva una lista de salidas de transacción no gastadas, los UTXO (unspent transaction outputs). Cada UTXO es una cantidad de bitcoins bloqueada a una condición, normalmente «puede gastarla quien firme con la clave de esta dirección». Tu «saldo» es la suma de los UTXO que tus claves pueden desbloquear; la wallet lo calcula por ti.",
          "Una transacción consume UTXO completos como entradas y crea UTXO nuevos como salidas. Si tienes un UTXO de 0,5 BTC y quieres pagar 0,3 BTC, la transacción gasta el UTXO entero y crea dos salidas: 0,3 BTC para el destinatario y una salida de cambio para ti. Lo que falta entre entradas y salidas no desaparece: es la comisión que se queda el minero que incluya la transacción.",
          "La comisión no depende del importe, sino del tamaño de la transacción en bytes virtuales (vB) y de la congestión de la red. Por eso se expresa en satoshis por vbyte (sat/vB): una transacción con muchas entradas pequeñas pesa más y paga más, aunque mueva poco dinero. Juntar muchos UTXO pequeños cuando la red está tranquila (consolidar) es una práctica habitual para ahorrar comisiones después.",
        ],
        example: {
          title: "Calcular cambio y comisión",
          steps: [
            "Entradas: dos UTXO de 0,20 BTC y 0,15 BTC = 0,35 BTC.",
            "Pagas 0,30 BTC. La transacción ocupa 208 vB y eliges 10 sat/vB: comisión = 2.080 sats = 0,0000208 BTC.",
            "Cambio = 0,35 − 0,30 − 0,0000208 = 0,0499792 BTC, a una dirección nueva de tu wallet.",
            "Si olvidaras la salida de cambio, los 0,0499792 BTC se los quedaría el minero como comisión.",
          ],
        },
        practice: [
          "En mempool.space abre una transacción reciente con dos o más salidas.",
          "Identifica cuál es probablemente el pago y cuál el cambio (pista: el cambio suele ir a una dirección del mismo tipo que las entradas).",
          "Comprueba que entradas − salidas = comisión, y anota su tasa en sat/vB.",
        ],
        mistakes: [
          "«Bitcoin tiene cuentas con saldo.» Tiene UTXO; el saldo lo calcula la wallet.",
          "«La comisión es un porcentaje del importe.» Depende del tamaño en bytes y de la demanda de espacio en bloque.",
          "«Reutilizar la misma dirección no importa.» Facilita rastrear tus pagos: las wallets generan una dirección nueva para cada cambio.",
        ],
        subtopics: [
          s("UTXO frente a modelo de cuentas", [
            "Ethereum usa cuentas con saldo, como un banco; Bitcoin usa UTXO, como billetes. Con UTXO es fácil validar transacciones en paralelo y comprobar que una salida no se ha gastado dos veces, porque cada salida solo se puede gastar una vez.",
            "El coste es la complejidad: la wallet tiene que elegir qué UTXO gastar (coin selection), una decisión que afecta a las comisiones y a la privacidad.",
          ]),
          s("Script: la condición que bloquea cada salida", [
            "Cada UTXO lleva un pequeño programa, el scriptPubKey, que fija la condición para gastarlo. El más común exige una firma válida de una clave concreta; otros exigen varias firmas (multisig) o esperar hasta una fecha (timelocks).",
            "Script es deliberadamente limitado: no tiene bucles, así que cualquier nodo puede saber de antemano cuánto cuesta verificarlo.",
          ]),
          s("La mempool y el mercado de comisiones", [
            "Las transacciones pendientes esperan en la mempool de cada nodo. Los mineros eligen las que más pagan por vbyte, así que en momentos de congestión las comisiones suben como en una subasta.",
            "Si tu transacción se queda atascada, puedes acelerarla con RBF (sustituirla por otra que pague más) o con CPFP (gastar su salida con una comisión alta que compense ambas).",
          ]),
        ],
      },
    },
    {
      after: "Transacciones y UTXO",
      lesson: {
        title: "Minería, halving e incentivos",
        summary: "Quién escribe los bloques, cuánto cobra y por qué le compensa ser honesto.",
        question: "¿Por qué miles de empresas gastan electricidad en adivinar un número?",
        content: [
          "Minar es buscar un valor (nonce) que haga que el hash de la cabecera del bloque quede por debajo de un objetivo. No hay atajo: solo probar miles de billones de combinaciones por segundo. Quien lo encuentra primero publica el bloque y cobra la recompensa, formada por el subsidio (bitcoins nuevos) y las comisiones de las transacciones incluidas.",
          "El subsidio se reduce a la mitad cada 210.000 bloques, unos cuatro años: empezó en 50 BTC en 2009 y desde el halving de abril de 2024 (bloque 840.000) es de 3,125 BTC. El siguiente, previsto para 2028, lo dejará en 1,5625 BTC. Cada 2.016 bloques la red ajusta la dificultad para que, haya la potencia que haya, se mine un bloque cada diez minutos de media.",
          "El diseño alinea incentivos: un minero que intentara hacer trampa gastaría energía en un bloque que los nodos rechazarían, y uno que acumulara la mayoría de la potencia dañaría el valor del activo del que vive. A largo plazo, cuando el subsidio sea casi cero, la seguridad dependerá de las comisiones: es una de las preguntas abiertas más serias sobre Bitcoin.",
        ],
        example: {
          title: "Emisión tras cada halving",
          steps: [
            "Bloques por halving: 210.000. Subsidio inicial: 50 BTC → 10.500.000 BTC en el primer periodo.",
            "Segundo periodo, 25 BTC → 5.250.000 BTC; tercero, 12,5 → 2.625.000; cuarto, 6,25 → 1.312.500.",
            "Desde 2024, a 3,125 BTC: 656.250 BTC hasta el halving de 2028.",
            "La serie converge a algo menos de 21 millones: el último satoshi se emitirá en torno a 2140.",
          ],
        },
        practice: [
          "En mempool.space, sección Mining, consulta qué pools han minado los últimos bloques.",
          "Abre un bloque reciente y separa su recompensa en subsidio (3,125 BTC) y comisiones.",
          "Calcula qué porcentaje de los ingresos del minero vinieron de comisiones.",
        ],
        mistakes: [
          "«Los mineros resuelven problemas matemáticos complejos.» Prueban hashes al azar: es trabajo repetitivo, no ingenio.",
          "«Más mineros significa bloques más rápidos.» La dificultad se ajusta para mantener los diez minutos.",
        ],
        subtopics: [
          s("Pools de minería", [
            "Un minero pequeño podría pasar años sin encontrar un bloque. Los pools juntan la potencia de muchos y reparten la recompensa según la contribución de cada uno, lo que suaviza los ingresos.",
            "El riesgo es la concentración: unos pocos pools deciden qué transacciones entran en los bloques. Protocolos como Stratum V2 permiten que cada minero elija sus transacciones.",
          ]),
          s("El ajuste de dificultad", [
            "Cada 2.016 bloques, unas dos semanas, los nodos comparan el tiempo real que tardaron con las dos semanas previstas y ajustan el objetivo, con un cambio máximo de cuatro veces arriba o abajo.",
            "Por eso, cuando China prohibió la minería en 2021 y la potencia cayó a la mitad, la red siguió funcionando: tras unos días de bloques más lentos, la dificultad bajó.",
          ]),
          s("El presupuesto de seguridad", [
            "La seguridad de Bitcoin se paga con lo que reciben los mineros. Si el subsidio se reduce y las comisiones no compensan, atacar la red sale más barato.",
            "Las respuestas que se debaten van desde confiar en un mercado de comisiones más maduro hasta capas superiores que agrupen muchos pagos en pocas transacciones de mayor valor.",
          ]),
        ],
      },
    },
    {
      after: "Claves, wallets y propiedad",
      lesson: {
        title: "Debates abiertos: energía y política de OP_RETURN",
        summary: "Dos debates vivos sobre Bitcoin y cómo analizarlos con datos, no con eslóganes.",
        question: "¿Gasta Bitcoin demasiada energía? ¿Quién decide qué datos caben en sus bloques?",
        content: [
          "El consumo energético de Bitcoin es su crítica más repetida. El Cambridge Centre for Alternative Finance mantiene el índice más citado (CBECI), que estima el consumo a partir de la potencia de la red y la eficiencia de las máquinas. Lo relevante para un análisis serio es separar tres preguntas: cuánta energía consume, de qué fuentes procede y si ese consumo compra algo que valga la pena, que es la seguridad del registro. Los mineros buscan la energía más barata, a menudo excedentes renovables o gas que se quemaría de todos modos.",
          "El segundo debate es técnico y de gobernanza. OP_RETURN es una salida que permite incrustar datos en una transacción. Bitcoin Core limitaba por defecto esos datos a 83 bytes en su política de retransmisión; la versión 30 (octubre de 2025) amplió mucho ese límite, con el argumento de que los datos se estaban metiendo de todos modos por vías más dañinas. Una parte de la comunidad respondió migrando a Bitcoin Knots, una implementación que mantiene filtros más estrictos.",
          "Lo instructivo es cómo se resuelve: no hay votación ni consejo. La política de la mempool es una decisión de cada nodo, no una regla de consenso; cada operador elige el software que ejecuta. Analizar estos debates exige distinguir lo que es una regla de consenso (todos deben cumplirla) de lo que es política local (cada nodo decide).",
        ],
        practice: [
          "Consulta el consumo estimado actual en el índice CBECI de Cambridge (ccaf.io/cbnsi/cbeci).",
          "Compara esa cifra con el consumo eléctrico de un país europeo en la misma fuente.",
          "En mempool.space, busca una transacción con una salida OP_RETURN y observa sus datos en hexadecimal.",
        ],
        mistakes: [
          "«Cada transacción gasta lo que una casa en un mes.» El consumo depende de la potencia de la red, no del número de transacciones: dividir uno entre otro es engañoso.",
          "«Bitcoin Core decide las reglas de Bitcoin.» Propone software; las reglas de consenso cambian solo si los nodos adoptan el cambio.",
        ],
        subtopics: [
          s("Regla de consenso frente a política de mempool", [
            "Una regla de consenso define qué bloques son válidos: si un bloque la incumple, todos los nodos lo rechazan. La política de mempool solo decide qué transacciones no confirmadas retransmite un nodo.",
            "Un minero puede incluir en su bloque una transacción que tu nodo no habría retransmitido; si cumple el consenso, tu nodo aceptará el bloque igualmente.",
          ]),
          s("Minería y redes eléctricas", [
            "La minería es una carga flexible: puede apagarse en minutos cuando la red eléctrica está tensionada. En Texas, por ejemplo, los mineros participan en programas de respuesta a la demanda.",
            "Los críticos responden que esa flexibilidad no compensa el consumo total. Es un debate con datos en ambos lados que conviene leer en las fuentes originales.",
          ]),
          s("Ordinals e inscripciones", [
            "Desde 2023, el protocolo Ordinals permite inscribir imágenes y textos en los datos de testigo de las transacciones. Esto disparó las comisiones en algunos momentos y reabrió la discusión sobre para qué sirve el espacio de bloque.",
            "Para unos es un uso legítimo que paga comisiones y refuerza la seguridad; para otros, spam que encarece los pagos.",
          ]),
        ],
      },
    },
  ],
  blockchain: [
    {
      after: "Bloques, hashing y encadenamiento",
      lesson: {
        title: "Tolerancia bizantina",
        summary: "El problema teórico que toda blockchain resuelve: ponerse de acuerdo entre desconocidos.",
        question: "¿Cómo se ponen de acuerdo mil ordenadores si algunos mienten y ninguno sabe cuáles?",
        content: [
          "En 1982, Leslie Lamport, Robert Shostak y Marshall Pease plantearon el problema de los generales bizantinos: varios generales rodean una ciudad y deben acordar si atacan o se retiran, comunicándose solo por mensajeros, sabiendo que algunos de ellos pueden ser traidores. Demostraron que, con mensajes que se pueden falsificar, el acuerdo solo es posible si menos de un tercio de los participantes son deshonestos.",
          "Los sistemas clásicos tolerantes a fallos bizantinos (BFT), como PBFT (1999), funcionan bien con pocos participantes conocidos: votan en varias rondas y alcanzan una finalidad inmediata. Su límite es que necesitan saber quién participa, porque si cualquiera puede crear identidades, un atacante crearía las suficientes para superar el tercio. Es el ataque Sybil.",
          "La aportación de Nakamoto fue resolver el problema en una red abierta: en lugar de contar identidades, Bitcoin cuenta trabajo computacional, que no se puede falsificar. A cambio, renuncia a la finalidad inmediata: el acuerdo es probabilístico y se refuerza con cada bloque. La prueba de participación moderna combina ambas ideas: cuenta capital en depósito y usa votaciones de tipo BFT para alcanzar finalidad.",
        ],
        practice: [
          "Lee la introducción del artículo de Lamport, Shostak y Pease (1982), enlazado en la bibliografía.",
          "Dibuja el caso de tres generales con un traidor y explica por qué los dos leales no pueden acordar.",
          "Busca cuántos validadores tiene una red BFT conocida (por ejemplo, una cadena de Cosmos) y compáralo con Ethereum.",
        ],
        mistakes: [
          "«Bizantino significa que la red falla.» Significa que algunos participantes pueden comportarse de forma arbitraria o maliciosa, no solo caerse.",
          "«Con el 50 % honesto basta siempre.» En BFT clásico hace falta más de dos tercios honestos; el umbral del 50 % es propio de la prueba de trabajo.",
        ],
        subtopics: [
          s("El ataque Sybil", [
            "Toma su nombre de un caso de personalidad múltiple: un atacante crea muchas identidades falsas para obtener una influencia desproporcionada. En cualquier sistema donde votar sea gratis, el ataque es trivial.",
            "Prueba de trabajo, prueba de participación y listas de validadores conocidos son tres formas distintas de hacer que cada «voto» cueste algo.",
          ]),
          s("El teorema FLP", [
            "En 1985, Fischer, Lynch y Paterson demostraron que en una red totalmente asíncrona ningún protocolo determinista puede garantizar el acuerdo si puede fallar un solo nodo.",
            "Las blockchains lo sortean asumiendo cierta sincronía (los mensajes llegan en un tiempo acotado) o introduciendo aleatoriedad, como el sorteo del minero o del proponente.",
          ]),
          s("Seguridad frente a vivacidad", [
            "Un protocolo de consenso promete dos cosas: seguridad (nunca se confirman dos historias distintas) y vivacidad (la cadena sigue avanzando). Cuando la red se parte, hay que elegir cuál sacrificar.",
            "Bitcoin prioriza la vivacidad: siempre produce bloques, aunque luego se reorganicen. Los protocolos BFT priorizan la seguridad: se detienen antes que confirmar algo que podría revertirse.",
          ]),
        ],
      },
    },
    {
      after: "Consenso: PoW vs PoS",
      lesson: {
        title: "Prueba de participación y finalidad",
        summary: "Validadores, slots, épocas y slashing: cómo asegura Ethereum su cadena desde 2022.",
        question: "Si no hay mineros, ¿qué impide que un validador mienta?",
        content: [
          "En la prueba de participación de Ethereum, los validadores depositan al menos 32 ETH. El tiempo se divide en slots de 12 segundos y épocas de 32 slots (6,4 minutos). En cada slot, el protocolo elige al azar un validador para proponer el bloque y un comité para atestiguarlo, es decir, votar que es correcto.",
          "La finalidad llega a través de Casper FFG: cuando dos tercios del ETH en staking atestiguan dos épocas seguidas, los bloques anteriores quedan finalizados, en unos 13 minutos. Revertir un bloque finalizado exigiría que al menos un tercio de todo el ETH en staking firmara mensajes contradictorios, y el protocolo destruiría ese depósito.",
          "Ese castigo es el slashing: un validador que propone dos bloques para el mismo slot o vota de forma contradictoria pierde parte de su depósito y es expulsado. Hay además penalizaciones menores por estar desconectado. La seguridad ya no se mide en energía, sino en el valor económico que un atacante tendría que poner en juego y perder.",
        ],
        example: {
          title: "El coste de revertir un bloque finalizado",
          steps: [
            "Supón 34 millones de ETH en staking (consulta la cifra actual en beaconcha.in).",
            "Para finalizar dos historias contradictorias, al menos un tercio tendría que firmar ambas: unos 11,3 millones de ETH.",
            "Esos validadores serían detectados y su depósito destruido por el protocolo.",
            "A 3.000 $ por ETH, el ataque costaría más de 30.000 millones de dólares, sin contar la caída de precio que provocaría.",
          ],
        },
        practice: [
          "Abre beaconcha.in y localiza el slot y la época actuales.",
          "Busca la última época finalizada y calcula cuántos minutos han pasado.",
          "Busca en la sección «Slashings» un caso reciente y anota el motivo.",
        ],
        mistakes: [
          "«El staking es como un depósito a plazo sin riesgo.» Hay riesgo de penalización, de fallo del operador y de precio.",
          "«Con 32 ETH controlas un bloque cada 12 segundos.» Te toca proponer muy de vez en cuando; la mayor parte del tiempo atestiguas.",
        ],
        subtopics: [
          s("LMD-GHOST: qué cadena seguir", [
            "Mientras no hay finalidad, los nodos necesitan una regla para elegir entre bifurcaciones. LMD-GHOST elige, en cada bifurcación, la rama con más peso de votos recientes de los validadores.",
            "Casper FFG y LMD-GHOST juntos forman Gasper, el consenso de Ethereum.",
          ]),
          s("La fuga por inactividad", [
            "Si más de un tercio de los validadores se desconecta, la cadena no puede finalizar. Entonces el protocolo reduce poco a poco el depósito de los inactivos hasta que los activos vuelven a sumar dos tercios.",
            "Es un mecanismo para recuperar la finalidad incluso tras una caída masiva.",
          ]),
          s("Consolidación de validadores (EIP-7251)", [
            "Desde Pectra (mayo de 2025), un validador puede tener un saldo efectivo de hasta 2.048 ETH, en lugar de exactamente 32.",
            "Los grandes operadores pueden agrupar validadores, lo que reduce los mensajes que circulan por la red sin cambiar el mínimo de 32 ETH para empezar.",
          ]),
        ],
      },
    },
  ],
  ethereum: [
    {
      after: "Gas y transacciones",
      lesson: {
        title: "Validadores y staking",
        summary: "Cómo se participa en la seguridad de Ethereum y qué riesgos tiene cada opción.",
        question: "Tienes 2 ETH. ¿Puedes hacer staking y qué arriesgas?",
        content: [
          "Hay cuatro formas de hacer staking en Ethereum. El staking en solitario exige 32 ETH, un ordenador conectado de forma permanente y dos programas (cliente de ejecución y cliente de consenso); es la opción más descentralizada y la más exigente. El staking como servicio deja el hardware a un operador, pero mantienes las claves de retirada.",
          "El staking en pool permite participar con menos de 32 ETH. Los protocolos de staking líquido, como Lido o Rocket Pool, te dan a cambio un token (stETH, rETH) que representa tu ETH en staking y que puedes usar en DeFi. Finalmente, los exchanges ofrecen staking custodiado: lo más cómodo, pero dejas de tener tus claves.",
          "El rendimiento procede de la emisión de nuevos ETH y de las comisiones y el MEV de los bloques que propones. Los riesgos son penalizaciones por desconexión o slashing, fallos del operador, la pérdida de paridad de un token de staking líquido y, en las opciones custodiadas, el riesgo de contraparte. La concentración también importa: si un solo protocolo superara un tercio del staking, podría impedir la finalidad.",
        ],
        practice: [
          "Consulta en beaconcha.in el número de validadores activos y el rendimiento medio anual del staking.",
          "En la sección de staking de ethereum.org, compara las cuatro opciones.",
          "Busca en un panel de distribución del staking (por ejemplo, el de Dune o el de rated.network) qué porcentaje controla el mayor proveedor.",
        ],
        mistakes: [
          "«El token de staking líquido vale siempre 1 ETH.» Puede cotizar por debajo en momentos de tensión.",
          "«El staking en un exchange es igual que el solitario.» En el exchange no controlas las claves ni la elección del operador.",
        ],
        subtopics: [
          s("Claves de firma y claves de retirada", [
            "Un validador tiene dos claves: la de firma, que usa a cada momento y está en el servidor, y la de retirada (o la dirección de retirada), que controla los fondos.",
            "Separarlas permite delegar la operación sin entregar el dinero.",
          ]),
          s("Diversidad de clientes", [
            "Ethereum tiene varios clientes independientes. Si uno usado por más de dos tercios de los validadores tuviera un fallo, podría finalizar una cadena incorrecta.",
            "Usar un cliente minoritario es una forma concreta de reforzar la red.",
          ]),
          s("Salida y retiradas", [
            "Desde la actualización Shapella (abril de 2023) se puede salir del staking y retirar el ETH.",
            "Las salidas pasan por una cola que limita cuántos validadores salen por época, para que un éxodo repentino no comprometa la seguridad.",
          ]),
        ],
      },
    },
    {
      after: "De Ethereum a las L2",
      lesson: {
        title: "Pectra y EIP-7702",
        summary: "La actualización de mayo de 2025 que dio superpoderes a las cuentas normales.",
        question: "¿Puede tu cuenta de siempre comportarse como una wallet inteligente sin cambiar de dirección?",
        content: [
          "Pectra se activó en la red principal el 7 de mayo de 2025. Su cambio más visible es EIP-7702: permite que una cuenta externa (EOA) delegue su ejecución en el código de un contrato. Con ello, una cuenta normal puede agrupar varias operaciones en una sola transacción, dejar que un patrocinador pague su gas o fijar límites de gasto, sin migrar sus fondos a otra dirección.",
          "La misma actualización subió el saldo efectivo máximo de un validador de 32 a 2.048 ETH (EIP-7251), duplicó el objetivo de blobs por bloque para abaratar las L2 (EIP-7691) y añadió operaciones criptográficas BLS nativas (EIP-2537).",
          "EIP-7702 también trae riesgos nuevos. Una firma de delegación maliciosa puede ceder el control total de la cuenta, así que las wallets deben mostrar con claridad qué contrato se autoriza. Y algunos contratos que asumían que tx.origin == msg.sender implicaba «es una persona, no un contrato» dejaron de poder confiar en esa comprobación.",
        ],
        practice: [
          "Lee la especificación de EIP-7702 en eips.ethereum.org y localiza el nuevo tipo de transacción (0x04).",
          "En Etherscan, busca una cuenta que tenga una delegación 7702 activa (aparece señalada en su página).",
          "Anota qué contrato tiene delegado y qué funciones expone.",
        ],
        mistakes: [
          "«EIP-7702 convierte la cuenta en un contrato para siempre.» La delegación se puede cambiar o retirar con otra firma.",
          "«Firmar una delegación es como firmar un mensaje cualquiera.» Equivale a entregar el control de la cuenta al código delegado.",
        ],
        subtopics: [
          s("Agrupar y patrocinar transacciones", [
            "Con una cuenta delegada, aprobar un token y usarlo en un protocolo puede ser una sola operación, en lugar de dos transacciones.",
            "Un paymaster puede pagar el gas en nombre del usuario, algo clave para que una app funcione sin que el usuario tenga ETH.",
          ]),
          s("Relación con ERC-4337", [
            "ERC-4337 (2023) creó wallets inteligentes sin cambiar el protocolo, mediante contratos y una red de bundlers.",
            "EIP-7702 es complementaria: permite que una EOA use esa misma infraestructura sin mover sus fondos.",
          ]),
          s("Phishing de delegación", [
            "Tras Pectra aparecieron campañas que pedían firmar delegaciones hacia contratos que vacían la cuenta.",
            "La regla práctica: no firmes nunca una autorización 7702 desde una web que no conozcas, y revisa en la wallet a qué contrato delegas.",
          ]),
        ],
      },
    },
    {
      after: "Pectra y EIP-7702",
      lesson: {
        title: "Hoja de ruta: Fusaka, PeerDAS y Glamsterdam",
        summary: "Hacia dónde va Ethereum: más datos para las L2 y cambios en cómo se construyen los bloques.",
        question: "Si las L2 ya son baratas, ¿qué le falta a Ethereum para escalar a miles de millones de usuarios?",
        content: [
          "Desde Dencun (marzo de 2024), las L2 publican sus datos en blobs, un espacio temporal más barato que los datos de transacción normales. El límite era cuántos blobs cabían por bloque, porque cada nodo tenía que descargarlos enteros. Fusaka, activada el 3 de diciembre de 2025, introdujo PeerDAS (EIP-7594): cada nodo descarga solo una muestra de los datos y, gracias a códigos de corrección de errores, la red puede comprobar que el blob completo está disponible.",
          "Con PeerDAS, la capacidad de blobs puede crecer por etapas mediante bifurcaciones que solo cambian ese parámetro (Blob Parameter Only forks), sin esperar a una gran actualización. Es el paso intermedio hacia el danksharding completo.",
          "La siguiente gran actualización, Glamsterdam, está en preparación y su fecha no está confirmada a octubre de 2026. Sus piezas principales son la separación entre proponente y constructor de bloques dentro del propio protocolo (ePBS, EIP-7732) y las listas de acceso a nivel de bloque (EIP-7928), que permitirán ejecutar transacciones en paralelo. Comprueba su estado en ethereum.org antes de citarla como hecho.",
        ],
        practice: [
          "En L2BEAT, sección Data Availability, consulta cuántos blobs se publican por bloque.",
          "En blobscan.com, abre un blob reciente e identifica qué L2 lo publicó.",
          "Busca en ethereum.org la página de la hoja de ruta y anota el estado actual de Glamsterdam.",
        ],
        mistakes: [
          "«Los blobs se guardan para siempre en Ethereum.» Se eliminan tras unas dos semanas: basta con que hayan estado disponibles para verificarlos.",
          "«Glamsterdam ya está activa.» A octubre de 2026 sigue en fase de pruebas; las fechas se confirman en las llamadas de desarrolladores.",
        ],
        subtopics: [
          s("Disponibilidad de datos", [
            "Un rollup necesita que sus datos sean públicos para que cualquiera pueda reconstruir su estado y, si hace falta, salir de él. Si el operador ocultara los datos, los usuarios no podrían demostrar sus saldos.",
            "Garantizar esa disponibilidad sin que cada nodo lo descargue todo es el problema que resuelve el muestreo de PeerDAS.",
          ]),
          s("El trilema de escalabilidad", [
            "La idea, popularizada por Vitalik Buterin, es que una blockchain difícilmente maximiza a la vez seguridad, descentralización y escalabilidad.",
            "La estrategia de Ethereum es mantener la capa base segura y descentralizada y escalar con rollups.",
          ]),
          s("Cómo se decide una actualización", [
            "Las propuestas se escriben como EIPs, se discuten en las llamadas públicas de desarrolladores (All Core Devs) y se prueban en devnets y testnets públicas antes de fijar fecha.",
            "Ninguna organización puede imponerlas: cada nodo decide si instala el software actualizado.",
          ]),
        ],
      },
    },
  ],
  "smart-contracts": [
    {
      after: "Estándares ERC-20 / 721 / 1155",
      lesson: {
        title: "Contratos actualizables (proxies)",
        summary: "Cómo se corrige un contrato que es inmutable, y qué confianza exige hacerlo.",
        question: "Si el código desplegado no se puede cambiar, ¿cómo actualizan los protocolos su lógica?",
        content: [
          "El patrón proxy separa el estado de la lógica. El usuario siempre llama al mismo contrato, el proxy, que guarda los datos y reenvía cada llamada con delegatecall a un contrato de implementación. Para actualizar, el administrador apunta el proxy a una implementación nueva: la dirección y los saldos no cambian, el código sí.",
          "Hay tres variantes habituales. En el proxy transparente, la lógica de actualización vive en el proxy y solo la usa el administrador. En UUPS (ERC-1822), la función de actualización está en la implementación, lo que abarata cada llamada pero obliga a no olvidarla al actualizar. El proxy beacon permite actualizar a la vez muchos proxies que apuntan a una misma implementación.",
          "La actualizabilidad es un compromiso de confianza: quien controla la actualización puede cambiar las reglas, incluso para quedarse con los fondos. Por eso los protocolos serios protegen esa función con multifirmas, con un timelock que da días para salir antes de que el cambio se aplique o, con el tiempo, renunciando a ella.",
        ],
        practice: [
          "En Etherscan, busca el contrato del token USDC: verás que es un proxy y un enlace «Read as Proxy».",
          "Localiza la dirección de su implementación actual.",
          "Busca en L2BEAT un rollup y anota quién puede actualizar sus contratos y con qué retraso.",
        ],
        mistakes: [
          "«Un contrato con proxy es inmutable.» Es actualizable por quien controle el administrador.",
          "«Basta con desplegar la nueva implementación.» Si se cambia el orden de las variables de estado, se corrompen los datos guardados.",
          "«El constructor inicializa el proxy.» El constructor de la implementación no se ejecuta en el contexto del proxy: hace falta una función initialize.",
        ],
        subtopics: [
          s("delegatecall", [
            "delegatecall ejecuta el código de otro contrato en el contexto del que llama: con su almacenamiento, su saldo y su msg.sender.",
            "Es lo que hace funcionar los proxies, y también la causa de muchos fallos cuando la implementación y el proxy no coinciden en la disposición del almacenamiento.",
          ]),
          s("Colisiones de almacenamiento (EIP-1967)", [
            "Si el proxy guardara la dirección de la implementación en la primera posición de memoria, chocaría con la primera variable de la implementación.",
            "EIP-1967 fija posiciones pseudoaleatorias reservadas para esos datos, de modo que no se pisen.",
          ]),
          s("Timelocks y gobernanza de actualizaciones", [
            "Un timelock obliga a que pase un tiempo entre que se anuncia una actualización y se ejecuta.",
            "Si el cambio no gusta a los usuarios, tienen esa ventana para retirar sus fondos. Es la diferencia entre confiar a ciegas y confiar con salida.",
          ]),
        ],
      },
    },
    {
      after: "Contratos actualizables (proxies)",
      lesson: {
        title: "Abstracción de cuentas (ERC-4337)",
        summary: "Wallets que se recuperan sin semilla, pagan el gas con stablecoins y fijan límites.",
        question: "¿Y si perder la frase semilla no significara perderlo todo?",
        content: [
          "Las cuentas externas tienen reglas fijas: una clave, una firma, gas en ETH. La abstracción de cuentas convierte la cuenta en un contrato programable, de modo que las reglas las decide el usuario: varias firmas, recuperación mediante contactos de confianza, límites diarios o claves de sesión que una app puede usar durante un rato.",
          "ERC-4337, en la red principal desde marzo de 2023, lo consiguió sin cambiar el protocolo. El usuario firma una UserOperation; unos nodos llamados bundlers la agrupan con otras y la envían a un contrato común, el EntryPoint, que valida y ejecuta cada operación. Un paymaster puede pagar el gas a cambio de otro token, o gratis como parte de una app.",
          "Para el usuario final, la diferencia es la experiencia: registrarse con una passkey del móvil, no ver nunca una frase semilla y no necesitar ETH para la primera operación. La contrapartida es más código y, por tanto, más superficie de ataque.",
        ],
        practice: [
          "Busca en jiffyscan.xyz (explorador de UserOperations) una operación reciente.",
          "Identifica el sender, el bundler y si hubo paymaster.",
          "Compara el gas pagado con el de una transacción normal equivalente.",
        ],
        mistakes: [
          "«Una smart account no necesita seguridad.» Su código puede tener fallos como cualquier contrato.",
          "«La abstracción de cuentas elimina las claves.» Las sigue habiendo; se puede elegir qué claves y con qué reglas.",
        ],
        subtopics: [
          s("Recuperación social", [
            "La cuenta designa a varios guardianes (personas o dispositivos). Si pierdes tu clave, una mayoría de ellos puede autorizar una nueva.",
            "Es un compromiso entre la autocustodia pura y la comodidad de un custodio.",
          ]),
          s("Passkeys y la curva P-256", [
            "Los móviles firman con la curva P-256 (secp256r1), no con la de Ethereum. Las smart accounts pueden verificarla en su código y usar la huella o la cara como firma.",
            "Las precompilaciones para P-256 han hecho esta verificación mucho más barata.",
          ]),
          s("Claves de sesión", [
            "Una clave de sesión es una clave temporal con permisos limitados: por ejemplo, hacer jugadas en un juego durante una hora sin poder mover tus fondos.",
            "Evitan pedir una firma para cada acción sin entregar el control total.",
          ]),
        ],
      },
    },
  ],
};
