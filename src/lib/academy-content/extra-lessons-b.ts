/** Lecciones nuevas de los módulos DeFi, Tokenization, Regulation y Building. */
import { s } from "../academy-subtopics/helpers";
import type { ExtraLesson } from "./extra-lessons-a";

export const extraLessonsB: Record<string, ExtraLesson[]> = {
  defi: [
    {
      after: "Stablecoins",
      lesson: {
        title: "Oráculos",
        summary: "Cómo llega el precio del mundo real a un contrato y qué pasa si alguien lo falsea.",
        question: "Un contrato no puede consultar una web. ¿Cómo sabe a cuánto está el ETH?",
        content: [
          "Una blockchain solo conoce lo que está en la cadena. Para liquidar un préstamo o fijar un tipo de cambio, el contrato necesita datos externos, y el oráculo es el sistema que los lleva. Es el problema del oráculo: el contrato es tan fiable como el dato que recibe.",
          "La solución más extendida son las redes de oráculos descentralizadas, como Chainlink. Varios operadores independientes obtienen el precio de muchas fuentes, lo agregan y lo publican en la cadena cuando varía más de un umbral (por ejemplo, un 0,5 %) o cuando pasa un tiempo máximo (heartbeat). Otra opción es usar el precio medio en el tiempo (TWAP) de un DEX, más difícil de manipular en un solo bloque pero más lento en reaccionar.",
          "Los oráculos están detrás de muchos de los mayores ataques DeFi. En octubre de 2022, un atacante infló el precio del token MNGO en un mercado con poca liquidez, usó ese precio como colateral en Mango Markets y retiró unos 110 millones de dólares en préstamos. La lección: un precio que se puede mover con poco dinero no debe sostener mucho dinero.",
        ],
        practice: [
          "Abre data.chain.link y busca el feed ETH/USD en Ethereum.",
          "Anota su umbral de desviación, su heartbeat y cuántos operadores lo alimentan.",
          "Compara la última actualización con el precio en un exchange en ese momento.",
        ],
        mistakes: [
          "«El precio de un DEX es un buen oráculo.» El precio instantáneo se manipula con un flash loan en la misma transacción.",
          "«Un oráculo descentralizado no puede fallar.» Puede retrasarse en momentos de mucha volatilidad: los protocolos deben comprobar la antigüedad del dato.",
        ],
        subtopics: [
          s("Pull frente a push", [
            "En el modelo push, el oráculo publica el precio en la cadena periódicamente y el contrato lo lee. En el modelo pull, el usuario trae un precio firmado por el oráculo en su propia transacción.",
            "Pull es más barato y más actual, pero traslada al usuario la tarea de aportar el dato.",
          ]),
          s("Proof of Reserve", [
            "Además de precios, los oráculos publican si las reservas que respaldan un token existen: por ejemplo, el oro de un token de oro o los bitcoins de un wrapped bitcoin.",
            "Un contrato puede detener la emisión si las reservas publicadas no cubren los tokens en circulación.",
          ]),
          s("Comprobar la frescura del dato", [
            "Todo contrato que lea un oráculo debe comprobar cuándo se actualizó por última vez y rechazar datos demasiado antiguos.",
            "Olvidarlo ha permitido liquidar o pedir prestado con precios que ya no eran reales.",
          ]),
        ],
      },
    },
    {
      after: "Oráculos",
      lesson: {
        title: "MEV",
        summary: "El valor que se extrae al ordenar transacciones, y quién se lo queda.",
        question: "Si pones una orden grande en Uniswap, ¿puede alguien ver lo que vas a hacer y adelantarse?",
        content: [
          "Quien construye un bloque decide qué transacciones entran y en qué orden. El MEV (maximal extractable value) es el beneficio que puede obtener con esa decisión. El caso más conocido es el ataque sándwich: un bot ve en la mempool tu compra grande, compra justo antes (subiendo el precio), deja que tu compra se ejecute más cara y vende justo después.",
          "No todo el MEV es dañino. El arbitraje entre DEX alinea los precios y las liquidaciones mantienen solventes los protocolos de préstamo. El problema es la parte que se extrae a costa del usuario y la tendencia a concentrar el poder en quien mejor ordena bloques.",
          "Ethereum respondió separando funciones. Con MEV-Boost, desarrollado por Flashbots, los validadores compran el bloque ya construido a constructores especializados que compiten entre sí. La gran mayoría de los bloques de Ethereum se construyen hoy así. ePBS, previsto en Glamsterdam, quiere llevar esa separación al propio protocolo.",
        ],
        practice: [
          "Busca en eigenphi.io o en libmev.com un ataque sándwich reciente.",
          "Identifica las tres transacciones: la del bot antes, la de la víctima y la del bot después.",
          "Calcula cuánto pagó de más la víctima respecto al precio sin el ataque.",
        ],
        mistakes: [
          "«El MEV es siempre un robo.» El arbitraje y las liquidaciones son MEV y son necesarios.",
          "«Poner un deslizamiento alto evita problemas.» Al revés: un deslizamiento máximo alto es lo que permite al sándwich extraer más.",
        ],
        subtopics: [
          s("Mempools privadas", [
            "Servicios como Flashbots Protect o MEV Blocker envían tu transacción directamente a los constructores sin pasar por la mempool pública.",
            "Así los bots no la ven antes de que entre en el bloque, y algunos incluso devuelven al usuario parte del MEV.",
          ]),
          s("Flash Boys 2.0", [
            "El artículo de Daian et al. (2019) documentó por primera vez cómo los bots competían por adelantarse en los DEX, pagando comisiones cada vez más altas.",
            "Acuñó el término MEV y dio origen a Flashbots.",
          ]),
          s("MEV entre cadenas", [
            "Con muchas L2 y puentes, aparecen oportunidades de arbitraje entre cadenas que solo puede aprovechar quien opera en varias a la vez.",
            "Es un área de investigación activa ligada a los secuenciadores compartidos.",
          ]),
        ],
      },
    },
    {
      after: "MEV",
      lesson: {
        title: "Staking líquido y restaking",
        summary: "Hacer staking sin inmovilizar el ETH, y reutilizar esa garantía para asegurar otros servicios.",
        question: "¿Se puede poner el mismo ETH a trabajar dos veces?",
        content: [
          "Un token de staking líquido, como stETH de Lido o rETH de Rocket Pool, representa ETH en staking más sus recompensas. Puedes venderlo, usarlo como colateral o aportarlo a un pool mientras sigue generando rendimiento. Esa comodidad lo ha convertido en uno de los mayores bloques de DeFi.",
          "El restaking, popularizado por EigenLayer, va un paso más allá: el ETH en staking (o su token líquido) se compromete también como garantía para asegurar otros servicios, como oráculos, puentes o capas de disponibilidad de datos. A cambio, el usuario cobra recompensas adicionales; si el operador incumple las reglas de esos servicios, puede perder parte de su depósito. EigenLayer activó estas penalizaciones en 2025.",
          "El riesgo se acumula en capas: el del staking, el del protocolo de staking líquido, el del protocolo de restaking y el de cada servicio asegurado. Una cadena de liquidaciones en cualquiera de ellas puede propagarse a las demás. Es la misma pregunta de siempre en finanzas: cuántas veces se puede apalancar una misma garantía.",
        ],
        practice: [
          "En DefiLlama, categoría Liquid Staking, consulta la cuota de cada protocolo.",
          "Busca el par stETH/ETH en un DEX y anota la diferencia de precio con 1.",
          "En la página de EigenLayer, identifica tres servicios que usan restaking (AVS) y qué aseguran.",
        ],
        mistakes: [
          "«Más capas, más rendimiento, mismo riesgo.» Cada capa añade su propio riesgo de contrato y de penalización.",
          "«stETH y ETH son intercambiables en cualquier momento.» La equivalencia depende de la liquidez del mercado secundario y de la cola de salida.",
        ],
        subtopics: [
          s("Tokens que acumulan frente a tokens que reajustan", [
            "Algunos tokens de staking líquido aumentan el saldo de tu wallet cada día (rebasing); otros mantienen el saldo y suben de precio respecto al ETH.",
            "La diferencia importa para su uso en DeFi y para la fiscalidad.",
          ]),
          s("El riesgo de concentración", [
            "Si un solo protocolo de staking líquido controlara más de un tercio del ETH en staking, sus operadores podrían impedir la finalidad.",
            "Por eso la comunidad vigila la cuota de Lido y fomenta alternativas.",
          ]),
          s("Tokens de restaking líquido", [
            "Sobre el restaking han surgido tokens que representan una posición de restaking, que a su vez se usan en DeFi.",
            "Cada nueva capa hace más difícil saber qué riesgo real hay detrás de un rendimiento.",
          ]),
        ],
      },
    },
  ],
  tokenization: [
    {
      after: "Activos del mundo real (RWA)",
      lesson: {
        title: "Fondos monetarios y bonos tokenizados",
        summary: "El primer gran mercado de la tokenización: deuda pública y fondos de liquidez.",
        question: "¿Por qué lo primero que se ha tokenizado a gran escala son las letras del Tesoro?",
        content: [
          "Los fondos monetarios tokenizados invierten en deuda pública a corto plazo y repos y emiten sus participaciones como tokens. Franklin Templeton fue pionera en 2021 con un fondo registrado en EE. UU. que llevaba su registro de participaciones en blockchain. En marzo de 2024, BlackRock lanzó BUIDL en Ethereum y el segmento se convirtió en el más grande de la tokenización.",
          "Su atractivo es doble. Para los inversores cripto, son una forma de mantener liquidez con rendimiento sin salir de la cadena. Para las gestoras, permiten suscripciones y reembolsos casi inmediatos, a cualquier hora, y su uso como colateral en otros protocolos.",
          "En bonos, las emisiones han sido sobre todo pilotos de gran tamaño. El Banco Europeo de Inversiones emitió en 2021 un bono digital de 100 millones de euros en Ethereum, liquidado con una moneda digital experimental del Banco de Francia. En España, Banco Santander emitió en 2019 un bono de 20 millones de dólares registrado de principio a fin en Ethereum.",
        ],
        practice: [
          "En app.rwa.xyz, sección Treasuries, ordena los productos por valor.",
          "Elige uno y anota en qué cadenas está, quién lo gestiona y su rendimiento.",
          "Busca su folleto o documento legal y localiza quién es el custodio de los activos.",
        ],
        mistakes: [
          "«Un fondo tokenizado es una stablecoin con interés.» Es un valor regulado con restricciones de inversor, no un medio de pago.",
          "«El token es el activo.» El token representa participaciones de un fondo que sigue teniendo gestora, custodio y auditor.",
        ],
        subtopics: [
          s("Liquidación entrega contra pago", [
            "En una liquidación entrega contra pago (DvP), el activo y el dinero cambian de manos a la vez o no cambian. En la cadena puede hacerse en una sola transacción atómica.",
            "Para eso hace falta una forma de pago en la misma red: stablecoins, depósitos tokenizados o, en el futuro, dinero de banco central.",
          ]),
          s("Colateral programable", [
            "Una participación de un fondo tokenizado puede depositarse como garantía en un exchange o un protocolo de préstamo sin mover el activo subyacente.",
            "Es una de las razones del interés de los grandes operadores de derivados.",
          ]),
          s("Interoperabilidad entre redes", [
            "Muchos productos se emiten en varias cadenas a la vez. Mover el token de una a otra exige puentes o protocolos de mensajería, con sus propios riesgos.",
            "La interoperabilidad es uno de los obstáculos que más citan los informes del sector.",
          ]),
        ],
      },
    },
    {
      after: "Representación on-chain",
      lesson: {
        title: "Régimen piloto DLT de la UE",
        summary: "El banco de pruebas europeo para negociar y liquidar valores en una blockchain.",
        question: "¿Puede una bolsa europea liquidar acciones en una blockchain sin incumplir la ley de mercados?",
        content: [
          "Las normas europeas de mercados (MiFID II, el reglamento de depositarios centrales) se escribieron para infraestructuras tradicionales y, por ejemplo, exigían intermediarios o registros que una blockchain no tiene. El Reglamento (UE) 2022/858, aplicable desde el 23 de marzo de 2023, crea un régimen piloto que permite dispensar algunas de esas exigencias a infraestructuras basadas en tecnología de registro distribuido.",
          "Define tres tipos de infraestructura: el sistema multilateral de negociación DLT (MTF DLT), el sistema de liquidación DLT (SS DLT) y el que combina ambas funciones (TSS DLT). Para limitar el riesgo, solo admite instrumentos pequeños, como acciones de empresas con capitalización inferior a 500 millones de euros o emisiones de bonos de menos de 1.000 millones, con un tope total por infraestructura.",
          "La adopción ha sido más lenta de lo previsto: pocas infraestructuras autorizadas y volúmenes reducidos. La ESMA, en su informe de evaluación, ha planteado ampliar los límites y flexibilizar el régimen. Es un ejemplo de cómo la UE regula la innovación: primero un banco de pruebas acotado, después una decisión sobre si generalizarlo.",
        ],
        practice: [
          "Busca en EUR-Lex el Reglamento (UE) 2022/858 y localiza en el artículo 3 los límites de los instrumentos admitidos.",
          "En la web de la ESMA, busca la lista de infraestructuras DLT autorizadas.",
          "Elige una y anota qué tipo es, en qué país opera y qué instrumentos admite.",
        ],
        mistakes: [
          "«El régimen piloto regula los criptoactivos.» Regula valores tradicionales (acciones, bonos, fondos) emitidos y negociados en DLT; los criptoactivos van por MiCA.",
          "«Cualquier exchange cripto puede acogerse.» Solo infraestructuras de mercado autorizadas para negociar o liquidar instrumentos financieros.",
        ],
        subtopics: [
          s("Dispensas posibles", [
            "Una infraestructura DLT puede, por ejemplo, admitir a inversores minoristas directamente, sin intermediario, o liquidar en la propia cadena en lugar de en un depositario central tradicional.",
            "Cada dispensa se concede caso a caso y con medidas compensatorias.",
          ]),
          s("El efectivo, el eslabón pendiente", [
            "Para liquidar en la cadena hace falta efectivo en la cadena. El régimen permite usar dinero de banco comercial o tokens de dinero electrónico, pero el ideal sería dinero de banco central.",
            "El BCE ha ensayado desde 2024 la liquidación de operaciones DLT en dinero de banco central.",
          ]),
          s("Comparación con otras jurisdicciones", [
            "Suiza aprobó en 2021 una ley DLT que creó la figura del valor registrado en cadena; Reino Unido lanzó su propio sandbox de mercados digitales.",
            "Comparar enfoques ayuda a entender qué es una decisión técnica y qué es una decisión política.",
          ]),
        ],
      },
    },
  ],
  regulation: [
    {
      after: "Clasificación de tokens",
      lesson: {
        title: "Fiscalidad en España: IRPF, modelo 721 y DAC8",
        summary: "Qué declarar, cuándo y qué sabe Hacienda de tus operaciones con criptoactivos.",
        question: "Cambias bitcoins por ether sin pasar por euros. ¿Tienes que declararlo?",
        content: [
          "Para un residente en España, vender criptoactivos, cambiar uno por otro o pagar con ellos genera una ganancia o pérdida patrimonial: la diferencia entre el valor de transmisión y el de adquisición. Se integra en la base del ahorro del IRPF, que tributa por tramos, del 19 % hasta el 30 % para las ganancias más altas. Cuando se han comprado unidades iguales en momentos distintos, se aplica el criterio FIFO: las primeras compradas son las primeras vendidas.",
          "Los rendimientos del staking y del préstamo de criptoactivos tributan de forma distinta según la Dirección General de Tributos, normalmente como rendimientos del capital mobiliario. Además, hay obligaciones informativas: el modelo 721 para saldos superiores a 50.000 € custodiados en el extranjero, y los impuestos sobre el patrimonio cuando se superan sus umbrales. Las normas cambian a menudo: consulta siempre la versión vigente en la web de la Agencia Tributaria.",
          "Desde el 1 de enero de 2026 se aplica la Directiva DAC8, que obliga a los proveedores de servicios de criptoactivos que operan en la UE a informar de los datos y operaciones de sus clientes a la administración tributaria, que los intercambia con la del país de residencia. Los primeros intercambios entre países están previstos para 2027, y la adaptación de los modelos españoles (172, 173 y el futuro 175) sigue en curso.",
        ],
        example: {
          title: "Ganancia por una permuta con FIFO",
          steps: [
            "En enero compras 1 BTC por 30.000 € y en marzo otro por 50.000 €.",
            "En septiembre cambias 1 BTC por ETH por valor de 60.000 €. Aunque no hayas tocado euros, es una permuta: hay que declararla.",
            "Con FIFO se considera transmitido el BTC de enero: ganancia = 60.000 − 30.000 = 30.000 €.",
            "El ETH recibido entra en tu patrimonio con un valor de adquisición de 60.000 €, que usarás cuando lo vendas.",
          ],
        },
        practice: [
          "Busca en la web de la Agencia Tributaria el manual práctico de la Renta del último ejercicio y localiza el apartado de monedas virtuales.",
          "Localiza el modelo 721 y anota el plazo de presentación.",
          "Haz el cálculo del ejemplo cambiando el orden de las compras: ¿cuánto cambia la ganancia?",
        ],
        mistakes: [
          "«Si no paso a euros no tributo.» Una permuta entre criptoactivos es una transmisión gravada.",
          "«Hacienda no sabe lo que tengo en un exchange extranjero.» Con DAC8 y el marco CARF de la OCDE, los proveedores informan a las administraciones tributarias.",
          "«Las pérdidas no sirven para nada.» Se compensan con ganancias de la base del ahorro, con los límites y plazos que fije la ley.",
        ],
        subtopics: [
          s("El marco CARF de la OCDE", [
            "El Crypto-Asset Reporting Framework es el equivalente mundial de DAC8. Unos cincuenta países harán su primer intercambio de información en 2027, otros en 2028, y Estados Unidos se ha comprometido a hacerlo en 2029.",
            "En la práctica, cada vez quedan menos plataformas de las que la administración no reciba datos.",
          ]),
          s("Modelos 172 y 173", [
            "Son declaraciones informativas que presentan los proveedores residentes en España, no los usuarios: el 172 sobre saldos y el 173 sobre operaciones.",
            "Con DAC8, la Agencia Tributaria prevé un nuevo modelo 175 que sustituirá al 173 para los proveedores de servicios de criptoactivos.",
          ]),
          s("Airdrops, staking y NFTs", [
            "Los criterios para los airdrops, las recompensas de staking o la compraventa de NFTs se han ido fijando con consultas vinculantes de la DGT, no con una ley específica.",
            "Antes de declarar un caso poco habitual conviene buscar la consulta vinculante más reciente sobre ese supuesto.",
          ]),
        ],
      },
    },
    {
      after: "Fiscalidad en España: IRPF, modelo 721 y DAC8",
      lesson: {
        title: "Panorama global: GENIUS Act, Reino Unido, Singapur",
        summary: "Cómo regulan los criptoactivos las grandes jurisdicciones fuera de la UE.",
        question: "Una stablecoin emitida en EE. UU. y usada en Europa, ¿qué ley cumple?",
        content: [
          "Estados Unidos ha pasado de regular caso a caso, a través de sanciones de la SEC y la CFTC, a legislar. La GENIUS Act, firmada en julio de 2025, crea un régimen federal para las stablecoins de pago: respaldo 1:1 con activos líquidos como efectivo y letras del Tesoro, reembolso a la par, auditorías periódicas y prohibición de pagar intereses al tenedor. Sus normas de desarrollo (OCC, Tesoro, FDIC) se propusieron en la primavera de 2026. Una ley más amplia sobre la estructura del mercado de criptoactivos sigue en tramitación.",
          "Reino Unido prepara un régimen completo, supervisado por la FCA, que incorpora los criptoactivos al perímetro de los servicios financieros. Singapur, a través de la MAS, exige licencia desde junio de 2025 incluso a las empresas que solo dan servicio a clientes extranjeros desde su territorio. Hong Kong aprobó en 2025 un régimen específico para emisores de stablecoins.",
          "Para un proyecto europeo, la consecuencia práctica es que MiCA no basta si se tienen clientes fuera: cada mercado exige su licencia. Y una stablecoin extranjera solo puede ofrecerse en la UE si su emisor cumple MiCA, motivo por el que algunos exchanges europeos retiraron stablecoins que no lo hacían.",
        ],
        practice: [
          "Busca en la web de la Casa Blanca o del Congreso estadounidense el texto de la GENIUS Act y localiza la sección de reservas.",
          "Compara esos requisitos con los del título IV de MiCA para los tokens de dinero electrónico.",
          "Elabora una tabla de tres columnas (UE, EE. UU., Singapur) con quién supervisa, qué exige y desde cuándo.",
        ],
        mistakes: [
          "«Estados Unidos no regula las criptomonedas.» Tiene una ley federal de stablecoins desde 2025 y décadas de normas de valores y de blanqueo que se aplican.",
          "«Con licencia MiCA se puede operar en todo el mundo.» MiCA da pasaporte en los 27 Estados de la UE, no fuera.",
        ],
        subtopics: [
          s("La pregunta de los intereses", [
            "Tanto la GENIUS Act como MiCA prohíben que el emisor pague intereses a quien tiene la stablecoin, para que no compita con los depósitos bancarios.",
            "El debate se ha trasladado a si pueden pagarlos terceros, como los exchanges, con lo que reciben del emisor.",
          ]),
          s("Stablecoins y soberanía monetaria", [
            "Casi todas las stablecoins están referenciadas al dólar. El BCE ha advertido de que su uso masivo en Europa podría debilitar la soberanía monetaria del euro.",
            "Es uno de los argumentos a favor del euro digital y de las stablecoins en euros reguladas.",
          ]),
          s("Coordinación internacional", [
            "El Consejo de Estabilidad Financiera (FSB) y el GAFI publican recomendaciones que la mayoría de países incorporan.",
            "Seguir sus informes es la forma más rápida de anticipar hacia dónde irán las leyes nacionales.",
          ]),
        ],
      },
    },
  ],
  building: [
    {
      after: "Tests y despliegue",
      lesson: {
        title: "Frontend con viem y wagmi",
        summary: "Conectar una web a la wallet del usuario y a tu contrato desplegado.",
        question: "¿Cómo pasa un clic en un botón a ser una transacción firmada en la blockchain?",
        content: [
          "Una dApp tiene tres piezas: el contrato en la cadena, la wallet del usuario (que guarda las claves y firma) y la web, que prepara las llamadas. La web nunca toca las claves: le pide a la wallet que firme, y la wallet muestra al usuario qué va a firmar.",
          "En el ecosistema de JavaScript, viem es la librería de bajo nivel para hablar con la cadena: leer datos, codificar llamadas, enviar transacciones. wagmi construye sobre viem hooks de React para lo habitual: conectar la wallet, leer el saldo, llamar a una función del contrato y esperar a su confirmación. Para el botón de conexión se suelen usar componentes ya hechos, como RainbowKit o ConnectKit.",
          "Leer es gratis y no necesita wallet: basta con un nodo RPC. Escribir requiere una transacción firmada y gas. Un buen frontend distingue los estados (esperando firma, enviada, confirmada, fallida), muestra el enlace al explorador y avisa si el usuario está en la red equivocada.",
        ],
        practice: [
          "Crea un proyecto con npm create wagmi@latest y elige React y Sepolia.",
          "Añade la dirección y el ABI de tu contrato de la lección anterior.",
          "Muestra un dato leído del contrato y añade un botón que llame a una función de escritura.",
        ],
        mistakes: [
          "«Si la web dice que la transacción fue bien, fue bien.» Hay que esperar al recibo de la transacción y comprobar su estado.",
          "«Pedir a la wallet una aprobación ilimitada es lo normal.» Pide solo la cantidad necesaria: es más seguro para el usuario.",
        ],
        subtopics: [
          s("ABI", [
            "El ABI describe las funciones y eventos de un contrato en JSON. Con él, viem sabe cómo codificar una llamada y cómo interpretar la respuesta.",
            "Foundry lo genera al compilar, en la carpeta out.",
          ]),
          s("Proveedores RPC", [
            "La web necesita un nodo al que preguntar. Para desarrollo sirven los RPC públicos; en producción se usan proveedores con límites más altos o un nodo propio.",
            "Nunca expongas en el frontend una clave de un proveedor de pago sin restricciones de dominio.",
          ]),
          s("Firmas de mensajes (EIP-712)", [
            "Además de transacciones, la wallet puede firmar mensajes estructurados, por ejemplo para iniciar sesión (Sign-In with Ethereum) o autorizar un gasto sin transacción (permit).",
            "EIP-712 hace que la wallet muestre los campos legibles, en lugar de un texto hexadecimal.",
          ]),
        ],
      },
    },
  ],
};
