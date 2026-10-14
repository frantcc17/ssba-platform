import type { Subtopic } from "../academy";
import { s } from "./helpers";

/** Subtemas de los módulos 1-4 de Fundamentals, por lección (mismo orden que `lessons`). */
export const modulesA: Record<string, Subtopic[][]> = {
  "money-bitcoin": [
    // 1 · Breve historia del dinero
    [
      s("Las funciones del dinero, una a una", [
        "Un buen dinero tiene que hacer tres cosas a la vez y rara vez las hace igual de bien. Como medio de intercambio necesita aceptación amplia y costes de transacción bajos; como unidad de cuenta, estabilidad de precio para que los contratos y la contabilidad tengan sentido; como depósito de valor, capacidad de conservar poder adquisitivo en el tiempo. Un activo puede triunfar en una función y fracasar en otra: el oro es un buen depósito de valor pero un medio de pago incómodo, y el euro es una unidad de cuenta excelente pero pierde poder adquisitivo con la inflación.",
      ], [
        s("Propiedades físicas: escasez, durabilidad, divisibilidad, portabilidad", [
          "Los economistas clásicos enumeraban las propiedades que hacen a un bien apto como dinero: que sea escaso (no se pueda producir a voluntad), duradero (no se estropee), divisible (se pueda partir sin perder valor), portable (se pueda mover a bajo coste), fungible (cada unidad equivalga a otra) y verificable (sea fácil detectar falsificaciones). Bitcoin se diseñó explícitamente para puntuar alto en todas ellas en el plano digital; su punto débil, de momento, es la estabilidad de precio.",
        ]),
        s("La unidad de cuenta y el problema de la volatilidad", [
          "Para que algo sirva de unidad de cuenta, los precios expresados en esa unidad no deben moverse a diario. Por eso, aunque se pueda pagar con bitcoin, casi nadie fija sueldos o alquileres en BTC: la volatilidad trasladaría al trabajador o al inquilino un riesgo que no quiere asumir. Este es uno de los argumentos que explican el auge de las stablecoins (módulo 5): toman la red cripto como raíl de pago, pero conservan el dólar o el euro como unidad de cuenta.",
        ]),
      ]),
      s("Del patrón oro al dinero fiduciario", [
        "Durante buena parte del siglo XIX y principios del XX, muchas monedas eran convertibles a una cantidad fija de oro. El sistema de Bretton Woods (1944) ató el dólar al oro y el resto de monedas al dólar. En 1971 Estados Unidos suspendió la convertibilidad («shock de Nixon») y desde entonces las grandes monedas son fiduciarias: su valor descansa en la confianza en el emisor y en el marco legal que las impone como medio de pago, no en un respaldo físico. Eso da a los bancos centrales margen para responder a crisis, a cambio de que la oferta monetaria dependa de decisiones institucionales.",
      ]),
      s("Quién crea el dinero hoy: bancos centrales y bancos comerciales", [
        "La mayor parte del dinero que usamos no lo imprime el banco central: lo crean los bancos comerciales cuando conceden préstamos, que generan a la vez un depósito en la cuenta del cliente. El banco central controla la base monetaria (billetes y reservas) y fija el precio del dinero mediante los tipos de interés. Entender esta arquitectura de dos niveles es clave para seguir los debates actuales sobre stablecoins y sobre el euro digital, que es dinero de banco central en formato digital para el público.",
      ], [
        s("El euro digital y las CBDC", [
          "Una CBDC (moneda digital de banco central) es dinero emitido directamente por el banco central en forma digital. El BCE trabaja en el euro digital como complemento al efectivo, con límites de tenencia para no drenar depósitos de la banca comercial. A diferencia de Bitcoin, una CBDC es centralizada y su emisión la decide el banco central: comparte con cripto el soporte digital, no la filosofía de diseño.",
        ]),
        s("Inflación y poder adquisitivo", [
          "El objetivo del BCE es una inflación del 2 % a medio plazo. Incluso esa cifra moderada implica que, en 35 años, un euro ahorrado pierde cerca de la mitad de su poder adquisitivo. Este hecho aritmético alimenta la tesis de Bitcoin como depósito de valor con oferta fija, aunque conviene recordar que un activo con oferta fija también puede perder valor real si cae su demanda.",
        ]),
      ]),
    ],
    // 2 · El problema del doble gasto
    [
      s("Por qué lo digital se puede copiar", [
        "En el mundo físico, entregar una moneda implica dejar de tenerla. En el digital, «enviar» un archivo es en realidad copiarlo: el original sigue en tu disco. Para fotos o documentos es una ventaja; para el dinero es un desastre, porque cada copia sería otra unidad gastable. Todo sistema de dinero digital tiene que resolver, de una forma u otra, quién decide qué copia es la válida.",
      ]),
      s("El problema de los generales bizantinos", [
        "En 1982 Lamport, Shostak y Pease formalizaron el problema de cómo un grupo de participantes, algunos de los cuales pueden mentir o fallar, llega a un acuerdo fiable comunicándose solo por mensajes. Es el núcleo teórico del doble gasto en una red abierta: nodos que no se conocen deben acordar un único orden de transacciones aunque algunos actúen de mala fe. Los algoritmos clásicos (como PBFT) funcionaban con un conjunto cerrado y conocido de participantes; Bitcoin fue el primer sistema práctico que lo resolvía en una red abierta a cualquiera.",
      ], [
        s("Tolerancia a fallos bizantinos (BFT)", [
          "Un sistema BFT clásico puede tolerar hasta un tercio de participantes maliciosos: con n nodos, necesita n ≥ 3f + 1 para soportar f traidores. Muchas blockchains de Proof of Stake heredan esta idea: sus garantías de finalidad dependen de que al menos dos tercios del stake se comporten honestamente.",
        ]),
        s("Resistencia Sybil: por qué contar nodos no basta", [
          "En una red abierta, votar «un nodo, un voto» no funciona: un atacante puede crear millones de nodos falsos a coste casi nulo (ataque Sybil). La genialidad de la prueba de trabajo es atar el voto a un recurso escaso y caro —potencia de cálculo—, de modo que multiplicar identidades no aporta nada si no se multiplica también el gasto real.",
        ]),
      ]),
      s("Cómo lo evita Bitcoin en la práctica", [
        "Bitcoin no impide que alguien emita dos transacciones contradictorias: impide que ambas acaben en la cadena. Los nodos rechazan cualquier transacción que gaste salidas ya gastadas en la cadena que consideran válida, y los mineros solo incluyen una de las dos en su bloque. Si un atacante intentara revertir un pago reescribiendo bloques, tendría que rehacer la prueba de trabajo de todos ellos más rápido que el resto de la red; por eso un comercio prudente espera varias confirmaciones antes de dar un pago grande por definitivo.",
      ]),
    ],
    // 3 · El whitepaper de Bitcoin
    [
      s("Lectura guiada: las 12 secciones del whitepaper", [
        "El documento es corto y merece leerse completo. Tras la introducción, define una moneda como una cadena de firmas digitales (sección 2), propone un servidor de sellado de tiempo distribuido (3), introduce la prueba de trabajo (4) y describe el funcionamiento de la red en seis pasos (5). Después explica el incentivo para los mineros (6), cómo ahorrar espacio en disco con árboles de Merkle (7), la verificación simplificada de pagos (8), cómo combinar y dividir valor (9), el modelo de privacidad (10) y, en los cálculos (11), la probabilidad de que un atacante alcance a la cadena honesta.",
      ], [
        s("Sección 11: la matemática del atacante", [
          "Nakamoto modela la carrera entre la cadena honesta y la del atacante como un paseo aleatorio. Si el atacante controla una fracción q de la potencia menor que la honesta p, la probabilidad de que alcance a la cadena honesta desde z bloques de desventaja cae exponencialmente con z. De ahí sale la regla práctica de las 6 confirmaciones: con un atacante del 10 %, la probabilidad de éxito tras 6 bloques es inferior al 0,1 %.",
        ]),
        s("Sección 8: verificación simplificada (SPV)", [
          "Un cliente ligero no necesita descargar toda la cadena: le basta con las cabeceras de los bloques y una prueba de Merkle que demuestre que su transacción está incluida en uno de ellos. Es la base de muchas wallets móviles, con la contrapartida de confiar en que la cadena con más trabajo acumulado es la válida, sin comprobar cada regla por sí mismo.",
        ]),
      ]),
      s("Las piezas que ya existían", [
        "El mérito del whitepaper no está en inventar cada componente, sino en combinarlos. Las firmas digitales venían de la criptografía de clave pública de los años 70; el encadenamiento de documentos con marcas de tiempo, de Haber y Stornetta (1991); la prueba de trabajo, de hashcash de Adam Back (1997); y los árboles de Merkle, de Ralph Merkle (1979). Nakamoto cita varias de estas fuentes en su bibliografía, junto al b-money de Wei Dai.",
      ]),
      s("Emisión, halving y el límite de 21 millones", [
        "La recompensa por bloque empezó en 50 BTC y se reduce a la mitad cada 210.000 bloques, aproximadamente cada cuatro años. Tras el halving de abril de 2024 quedó en 3,125 BTC. La suma de esa serie geométrica converge a algo menos de 21 millones, y el último satoshi se emitirá en torno a 2140. Cuando la recompensa tienda a cero, la seguridad de la red dependerá de las comisiones: es uno de los debates abiertos más serios sobre el futuro de Bitcoin, conocido como el problema del «presupuesto de seguridad».",
      ]),
    ],
    // 4 · Claves, wallets y propiedad
    [
      s("De la clave privada a la dirección", [
        "La clave privada es un número de 256 bits. Aplicándole la multiplicación de curva elíptica secp256k1 se obtiene la clave pública, una operación fácil en un sentido y computacionalmente inviable de revertir. De la clave pública, mediante hash (SHA-256 y RIPEMD-160 en los formatos clásicos) y una codificación con suma de control, se deriva la dirección que compartes para recibir fondos. Hoy conviven varios formatos: legacy (empiezan por 1), SegWit (bc1q...) y Taproot (bc1p...).",
      ]),
      s("Frases semilla y wallets jerárquicas (BIP-32/39/44)", [
        "Las wallets modernas no guardan claves sueltas: generan todas a partir de una semilla, que se representa como 12 o 24 palabras (BIP-39). A partir de ella, el estándar BIP-32 deriva un árbol prácticamente ilimitado de claves, y BIP-44 organiza ese árbol por moneda y por cuenta. Con la frase semilla se puede reconstruir la wallet entera en cualquier software compatible; por eso quien la tiene, tiene los fondos.",
      ], [
        s("Buenas prácticas de custodia", [
          "Apuntar la semilla en papel o metal, nunca en una foto, un correo o la nube; guardarla en un lugar distinto del dispositivo; y comprobar la copia restaurándola antes de depositar cantidades importantes. Desconfía de cualquiera que te pida la frase semilla: ningún soporte técnico legítimo la necesita.",
        ]),
        s("Multisig y custodia colaborativa", [
          "Una wallet multifirma exige, por ejemplo, 2 de 3 firmas para mover fondos. Elimina el punto único de fallo: perder una clave no implica perder los fondos, y robar una no basta para vaciarlos. Es el estándar en tesorerías de empresas y DAOs, y la base de servicios de custodia colaborativa donde el usuario guarda una clave y un proveedor otra.",
        ]),
      ]),
      s("Custodia propia frente a exchanges", [
        "Dejar los fondos en un exchange es cómodo, pero significa que la clave la tiene la plataforma: lo que tienes es un derecho de crédito frente a ella. El colapso de FTX en noviembre de 2022 mostró el riesgo de forma brutal. Bajo MiCA, los proveedores autorizados deben segregar los activos de clientes y mantener registros que permitan devolverlos, lo que reduce —pero no elimina— ese riesgo. La regla del sector lo resume así: «not your keys, not your coins».",
      ]),
    ],
  ],

  blockchain: [
    // 1 · Bloques, hashing y encadenamiento
    [
      s("Anatomía de un bloque", [
        "Un bloque de Bitcoin tiene dos partes: la cabecera, de 80 bytes, y la lista de transacciones. La cabecera contiene la versión, el hash del bloque anterior, la raíz de Merkle de sus transacciones, una marca de tiempo, el objetivo de dificultad comprimido (bits) y el nonce. Lo que los mineros hashean una y otra vez es solo esa cabecera, lo que hace la prueba de trabajo eficiente aunque el bloque contenga miles de transacciones.",
      ]),
      s("Propiedades de una función hash criptográfica", [
        "Para que el encadenamiento sea seguro, la función hash tiene que cumplir tres propiedades: resistencia a preimagen (dado un hash, no se puede encontrar una entrada que lo produzca), resistencia a segunda preimagen (dada una entrada, no se puede encontrar otra con el mismo hash) y resistencia a colisiones (no se pueden encontrar dos entradas cualesquiera con el mismo hash). Bitcoin usa SHA-256 aplicado dos veces; Ethereum usa Keccak-256.",
      ], [
        s("SHA-256 frente a Keccak-256", [
          "SHA-256 pertenece a la familia SHA-2, estandarizada por el NIST en 2001, con construcción Merkle-Damgård. Keccak ganó el concurso SHA-3 en 2012 con una construcción de esponja. Ethereum adoptó Keccak antes de que el NIST publicara su versión final de SHA-3, por lo que el Keccak-256 de Ethereum no coincide exactamente con el SHA3-256 estándar: un detalle que provoca más de un error en integraciones.",
        ]),
        s("Computación cuántica y hashes", [
          "El algoritmo de Grover reduciría en la práctica la seguridad de una función hash de 256 bits a unos 128 bits, que sigue siendo inabordable. El riesgo cuántico más serio para las blockchains está en las firmas de curva elíptica (algoritmo de Shor), no en los hashes: por eso la investigación en firmas poscuánticas es un tema activo en Bitcoin y Ethereum.",
        ]),
      ]),
      s("Pruebas de Merkle en la práctica", [
        "Con un árbol de Merkle, demostrar que una transacción está en un bloque de 4.000 transacciones solo exige unos 12 hashes (log₂ 4.000), no las 4.000. Esta eficiencia es la base de los clientes ligeros, de las pruebas de reservas de algunos exchanges y, en Ethereum, de los árboles Merkle-Patricia que resumen todo el estado global en un solo hash por bloque.",
      ]),
    ],
    // 2 · Consenso: PoW vs PoS
    [
      s("Minería por dentro: dificultad, pools y ASICs", [
        "El objetivo de dificultad se ajusta cada 2016 bloques para que, con la potencia total de la red, se encuentre un bloque cada 10 minutos de media. Hoy la minería de Bitcoin se hace con ASICs, chips diseñados solo para calcular SHA-256, y casi todos los mineros se agrupan en pools que reparten la recompensa según el trabajo aportado. Esa concentración en pools es un vector de centralización vigilado de cerca: un pool no controla el hardware de sus miembros, pero sí decide qué transacciones entran en sus plantillas de bloque.",
      ]),
      s("Proof of Stake en Ethereum: Gasper", [
        "El consenso de Ethereum combina dos piezas. LMD-GHOST elige la cabeza de la cadena según los votos (attestations) más recientes de los validadores, y Casper FFG añade finalidad económica: cada época (32 slots de 12 segundos, unos 6,4 minutos) se proponen checkpoints, y cuando dos tercios del stake los votan quedan justificados y después finalizados. Revertir un bloque finalizado exigiría que validadores con al menos un tercio del stake total firmaran mensajes contradictorios y perdieran ese stake.",
      ], [
        s("Slashing: castigo por mala conducta", [
          "Un validador que firma dos bloques distintos para el mismo slot, o votos contradictorios, puede ser penalizado con slashing: pierde parte de su stake y es expulsado. La penalización crece si muchos validadores lo hacen a la vez, lo que castiga especialmente los ataques coordinados. Estar desconectado, en cambio, solo genera penalizaciones leves por inactividad.",
        ]),
        s("Staking líquido y riesgos de concentración", [
          "Protocolos como Lido emiten un token (stETH) que representa ETH en staking y puede usarse en DeFi mientras sigue generando rendimiento. Es cómodo, pero concentra una fracción relevante del stake en pocos operadores, y la comunidad debate desde hace años qué umbral de concentración pondría en riesgo la neutralidad de la red.",
        ]),
      ]),
      s("Otros mecanismos de consenso", [
        "Más allá de PoW y PoS existen variantes: Delegated Proof of Stake (los holders votan a un número reducido de productores de bloques), Proof of Authority (validadores identificados, habitual en redes permisionadas y testnets) y familias BFT como Tendermint/CometBFT, que usa el ecosistema Cosmos y ofrece finalidad inmediata a cambio de un conjunto de validadores más pequeño. Cada diseño elige un punto distinto en el triángulo entre descentralización, seguridad y rendimiento.",
      ]),
    ],
    // 3 · Nodos y la red P2P
    [
      s("Tipos de nodo", [
        "Un nodo completo descarga y valida cada bloque desde el génesis. Un nodo podado valida todo igual pero descarta los bloques antiguos para ahorrar disco. Un nodo de archivo, en Ethereum, conserva además todos los estados históricos, algo que necesitan exploradores de bloques y analistas. Y un cliente ligero solo verifica cabeceras y pruebas. En Ethereum, desde The Merge, un nodo combina dos programas: un cliente de ejecución (Geth, Nethermind, Besu, Erigon, Reth) y uno de consenso (Prysm, Lighthouse, Teku, Nimbus, Lodestar).",
      ], [
        s("Diversidad de clientes", [
          "Si un solo cliente de Ethereum superase dos tercios de la red y tuviera un bug, podría finalizar una cadena incorrecta. Por eso la comunidad promueve que ningún cliente supere un tercio del total: la diversidad de software es, en sí misma, una medida de seguridad.",
        ]),
        s("Correr tu propio nodo", [
          "Un nodo de Bitcoin funciona en un ordenador modesto con un disco SSD de 1 TB. Correrlo permite verificar tus propias transacciones sin confiar en terceros y mejora tu privacidad, porque tu wallet deja de preguntar a servidores ajenos por tus direcciones.",
        ]),
      ]),
      s("Gossip y la mempool", [
        "Cuando envías una transacción, tu nodo la retransmite a sus pares, que la validan y la reenvían a los suyos: un protocolo de cotilleo (gossip) que la difunde por toda la red en segundos. Mientras espera a ser incluida en un bloque, la transacción vive en la mempool de cada nodo. No existe una mempool única: cada nodo tiene la suya, ligeramente distinta, y los mineros o constructores de bloques eligen de ella priorizando, normalmente, por comisión.",
      ]),
      s("Ataques a la capa de red", [
        "Un ataque eclipse consiste en rodear a un nodo de pares controlados por el atacante para aislarlo del resto y ofrecerle una visión falsa de la cadena. Los clientes se protegen diversificando conexiones por rangos de IP y manteniendo conexiones salientes estables. Otros riesgos son la censura a nivel de proveedor de internet y la concentración de nodos en pocos proveedores de nube, que haría a la red vulnerable a decisiones de unas pocas empresas.",
      ]),
    ],
    // 4 · Forks y finalidad
    [
      s("Casos históricos: Bitcoin Cash y Ethereum Classic", [
        "En 2016, tras el hackeo de The DAO, Ethereum hizo un hard fork para devolver los fondos robados; quienes rechazaron esa intervención siguieron con la cadena original, hoy Ethereum Classic. En 2017, el debate sobre el tamaño de bloque en Bitcoin terminó con la escisión de Bitcoin Cash, que aumentó el límite, mientras Bitcoin adoptaba SegWit mediante soft fork. Ambos casos muestran que un fork no es solo técnico: es una decisión social sobre qué reglas reconoce la comunidad.",
      ]),
      s("Reorganizaciones y ataques del 51 %", [
        "Una reorganización (reorg) ocurre cuando un nodo cambia a una cadena alternativa con más trabajo acumulado, deshaciendo bloques que creía válidos. Las reorgs de un bloque son normales; las profundas son señal de ataque. Cadenas PoW pequeñas como Ethereum Classic sufrieron ataques del 51 % en 2019 y 2020, con reorgs de miles de bloques y dobles gastos contra exchanges: la seguridad de una cadena PoW es proporcional al coste de alquilar o comprar la potencia necesaria para atacarla.",
      ], [
        s("Finalidad en rollups y puentes", [
          "En una L2 hay varias «finalidades»: la confirmación rápida del secuenciador, la publicación de datos en L1 y, en rollups optimistas, el fin del periodo de disputa de unos siete días. Un puente que acepte depósitos antes de la finalidad real asume riesgo de reorg, y varios hackeos de puentes se explican por suposiciones demasiado optimistas sobre esa finalidad.",
        ]),
        s("Checkpoints sociales y subjetividad débil", [
          "En PoS, un nodo que se conecta por primera vez, o tras mucho tiempo desconectado, necesita un checkpoint reciente de una fuente de confianza para no ser engañado con una cadena alternativa construida con claves antiguas. Vitalik Buterin llamó a esta propiedad «subjetividad débil»: es una diferencia filosófica importante frente a PoW, donde basta con elegir la cadena con más trabajo.",
        ]),
      ]),
      s("Gobernanza de las actualizaciones", [
        "Bitcoin evoluciona mediante BIPs (Bitcoin Improvement Proposals) y activaciones conservadoras como la de Taproot en 2021, que exigió señalización de los mineros. Ethereum usa EIPs y actualizaciones programadas (hard forks con nombre, como Dencun en 2024 o Pectra en 2025) coordinadas por los desarrolladores de clientes en llamadas públicas. En ningún caso hay un consejo que decida: una actualización triunfa cuando la adoptan quienes corren nodos, minan o validan, y los usuarios y exchanges que siguen esa cadena.",
      ]),
    ],
  ],

  ethereum: [
    // 1 · Cuentas y la EVM
    [
      s("La estructura de una cuenta", [
        "Toda cuenta de Ethereum tiene cuatro campos: el nonce (número de transacciones enviadas, o de contratos creados si es un contrato), el saldo en wei (1 ETH = 10¹⁸ wei), la raíz de almacenamiento (un hash que resume todo su storage) y el hash del código (vacío en las cuentas externas). El nonce impide reenviar dos veces la misma transacción firmada y ordena las transacciones de una misma cuenta.",
      ]),
      s("Memoria, almacenamiento y calldata", [
        "La EVM maneja varias zonas de datos con costes muy distintos. La pila (stack) guarda valores temporales de 32 bytes, con un máximo de 1.024 elementos. La memoria es un espacio lineal que se borra al terminar la llamada. El almacenamiento (storage) persiste entre transacciones y es, con diferencia, lo más caro de escribir. Y el calldata contiene los datos de entrada de la transacción, de solo lectura. Saber dónde vive cada dato es la primera palanca para optimizar gas.",
      ], [
        s("Opcodes caros y baratos", [
          "Sumar (ADD) cuesta 3 de gas; escribir un slot de storage nuevo (SSTORE de cero a distinto de cero) cuesta del orden de 20.000. Desde EIP-2929, el primer acceso a una dirección o slot en una transacción (acceso «frío») es más caro que los siguientes (acceso «caliente»), lo que incentiva agrupar operaciones.",
        ]),
        s("Abstracción de cuentas (ERC-4337 y EIP-7702)", [
          "ERC-4337 permite usar contratos como wallets con lógica propia: recuperación social, pago de gas en otros tokens o por un patrocinador, límites de gasto. EIP-7702, incluida en Pectra (2025), permite además que una cuenta externa delegue temporalmente su ejecución en código de contrato. Juntas difuminan la frontera clásica entre EOA y contrato.",
        ]),
      ]),
      s("Del Solidity al bytecode", [
        "Los contratos no se despliegan en Solidity: el compilador los traduce a bytecode de la EVM. Cada función se identifica por un selector, los 4 primeros bytes del hash Keccak-256 de su firma (por ejemplo, transfer(address,uint256)). Cuando llamas a un contrato, el calldata empieza por ese selector seguido de los argumentos codificados según la ABI, y el bytecode decide a qué función saltar.",
      ]),
    ],
    // 2 · Gas y transacciones
    [
      s("Ciclo de vida de una transacción", [
        "Una transacción nace en la wallet, que la firma con la clave privada; viaja a un nodo, que la valida y la difunde por la red; espera en la mempool; un constructor de bloques la incluye; el proponente del slot publica el bloque; y finalmente los validadores lo atestiguan hasta que queda finalizado unos 13 minutos después. Cada transacción produce un recibo (receipt) con el gas consumido, si tuvo éxito y los eventos (logs) que emitió.",
      ]),
      s("Base fee, priority fee y quema", [
        "Con EIP-1559 la base fee se ajusta como máximo un 12,5 % por bloque según si el anterior superó o no el objetivo de ocupación. Se quema, mientras que la priority fee (propina) va al proponente. El usuario fija un maxFeePerGas y un maxPriorityFeePerGas, y la diferencia no usada se le devuelve. Cuando la actividad es alta, la quema puede superar la emisión de nuevos ETH y la oferta neta disminuye.",
      ], [
        s("Blobs y EIP-4844", [
          "Desde la actualización Dencun (marzo de 2024), los rollups publican sus datos en blobs: un espacio de datos temporal, que se borra tras unas dos semanas, con su propio mercado de comisiones independiente del gas normal. Fue la razón principal de la caída drástica de las comisiones en las L2.",
        ]),
        s("Estimar gas y por qué fallan las transacciones", [
          "Las wallets simulan la transacción para estimar el gas necesario y añaden un margen. Una transacción puede fallar (revert) y aun así cobrar el gas consumido hasta ese punto: el trabajo de los nodos se hizo igualmente. Por eso se recomienda simular las operaciones complejas antes de firmarlas.",
        ]),
      ]),
      s("MEV y el orden de las transacciones", [
        "Quien decide el orden de las transacciones en un bloque puede extraer valor de ese orden: adelantarse a una compra grande, liquidar posiciones o arbitrar entre exchanges. Es el MEV (Maximal Extractable Value). En Ethereum, la mayoría de los bloques los construyen hoy constructores especializados que pujan ante los proponentes a través de relays (MEV-Boost), un modelo llamado separación proponente-constructor (PBS) cuyo diseño definitivo dentro del protocolo sigue en investigación.",
      ]),
    ],
    // 3 · El modelo de world computer
    [
      s("Turing-completitud y el problema de la parada", [
        "Un lenguaje Turing-completo puede expresar cualquier cálculo, incluidos bucles infinitos. Como ningún programa puede predecir en general si otro terminará (el problema de la parada), Ethereum no intenta adivinarlo: limita cada ejecución con gas. Si el gas se agota, la ejecución se detiene y revierte. Así se combina expresividad total con la garantía de que ningún contrato puede bloquear la red.",
      ]),
      s("Composabilidad: los «legos del dinero»", [
        "Como todos los contratos viven en el mismo estado compartido, cualquiera puede llamar a cualquiera sin pedir permiso. Un contrato puede, en una sola transacción, pedir un préstamo en Aave, cambiar el activo en Uniswap y depositarlo en otro protocolo. Esta composabilidad atómica es lo que permitió que DeFi creciera tan rápido, y también lo que propaga los fallos de un protocolo a otros.",
      ], [
        s("Flash loans", [
          "Un flash loan es un préstamo sin colateral que se pide y se devuelve dentro de la misma transacción; si no se devuelve, toda la transacción revierte como si nunca hubiera ocurrido. Sirve para arbitraje, refinanciación o liquidaciones, pero también ha sido la herramienta de muchos ataques de manipulación de oráculos.",
        ]),
        s("Llamadas entre contratos y delegatecall", [
          "Un contrato puede llamar a otro con call (se ejecuta en el contexto del destinatario) o con delegatecall (el código del destinatario se ejecuta sobre el storage del llamante). Delegatecall es la base de los contratos actualizables mediante proxy, y también la causa de errores famosos como el congelamiento de las wallets de Parity en 2017.",
        ]),
      ]),
      s("Oráculos: conectar con el mundo exterior", [
        "Una blockchain solo conoce lo que ocurre dentro de ella: no sabe el precio del euro ni el resultado de un partido. Los oráculos llevan esos datos on-chain. Chainlink, el más usado, agrega datos de múltiples fuentes a través de una red descentralizada de nodos para que ningún operador individual pueda manipular el precio. Su fiabilidad es crítica: un precio erróneo en un protocolo de préstamos puede desencadenar liquidaciones injustas en cascada.",
      ]),
    ],
    // 4 · De Ethereum a las L2
    [
      s("Rollups optimistas: pruebas de fraude", [
        "Un rollup optimista publica el resultado de sus lotes de transacciones y asume que es correcto. Durante una ventana de disputa, habitualmente de siete días, cualquiera puede presentar una prueba de fraude que demuestre lo contrario; si prospera, el lote se revierte y quien lo publicó pierde una fianza. Por eso retirar fondos de Arbitrum u Optimism a L1 por la vía nativa tarda una semana, aunque los puentes de liquidez ofrecen salidas más rápidas a cambio de una comisión.",
      ]),
      s("Rollups ZK: pruebas de validez", [
        "Un rollup ZK (zkSync, Starknet, Scroll, Linea, entre otros) acompaña cada lote de una prueba criptográfica de validez que el contrato en L1 verifica: si la prueba es correcta, el nuevo estado es correcto, sin ventana de disputa. Generar esas pruebas es costoso computacionalmente, pero el progreso en hardware y en sistemas de prueba ha reducido su coste de forma espectacular en pocos años.",
      ], [
        s("Pruebas de conocimiento cero en dos frases", [
          "Una prueba de conocimiento cero permite demostrar que una afirmación es cierta —«ejecuté correctamente estas 10.000 transacciones»— sin revelar más información que la propia afirmación. Los SNARKs son pruebas pequeñas y rápidas de verificar; los STARKs prescinden de una configuración de confianza inicial y se consideran resistentes a ataques cuánticos, a cambio de pruebas más grandes.",
        ]),
        s("zkEVM: tipos de compatibilidad", [
          "Vitalik Buterin propuso clasificar los zkEVM del tipo 1 (totalmente equivalentes a Ethereum, más lentos de probar) al tipo 4 (compilan Solidity a otra máquina virtual más fácil de probar, con menos compatibilidad). La elección afecta a si las herramientas y contratos existentes funcionan sin cambios.",
        ]),
      ]),
      s("Riesgos de las L2: secuenciadores y etapas de madurez", [
        "Casi todas las L2 usan hoy un secuenciador centralizado que ordena las transacciones: si cae, la red se para, y en teoría podría censurar. Muchas conservan además consejos de seguridad con capacidad de actualizar los contratos. L2BEAT clasifica los rollups en etapas (Stage 0, 1 y 2) según cuánto dependen de esas ruedas de entrenamiento; antes de confiar fondos importantes a una L2 conviene mirar en qué etapa está y si los usuarios pueden salir a L1 aunque el operador desaparezca.",
      ]),
    ],
  ],

  "smart-contracts": [
    // 1 · Qué es un smart contract
    [
      s("Contrato inteligente frente a contrato legal", [
        "Un smart contract no es necesariamente un contrato en sentido jurídico: es código que se ejecuta de forma determinista. Puede automatizar la ejecución de un acuerdo legal, pero no sustituye las cuestiones que el derecho sí resuelve —capacidad de las partes, vicios del consentimiento, jurisdicción—. En la práctica conviven: muchos proyectos de tokenización combinan un contrato legal tradicional que remite al smart contract como mecanismo de ejecución.",
      ]),
      s("Ciclo de vida: despliegue, interacción y eventos", [
        "Un contrato se despliega con una transacción especial sin destinatario cuyo calldata es el bytecode de creación; este ejecuta el constructor y devuelve el código definitivo que queda almacenado en una nueva dirección. A partir de ahí se interactúa con él mediante transacciones (que modifican estado y cuestan gas) o llamadas de solo lectura (gratis, ejecutadas localmente por un nodo). Los eventos emitidos quedan en los logs y permiten a frontends e indexadores reconstruir la historia del contrato sin leer todo su storage.",
      ], [
        s("Direcciones deterministas: CREATE y CREATE2", [
          "Con CREATE, la dirección del nuevo contrato depende de la dirección del creador y de su nonce. Con CREATE2, depende del creador, de un salt elegido y del hash del código, lo que permite conocer la dirección antes de desplegar. Se usa para desplegar en la misma dirección en varias cadenas y en las fábricas de wallets.",
        ]),
        s("Indexadores: The Graph y similares", [
          "Consultar «todas las transferencias de este usuario» directamente a un nodo es lento. Los indexadores leen los eventos de cada bloque y los guardan en bases de datos consultables. The Graph es el protocolo descentralizado más conocido; también hay servicios comerciales de proveedores de nodos.",
        ]),
      ]),
      s("Inmutabilidad y patrones de actualización", [
        "Para poder corregir errores, muchos protocolos usan el patrón proxy: los usuarios interactúan con un contrato fijo que delega la lógica en un contrato de implementación sustituible. Los estándares más usados son Transparent Proxy y UUPS, implementados en OpenZeppelin. La contrapartida es de confianza: quien controla la actualización puede cambiar las reglas, así que los protocolos serios la protegen con multifirmas y timelocks que dan a los usuarios tiempo para salir antes de que un cambio entre en vigor.",
      ]),
    ],
    // 2 · Fundamentos de Solidity
    [
      s("Visibilidad y mutabilidad de funciones", [
        "Cada función declara quién puede llamarla: public (cualquiera, también desde dentro), external (solo desde fuera, más eficiente con datos grandes), internal (el propio contrato y los que heredan) y private (solo el propio contrato). Y declara qué hace con el estado: view (lee pero no escribe), pure (ni lee ni escribe) o payable (puede recibir ETH). Elegir mal la visibilidad es una de las causas más directas de vulnerabilidades.",
      ]),
      s("Mappings, structs y arrays", [
        "El mapping es la estructura estrella de Solidity: un diccionario de clave a valor en el que todas las claves existen virtualmente con valor por defecto cero, y que no se puede recorrer. Los structs agrupan campos relacionados y los arrays pueden ser de tamaño fijo o dinámico. Recorrer arrays que crecen sin límite es peligroso: si el bucle acaba costando más gas del que cabe en un bloque, la función queda inutilizable.",
      ], [
        s("Herencia y modificadores", [
          "Solidity admite herencia múltiple con linealización C3: un contrato puede heredar de ERC20 y de Ownable a la vez. Los modificadores (como onlyOwner) encapsulan comprobaciones que se repiten antes de ejecutar una función, y hacen el código más legible y menos propenso a olvidos.",
        ]),
        s("Interfaces y librerías", [
          "Una interfaz declara las funciones de otro contrato sin implementarlas, y basta para llamarlo de forma tipada. Las librerías agrupan funciones reutilizables; SafeERC20 de OpenZeppelin, por ejemplo, envuelve las llamadas a tokens que no siguen el estándar al pie de la letra.",
        ]),
      ]),
      s("Versiones del compilador y buenas prácticas", [
        "La primera línea de un contrato (pragma solidity) fija qué versiones del compilador acepta. Desde la 0.8.0 los desbordamientos aritméticos revierten automáticamente, salvo en bloques unchecked. Conviene fijar una versión concreta en producción, activar el optimizador con criterio y seguir la guía de estilo oficial y los comentarios NatSpec, que documentan funciones y parámetros y que herramientas como Etherscan muestran a los usuarios.",
      ]),
    ],
    // 3 · Estándares ERC-20 / 721 / 1155
    [
      s("ERC-20 por dentro: allowance y approve", [
        "Además de transfer, ERC-20 define un mecanismo de delegación: el titular llama a approve para autorizar a un contrato (un DEX, por ejemplo) a mover hasta cierta cantidad, y ese contrato usa transferFrom. Es imprescindible para DeFi, pero las aprobaciones ilimitadas a contratos maliciosos o comprometidos son una de las vías de robo más comunes. EIP-2612 (permit) permite aprobar con una firma fuera de cadena, sin pagar una transacción aparte.",
      ], [
        s("Revisar y revocar aprobaciones", [
          "Herramientas como el comprobador de aprobaciones de Etherscan o Revoke.cash muestran qué contratos pueden mover tus tokens y permiten revocar los permisos. Conviene hacerlo periódicamente, sobre todo tras usar aplicaciones poco conocidas.",
        ]),
        s("Tokens con comportamiento no estándar", [
          "Algunos tokens cobran una comisión en cada transferencia, otros no devuelven el booleano que exige el estándar, y otros cambian el saldo por sí solos (rebasing). Un contrato que asuma un ERC-20 «de manual» puede contabilizar mal estos casos, y varios exploits se han basado exactamente en eso.",
        ]),
      ]),
      s("Metadatos de NFTs y dónde se guardan", [
        "Un ERC-721 asocia cada tokenId a una URI de metadatos (tokenURI) que describe el nombre, la imagen y los atributos. Si esa URI apunta a un servidor convencional, el NFT depende de que ese servidor siga vivo; por eso muchos proyectos usan IPFS o Arweave, o guardan los datos directamente on-chain. ERC-2981 añade un estándar para informar de royalties, aunque su cobro depende de que los marketplaces decidan respetarlo.",
      ]),
      s("Otros estándares que conviene conocer", [
        "ERC-4626 estandariza los vaults que generan rendimiento, para que cualquier protocolo pueda integrarlos de la misma forma. ERC-3643 define tokens con permisos para valores regulados (módulo 6). ERC-6551 permite que un NFT tenga su propia cuenta, capaz de poseer otros activos. Y ERC-165 permite a un contrato declarar qué interfaces implementa, para que otros lo consulten antes de interactuar.",
      ]),
    ],
    // 4 · Patrones y errores comunes
    [
      s("Reentrancy: el caso The DAO", [
        "En 2016, The DAO enviaba ETH al usuario antes de actualizar su saldo. Un atacante desplegó un contrato cuya función de recepción volvía a llamar a la retirada una y otra vez antes de que el saldo se pusiera a cero, y drenó unos 3,6 millones de ETH. La defensa es aplicar checks-effects-interactions y, cuando haya dudas, un guardián de reentrada (ReentrancyGuard de OpenZeppelin) que bloquea llamadas anidadas a funciones protegidas.",
      ], [
        s("Reentrancy de solo lectura y entre funciones", [
          "Las variantes modernas son más sutiles: el atacante reentra en otra función distinta, o en una función view que otro protocolo usa para calcular un precio mientras el estado está a medio actualizar. Proteger solo la función que envía fondos ya no basta.",
        ]),
        s("Pull frente a push", [
          "En lugar de enviar fondos a muchos destinatarios dentro de una función (push), es más seguro registrar lo que se debe a cada uno y que cada cual lo retire (pull). Así un destinatario que rechace los pagos no puede bloquear al resto.",
        ]),
      ]),
      s("Manipulación de precios y oráculos", [
        "Un contrato que lee el precio de un pool de un DEX en el mismo bloque puede ser engañado: con un flash loan el atacante desequilibra el pool, el contrato lee un precio absurdo y el atacante pide prestado o liquida en condiciones ventajosas antes de deshacer la operación. Usar oráculos descentralizados, precios promedio en el tiempo y comprobaciones de que el dato no está obsoleto (staleness) son las defensas estándar.",
      ]),
      s("Seguridad operativa: claves, despliegues y monitorización", [
        "Muchas de las mayores pérdidas no vienen de bugs en el código, sino de claves de administración robadas o de errores al desplegar. Las buenas prácticas incluyen multifirmas con hardware wallets para los roles privilegiados, timelocks en los cambios críticos, scripts de despliegue revisados, un plan de respuesta a incidentes con capacidad de pausa y monitorización en tiempo real (OpenZeppelin, Forta y otras herramientas) que avise ante movimientos anómalos.",
      ]),
    ],
  ],
};
