/** Subtemas desarrollados de DeFi: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const defiDeep: Record<string, Subtopic[]> = {
  "AMMs y DEXs": [
    s("Libro de órdenes frente a AMM", [
      "En un exchange tradicional, compradores y vendedores dejan órdenes en un libro y el sistema las cruza. En una blockchain eso es caro: cada orden, cancelación o modificación es una transacción.",
      "Un creador de mercado automático (AMM) sustituye el libro por un fondo de liquidez y una fórmula que fija el precio según las reservas. Cualquiera puede operar contra el fondo en cualquier momento, sin contraparte humana.",
    ]),
    s("La fórmula del producto constante", [
      "Uniswap popularizó la fórmula x · y = k: el producto de las reservas de los dos tokens se mantiene constante en cada intercambio (antes de comisiones). Si compras uno de los tokens, su reserva baja, la del otro sube y el precio se ajusta solo.",
      "Con 100 ETH y 300.000 USDC, el precio es 3.000 USDC por ETH. Vender 10 ETH deja el pool con 110 ETH y unos 272.727 USDC, así que recibes unos 27.273 USDC: un precio medio de 2.727. Esa diferencia frente al precio inicial es el deslizamiento.",
    ]),
    s("El deslizamiento", [
      "El deslizamiento es la diferencia entre el precio que se ve antes de operar y el que se obtiene. Crece con el tamaño de la orden frente a la liquidez del pool: una orden pequeña apenas mueve el precio; una grande puede moverlo mucho.",
      "Las interfaces permiten fijar un deslizamiento máximo: si el precio empeora más de lo indicado, la transacción revierte. Un máximo demasiado alto invita a los ataques sándwich.",
    ]),
    s("Los proveedores de liquidez", [
      "Quien aporta los dos tokens al pool recibe participaciones (tokens LP) y cobra una parte de las comisiones de cada intercambio, normalmente entre el 0,05 % y el 1 % según el pool.",
      "Es un negocio de creador de mercado: se gana con el volumen y se pierde cuando el precio se mueve mucho en una dirección, como explica el subtema siguiente.",
    ]),
    s("La pérdida impermanente", [
      "Cuando el precio relativo de los dos tokens cambia, los arbitrajistas reequilibran el pool, y el proveedor de liquidez acaba con más del token que ha bajado y menos del que ha subido. Comparado con haber guardado los tokens, pierde valor.",
      "Para una posición en un pool 50/50, la pérdida es 2√r / (1 + r) − 1, donde r es la variación del precio: un 2 % si el precio sube un 50 %, un 5,7 % si se duplica. Se llama «impermanente» porque desaparece si el precio vuelve al de entrada, pero se vuelve real si se retira con otro precio.",
    ]),
    s("Loss-versus-rebalancing (LVR)", [
      "La investigación reciente ha precisado el coste real de dar liquidez: el LVR mide lo que pierde el proveedor frente a una estrategia que reequilibra a precios de mercado. Ese valor lo capturan los arbitrajistas, que corrigen el pool cuando se desvía de otros mercados.",
      "Muchos diseños nuevos de AMM intentan recuperar parte de ese valor para los proveedores, por ejemplo subastando el derecho a hacer el primer arbitraje de cada bloque.",
    ]),
    s("Liquidez concentrada (Uniswap v3)", [
      "En Uniswap v3 (2021), cada proveedor elige el rango de precios en el que aporta liquidez. Dentro de ese rango, su capital trabaja como si fuera mucho mayor y cobra más comisiones; fuera, deja de cobrar y queda entero en uno de los dos tokens.",
      "Es más eficiente, pero exige gestión activa. Las posiciones son únicas por rango y se representan como NFTs.",
    ]),
    s("StableSwap (Curve)", [
      "Curve diseñó una curva para activos que deberían valer casi lo mismo, como dos stablecoins: casi plana cerca del equilibrio, lo que permite intercambiar grandes cantidades con un deslizamiento mínimo, y más curvada lejos de él.",
      "Se ha convertido en la infraestructura de referencia para intercambiar stablecoins y tokens de staking líquido.",
    ]),
    s("Hooks y la siguiente generación", [
      "Uniswap v4 (2025) introdujo los hooks: contratos que el creador de un pool puede enganchar a distintos momentos de un intercambio para añadir lógica propia, como comisiones dinámicas, órdenes limitadas o protecciones frente al MEV.",
      "Convierte el AMM en una plataforma programable, con más flexibilidad y también con más superficie de riesgo: cada hook es código que hay que auditar.",
    ]),
    s("Agregadores, libros de órdenes on-chain y RFQ", [
      "Los agregadores, como 1inch o CoW Swap, dividen una orden entre varios pools para obtener el mejor precio. Algunos sistemas, como los de RFQ (petición de cotización), permiten que creadores de mercado profesionales coticen precios firmados fuera de la cadena que se ejecutan en ella.",
      "En cadenas de alto rendimiento existen también libros de órdenes totalmente en la cadena. El ecosistema combina hoy todos estos modelos.",
    ]),
  ],

  "Lending y borrowing": [
    s("Cómo funciona un mercado de préstamo", [
      "Protocolos como Aave o Compound reúnen depósitos de muchos usuarios en un fondo por activo. Los depositantes cobran intereses; los prestatarios piden prestado de ese fondo dejando colateral en otro activo.",
      "Todo lo gestionan contratos: no hay análisis de riesgo de cada cliente, ni plazos, ni ventanilla. Las reglas son las mismas para todos y se pueden leer en el código.",
    ]),
    s("Por qué se pide sobrecolateralizado", [
      "Como el protocolo no sabe quién es el prestatario ni puede reclamarle una deuda, exige un colateral superior al préstamo. Si depositas 10.000 dólares en ETH, quizá puedas pedir 7.500 en USDC.",
      "¿Para qué pedir prestado menos de lo que tienes? Para obtener liquidez sin vender (y sin tributar por la venta), para apalancarse en un activo o para operar con otro token sin desprenderse del primero.",
    ]),
    s("El modelo de tipos de interés", [
      "El tipo de interés depende de la utilización: qué parte de los depósitos está prestada. Con poca utilización, los tipos son bajos; a partir de un punto óptimo, suben con mucha más pendiente.",
      "Ese salto protege la liquidez: si casi todo está prestado, los depositantes no podrían retirar. Los tipos altos atraen depósitos y desincentivan nuevos préstamos hasta volver a una utilización sana.",
    ]),
    s("Parámetros de riesgo", [
      "Cada activo tiene parámetros: el porcentaje máximo que se puede pedir contra él (loan-to-value), el umbral a partir del cual se liquida, la bonificación que recibe el liquidador y, a veces, un tope de depósito o de préstamo.",
      "Los activos más volátiles o con menos liquidez tienen parámetros más conservadores. La gobernanza del protocolo los ajusta con la ayuda de empresas especializadas en gestión de riesgos.",
    ]),
    s("El health factor y las liquidaciones", [
      "El health factor compara el colateral, ajustado por su umbral de liquidación, con la deuda. Si cae por debajo de 1, cualquiera puede liquidar parte de la posición: paga parte de la deuda y se queda con colateral con descuento.",
      "Los liquidadores son bots que compiten por estas oportunidades. Las liquidaciones mantienen solvente el protocolo, pero para el prestatario son costosas: pierde la bonificación del liquidador.",
    ]),
    s("E-mode y activos correlacionados", [
      "Cuando colateral y deuda son activos muy correlacionados (dos stablecoins, o ETH y un token de staking líquido), el riesgo de liquidación es menor. El modo de eficiencia (e-mode) de Aave permite en esos casos pedir prestado mucho más contra el colateral.",
      "Es la base de estrategias apalancadas de staking, que amplifican el rendimiento y también el riesgo de que la correlación se rompa.",
    ]),
    s("Deuda incobrable y fondos de seguridad", [
      "Si el colateral cae tan deprisa que la liquidación no llega a cubrir la deuda, el protocolo acumula deuda incobrable: un agujero que pagan, en última instancia, los depositantes.",
      "Los protocolos se protegen con fondos de seguridad alimentados con parte de los ingresos o con tokens en staking que pueden venderse para cubrir pérdidas.",
    ]),
    s("Mercados aislados y crédito sin colateral", [
      "Los mercados aislados, como Morpho o los de Aave para ciertos activos, separan el riesgo de cada par de colateral y deuda, para que un activo problemático no contamine al resto.",
      "Existen también protocolos de crédito sin colateral o con colateral parcial, que conceden préstamos a entidades conocidas con análisis fuera de la cadena. Acercan DeFi al crédito tradicional, con sus riesgos de impago.",
    ]),
    s("Flash loans", [
      "Un flash loan es un préstamo sin colateral que hay que devolver en la misma transacción. Si no se devuelve, todo se revierte como si no hubiera ocurrido.",
      "Sirve para arbitrajes, para refinanciar posiciones o para liquidar sin capital propio. También es la forma de financiar muchos ataques, que usan el capital prestado para manipular precios durante una transacción.",
    ]),
  ],

  Stablecoins: [
    s("Para qué sirven", [
      "Las stablecoins son tokens que mantienen un valor estable, normalmente un dólar o un euro. Son la unidad de cuenta y el medio de pago de casi todo DeFi y una vía de pagos internacionales rápida y barata.",
      "Su capitalización conjunta supera con mucho a la de cualquier otro uso de DeFi, y en algunos países con alta inflación se usan como alternativa de ahorro en dólares.",
    ]),
    s("Respaldadas por reservas", [
      "Las más grandes, como USDT y USDC, están respaldadas por reservas en efectivo, depósitos y deuda pública a corto plazo. El emisor promete canjear cada token por un dólar.",
      "Su estabilidad depende de que las reservas existan, sean líquidas y estén bien custodiadas, y de que el emisor sea capaz de atender los reembolsos. Su riesgo es de contraparte: si el emisor falla, el token puede perder su paridad.",
    ]),
    s("Reservas, auditorías y atestaciones", [
      "Los emisores publican informes periódicos sobre sus reservas. Una atestación comprueba que en una fecha había ciertos activos; una auditoría completa revisa además los controles y los pasivos.",
      "MiCA y la GENIUS Act estadounidense han convertido esta transparencia en obligación: reservas segregadas, de alta calidad y verificadas periódicamente.",
    ]),
    s("Con colateral cripto", [
      "DAI (hoy también USDS, de Sky, antes MakerDAO) se emite cuando un usuario deposita colateral cripto en una bóveda, siempre por encima del valor emitido. Si el colateral cae demasiado, la bóveda se liquida.",
      "Es más descentralizada que una stablecoin con reservas bancarias, pero su estabilidad depende de que las liquidaciones funcionen en las caídas bruscas. Con los años, ha incorporado como colateral activos del mundo real, como deuda pública tokenizada.",
    ]),
    s("Algorítmicas", [
      "Las stablecoins algorítmicas intentan mantener la paridad sin colateral suficiente, con mecanismos de emisión y quema de un token gemelo. TerraUSD fue la más grande: en mayo de 2022 perdió la paridad y arrastró decenas de miles de millones de valor en pocos días.",
      "El caso demostró que un mecanismo que depende de la confianza en otro token puede entrar en una espiral bajo presión. La regulación europea las excluye en la práctica.",
    ]),
    s("Cómo se defiende la paridad", [
      "La paridad se mantiene por arbitraje: si el token cotiza a 0,99, quien puede canjearlo a 1 lo compra y lo canjea; si cotiza a 1,01, emite y vende. La confianza en que ese canje funciona es lo que sostiene el precio.",
      "En momentos de tensión, como USDC en marzo de 2023 por sus depósitos en Silicon Valley Bank, la paridad se rompe hasta que el mercado recupera la confianza en las reservas.",
    ]),
    s("Stablecoins en euros y regulación", [
      "Bajo MiCA, una stablecoin referenciada a una sola divisa es un token de dinero electrónico (EMT), que solo pueden emitir entidades de crédito o de dinero electrónico autorizadas. Desde 2024, los proveedores europeos solo pueden ofrecer stablecoins de emisores que cumplan MiCA.",
      "Esto ha impulsado las stablecoins en euros, aunque siguen siendo mucho más pequeñas que las de dólar. En EE. UU., la GENIUS Act de 2025 creó un régimen federal equivalente.",
    ]),
    s("Stablecoins con rendimiento", [
      "Algunos productos ofrecen rendimiento a quien tiene la stablecoin, por ejemplo trasladando los intereses de la deuda pública de las reservas o mediante estrategias de derivados, como USDe de Ethena.",
      "MiCA y la GENIUS Act prohíben que el emisor de una stablecoin de pago pague intereses al tenedor. Los productos con rendimiento suelen estructurarse de otra forma, con riesgos distintos que hay que entender.",
    ]),
  ],

  Oráculos: [
    s("El problema del oráculo", [
      "Un contrato no puede consultar el mundo exterior. Para liquidar un préstamo, fijar un precio o pagar una apuesta, necesita que alguien le lleve el dato. El contrato es tan fiable como ese dato.",
      "Elegir el oráculo es, por tanto, una decisión de seguridad. Un oráculo manipulado o lento puede provocar liquidaciones injustas o permitir retirar fondos que no corresponden.",
    ]),
    s("Redes de oráculos descentralizadas", [
      "Chainlink es la red de oráculos más usada. Varios operadores independientes obtienen el precio de muchas fuentes, lo agregan y publican el resultado en la cadena, firmado por la red.",
      "Así ningún operador ni ninguna fuente puede, por sí solo, falsear el dato. La seguridad depende del número e independencia de los operadores y de la calidad de las fuentes.",
    ]),
    s("Umbral de desviación y heartbeat", [
      "Un feed de precios se actualiza cuando el precio cambia más de un umbral (por ejemplo, un 0,5 %) o cuando pasa un tiempo máximo (heartbeat), lo que ocurra antes. Así se ahorra gas cuando el mercado está tranquilo.",
      "Un contrato debe comprobar cuándo se actualizó el dato por última vez y rechazarlo si es demasiado antiguo. Olvidarlo ha permitido operar con precios que ya no eran reales.",
    ]),
    s("Precios medios en el tiempo (TWAP)", [
      "Un TWAP calcula el precio medio de un pool durante un periodo, por ejemplo 30 minutos. Manipularlo exigiría mantener el precio desplazado durante todo ese tiempo, lo que sale muy caro.",
      "Su inconveniente es la lentitud: en una caída brusca, el TWAP va por detrás del mercado, lo que puede retrasar liquidaciones necesarias.",
    ]),
    s("Modelos push y pull", [
      "En el modelo push, el oráculo publica el precio en la cadena periódicamente y los contratos lo leen. En el modelo pull, el usuario trae a su transacción un precio firmado por el oráculo, que el contrato verifica.",
      "Pull es más barato y más actual, porque solo se paga cuando se usa. Es el modelo de oráculos como Pyth o de los streams de datos de Chainlink.",
    ]),
    s("Proof of Reserve", [
      "Además de precios, los oráculos pueden publicar si las reservas que respaldan un token existen: el oro de un token de oro, los bitcoins de un bitcoin envuelto o los activos de una stablecoin.",
      "Un contrato puede detener la emisión si las reservas publicadas no cubren los tokens en circulación, conectando la cadena con la realidad del activo.",
    ]),
    s("Manipulación de oráculos: Mango Markets", [
      "En octubre de 2022, un atacante infló el precio del token MNGO en mercados con poca liquidez, usó su posición sobrevalorada como colateral en Mango Markets y retiró unos 110 millones de dólares en préstamos.",
      "La lección es general: un precio que se puede mover con poco dinero no debe sostener mucho dinero. Los protocolos limitan el colateral de los activos con poca liquidez.",
    ]),
  ],

  MEV: [
    s("Qué es el MEV", [
      "MEV (maximal extractable value) es el beneficio que puede obtener quien decide qué transacciones entran en un bloque y en qué orden. Las transacciones pendientes son públicas, así que quien construye el bloque puede reaccionar a ellas.",
      "El término lo acuñó el artículo «Flash Boys 2.0» de Daian y otros (2019), que documentó cómo los bots competían por adelantarse en los exchanges descentralizados.",
    ]),
    s("Arbitraje", [
      "Cuando el precio de un pool se desvía del de otros mercados, un arbitrajista compra donde está barato y vende donde está caro, corrigiendo la diferencia. Es la forma más común de MEV.",
      "Es útil para el mercado, porque mantiene los precios alineados, pero su beneficio sale de los proveedores de liquidez, como explica el concepto de LVR.",
    ]),
    s("Liquidaciones", [
      "Cuando una posición de préstamo se vuelve liquidable, los bots compiten por ser los primeros en liquidarla y cobrar la bonificación. También es MEV, y también es necesario: mantiene solventes los protocolos.",
      "La competencia se traduce en propinas altas al validador, que captura así parte del beneficio.",
    ]),
    s("El ataque sándwich", [
      "Un bot ve en la mempool una compra grande con un deslizamiento máximo holgado. Compra justo antes, subiendo el precio; deja que la víctima compre más cara; y vende justo después, quedándose la diferencia.",
      "Es el MEV que perjudica directamente al usuario. Se reduce con deslizamientos máximos bajos, con agregadores que protegen las órdenes y enviando las transacciones por canales privados.",
    ]),
    s("Separación entre proponente y constructor", [
      "Construir bloques óptimos exige sofisticación que pocos validadores tienen. Con MEV-Boost, desarrollado por Flashbots, los validadores venden su espacio de bloque a constructores especializados que compiten en una subasta a través de intermediarios llamados relays.",
      "La gran mayoría de los bloques de Ethereum se construyen así. ePBS, previsto en Glamsterdam, quiere integrar esta separación en el propio protocolo para reducir la dependencia de los relays.",
    ]),
    s("Mempools privadas", [
      "Servicios como Flashbots Protect o MEV Blocker envían la transacción directamente a los constructores sin pasar por la mempool pública, para que los bots no la vean antes de que entre en un bloque.",
      "Algunos devuelven incluso al usuario parte del valor que su transacción genera. Para operaciones grandes en DEX, usarlos es una buena práctica.",
    ]),
    s("Centralización y censura", [
      "Si pocos constructores producen la mayoría de los bloques, pueden excluir transacciones, por ejemplo por motivos regulatorios. Tras las sanciones a Tornado Cash en 2022, parte de los relays filtraban transacciones relacionadas.",
      "Propuestas como las listas de inclusión obligan a incluir ciertas transacciones aunque el constructor no quiera, para proteger la neutralidad de la red.",
    ]),
  ],

  "Staking líquido y restaking": [
    s("Qué es un token de staking líquido", [
      "Un token de staking líquido representa ETH en staking más sus recompensas. Lido emite stETH; Rocket Pool, rETH. El usuario conserva la exposición al ETH y al rendimiento del staking, pero puede vender o usar el token en DeFi.",
      "Resuelve el principal inconveniente del staking: tener el capital inmovilizado. Por eso los tokens de staking líquido son uno de los mayores bloques de DeFi.",
    ]),
    s("Rebasing frente a acumulación", [
      "stETH aumenta cada día el saldo de la wallet del titular a medida que se acumulan recompensas (rebasing). rETH mantiene el saldo y sube de precio respecto al ETH.",
      "La diferencia importa: algunos protocolos no gestionan bien los tokens que cambian de saldo, por lo que existen versiones envueltas como wstETH, que acumulan valor en el precio.",
    ]),
    s("Los riesgos del staking líquido", [
      "Al riesgo del propio staking se suman el de los contratos del protocolo, el de sus operadores y el de liquidez: en momentos de tensión, el token puede cotizar por debajo del ETH, como ocurrió con stETH en 2022.",
      "Quien usa el token como colateral apalancado puede ser liquidado por esa pérdida de paridad, aunque el ETH en staking no haya perdido valor.",
    ]),
    s("La concentración", [
      "Si un solo protocolo de staking líquido controlara más de un tercio del ETH en staking, sus operadores podrían impedir la finalidad; con dos tercios, podrían finalizar bloques a voluntad.",
      "Por eso la comunidad vigila la cuota de Lido y fomenta alternativas, y por eso algunos protocolos limitan voluntariamente su crecimiento o distribuyen el staking entre muchos operadores.",
    ]),
    s("Qué es el restaking", [
      "El restaking, popularizado por EigenLayer, consiste en comprometer ETH en staking, o un token de staking líquido, como garantía para asegurar otros servicios: oráculos, puentes, capas de disponibilidad de datos o redes de validación.",
      "A cambio, el usuario cobra recompensas adicionales de esos servicios. Si el operador incumple sus reglas, puede perder parte del depósito. EigenLayer activó esas penalizaciones en 2025.",
    ]),
    s("AVS: los servicios asegurados", [
      "Los servicios que se aseguran con restaking se llaman AVS (actively validated services). Cada uno define sus propias reglas y condiciones de penalización, y los operadores eligen en cuáles participan.",
      "Para un servicio nuevo, el restaking evita tener que crear su propio token y su propio conjunto de validadores desde cero. Para el usuario, cada AVS es un riesgo adicional.",
    ]),
    s("Riesgo en capas", [
      "Una posición de restaking líquido acumula riesgos: el del staking, el del protocolo de staking líquido, el del protocolo de restaking, el de cada AVS y el del token de restaking líquido que se usa en DeFi.",
      "Una liquidación o un fallo en cualquiera de esas capas puede propagarse a las demás. Es la vieja pregunta financiera de cuántas veces se puede apalancar una misma garantía.",
    ]),
  ],

  "Rendimiento y riesgo": [
    s("De dónde sale el rendimiento", [
      "Un rendimiento sostenible tiene una fuente identificable: comisiones de intercambio, intereses que pagan los prestatarios, recompensas de staking o rendimiento de activos del mundo real, como la deuda pública tokenizada.",
      "Si no se puede explicar quién paga, el rendimiento suele proceder de la emisión de nuevos tokens del protocolo, que diluye a los titulares, o de un riesgo oculto que el usuario está asumiendo sin saberlo.",
    ]),
    s("APR frente a APY", [
      "El APR es la tasa anual simple; el APY incluye la capitalización compuesta de los intereses. Un 20 % APR capitalizado a diario equivale a un 22,1 % APY.",
      "Las interfaces suelen mostrar la cifra más alta y, a menudo, una tasa instantánea que no se mantendrá. Conviene mirar el histórico y la composición del rendimiento.",
    ]),
    s("Leer un APY con escepticismo", [
      "Un APY alto puede incluir recompensas en un token del protocolo cuyo precio puede caer, incentivos temporales que terminarán o un rendimiento que depende de que entre capital nuevo.",
      "La pregunta útil no es cuánto paga, sino qué pasaría con ese rendimiento si el token del protocolo cayera un 80 % o si la mitad de los depositantes saliera a la vez.",
    ]),
    s("Riesgo de contrato", [
      "Un error en el código puede permitir a un atacante vaciar el protocolo. Las auditorías, los programas de bug bounty, la antigüedad del código y el valor que ha custodiado sin incidentes reducen el riesgo, pero no lo eliminan.",
      "Hay que tener en cuenta también los contratos de los que depende: tokens, oráculos, puentes y otros protocolos integrados.",
    ]),
    s("Riesgo de oráculo y de liquidez", [
      "Si el protocolo usa un precio manipulable o lento, puede sufrir liquidaciones injustas o deuda incobrable. Si el mercado del activo es poco líquido, salir de una posición grande puede costar mucho más de lo previsto.",
      "En momentos de pánico, la liquidez desaparece justo cuando más se necesita.",
    ]),
    s("Riesgo de gobernanza y de administración", [
      "¿Quién puede cambiar los parámetros, actualizar los contratos o pausar el protocolo? ¿Con qué retraso? Una multifirma de pocas personas o una gobernanza con votos concentrados son riesgos reales.",
      "Ha habido ataques de gobernanza en los que alguien reunió votos suficientes, a veces prestados, para aprobar una propuesta que vaciaba la tesorería.",
    ]),
    s("Riesgo regulatorio", [
      "Un protocolo o un token puede verse afectado por cambios regulatorios: sanciones, restricciones de los proveedores europeos a ciertos tokens o la clasificación de un token como valor.",
      "Para un usuario europeo, importa también la fiscalidad: cada intercambio, cada recompensa y cada retirada pueden tener consecuencias en el IRPF.",
    ]),
    s("Una lista de comprobación antes de depositar", [
      "Antes de poner dinero en un protocolo, conviene responder diez preguntas: qué hace, de dónde sale el rendimiento, qué auditorías tiene, cuánto tiempo lleva funcionando, si ha sufrido incidentes, quién puede actualizarlo, qué oráculos usa, en qué cadena y con qué puente opera, cómo de líquida es la salida y qué parte de tu patrimonio arriesgas.",
      "Herramientas como DefiLlama, L2BEAT, los informes de auditoría y rekt.news ayudan a responderlas con datos.",
    ]),
    s("Lecciones de los grandes incidentes", [
      "The DAO (2016) enseñó la reentrancy; Terra (2022), la fragilidad de los rendimientos subsidiados; Ronin y Wormhole (2022), el riesgo de los puentes; Mango Markets (2022), la manipulación de oráculos; Euler (2023), cómo un fallo lógico en una función secundaria puede vaciar un protocolo auditado.",
      "Leer sus post-mortems es la forma más eficaz de desarrollar intuición sobre riesgos.",
    ]),
  ],
};
