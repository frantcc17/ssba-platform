/**
 * Etapas nuevas de los itinerarios del currículo base: una de contenido y el
 * proyecto final. Se añaden al final para no alterar el índice de las etapas
 * que los miembros ya tienen marcadas.
 */
import type { TrackStage } from "../academy";
import { s } from "../academy-subtopics/helpers";

export const extraStages: Record<string, TrackStage[]> = {
  developer: [
    {
      title: "EVM a bajo nivel",
      detail: "Almacenamiento, memoria, Yul y optimización de gas sin sacrificar legibilidad ni seguridad.",
      question: "¿Por qué guardar un número cuesta más de 20.000 de gas y leerlo apenas 100?",
      content: [
        "La EVM tiene tres espacios de datos. El almacenamiento (storage) es persistente y caro: escribir en un slot vacío cuesta unos 22.100 de gas la primera vez en una transacción, porque obliga a todos los nodos a guardar ese dato para siempre. La memoria es temporal y crece con coste cuadrático. Los datos de llamada (calldata) son de solo lectura y los más baratos de leer. Desde Dencun existe además el almacenamiento transitorio (EIP-1153), que dura solo una transacción y cuesta 100 de gas por operación: ideal para cerrojos contra reentrancy.",
        "Cada slot de almacenamiento ocupa 32 bytes. Solidity empaqueta en un mismo slot variables consecutivas que caben juntas, así que el orden de declaración importa: dos uint128 seguidos ocupan un slot; separados por un uint256, ocupan tres. Los mappings guardan cada valor en el slot keccak256(clave, posición), y los arrays dinámicos a partir de keccak256(posición).",
        "Yul es el lenguaje intermedio de la EVM y se puede usar en bloques assembly dentro de Solidity. Permite optimizaciones que el compilador no hace, pero elimina las comprobaciones de seguridad del lenguaje. La regla profesional: medir primero (forge snapshot), optimizar solo lo que se ejecuta mucho y documentar cada bloque de assembly como si fuera a auditarse, porque lo será.",
      ],
      example: {
        title: "Empaquetar variables",
        steps: [
          "Versión A: uint128 a; uint256 b; uint128 c; → tres slots.",
          "Versión B: uint128 a; uint128 c; uint256 b; → dos slots.",
          "Escribir las tres variables por primera vez en A cuesta unos 66.000 de gas; en B, unos 44.000.",
          "Compruébalo con forge test --gas-report y con forge inspect <Contrato> storage-layout.",
        ],
      },
      practice: [
        "Toma tu bóveda de la etapa Solidity y reordena sus variables para ocupar menos slots.",
        "Sustituye un cerrojo de reentrancy en storage por uno con almacenamiento transitorio (tstore/tload) y mide la diferencia.",
        "Guarda una instantánea de gas con forge snapshot antes y después, y explica cada cambio.",
      ],
      mistakes: [
        "«Assembly siempre es más barato.» A menudo el compilador optimizado ya genera lo mismo, y el riesgo de error crece.",
        "«Las variables constant ocupan storage.» constant e immutable se incrustan en el código y no gastan slots.",
      ],
      subtopics: [
        s("Opcodes y su coste", [
          "Cada instrucción de la EVM tiene un coste fijo o dinámico definido en el protocolo. Desde EIP-2929 (2021), el primer acceso a una dirección o a un slot en una transacción es «frío» y más caro que los siguientes.",
          "Conocer esa tabla explica por qué agrupar lecturas y escrituras ahorra gas.",
        ]),
        s("Errores personalizados y revert", [
          "Un error personalizado (error InsufficientBalance(uint256 needed)) ocupa menos bytes que un texto en require y permite devolver datos estructurados.",
          "Los frontends y los tests pueden decodificarlo para mostrar mensajes claros.",
        ]),
        s("Verificación formal", [
          "Herramientas como Certora o Halmos demuestran matemáticamente que una propiedad se cumple para todas las entradas posibles, no solo para las que se han probado.",
          "Se usan en los componentes más críticos de los grandes protocolos.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Un protocolo propio, probado a fondo, desplegado y verificado en una red de pruebas.",
      question: "¿Podrías enseñar este repositorio en una entrevista de trabajo para un puesto de smart contract developer?",
      content: [
        "El proyecto final integra todo el itinerario: diseñas un protocolo pequeño pero completo (por ejemplo, una bóveda que genera rendimiento, un mercado de préstamos simplificado o un sistema de suscripciones con pagos recurrentes), lo pruebas con tests unitarios, de fuzzing y de invariantes, lo revisas con herramientas de análisis y lo despliegas verificado en Sepolia.",
        "Lo que se evalúa no es la originalidad de la idea, sino la calidad profesional: un README que explique el diseño y sus supuestos, una cobertura de tests de al menos el 90 %, un análisis de amenazas y la justificación de cada decisión de seguridad. Un buen proyecto final es el mejor portfolio para un primer empleo o para un concurso de auditoría.",
      ],
      practice: [
        "Semana 1: escribe la especificación (qué hace, qué no hace, quién puede hacer qué) y el modelo de amenazas.",
        "Semanas 2-3: implementa con tests; añade fuzzing e invariantes para las propiedades críticas.",
        "Semana 4: pasa Slither, corrige, despliega y verifica en Sepolia, y publica el repositorio con su README.",
      ],
      mistakes: [
        "«Cuantas más funciones, mejor nota.» Se valora la calidad de lo que hay, no la cantidad.",
        "«El README es lo último.» Es lo primero que lee un revisor: escríbelo desde el principio.",
      ],
      project: {
        brief:
          "Diseña, implementa y despliega en Sepolia un protocolo propio que custodie fondos de usuarios (bóveda, préstamo o suscripciones), con su especificación y su modelo de amenazas.",
        deliverable:
          "Repositorio público con el código, los tests (cobertura ≥ 90 %), el informe de Slither comentado, la dirección del contrato verificado y un README de diseño.",
        rubric: [
          { criterion: "Diseño y especificación", excellent: "Supuestos y roles explícitos; el diseño minimiza la superficie de ataque." },
          { criterion: "Tests", excellent: "Unitarios, fuzzing e invariantes de las propiedades críticas; cobertura ≥ 90 %." },
          { criterion: "Seguridad", excellent: "Modelo de amenazas completo; avisos de herramientas resueltos o justificados." },
          { criterion: "Despliegue y documentación", excellent: "Contrato verificado, README claro y scripts reproducibles." },
        ],
      },
      subtopics: [
        s("Ideas de proyecto", [
          "Una bóveda ERC-4626 que deposita en un protocolo de préstamo; un sistema de suscripciones con cobro mensual; un mercado de predicción con oráculo; una multifirma mínima con timelock.",
          "Elige algo que puedas terminar en cuatro semanas y explicar en cinco minutos.",
        ]),
        s("Cómo escribir el modelo de amenazas", [
          "Enumera los actores (usuario, administrador, atacante externo), los activos que custodia el contrato y qué podría querer cada actor.",
          "Para cada amenaza, indica la mitigación y el test que la comprueba.",
        ]),
        s("Del proyecto a un concurso de auditoría", [
          "Los concursos de Code4rena, Sherlock o Cantina publican el código de protocolos reales y premian los hallazgos.",
          "Revisar los informes públicos de concursos pasados es la mejor forma de comparar tu proyecto con el nivel profesional.",
        ]),
      ],
    },
  ],
  defi: [
    {
      title: "Derivados on-chain",
      detail: "Perpetuos, opciones y sus mecanismos de financiación, liquidación y oráculos.",
      question: "¿Cómo se mantiene pegado al precio real un contrato de futuros que nunca vence?",
      content: [
        "Los futuros perpetuos son el derivado más negociado en cripto. No tienen fecha de vencimiento: para que su precio no se aleje del activo subyacente, cada pocas horas los largos pagan a los cortos (o al revés) una tasa de financiación (funding rate) proporcional a la diferencia entre el precio del perpetuo y el del índice. Si el perpetuo cotiza por encima, los largos pagan y se incentiva vender; si cotiza por debajo, ocurre lo contrario.",
        "En DeFi hay dos grandes diseños. Los de libro de órdenes, como dYdX o Hyperliquid, funcionan en cadenas propias de alto rendimiento y se parecen a un exchange tradicional. Los de pool, como GMX, enfrentan a los traders con un fondo de liquidez que actúa de contraparte y depende de un oráculo para fijar el precio de ejecución. En ambos, el apalancamiento obliga a liquidar las posiciones cuyo margen ya no cubre las pérdidas.",
        "Las opciones on-chain existen, pero con mucha menos liquidez, porque exigen modelos de valoración y creadores de mercado sofisticados. El riesgo común a todos los derivados es el oráculo: un precio manipulado en un mercado con poca liquidez puede provocar liquidaciones injustas o permitir retirar ganancias que no existen.",
      ],
      example: {
        title: "Calcular un pago de financiación",
        steps: [
          "Tienes un largo de 10.000 $ en un perpetuo de ETH.",
          "La tasa de financiación de este periodo de 8 horas es del +0,01 %: los largos pagan a los cortos.",
          "Pagas 10.000 × 0,0001 = 1 $ por periodo, unos 3 $ al día.",
          "Anualizado, una tasa sostenida de +0,01 % cada 8 horas equivale a casi un 11 % al año: el coste de mantener el largo.",
        ],
      },
      practice: [
        "En coinglass.com o en la interfaz de un exchange descentralizado, consulta la tasa de financiación actual del perpetuo de BTC.",
        "Calcula cuánto costaría mantener un largo de 1.000 $ durante un mes con esa tasa.",
        "Lee en la documentación de GMX cómo se fija el precio de ejecución y qué oráculo usa.",
      ],
      mistakes: [
        "«Un perpetuo es como tener el activo.» Pagas o cobras financiación y puedes ser liquidado antes de que el precio se recupere.",
        "«Más apalancamiento, más beneficio.» Más apalancamiento acerca el precio de liquidación al de entrada.",
      ],
      subtopics: [
        s("Precio de liquidación", [
          "Con un apalancamiento de 10×, una caída de algo menos del 10 % basta para consumir el margen de un largo, porque además hay comisiones y un margen de mantenimiento.",
          "Calcular el precio de liquidación antes de abrir una posición es la primera regla de gestión de riesgo.",
        ]),
        s("Fondos de seguro y desapalancamiento automático", [
          "Cuando una liquidación no cubre las pérdidas, el exchange recurre a un fondo de seguro. Si no basta, puede cerrar posiciones ganadoras de forma forzosa (ADL) para equilibrar el sistema.",
          "Conocer estas reglas evita sorpresas en los días de más volatilidad.",
        ]),
        s("Derivados y regulación", [
          "En la UE, los derivados sobre criptoactivos son instrumentos financieros y se rigen por MiFID II, no por MiCA. Por eso muchos exchanges de perpetuos no aceptan clientes europeos.",
          "Es un ejemplo claro de cómo la clasificación jurídica decide qué productos se pueden ofrecer.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Due diligence de un protocolo DeFi real con el marco de riesgos del itinerario.",
      question: "Si un fondo te pidiera una recomendación sobre un protocolo, ¿qué entregarías?",
      content: [
        "El proyecto final es un informe de due diligence como el que prepara un analista de un fondo o de un exchange antes de invertir o de integrar un protocolo. Eliges un protocolo DeFi real con al menos 100 millones de dólares depositados y analizas su diseño, sus fuentes de rendimiento y sus riesgos con datos verificables.",
        "El informe debe permitir a un comité tomar una decisión: resumen ejecutivo con recomendación, descripción del mecanismo, análisis cuantitativo (TVL, ingresos, concentración de usuarios y de liquidez), evaluación de riesgos por categoría y conclusiones con las condiciones bajo las que cambiaría la recomendación.",
      ],
      practice: [
        "Elige el protocolo y reúne sus fuentes: documentación, auditorías, datos de DefiLlama y Token Terminal, y su historial de incidentes.",
        "Puntúa cada categoría de riesgo con el marco de la etapa Risk, justificando cada nota.",
        "Redacta el informe (máximo 8 páginas) y un resumen de una página.",
      ],
      mistakes: [
        "«Copiar la descripción de la web del protocolo.» El valor del informe está en el análisis crítico, no en la descripción.",
        "«Recomendar sin condiciones.» Una buena recomendación dice qué tendría que cambiar para revisarla.",
      ],
      project: {
        brief:
          "Elabora un informe de due diligence de un protocolo DeFi real con más de 100 millones de dólares depositados, con una recomendación final para un comité de inversión.",
        deliverable:
          "Informe en PDF (máximo 8 páginas) con resumen ejecutivo, mecanismo, datos con fuente y fecha, matriz de riesgos y recomendación condicionada.",
        rubric: [
          { criterion: "Comprensión del mecanismo", excellent: "Explica con precisión de dónde sale el rendimiento y qué lo puede romper." },
          { criterion: "Datos y fuentes", excellent: "Todas las cifras tienen fuente y fecha; se contrastan al menos dos fuentes." },
          { criterion: "Análisis de riesgos", excellent: "Cubre contrato, oráculo, liquidez, gobernanza y regulación con evidencias." },
          { criterion: "Recomendación", excellent: "Clara, condicionada y coherente con el análisis." },
        ],
      },
      subtopics: [
        s("Estructura de un informe profesional", [
          "Resumen ejecutivo (media página), tesis, mecanismo, métricas, riesgos, escenarios y recomendación.",
          "Los informes de investigación de Messari o de las gestoras de activos digitales son buenos modelos de formato.",
        ]),
        s("Métricas que importan", [
          "TVL, ingresos (no solo comisiones totales), ingresos que llegan a los titulares del token, concentración de depositantes y antigüedad del código.",
          "Compara siempre con dos o tres competidores directos.",
        ]),
        s("Fuentes primarias", [
          "Contratos verificados en el explorador, informes de auditoría completos, propuestas de gobernanza y post-mortems de incidentes.",
          "Una fuente secundaria nunca sustituye a mirar el contrato y las propuestas por ti mismo.",
        ]),
      ],
    },
  ],
  "token-engineering": [
    {
      title: "Casos de éxito y fracaso",
      detail: "OlympusDAO, Terra-LUNA, las Curve wars y la financiación retroactiva de Optimism.",
      question: "¿Qué tienen en común los diseños de token que fracasaron de forma espectacular?",
      content: [
        "OlympusDAO (2021) prometía rendimientos de cuatro cifras mediante el staking de su token OHM, financiados con nueva emisión. Su meme «(3,3)» resumía un equilibrio en el que a todos les convenía no vender. Funcionó mientras entraba capital nuevo; cuando dejó de entrar, el precio cayó más de un 95 % desde su máximo. Terra-LUNA, en 2022, repitió el patrón a mayor escala: un rendimiento subsidiado y un mecanismo que, bajo presión, se retroalimentaba hacia abajo.",
        "Las Curve wars son un caso de diseño que sí funcionó, aunque con efectos inesperados. Curve permite bloquear su token CRV hasta cuatro años a cambio de veCRV, que da poder de voto para dirigir las emisiones hacia unos pools u otros. Los protocolos que necesitaban liquidez empezaron a competir por ese voto, a acumular CRV (Convex nació para eso) y a pagar sobornos a los votantes. El mecanismo alineó a largo plazo a los grandes titulares, pero creó un mercado de votos.",
        "La financiación retroactiva de bienes públicos de Optimism (RetroPGF) invierte la lógica habitual: en lugar de financiar proyectos por lo que prometen, premia lo que ya han aportado. Las sucesivas rondas desde 2021 han servido de laboratorio sobre cómo medir el impacto y cómo evitar que el reparto se convierta en un concurso de popularidad.",
      ],
      practice: [
        "En un explorador o en DefiLlama, recupera la evolución del suministro de OHM durante 2021-2022 y relaciónala con su precio.",
        "En la interfaz de Curve, localiza la votación semanal de pesos de los pools (gauges) y el peso de Convex.",
        "Lee el informe de resultados de una ronda de RetroPGF de Optimism y anota dos lecciones que publicaron.",
      ],
      mistakes: [
        "«Un APY alto atrae usuarios fieles.» Atrae capital mercenario que se va cuando el APY baja.",
        "«Si un diseño es complejo, es robusto.» La complejidad oculta los supuestos que pueden romperse.",
      ],
      subtopics: [
        s("Reflexividad", [
          "En un sistema reflexivo, el precio del token afecta a sus fundamentales, que a su vez afectan al precio. Funciona como un amplificador en las dos direcciones.",
          "La mayoría de los colapsos de tokens son espirales reflexivas que nadie modeló bajo estrés.",
        ]),
        s("Vote escrow", [
          "El modelo ve (vote-escrowed) de Curve da más voto a quien bloquea más tiempo. Lo han copiado decenas de protocolos.",
          "Su crítica: favorece a quien tiene capital para bloquear y crea intermediarios que agregan los votos.",
        ]),
        s("Bienes públicos y financiación cuadrática", [
          "Gitcoin Grants popularizó la financiación cuadrática: el número de donantes pesa más que la cantidad donada.",
          "Es eficaz contra la concentración, pero vulnerable a ataques Sybil si no se verifica la identidad de los donantes.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Diseño y simulación de la economía de un token, con análisis de sensibilidad.",
      question: "¿Podrías defender ante un comité de inversión que tu token no colapsará en un mercado bajista?",
      content: [
        "El proyecto final es el diseño completo de la economía de un token para un protocolo real o ficticio: función del token, oferta y calendario de emisión, distribución y vesting, fuentes de demanda, sumideros, gobernanza y política de tesorería. Lo importante es que cada decisión esté justificada por un objetivo del protocolo.",
        "El diseño se prueba con una simulación por agentes en cadCAD o radCAD. Debes modelar al menos tres tipos de agentes, definir métricas de éxito (precio, oferta circulante, participación en gobernanza, ingresos de la tesorería) y someter el sistema a escenarios de estrés: caída del mercado, salida de grandes titulares y desbloqueos.",
      ],
      practice: [
        "Escribe el documento de diseño (máximo 6 páginas) con la justificación de cada parámetro.",
        "Implementa la simulación y ejecuta al menos tres escenarios, uno de ellos de estrés.",
        "Haz un barrido de los dos parámetros más sensibles y presenta los resultados en gráficos.",
      ],
      mistakes: [
        "«El token tiene que tener muchas funciones.» Cada función debe responder a una necesidad real del protocolo.",
        "«La simulación demuestra que funcionará.» Demuestra bajo qué supuestos funciona y cuándo deja de hacerlo.",
      ],
      project: {
        brief:
          "Diseña la economía del token de un protocolo y pruébala con una simulación por agentes que incluya escenarios de estrés y un análisis de sensibilidad.",
        deliverable:
          "Documento de diseño (máximo 6 páginas) y repositorio con la simulación, los escenarios y los gráficos de resultados.",
        rubric: [
          { criterion: "Justificación del diseño", excellent: "Cada parámetro responde a un objetivo explícito del protocolo." },
          { criterion: "Modelo y agentes", excellent: "Al menos tres tipos de agentes con comportamientos realistas y documentados." },
          { criterion: "Estrés y sensibilidad", excellent: "Identifica los parámetros críticos y el punto de ruptura del sistema." },
          { criterion: "Comunicación", excellent: "Gráficos claros y conclusiones accionables para un comité." },
        ],
      },
      subtopics: [
        s("Qué modelar primero", [
          "Empieza por el flujo del token: quién lo recibe, por qué lo quiere y cuándo lo vende. Si eso no está claro, la simulación no aporta nada.",
          "Un diagrama de fuentes y sumideros es el mejor punto de partida.",
        ]),
        s("Escenarios de estrés", [
          "Caída del 70 % del mercado, desbloqueo de un 20 % de la oferta, salida de los diez mayores titulares, fin de los incentivos.",
          "Si el diseño sobrevive a los cuatro, tienes un argumento sólido.",
        ]),
        s("Presentar resultados", [
          "Muestra pocas métricas y bien elegidas. Una gráfica de la oferta circulante frente a la demanda estimada vale más que veinte indicadores.",
          "Termina con las condiciones bajo las que recomendarías cambiar un parámetro.",
        ]),
      ],
    },
  ],
  business: [
    {
      title: "Stablecoins y pagos para empresas",
      detail: "Tesorería, cobros internacionales y contabilidad de las stablecoins en una empresa.",
      question: "¿Por qué una empresa española usaría USDC o un euro digital privado para cobrar a un cliente de México?",
      content: [
        "Las stablecoins se han convertido en el caso de uso con más tracción fuera de la especulación: pagos internacionales liquidados en minutos, a cualquier hora y con comisiones bajas. Empresas de pagos tradicionales las han incorporado: Visa liquida algunas operaciones en USDC desde 2023 y Stripe compró en 2025 Bridge, una empresa de infraestructura de stablecoins, para ofrecer cobros en ellas a sus clientes.",
        "Para una empresa, los usos son tres: cobrar a clientes internacionales sin las demoras y comisiones de una transferencia transfronteriza, pagar a proveedores o a trabajadores en otros países y gestionar tesorería en mercados donde la moneda local es inestable. En la UE, MiCA solo permite ofrecer stablecoins cuyos emisores estén autorizados, lo que ha impulsado las stablecoins en euros emitidas por entidades europeas.",
        "Las decisiones prácticas son de contabilidad, fiscalidad y riesgo. Las normas contables todavía no tratan de forma homogénea las stablecoins, la empresa debe documentar el tipo de cambio de cada operación y tiene que elegir un proveedor regulado para convertir a euros. Y debe evaluar el riesgo del emisor: una stablecoin vale lo que valen sus reservas y la capacidad de canjearlas.",
      ],
      practice: [
        "Compara el coste y el plazo de enviar 10.000 € a México por transferencia bancaria y con una stablecoin a través de un proveedor regulado.",
        "Busca en el registro provisional de la ESMA dos emisores autorizados de tokens de dinero electrónico en euros.",
        "Redacta los tres pasos de un procedimiento interno para aceptar cobros en stablecoins.",
      ],
      mistakes: [
        "«Cobrar en stablecoins evita la regulación.» La empresa sigue sujeta a sus obligaciones fiscales y de prevención del blanqueo.",
        "«Todas las stablecoins se pueden usar en Europa.» Bajo MiCA, solo las de emisores autorizados pueden ofrecerse en la UE.",
      ],
      subtopics: [
        s("Stablecoins en euros", [
          "Las stablecoins en euros autorizadas como tokens de dinero electrónico han crecido con MiCA, aunque siguen siendo mucho más pequeñas que las de dólar.",
          "Para una empresa europea evitan el riesgo de tipo de cambio de cobrar en dólares digitales.",
        ]),
        s("Depósitos tokenizados", [
          "Varios bancos estudian emitir depósitos tokenizados: dinero de banco comercial, con garantía de depósitos, que circula en una blockchain.",
          "Para las empresas podrían combinar la comodidad de las stablecoins con la protección de una cuenta bancaria.",
        ]),
        s("Conciliación y contabilidad", [
          "Cada cobro en la cadena debe vincularse a una factura. Los proveedores de pagos con stablecoins ofrecen herramientas de conciliación automática.",
          "La empresa debe registrar el valor en euros en el momento de cada operación y, en su caso, las diferencias de cambio.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Caso de negocio de una iniciativa blockchain para un comité de dirección.",
      question: "¿Podrías convencer a un comité escéptico de que invierta en tu proyecto, o de que no lo haga?",
      content: [
        "El proyecto final es un caso de negocio como los que se presentan a un comité de dirección: una iniciativa blockchain concreta para una empresa real o ficticia, con su problema, su solución, el análisis de alternativas (incluida la de no usar blockchain), el modelo económico, los riesgos y la hoja de ruta.",
        "Un buen caso de negocio es honesto: muestra qué se gana frente a la solución actual, qué cuesta, qué puede fallar y qué tendría que ocurrir para abandonar el proyecto. La recomendación final puede ser no seguir adelante, si el análisis lo justifica.",
      ],
      practice: [
        "Elige la empresa y el problema, y entrevista (o documenta) a quien lo sufre.",
        "Compara al menos tres alternativas, una de ellas sin blockchain, en coste, plazo, riesgo y regulación.",
        "Construye un modelo económico simple a tres años y una hoja de ruta con hitos de decisión.",
      ],
      mistakes: [
        "«Empezar por la tecnología.» Empieza por el problema y su coste actual.",
        "«Ocultar los riesgos para que se apruebe.» Un comité confía más en quien muestra los riesgos y cómo mitigarlos.",
      ],
      project: {
        brief:
          "Prepara el caso de negocio de una iniciativa blockchain para una empresa, con alternativas, modelo económico, riesgos regulatorios y una recomendación.",
        deliverable:
          "Documento de una página para el comité, presentación de 10 diapositivas como máximo y modelo económico en hoja de cálculo.",
        rubric: [
          { criterion: "Problema y alternativas", excellent: "Problema cuantificado y comparación honesta con al menos una alternativa sin blockchain." },
          { criterion: "Modelo económico", excellent: "Supuestos explícitos y análisis de sensibilidad de los principales." },
          { criterion: "Riesgos y regulación", excellent: "Identifica licencias necesarias y riesgos con su mitigación." },
          { criterion: "Recomendación", excellent: "Clara, con hitos de decisión y criterios para abandonar el proyecto." },
        ],
      },
      subtopics: [
        s("La página para el comité", [
          "Problema, propuesta, inversión, beneficio esperado, riesgos y decisión que se pide, en una sola página.",
          "Si no cabe en una página, el caso no está claro todavía.",
        ]),
        s("Pilotos y hitos de decisión", [
          "Propón empezar con un piloto acotado, con métricas de éxito y una fecha en la que se decide si continuar.",
          "Reduce el riesgo para el comité y facilita la aprobación.",
        ]),
        s("Casos de referencia", [
          "Busca dos o tres casos públicos parecidos al tuyo, con sus resultados y sus problemas.",
          "Los informes del World Economic Forum y de las consultoras recogen muchos, con distinto grado de éxito.",
        ]),
      ],
    },
  ],
  legal: [
    {
      title: "Fiscalidad y protección de datos",
      detail: "DAC8, modelos tributarios españoles y el choque entre el RGPD y la inmutabilidad.",
      question: "¿Cómo cumple una blockchain el derecho al olvido si nada se puede borrar?",
      content: [
        "En fiscalidad, el gran cambio es DAC8 (Directiva (UE) 2023/2226), aplicable desde el 1 de enero de 2026: los proveedores de servicios de criptoactivos deben identificar a sus clientes y comunicar sus operaciones a la administración tributaria de su Estado, que las intercambia con la del país de residencia. En España convive con los modelos informativos 172 y 173, que presentan los proveedores residentes, y con el modelo 721, que presentan los contribuyentes por sus saldos en el extranjero. La adaptación española, incluido un futuro modelo 175, está en curso.",
        "En protección de datos, el conflicto es estructural. El RGPD reconoce el derecho de supresión y exige identificar a un responsable del tratamiento, mientras que una blockchain pública no permite borrar y no tiene un responsable único. El Comité Europeo de Protección de Datos publicó en 2025 directrices sobre el tratamiento de datos personales en blockchain: recomiendan no guardar datos personales en la cadena, ni siquiera cifrados o como hash cuando sea evitable, y hacer una evaluación de impacto antes de usarla.",
        "La solución habitual es separar: los datos personales se guardan fuera de la cadena, en un sistema donde pueden borrarse, y en la cadena solo queda una prueba que deja de ser útil cuando el dato original se elimina. Para un proveedor regulado, esto obliga a coordinar a su delegado de protección de datos con su equipo técnico desde el diseño.",
      ],
      practice: [
        "Busca en EUR-Lex la Directiva (UE) 2023/2226 y localiza qué datos deben comunicar los proveedores.",
        "Lee el resumen de las directrices del CEPD sobre blockchain y anota sus tres recomendaciones principales.",
        "Diseña, para una plataforma de títulos en blockchain, qué datos irían dentro y fuera de la cadena.",
      ],
      mistakes: [
        "«Un hash de un dato personal es anónimo.» Por lo general sigue siendo un dato personal seudonimizado.",
        "«Si no hay responsable, no se aplica el RGPD.» Quien decide los fines y los medios del tratamiento lo es, aunque use una red pública.",
      ],
      subtopics: [
        s("Responsable y encargado en una blockchain", [
          "En una red permisionada, el consorcio o sus miembros suelen ser responsables del tratamiento. En una pública, lo será quien decide registrar datos personales en ella para sus fines.",
          "Los nodos que solo validan transacciones no suelen considerarse responsables.",
        ]),
        s("CARF y el intercambio mundial", [
          "Fuera de la UE, el marco CARF de la OCDE extiende el mismo intercambio de información a decenas de países desde 2027.",
          "Para un proveedor global, cumplir DAC8 y CARF exige un único sistema de identificación de clientes y residencia fiscal.",
        ]),
        s("Sanciones y responsabilidad", [
          "El incumplimiento de DAC8 conlleva sanciones que fija cada Estado; el del RGPD, multas de hasta el 4 % de la facturación mundial.",
          "Ambos riesgos deben figurar en el mapa de cumplimiento de cualquier CASP.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Memo de clasificación de un token bajo MiCA y hoja de ruta de licencia CASP.",
      question: "Un cliente te pide un memo sobre su token antes de lanzarlo. ¿Qué le entregas?",
      content: [
        "El proyecto final reproduce el trabajo de un despacho especializado. Recibes la descripción de un proyecto (puede ser real o el caso que propone el itinerario) y elaboras dos documentos: un memo de clasificación del token, que razona si es un ART, un EMT, otro criptoactivo o un instrumento financiero, y una hoja de ruta para que la empresa obtenga la autorización como CASP en España.",
        "El memo debe seguir la estructura de un dictamen: hechos, cuestiones jurídicas, análisis con citas a la norma y a las directrices de la ESMA, conclusiones y riesgos. La hoja de ruta debe indicar los documentos, los plazos, los responsables y las obligaciones posteriores a la autorización.",
      ],
      practice: [
        "Analiza los derechos que da el token, cómo se emite y cómo se comercializa.",
        "Aplica el test de las directrices de la ESMA y argumenta la conclusión.",
        "Elabora la hoja de ruta de la licencia con un calendario de seis a nueve meses.",
      ],
      mistakes: [
        "«Concluir sin analizar las alternativas.» Un buen memo explica por qué el token no encaja en las otras categorías.",
        "«Olvidar las obligaciones posteriores.» La autorización es el principio, no el final, del cumplimiento.",
      ],
      project: {
        brief:
          "Redacta un memo de clasificación de un token bajo MiCA y una hoja de ruta para obtener la autorización como CASP ante la CNMV.",
        deliverable:
          "Memo de clasificación (máximo 5 páginas) y hoja de ruta de la licencia con documentos, plazos y responsables.",
        rubric: [
          { criterion: "Hechos y cuestiones", excellent: "Identifica con precisión los hechos relevantes y las preguntas jurídicas." },
          { criterion: "Análisis", excellent: "Aplica MiCA, MiFID II y las directrices de la ESMA con citas exactas y descarta alternativas." },
          { criterion: "Hoja de ruta", excellent: "Completa, realista y con las obligaciones posteriores a la autorización." },
          { criterion: "Redacción", excellent: "Clara, estructurada y útil para un cliente no jurista." },
        ],
      },
      subtopics: [
        s("Estructura de un memo jurídico", [
          "Encabezado, resumen de conclusiones, hechos, cuestiones, análisis, conclusiones y salvedades.",
          "Las conclusiones van al principio: el cliente quiere la respuesta antes que el razonamiento.",
        ]),
        s("Fuentes que citar", [
          "Texto de MiCA y de MiFID II, normas técnicas de nivel 2, directrices y preguntas y respuestas de la ESMA, y criterios publicados por la CNMV.",
          "Cita siempre el artículo exacto y la versión vigente.",
        ]),
        s("Salvedades", [
          "Un memo honesto dice qué supuestos ha dado por buenos y qué podría cambiar la conclusión.",
          "Protege al cliente y al autor, y es una práctica habitual en los despachos.",
        ]),
      ],
    },
  ],
};
