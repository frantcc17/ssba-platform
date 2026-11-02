/** Subtemas desarrollados del itinerario DeFi: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackDefiDeep: Record<string, Subtopic[]> = {
  AMMs: [
    s("Ticks y liquidez virtual en Uniswap v3", [
      "Uniswap v3 divide el eje de precios en ticks: cada tick corresponde a un cambio de precio del 0,01 % (1,0001 elevado al índice del tick). Un proveedor aporta liquidez entre dos ticks y, dentro de ese rango, se comporta como si aportara mucha más liquidez en un pool x · y = k tradicional: es la liquidez virtual.",
      "Cuando el precio cruza un tick en el que empieza o termina la posición de alguien, la liquidez activa del pool cambia. Por eso la profundidad de un pool v3 varía según el precio, y una orden grande puede atravesar zonas con poca liquidez.",
    ]),
    s("La pérdida impermanente, en números", [
      "Para una posición 50/50, la pérdida frente a mantener los tokens es 2√r / (1 + r) − 1, siendo r la relación entre el precio final y el inicial. Si el precio se multiplica por 1,5, la pérdida es del 2 %; por 2, del 5,7 %; por 4, del 20 %.",
      "En liquidez concentrada, la pérdida dentro del rango es mayor, porque el capital está más apalancado. Las comisiones cobradas tienen que compensarla para que la posición sea rentable.",
    ]),
    s("Arbitraje y descubrimiento de precios", [
      "Un AMM no descubre el precio por sí mismo: lo hacen los arbitrajistas, que compran en el pool cuando está más barato que en otros mercados y venden cuando está más caro. Cada arbitraje acerca el pool al precio de mercado.",
      "Ese beneficio del arbitrajista sale de los proveedores de liquidez. El concepto de LVR (loss-versus-rebalancing) cuantifica ese coste y explica por qué dar liquidez en pares volátiles es menos rentable de lo que parece.",
    ]),
    s("Oráculos TWAP de los AMMs", [
      "Uniswap guarda un acumulador del precio a lo largo del tiempo que permite calcular el precio medio entre dos momentos (TWAP). Muchos protocolos lo usan como oráculo porque manipularlo exige mantener el precio desplazado durante todo el periodo.",
      "Desde la prueba de participación, un validador que proponga varios bloques seguidos podría manipularlo más barato que antes. Por eso se combinan TWAP largos, varios pools y oráculos externos.",
    ]),
    s("Comisiones dinámicas", [
      "Una comisión fija no se adapta al mercado: es demasiado alta en momentos tranquilos y demasiado baja cuando hay mucha volatilidad y los proveedores sufren más pérdidas. Las comisiones dinámicas suben con la volatilidad o con el desequilibrio del pool.",
      "Los hooks de Uniswap v4 y otros diseños las hacen posibles, con el objetivo de proteger mejor a los proveedores de liquidez frente al arbitraje.",
    ]),
    s("Gestión activa de liquidez", [
      "En liquidez concentrada, una posición que se queda fuera de rango deja de cobrar comisiones y queda entera en el token que ha bajado. Los proveedores profesionales reajustan sus rangos según el mercado, y existen gestores automáticos, como los de Arrakis o Gamma, que lo hacen por ellos.",
      "Cada reajuste tiene costes de gas y puede materializar pérdidas. La estrategia óptima depende de la volatilidad del par y del volumen.",
    ]),
    s("StableSwap en detalle", [
      "La curva de Curve combina una suma constante (x + y = k), sin deslizamiento, con el producto constante, que nunca se queda sin liquidez. Un parámetro de amplificación decide cuánto se parece a una u otra cerca del equilibrio.",
      "Con una amplificación alta, intercambiar stablecoins en equilibrio apenas mueve el precio; si el pool se desequilibra mucho, la curva se comporta como un AMM normal y protege a los proveedores.",
    ]),
  ],

  Préstamos: [
    s("La curva de tipos por tramos", [
      "Los mercados de préstamo usan una curva de tipos con dos tramos. Por debajo de una utilización óptima, por ejemplo del 80 %, el tipo sube suavemente; por encima, sube con mucha más pendiente.",
      "Si el tipo base es del 0 %, la pendiente del primer tramo del 4 % y la del segundo del 75 %, a una utilización del 80 % se paga un 4 % y al 95 % se paga un 4 % + 75 % × (15 / 20) = 60,25 %. El salto empuja a devolver préstamos y atrae depósitos.",
    ]),
    s("Un ejemplo numérico de health factor", [
      "Depositas 10 ETH a 3.000 dólares, con un umbral de liquidación del 82,5 %, y pides prestados 15.000 USDC. Tu health factor es 30.000 × 0,825 / 15.000 = 1,65.",
      "Si el ETH cae a 1.818 dólares, el colateral vale 18.180, y 18.180 × 0,825 / 15.000 = 1,0: a partir de ahí te pueden liquidar. Con ese cálculo sabes a qué precio estás en riesgo y cuánto colateral añadir para alejarte.",
    ]),
    s("Liquidaciones parciales y close factor", [
      "Cuando una posición se vuelve liquidable, el liquidador no puede saldarla entera de una vez: solo una parte, fijada por el close factor, normalmente hasta el 50 % de la deuda. A cambio, recibe colateral con una bonificación, por ejemplo un 5 %.",
      "La liquidación parcial reduce el daño para el prestatario y da tiempo a que el mercado se recupere, aunque en caídas bruscas puede haber liquidaciones sucesivas.",
    ]),
    s("Bots, subastas y cascadas", [
      "Los liquidadores son bots que vigilan todas las posiciones y compiten por liquidar en cuanto se puede. Algunos protocolos, como Sky, liquidan con subastas en lugar de con venta directa.",
      "En una caída fuerte, las liquidaciones venden colateral, lo que baja más el precio y provoca nuevas liquidaciones: una cascada. Los parámetros de riesgo buscan que el sistema aguante incluso en esos escenarios.",
    ]),
    s("El Jueves Negro de marzo de 2020", [
      "El 12 de marzo de 2020, el ETH cayó más de un 40 % en un día. La red de Ethereum se congestionó, los oráculos de MakerDAO se retrasaron y muchos liquidadores no pudieron pujar. Algunas subastas se adjudicaron por cero dólares, y el protocolo acumuló varios millones en deuda incobrable.",
      "MakerDAO tuvo que emitir y vender su token MKR para cubrir el agujero y rediseñó su sistema de subastas. Es el caso de referencia de lo que ocurre cuando falla la infraestructura en el peor momento.",
    ]),
    s("La gestión de riesgo como disciplina", [
      "Los grandes protocolos contratan a empresas especializadas, como Chaos Labs o Gauntlet, que simulan escenarios de mercado y proponen los parámetros de cada activo: límites, umbrales, bonificaciones y topes.",
      "La gestión de riesgo en DeFi se parece cada vez más a la de un banco: pruebas de estrés, análisis de concentración y límites por contraparte, con la diferencia de que todo es público y se ejecuta automáticamente.",
    ]),
    s("Mercados aislados y bóvedas curadas", [
      "Morpho Blue, Euler v2 y otros diseños crean mercados aislados para cada par de colateral y préstamo, con parámetros propios. Sobre ellos, «curadores» gestionan bóvedas que reparten los depósitos entre varios mercados según su criterio de riesgo.",
      "El modelo separa el riesgo de cada activo, pero traslada al depositante la responsabilidad de elegir a qué curador confía su dinero.",
    ]),
  ],

  Stablecoins: [
    s("Anatomía de una corrida", [
      "Una corrida empieza cuando los titulares dudan de que puedan canjear su stablecoin a la par. Los primeros en salir lo consiguen; si las reservas no son líquidas o el mecanismo depende de la confianza, los siguientes ya no, y el precio cae.",
      "En las stablecoins con reservas, la defensa es la liquidez de las reservas y la claridad del derecho de reembolso. En las de colateral cripto, que las liquidaciones funcionen. En las algorítmicas, como TerraUSD, la corrida suele ser fatal.",
    ]),
    s("Sky: de DAI a USDS", [
      "MakerDAO, creador de DAI en 2017, cambió en 2024 su nombre a Sky y lanzó USDS como sucesor, con un mecanismo de conversión entre ambas. Su colateral ha evolucionado de casi solo ETH a una mezcla con stablecoins y activos del mundo real, como deuda pública tokenizada.",
      "La evolución muestra un dilema: más activos reales dan estabilidad y rendimiento, pero acercan la stablecoin a los riesgos y dependencias que pretendía evitar.",
    ]),
    s("El módulo de estabilidad (PSM)", [
      "El Peg Stability Module de Sky permite cambiar USDC por DAI o USDS, y viceversa, a la par y con comisiones mínimas. Actúa como un ancla: si DAI cotiza por encima de un dólar, se emite con USDC; si cotiza por debajo, se canjea por USDC.",
      "Es muy eficaz para mantener la paridad, pero hace que la stablecoin dependa en parte de las reservas de otra stablecoin centralizada.",
    ]),
    s("Stablecoins delta-neutrales", [
      "USDe, de Ethena, mantiene su valor con una posición delta-neutral: tiene ETH o tokens de staking como colateral y, a la vez, una posición corta en futuros perpetuos por el mismo importe. Si el ETH sube o baja, una pata compensa a la otra.",
      "Su rendimiento viene del staking y de la tasa de financiación de los perpetuos, que suele ser positiva. Su riesgo aparece si la financiación se vuelve negativa durante mucho tiempo o si falla un exchange donde están las posiciones.",
    ]),
    s("Un marco para evaluar una stablecoin", [
      "Para evaluar una stablecoin conviene preguntar qué la respalda, dónde están las reservas y quién las custodia, quién puede canjear a la par y en qué plazo, qué transparencia ofrece, quién puede congelar fondos, qué regulación cumple y qué historial de pérdidas de paridad tiene.",
      "No hay stablecoin sin riesgo: hay riesgos distintos, de contraparte, de colateral, de mecanismo o regulatorios. La elección depende de cuáles se prefiere asumir.",
    ]),
    s("Stablecoins y regulación", [
      "En la UE, MiCA trata las stablecoins de una divisa como tokens de dinero electrónico y las de cestas como tokens referenciados a activos, con requisitos de reservas, reembolso y supervisión. En EE. UU., la GENIUS Act de 2025 fija un régimen equivalente para las stablecoins de pago.",
      "Ambas prohíben al emisor pagar intereses al tenedor. Para un analista, el régimen aplicable es un dato clave del riesgo de cada stablecoin en cada mercado.",
    ]),
  ],

  Riesgos: [
    s("Riesgo de contrato", [
      "Es el riesgo de que un fallo en el código permita robar o bloquear los fondos. Se evalúa con las auditorías (cuántas, de quién, sobre qué versión), los programas de bug bounty, la antigüedad del código, el valor que ha custodiado sin incidentes y la complejidad.",
      "Un código nuevo, complejo y con mucho dinero es el perfil de mayor riesgo; uno sencillo, antiguo y probado, el de menor.",
    ]),
    s("Riesgo de oráculo", [
      "Si el protocolo depende de un precio, hay que saber de dónde viene, cómo se actualiza, qué pasa si se retrasa y si puede manipularse con un préstamo flash. Un oráculo débil ha estado detrás de muchos de los mayores ataques de DeFi.",
      "Los protocolos más robustos combinan varias fuentes y aplican límites a las variaciones bruscas.",
    ]),
    s("Riesgo de liquidez", [
      "Es el riesgo de no poder salir de una posición cuando se quiere sin perder mucho: un pool con poca profundidad, un mercado de préstamo con la utilización al 100 % o un token de staking que cotiza con descuento.",
      "En los momentos de pánico, la liquidez desaparece justo cuando más se necesita. Conviene estimar cuánto costaría salir de una posición de tu tamaño en el peor escenario razonable.",
    ]),
    s("Puentes: el eslabón débil", [
      "Si el protocolo opera en una cadena distinta de la del activo, depende de un puente. Muchos de los mayores robos de la historia han sido a puentes, como Ronin, Wormhole o Nomad en 2022.",
      "Al evaluar una posición en otra cadena, hay que añadir el riesgo del puente al del protocolo.",
    ]),
    s("MEV: mitigaciones para el usuario", [
      "Los ataques sándwich y el front-running se reducen con un deslizamiento máximo bajo, con agregadores que protegen las órdenes, como CoW Swap, y enviando las transacciones por canales privados, como Flashbots Protect o MEV Blocker.",
      "Para las operaciones grandes, dividir la orden o usar subastas por lotes reduce además el impacto en el precio.",
    ]),
    s("MEV en las L2 y MEV útil", [
      "En las L2, el secuenciador ordena las transacciones y captura el MEV, normalmente por orden de llegada. Algunas redes estudian subastas o secuenciadores compartidos para repartirlo de otra forma.",
      "No todo el MEV es malo: el arbitraje alinea los precios y las liquidaciones mantienen solventes los protocolos. El objetivo no es eliminarlo, sino que no se extraiga a costa de los usuarios.",
    ]),
    s("Riesgo de gobernanza y concentración", [
      "¿Quién puede cambiar los parámetros o actualizar el protocolo? ¿Hay un timelock? ¿Están concentrados los votos? ¿Depende el protocolo de unos pocos grandes depositantes que podrían salir a la vez?",
      "La concentración de depósitos es un riesgo poco visible: si el mayor depositante retira de golpe, puede provocar una crisis de liquidez para el resto.",
    ]),
    s("Un marco de evaluación de protocolos", [
      "Un marco práctico puntúa cada protocolo de 1 a 5 en contrato, oráculo, liquidez, gobernanza, dependencias (puentes, stablecoins, otros protocolos) y regulación, con una fuente para cada nota, y lo compara con el rendimiento que ofrece.",
      "La pregunta final es si ese rendimiento compensa el conjunto de riesgos. El proyecto final del itinerario aplica este marco a un protocolo real.",
    ]),
  ],

  "Derivados on-chain": [
    s("Futuros perpetuos", [
      "Un futuro perpetuo permite apostar con apalancamiento a que un activo sube (largo) o baja (corto), sin fecha de vencimiento. Es el derivado más negociado del sector, en exchanges centralizados y cada vez más en descentralizados.",
      "Para que su precio no se aleje del activo subyacente, usa una tasa de financiación periódica entre largos y cortos.",
    ]),
    s("La tasa de financiación", [
      "Cada pocas horas, si el perpetuo cotiza por encima del índice, los largos pagan a los cortos; si cotiza por debajo, al revés. El importe es proporcional a la diferencia y al tamaño de la posición.",
      "Una tasa de +0,01 % cada 8 horas equivale a casi un 11 % anual para quien mantiene el largo. En mercados alcistas, la financiación positiva es el coste del apalancamiento, y la fuente de rendimiento de estrategias como la de Ethena.",
    ]),
    s("Margen, apalancamiento y liquidación", [
      "Para abrir una posición se deposita un margen. Con un apalancamiento de 10×, el margen es el 10 % de la posición, y una caída algo inferior al 10 % la liquida, porque hay comisiones y un margen de mantenimiento.",
      "Calcular el precio de liquidación antes de abrir es la primera regla de gestión de riesgo. Con apalancamientos altos, una oscilación normal del mercado basta para perderlo todo.",
    ]),
    s("Libros de órdenes frente a pools", [
      "Los exchanges de perpetuos con libro de órdenes, como dYdX o Hyperliquid, funcionan en cadenas propias de alto rendimiento y se parecen a un exchange tradicional. Los de pool, como GMX, enfrentan a los traders con un fondo de liquidez que actúa como contraparte y fija el precio con un oráculo.",
      "En los de pool, los proveedores de liquidez ganan cuando los traders pierden, y al revés: asumen el riesgo de que los traders acierten.",
    ]),
    s("Fondos de seguro y desapalancamiento automático", [
      "Si una liquidación no cubre las pérdidas de una posición, el exchange recurre a un fondo de seguro. Si el fondo no basta, puede cerrar de forma forzosa posiciones ganadoras de la otra parte (auto-deleveraging) para equilibrar el sistema.",
      "En los días de más volatilidad, estos mecanismos se activan y pueden sorprender a quien no los conoce.",
    ]),
    s("Opciones on-chain", [
      "Una opción da el derecho, no la obligación, de comprar o vender un activo a un precio fijado. En la cadena existen mercados de opciones, pero con mucha menos liquidez que los perpetuos, porque exigen modelos de valoración y creadores de mercado sofisticados.",
      "Se usan sobre todo para cubrir riesgos o para generar rendimiento vendiendo opciones, con el riesgo de pérdidas grandes si el mercado se mueve mucho.",
    ]),
    s("Derivados y regulación europea", [
      "En la UE, los derivados sobre criptoactivos son instrumentos financieros: se rigen por MiFID II, no por MiCA, y su oferta a minoristas tiene límites de apalancamiento y obligaciones de información.",
      "Por eso muchos exchanges de perpetuos no aceptan clientes europeos, y por eso un proyecto europeo de derivados necesita una autorización distinta de la de un CASP.",
    ]),
  ],

  "Proyecto final": [
    s("Elegir el protocolo", [
      "El protocolo elegido debe ser real, tener al menos 100 millones de dólares depositados y suficiente información pública: documentación, auditorías, datos y gobernanza. Sirven un mercado de préstamo, un DEX, una stablecoin o un protocolo de staking líquido.",
      "Conviene evitar protocolos sin código verificado o sin documentación: el informe se apoya en fuentes, no en suposiciones.",
    ]),
    s("Estructura del informe", [
      "El informe sigue el formato de un analista: resumen ejecutivo con la recomendación, tesis, descripción del mecanismo, métricas, análisis de riesgos, escenarios y recomendación condicionada.",
      "Los informes de investigación de Messari o de las gestoras de activos digitales son buenos modelos.",
    ]),
    s("Métricas que importan", [
      "TVL y su evolución, ingresos (no solo comisiones totales), ingresos que llegan a los titulares del token, número y concentración de usuarios, antigüedad del código y cuota de mercado frente a los competidores.",
      "Todas las cifras deben llevar fuente y fecha, y contrastarse con al menos dos fuentes cuando sea posible.",
    ]),
    s("Fuentes primarias", [
      "Además de los paneles de datos, el informe debe apoyarse en los contratos verificados, los informes de auditoría completos, las propuestas de gobernanza y los post-mortems de incidentes.",
      "Leer las propuestas de gobernanza recientes revela qué preocupa al protocolo: cambios de parámetros, problemas de liquidez o disputas internas.",
    ]),
    s("Escenarios y recomendación", [
      "Un buen informe no se limita al escenario central: analiza qué pasaría con una caída fuerte del mercado, una salida de grandes depositantes o un fallo de una dependencia.",
      "La recomendación debe ser condicionada: qué tendría que cambiar para revisarla y qué indicadores conviene vigilar.",
    ]),
  ],
};
