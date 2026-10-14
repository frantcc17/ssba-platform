import type { Subtopic } from "../academy";
import { s } from "./helpers";

/** Subtemas de los itinerarios, por etapa (mismo orden que `stages`). */
export const trackSubtopicsData: Record<string, Subtopic[][]> = {
  developer: [
    // 1 · Solidity
    [
      s("Layout de storage en profundidad", [
        "Las variables de estado ocupan slots de 32 bytes en orden de declaración. Un mapping no guarda nada en su propio slot: el valor de la clave k se encuentra en keccak256(k, p), donde p es el slot del mapping. Los arrays dinámicos guardan su longitud en el slot p y sus elementos a partir de keccak256(p). Conocer este esquema es imprescindible para escribir contratos actualizables sin corromper datos y para leer el storage de cualquier contrato con cast storage.",
      ], [
        s("Colisiones de storage en proxies", [
          "Si la implementación nueva reordena o inserta variables, los datos antiguos se interpretan con el significado equivocado. EIP-1967 fija slots pseudoaleatorios para la dirección de la implementación, y ERC-7201 propone namespaces de storage para que cada módulo use su propia región.",
        ]),
        s("Transient storage (EIP-1153)", [
          "Desde Dencun existen TSTORE y TLOAD: un almacenamiento que se borra al final de la transacción y cuesta mucho menos que el storage normal. Es ideal para guardianes de reentrada y para datos que solo deben vivir durante una operación compleja.",
        ]),
      ]),
      s("Assembly e inline Yul", [
        "Solidity permite bloques assembly escritos en Yul, un lenguaje intermedio cercano a los opcodes. Se usa para operaciones que el lenguaje no expone, para leer y escribir slots concretos o para optimizar rutas muy usadas. Cada línea de assembly elimina comprobaciones de seguridad del compilador, así que debe ir acompañada de tests exhaustivos y, a ser posible, de verificación formal.",
      ]),
      s("Firmas, EIP-712 y meta-transacciones", [
        "EIP-712 define cómo firmar datos estructurados de forma legible para el usuario: la wallet muestra los campos en lugar de un hash ilegible. Es la base de permit, de los órdenes firmados de muchos DEX y de las meta-transacciones, en las que un tercero paga el gas. Al verificar firmas hay que protegerse frente a reutilización (nonces y fechas de caducidad), frente a firmas maleables y frente a reutilización entre cadenas (incluyendo el chainId en el dominio).",
      ]),
    ],
    // 2 · Foundry
    [
      s("Diseñar handlers para pruebas de invariante", [
        "Una prueba de invariante útil no lanza llamadas totalmente aleatorias: usa un contrato handler que acota las entradas a valores con sentido (cantidades dentro del saldo, usuarios de una lista conocida) y registra variables fantasma (ghost variables) como el total depositado. Así el fuzzer explora secuencias realistas y las invariantes —«el contrato siempre tiene al menos tantos tokens como la suma de saldos»— se comprueban contra estados alcanzables.",
      ]),
      s("Scripts de despliegue reproducibles", [
        "Un script de forge describe el despliegue en Solidity y genera un registro con cada transacción emitida y las direcciones resultantes. Ejecutarlo primero en simulación, después contra un fork y por último contra la red real reduce los errores a casi cero. En despliegues con varios contratos interdependientes, el script es también la documentación de cómo se configuró el sistema.",
      ], [
        s("Despliegues con multifirma", [
          "En producción, los roles de administración deben pasar a una multifirma, como Safe, justo después del despliegue. Algunos equipos generan desde el script las transacciones que la multifirma debe aprobar, para que no haya pasos manuales sin revisar.",
        ]),
        s("Gas snapshots", [
          "forge snapshot guarda el gas consumido por cada test; comparar instantáneas entre versiones detecta regresiones de coste en una revisión de código antes de que lleguen a producción.",
        ]),
      ]),
      s("Depuración y trazas", [
        "Ejecutar los tests con -vvvv muestra la traza completa de llamadas, con argumentos, valores de retorno y cambios de storage. forge debug abre un depurador paso a paso a nivel de opcode, y cast run reproduce una transacción real de mainnet en local para entender por qué falló o cómo se ejecutó un ataque. Leer trazas con soltura es la habilidad que más separa a un desarrollador junior de uno senior en la EVM.",
      ]),
    ],
    // 3 · DeFi
    [
      s("Integrar un oráculo de Chainlink correctamente", [
        "Leer latestRoundData no basta: hay que comprobar que el precio es positivo, que updatedAt no es demasiado antiguo según el heartbeat del feed y, en las L2, que el secuenciador está operativo mediante el feed de disponibilidad del secuenciador. También hay que respetar los decimales del feed, que no siempre son 18. Muchos hallazgos de auditoría en protocolos DeFi son, precisamente, omisiones de estas comprobaciones.",
      ]),
      s("Swaps seguros: slippage y deadline", [
        "Al hacer un swap desde un contrato hay que fijar una cantidad mínima de salida y una fecha límite. Si se pasa amountOutMin = 0, cualquier bot de MEV puede hacer un sandwich y quedarse con casi todo el valor. Calcular ese mínimo dentro del propio contrato con el precio instantáneo del pool tampoco protege, porque el atacante manipula ese mismo precio: el mínimo debe venir de una fuente externa o del usuario.",
      ], [
        s("Redondeo y precisión", [
          "Los protocolos deben redondear siempre a favor de sí mismos: al depositar, hacia abajo en las participaciones emitidas; al retirar, hacia arriba en las participaciones quemadas. Equivocarse con el redondeo ha permitido drenar vaults mediante miles de operaciones diminutas.",
        ]),
        s("El ataque de inflación en vaults ERC-4626", [
          "Un atacante puede depositar una cantidad mínima en un vault vacío y donarle después tokens directamente para inflar el valor de cada participación, de forma que el siguiente depositante reciba cero participaciones. Las mitigaciones incluyen participaciones virtuales y un depósito inicial del propio equipo.",
        ]),
      ]),
      s("Leer código de protocolos reales", [
        "La mejor escuela es leer el código de protocolos grandes y probados: Uniswap v2 por su sencillez, Aave v3 por su gestión de riesgo, MakerDAO por su contabilidad. Un método eficaz es empezar por las funciones externas que llaman los usuarios, seguir el flujo del dinero y anotar cada suposición que hace el código sobre los datos que recibe.",
      ]),
    ],
    // 4 · Security
    [
      s("Cómo es una auditoría profesional", [
        "Una auditoría empieza por fijar el alcance (commit exacto y archivos), sigue con la lectura de la documentación y las invariantes del protocolo, una revisión manual línea por línea por varios auditores, el uso de herramientas automáticas y el desarrollo de pruebas de concepto para cada hallazgo. El informe clasifica los hallazgos por severidad —crítica, alta, media, baja, informativa— y el equipo responde con correcciones que se revisan de nuevo. Una auditoría reduce el riesgo; no lo elimina.",
      ]),
      s("Concursos de auditoría y bug bounties", [
        "Además de las firmas tradicionales (Trail of Bits, OpenZeppelin, Cyfrin, Spearbit y otras), existen concursos abiertos en plataformas como Code4rena, Sherlock o Cantina, donde cientos de investigadores compiten por encontrar errores en un plazo fijo. Y programas permanentes de recompensas, sobre todo en Immunefi, que pagan cifras de seis o siete dígitos por vulnerabilidades críticas. Para un estudiante son la forma más directa de demostrar habilidad y empezar una carrera en seguridad.",
      ], [
        s("Cómo empezar como auditor", [
          "La ruta habitual combina cursos de seguridad (como el de Cyfrin Updraft), lectura de informes públicos de auditorías, reproducción de hackeos reales con tests de fork y participación en concursos pequeños. Publicar tus hallazgos y análisis construye una reputación verificable.",
        ]),
        s("Divulgación responsable", [
          "Si encuentras una vulnerabilidad en un protocolo desplegado, nunca la explotes ni la publiques: contacta con el equipo por su canal de seguridad o a través de su programa de recompensas. Los marcos de «safe harbor» como el de SEAL definen cómo actuar si hay que rescatar fondos durante un ataque en curso.",
        ]),
      ]),
      s("Verificación formal en la práctica", [
        "Verificar formalmente un contrato empieza por escribir especificaciones: reglas como «la oferta total es igual a la suma de saldos» o «solo el propietario puede cambiar la comisión». Herramientas como Certora Prover, Halmos (ejecución simbólica sobre tests de Foundry) o el SMTChecker integrado en el compilador intentan demostrar esas reglas o encontrar un contraejemplo. Su valor depende por completo de la calidad de la especificación: una regla incompleta puede dar una falsa sensación de seguridad.",
      ]),
    ],
  ],

  defi: [
    // 1 · AMMs
    [
      s("Matemática de Uniswap v3: ticks y liquidez virtual", [
        "En Uniswap v3 cada tick i corresponde a un precio de 1,0001^i, de modo que cada tick mueve el precio un 0,01 %. El contrato no guarda reservas como en v2, sino la raíz cuadrada del precio y la liquidez activa en el rango actual. Una posición concentrada se comporta como una posición de v2 con reservas virtuales mucho mayores dentro de su rango, y se convierte por completo en uno de los dos activos cuando el precio sale de él.",
      ]),
      s("Arbitraje y descubrimiento de precios", [
        "Un AMM no sabe cuál es el precio de mercado: lo aprende porque los arbitrajistas compran en él cuando está barato frente a los exchanges centralizados y venden cuando está caro, hasta igualarlos. Ese servicio no es gratuito: el beneficio del arbitrajista sale de los LPs. Por eso el diseño de comisiones y de oráculos internos de los AMMs busca reducir ese coste sin perder la actualización de precios.",
      ], [
        s("Oráculos TWAP de los AMMs", [
          "Uniswap acumula en cada bloque el precio multiplicado por el tiempo, lo que permite a otros contratos calcular un precio medio ponderado de cualquier ventana. Manipular un TWAP de 30 minutos exige sostener el precio falso durante todo ese tiempo, mucho más caro que manipularlo en un solo bloque.",
        ]),
        s("Comisiones dinámicas", [
          "Cobrar más comisión cuando la volatilidad es alta compensa mejor a los LPs, porque es cuando más pierden frente a los arbitrajistas. Los hooks de Uniswap v4 y varios AMMs nuevos implementan este tipo de comisiones.",
        ]),
      ]),
      s("Gestión activa de liquidez", [
        "La liquidez concentrada convirtió ser LP en una actividad casi profesional: hay que elegir rangos, reequilibrarlos cuando el precio se sale y asumir el coste de gas de hacerlo. Han surgido gestores automáticos de liquidez (Arrakis, Gamma y otros) que lo hacen por los usuarios a cambio de una comisión, con resultados muy dispares según el par y la volatilidad.",
      ]),
    ],
    // 2 · Lending
    [
      s("Un ejemplo numérico de health factor", [
        "Depositas 10 ETH a 3.000 dólares (30.000 dólares) con un umbral de liquidación del 82,5 % y pides prestados 18.000 USDC. Tu health factor es 30.000 × 0,825 / 18.000 ≈ 1,375. Si ETH cae a unos 2.182 dólares, el colateral ajustado iguala la deuda y el health factor llega a 1: la posición se vuelve liquidable. Hacer este cálculo antes de pedir prestado indica cuánta caída de precio aguanta tu posición.",
      ]),
      s("Liquidaciones: bots, subastas y cascadas", [
        "En la práctica, las liquidaciones las ejecutan bots que vigilan todas las posiciones y compiten por ser los primeros, a menudo usando flash loans para no necesitar capital propio. En caídas bruscas, las liquidaciones venden colateral en el mercado, empujan el precio más abajo y provocan nuevas liquidaciones: una cascada. MakerDAO usa subastas holandesas para vender colateral de forma más ordenada.",
      ], [
        s("El «Jueves Negro» de marzo de 2020", [
          "Cuando ETH cayó más de un 40 % en un día, la congestión de la red impidió que muchos liquidadores pujaran, y algunas subastas de MakerDAO se adjudicaron por casi cero. El protocolo quedó con deuda sin cubrir y tuvo que emitir su token de gobernanza para recapitalizarse, un caso de estudio clásico de riesgo operativo.",
        ]),
        s("Liquidaciones parciales y close factor", [
          "Muchos protocolos solo permiten liquidar una parte de la deuda en cada operación (close factor), para no castigar al prestatario más de lo necesario. Los parámetros buscan un equilibrio entre proteger al protocolo y no expulsar a usuarios por caídas breves.",
        ]),
      ]),
      s("Gestión de riesgo como disciplina", [
        "Los grandes protocolos de préstamo contratan gestores de riesgo (Chaos Labs, LlamaRisk y otros) que simulan escenarios de estrés, vigilan la liquidez en cadena de cada colateral y proponen cambios de parámetros. Es una de las salidas profesionales más demandadas en DeFi para perfiles cuantitativos, y combina finanzas, estadística y conocimiento técnico de los contratos.",
      ]),
    ],
    // 3 · Stablecoins
    [
      s("Anatomía de una corrida", [
        "Una stablecoin pierde su peg cuando los titulares dudan de que puedan canjearla a la par y se adelantan unos a otros a vender, igual que en una corrida bancaria. La velocidad es la diferencia: en cadena, millones pueden salir en minutos, sin horario de oficina. Por eso la liquidez inmediata de las reservas importa más que su valor nominal: un activo seguro que tarda días en venderse no frena una corrida de horas.",
      ]),
      s("Sky (antes MakerDAO): de DAI a USDS", [
        "MakerDAO empezó respaldando DAI solo con ETH y fue incorporando colaterales hasta que una parte relevante pasó a ser USDC y bonos del Tesoro tokenizados, lo que le dio estabilidad a cambio de depender más de activos centralizados. En 2024 se rebautizó como Sky y lanzó USDS como sucesora de DAI, con un tipo de ahorro propio. Su evolución resume el dilema de las stablecoins descentralizadas: cuanto más estables, más centralizado suele ser su colateral.",
      ], [
        s("El módulo de estabilidad de paridad (PSM)", [
          "El PSM permite cambiar USDC por DAI 1:1 en ambos sentidos, lo que fija el precio de forma muy eficaz pero hace que DAI herede el riesgo de USDC, como se vio en marzo de 2023.",
        ]),
        s("Stablecoins delta-neutrales", [
          "Diseños como USDe de Ethena mantienen colateral en cripto y abren posiciones cortas en derivados por el mismo importe, de forma que el valor neto no varía con el precio. Su rendimiento depende de las tasas de financiación de los perpetuos, que pueden volverse negativas en mercados bajistas.",
        ]),
      ]),
      s("Un marco para evaluar una stablecoin", [
        "Para cualquier stablecoin conviene preguntar: qué hay detrás (composición y ubicación de las reservas), quién puede canjear y en qué condiciones, qué pasa si el emisor quiebra (¿están las reservas separadas de su patrimonio?), qué poderes tiene el emisor (congelar direcciones, pausar contratos), cómo de concentrada está su liquidez en mercados y en qué marco regulatorio opera. Bajo MiCA, solo las stablecoins con emisor autorizado pueden ofrecerse al público en la UE.",
      ]),
    ],
    // 4 · Risk
    [
      s("Puentes entre cadenas: el eslabón débil", [
        "Un puente bloquea activos en una cadena y emite una representación en otra. Sus modelos de seguridad varían enormemente: desde una multifirma de pocos operadores hasta clientes ligeros que verifican criptográficamente la otra cadena. Los puentes acumulan algunos de los mayores hackeos de la historia del sector, porque concentran mucho valor bajo supuestos de confianza que los usuarios rara vez revisan.",
      ]),
      s("MEV: mitigaciones para el usuario", [
        "El usuario puede protegerse del front-running y de los sandwich attacks enviando sus transacciones por canales privados (RPCs protegidos como Flashbots Protect o MEV Blocker) que no las exponen en la mempool pública, usando DEXs basados en subastas por lotes como CoW Swap, y fijando siempre un slippage máximo ajustado.",
      ], [
        s("MEV en las L2", [
          "En los rollups con secuenciador centralizado no hay mempool pública, así que el sandwich clásico es más difícil, pero el orden lo decide un solo operador. Secuenciadores compartidos y subastas de orden son líneas activas de investigación.",
        ]),
        s("MEV «bueno»", [
          "No todo el MEV es dañino: el arbitraje alinea precios entre mercados y las liquidaciones mantienen solventes los protocolos de préstamo. El debate se centra en el MEV que perjudica directamente a usuarios, como los sandwich.",
        ]),
      ]),
      s("Riesgo de gobernanza y de concentración", [
        "Un protocolo puede ser técnicamente impecable y aun así vulnerable si su gobernanza se puede capturar: en 2022, un atacante tomó Beanstalk con un flash loan que le dio, durante un instante, mayoría de voto para aprobar una propuesta que le transfería los fondos. Retrasos entre aprobación y ejecución, quórums mínimos y bloqueo de tokens para votar son las defensas habituales.",
      ]),
    ],
  ],

  "token-engineering": [
    // 1 · Mechanism design
    [
      s("Subastas y revelación de información", [
        "La teoría de subastas es una de las herramientas más útiles del diseño de mecanismos. En una subasta de segundo precio (Vickrey), pujar tu valoración real es la estrategia dominante; en una de primer precio, conviene pujar por debajo. En cripto, las subastas aparecen en las liquidaciones, en la venta de espacio de bloque (MEV-Boost), en las ventas de tokens y en EIP-1559, que convirtió la subasta de primer precio de las comisiones en un mecanismo de precio base más predecible.",
      ]),
      s("Equilibrios y compatibilidad de incentivos", [
        "Un mecanismo es compatible con incentivos cuando a cada participante le conviene actuar como el diseñador quiere. En Bitcoin, la minería honesta es más rentable que intentar reescribir la cadena siempre que el atacante no controle una gran parte de la potencia, aunque la investigación sobre selfish mining (Eyal y Sirer, 2014) mostró que con alrededor de un tercio de la potencia retener bloques puede dar ventaja.",
      ], [
        s("Equilibrio de Nash y puntos focales", [
          "Muchos sistemas tienen varios equilibrios posibles. Thomas Schelling observó que la gente se coordina en «puntos focales» obvios; en cripto, la cadena «canónica» tras un fork es un punto focal social que no decide ningún algoritmo.",
        ]),
        s("Colusión y sobornos", [
          "Un mecanismo seguro frente a participantes individuales puede romperse si estos se coordinan o si alguien les paga por desviarse. Los ataques de soborno son un área de investigación activa en el diseño de consenso y de oráculos.",
        ]),
      ]),
      s("Mecanismos de reputación e identidad", [
        "Para resistir ataques Sybil sin depender de una autoridad central se combinan señales: prueba de personalidad (Proof of Personhood, como World ID o los sellos de Gitcoin Passport), historial on-chain, stake bloqueado y atestaciones de otros participantes. Ninguna es perfecta; el diseño busca que crear identidades falsas cueste más de lo que se gana con ellas.",
      ]),
    ],
    // 2 · Tokenomics
    [
      s("Modelos de oferta: fija, inflacionaria y elástica", [
        "Bitcoin tiene oferta fija con emisión decreciente. Ethereum tiene emisión para pagar a los validadores y quema por comisiones, con oferta neta variable. Otros tokens tienen inflación constante para financiar la seguridad o el desarrollo, y algunos ajustan su oferta según el precio (rebasing). Cada modelo reparte de forma distinta el coste de la seguridad entre los titulares actuales y los nuevos participantes.",
      ]),
      s("Captura de valor: de qué vive un token", [
        "Un token captura valor si su demanda crece con el uso del protocolo: porque se requiere para pagar comisiones, porque da derecho a parte de los ingresos (lo que lo acerca a un valor), porque hay que bloquearlo para prestar un servicio, o porque se quema con la actividad. Un token de gobernanza sin ninguno de estos mecanismos depende solo del valor de controlar el protocolo, que puede ser escaso si la gobernanza tiene poco margen.",
      ], [
        s("Ve-tokenomics y las «Curve Wars»", [
          "Curve introdujo el modelo vote-escrowed: bloquear CRV hasta 4 años da veCRV, con poder de voto para dirigir emisiones hacia ciertos pools. Otros protocolos compitieron por acumular veCRV o por sobornar a sus titulares, un ejemplo real de cómo un mecanismo genera un mercado secundario de influencia.",
        ]),
        s("Recompras frente a dividendos", [
          "Usar ingresos del protocolo para recomprar y quemar tokens equivale económicamente a repartir dividendos, pero con un tratamiento legal y fiscal distinto. Varios protocolos grandes activaron estos mecanismos tras años de debate.",
        ]),
      ]),
      s("Distribución: airdrops, ventas y desbloqueos", [
        "Cómo llega un token a sus titulares determina quién lo controla. Los airdrops recompensan a usuarios tempranos, pero atraen a «cazadores» que crean miles de cuentas y venden enseguida. Las ventas a fondos con grandes descuentos y desbloqueos masivos meses después generan presión vendedora previsible. Proyectos con baja circulación inicial y valoración total muy alta (low float, high FDV) han sido muy criticados por trasladar a los minoristas el riesgo de esos desbloqueos.",
      ]),
    ],
    // 3 · Simulation
    [
      s("Del diagrama al modelo: diagramas de flujo de stocks", [
        "Antes de programar, conviene dibujar el sistema como stocks (cantidades acumuladas: tokens en tesorería, en staking, en circulación) y flujos (emisión, quema, recompensas, ventas) con las reglas que los conectan. Este enfoque de dinámica de sistemas hace visibles los bucles de retroalimentación —por ejemplo, más precio genera más staking, que reduce oferta y empuja el precio— que la intuición suele pasar por alto.",
      ]),
      s("Estructura de un modelo en cadCAD", [
        "En cadCAD el modelo se define con un estado inicial, bloques de actualización parcial (partial state update blocks) que agrupan políticas y funciones de actualización, parámetros del sistema y el número de pasos y de ejecuciones Monte Carlo. Tras simular, los resultados se cargan en un DataFrame de pandas para analizarlos y representarlos. radCAD es una reimplementación compatible y más rápida, útil para barridos de parámetros grandes.",
      ], [
        s("Monte Carlo y aleatoriedad", [
          "Si el comportamiento de los agentes incluye aleatoriedad, una sola simulación no dice nada: hay que ejecutar cientos y estudiar la distribución de resultados, especialmente las colas, donde suelen estar los escenarios de colapso.",
        ]),
        s("Calibrar con datos reales", [
          "Los parámetros de comportamiento —con qué frecuencia venden los usuarios, cómo reaccionan a una caída de precio— deberían estimarse con datos on-chain de protocolos parecidos y no inventarse. Herramientas de análisis como Dune facilitan obtener esos datos.",
        ]),
      ]),
      s("Validar y comunicar resultados", [
        "Un modelo se valida comprobando que reproduce situaciones conocidas y que sus resultados cambian de forma razonable al mover los parámetros. Al comunicar resultados a la comunidad o a la gobernanza, se presentan rangos y escenarios, no predicciones puntuales, junto con los supuestos explícitos. Un buen informe de simulación dice tanto qué hace fallar el sistema como qué lo hace funcionar.",
      ]),
    ],
    // 4 · Governance
    [
      s("Delegación y participación", [
        "La participación directa en las votaciones de las DAOs suele ser baja. La delegación permite que los titulares cedan su voto a representantes que siguen los debates de cerca, una especie de democracia representativa líquida que se puede revocar en cualquier momento. Plataformas como Tally o Snapshot muestran el historial de cada delegado, y muchas DAOs remuneran a los delegados activos.",
      ]),
      s("Gobernanza on-chain frente a off-chain", [
        "En la gobernanza on-chain, el resultado de la votación se ejecuta automáticamente: si se aprueba, el contrato Governor ejecuta el cambio tras un timelock. En la off-chain, como en Snapshot, se vota con firmas sin coste de gas y un equipo o multifirma ejecuta lo aprobado. La primera es más vinculante y la segunda más barata y flexible; muchas DAOs combinan ambas por fases.",
      ], [
        s("Optimistic governance", [
          "En lugar de votar cada decisión, un comité propone y la comunidad solo vota si quiere vetarla en un plazo dado. Reduce la fatiga de voto y mantiene un control último en manos de los titulares.",
        ]),
        s("Futarchy", [
          "Robin Hanson propuso decidir políticas según lo que predigan los mercados de predicción sobre una métrica de éxito. Algunos proyectos experimentan con esta idea para decisiones concretas.",
        ]),
      ]),
      s("Minimización de la gobernanza", [
        "Cuantas más cosas se puedan cambiar por votación, más atractivo es capturar la gobernanza y más riesgo asumen los usuarios. Por eso una corriente importante del diseño propone gobernar lo mínimo: parámetros acotados, contratos inmutables donde sea posible y mecanismos automáticos en lugar de decisiones humanas. Uniswap v1 y v2 o Liquity son ejemplos de protocolos que funcionan prácticamente sin gobernanza.",
      ]),
    ],
  ],

  business: [
    // 1 · Blockchain
    [
      s("Casos donde blockchain sí aporta valor", [
        "Blockchain encaja cuando varias partes que no confían plenamente entre sí necesitan compartir un registro, ninguna quiere o puede ser el administrador central, y el coste de conciliar sus registros por separado es alto. Ejemplos maduros son la liquidación de activos financieros, la trazabilidad en cadenas de suministro con muchos actores, los pagos transfronterizos con stablecoins y la emisión de credenciales verificables.",
      ]),
      s("Señales de que un proyecto no necesita blockchain", [
        "Si hay un único actor que controla los datos y en el que todos confían, una base de datos convencional es más rápida y barata. Si los datos que entran en la cadena no se pueden verificar en origen —el clásico problema de «basura dentro, basura fuera»—, la inmutabilidad solo garantiza que el error queda registrado para siempre. Y si el proyecto no tiene más socios que la propia empresa, probablemente se trata de una base de datos con otro nombre.",
      ], [
        s("El problema del oráculo en la empresa", [
          "Registrar en blockchain que un lote de alimentos es ecológico no lo hace ecológico: alguien tiene que certificarlo. En los proyectos empresariales, la calidad de los datos de entrada y la responsabilidad de quien los introduce importan más que la tecnología de registro.",
        ]),
        s("Coste total de propiedad", [
          "A los costes de desarrollo hay que sumar la gobernanza del consorcio, la integración con sistemas existentes, la formación y el cumplimiento normativo. Muchos pilotos de 2017-2019 se abandonaron porque el ahorro no compensaba esos costes.",
        ]),
      ]),
      s("Lecciones de los consorcios empresariales", [
        "TradeLens, la plataforma de logística de Maersk e IBM, cerró en 2023 tras no lograr que suficientes competidores se sumaran a una red que percibían controlada por un rival. we.trade, el consorcio de financiación comercial de grandes bancos europeos, cerró en 2022. La lección es que el problema de un consorcio rara vez es técnico: es de gobernanza, de incentivos y de quién controla la red.",
      ]),
    ],
    // 2 · Business models
    [
      s("Fuentes de ingresos en cripto", [
        "Los modelos más comunes son las comisiones por transacción o por servicio (exchanges, DEXs, protocolos de préstamo), el diferencial de intereses (emisores de stablecoins con reservas en deuda pública), la infraestructura como servicio (proveedores de nodos, custodia, análisis on-chain) y el software empresarial. Las empresas más rentables del sector han sido, con diferencia, los grandes exchanges y los emisores de stablecoins.",
      ]),
      s("Efectos de red y su defensa", [
        "En cripto el código es abierto y cualquiera puede copiarlo (fork), así que la ventaja competitiva no puede estar en la tecnología. Está en la liquidez acumulada, la marca, la comunidad, las integraciones con otros servicios y la confianza ganada al operar años sin incidentes. SushiSwap copió Uniswap en 2020 y atrajo temporalmente mucha liquidez con incentivos, pero Uniswap mantuvo su posición.",
      ], [
        s("Valoración de protocolos", [
          "Los analistas usan métricas como ingresos del protocolo, comisiones totales, valor total bloqueado y la relación entre capitalización e ingresos. Plataformas como Token Terminal o DeFiLlama publican estos datos de forma comparable.",
        ]),
        s("Modelos híbridos", [
          "Muchas empresas combinan un protocolo abierto con productos comerciales encima: interfaces, APIs, servicios institucionales. El protocolo crea el ecosistema y la empresa captura valor en la capa de servicio.",
        ]),
      ]),
      s("La industria cripto en España", [
        "España cuenta con exchanges y empresas cripto propias, como Bit2Me o Criptan, con bancos que ya ofrecen compraventa de criptoactivos a sus clientes y con un ecosistema de empresas de tokenización, desarrollo y consultoría. Para un estudiante, conocer qué empresas operan aquí, qué licencias tienen y qué perfiles contratan es tan útil como conocer la teoría de modelos de negocio.",
      ]),
    ],
    // 3 · Tokenization
    [
      s("Construir el caso de negocio", [
        "Un caso de negocio sólido compara el proceso actual con el tokenizado en métricas concretas: coste de emisión, plazo de liquidación, número de intermediarios, ticket mínimo, coste de gestión del registro de titulares y capital inmovilizado durante la liquidación. Si la mejora solo existe en la presentación y no en esas cifras, el proyecto difícilmente sobrevivirá al piloto.",
      ]),
      s("Distribución y mercado secundario", [
        "El reto más difícil de la tokenización no es emitir, sino encontrar compradores y ofrecerles liquidez. Hace falta un canal de distribución con acceso a inversores, un mercado secundario regulado y, en lo posible, creadores de mercado. Los activos tokenizados de más éxito se apoyan en marcas de gestores ya conocidos y en su integración como colateral en protocolos DeFi, que les da un uso inmediato.",
      ], [
        s("El activo tokenizado como colateral", [
          "Un fondo monetario tokenizado puede usarse como garantía en exchanges o protocolos de préstamo, algo imposible con un fondo tradicional. Esa utilidad adicional explica buena parte de su crecimiento reciente.",
        ]),
        s("Inversores minoristas y protección", [
          "Ofrecer activos tokenizados a minoristas exige cumplir las normas de idoneidad, información y comercialización de cada producto. La tecnología no exime de las obligaciones de MiFID II cuando el token es un instrumento financiero.",
        ]),
      ]),
      s("Elegir proveedor tecnológico", [
        "Una empresa que tokeniza rara vez construye la tecnología desde cero: elige una plataforma especializada o un proveedor bancario. Los criterios clave son la cadena o cadenas soportadas, el cumplimiento normativo del proveedor (licencias, auditorías, DORA), la custodia de claves, la integración con sus sistemas y la capacidad de migrar si el proveedor desaparece.",
      ]),
    ],
    // 4 · Strategy
    [
      s("Roadmap de adopción por fases", [
        "La adopción corporativa sensata avanza por fases: formación interna y análisis de casos de uso, una prueba de concepto acotada con métricas de éxito definidas de antemano, un piloto con clientes reales y volumen limitado, y solo después la producción. Cada fase debe tener un criterio claro para continuar o parar, para evitar los proyectos zombi que consumen presupuesto sin llegar nunca a producción.",
      ]),
      s("Cadenas públicas, privadas y de consorcio", [
        "La tendencia de los últimos años es que las grandes entidades usen cada vez más cadenas públicas o redes compatibles con la EVM, en lugar de redes privadas aisladas, por su liquidez y su ecosistema. Al mismo tiempo, crecen las cadenas «de empresa» —L2 o redes propias de grandes compañías— que buscan combinar control con acceso al ecosistema público.",
      ], [
        s("Custodia institucional", [
          "Una entidad regulada necesita custodia de claves con estándares bancarios: módulos de seguridad hardware (HSM), computación multiparte (MPC), segregación de funciones y seguros. Elegir custodio es una de las primeras decisiones estratégicas.",
        ]),
        s("Contabilidad y fiscalidad", [
          "Cómo se registran los criptoactivos en el balance y cómo tributan condiciona la estrategia tanto como la tecnología. Conviene involucrar a los equipos de contabilidad y fiscal desde la fase de diseño.",
        ]),
      ]),
      s("Gestión del cambio y talento", [
        "Ningún proyecto prospera sin personas que lo entiendan dentro de la organización. Las empresas que avanzan en blockchain combinan un equipo central pequeño con perfiles técnicos, legales y de negocio, formación para el resto de áreas y alianzas con universidades y comunidades. Asociaciones como SSBA son, precisamente, una cantera para ese talento.",
      ]),
    ],
  ],

  legal: [
    // 1 · MiCA
    [
      s("Título IV: tokens de dinero electrónico", [
        "Los EMT solo pueden emitirlos entidades de crédito o de dinero electrónico autorizadas. El titular tiene derecho al reembolso en todo momento y a la par, sin comisión salvo excepciones, y está prohibido pagar intereses. El emisor debe invertir los fondos recibidos en activos seguros y líquidos, con una parte relevante depositada en entidades de crédito. Los EMT significativos, por su tamaño o uso, pasan a supervisión de la Autoridad Bancaria Europea (EBA).",
      ]),
      s("Título V: autorización y obligaciones de los CASP", [
        "Además de la autorización inicial, los CASP deben actuar con honestidad e imparcialidad, gestionar los conflictos de interés, proteger los activos de clientes, tener políticas de reclamaciones y cumplir requisitos de gobierno corporativo y de idoneidad de sus directivos. Cada servicio añade obligaciones propias: una plataforma de negociación necesita reglas de funcionamiento transparentes; un custodio, una política de custodia y registros de posiciones por cliente.",
      ], [
        s("Requisitos de idoneidad de los directivos", [
          "Los miembros del órgano de dirección deben tener honorabilidad, conocimientos y experiencia suficientes. El supervisor evalúa a cada uno y puede denegar la autorización si no los considera idóneos.",
        ]),
        s("Externalización", [
          "Un CASP puede externalizar funciones a terceros, pero no la responsabilidad. Debe controlar a sus proveedores críticos, en coordinación con las exigencias de DORA.",
        ]),
      ]),
      s("Supervisión: autoridades nacionales, ESMA y EBA", [
        "La supervisión diaria corresponde a las autoridades nacionales competentes —en España, la CNMV para CASP y la mayor parte del perímetro, y el Banco de España para los emisores de EMT—. ESMA y la EBA coordinan, elaboran normas técnicas, mantienen registros públicos de entidades autorizadas y supervisan directamente a los emisores de stablecoins significativas. Consultar el registro de ESMA es la forma rápida de comprobar si un proveedor está autorizado.",
      ]),
    ],
    // 2 · AML
    [
      s("AMLA: la nueva autoridad europea", [
        "La Autoridad de Lucha contra el Blanqueo de Capitales (AMLA), con sede en Fráncfort, empezó a funcionar en 2025 y asumirá progresivamente la supervisión directa de las entidades con mayor riesgo transfronterizo, incluidos algunos CASP grandes, a partir de 2028. También coordina a los supervisores nacionales y a las unidades de inteligencia financiera, como el SEPBLAC en España.",
      ]),
      s("Prohibición de cuentas anónimas y criptoactivos de privacidad", [
        "El nuevo reglamento AML prohíbe a las entidades obligadas, incluidos los CASP, mantener cuentas anónimas o gestionar criptoactivos que incorporen funciones de anonimato que impidan la trazabilidad, con aplicación a partir de 2027. Es una de las medidas más debatidas del paquete, porque afecta a criptoactivos como Monero o Zcash en las plataformas reguladas.",
      ], [
        s("Enfoque basado en riesgo", [
          "Cada entidad debe evaluar sus propios riesgos —clientes, productos, países, canales— y proporcionar sus controles a ellos. Una evaluación de riesgos documentada es lo primero que pide un supervisor en una inspección.",
        ]),
        s("Comunicación de operaciones sospechosas", [
          "Ante indicios de blanqueo, la entidad debe comunicarlo a la unidad de inteligencia financiera sin avisar al cliente. La obligación no exige certeza, sino indicios razonables, y su incumplimiento se sanciona con dureza.",
        ]),
      ]),
      s("Sanciones internacionales", [
        "Además de la normativa AML, los proveedores deben cumplir las sanciones de la UE y, en la práctica, a menudo las de Estados Unidos (OFAC). Tras la invasión de Ucrania, la UE prohibió prestar servicios de criptoactivos a residentes rusos por encima de ciertos umbrales y después en general. Filtrar direcciones sancionadas forma parte de los controles diarios de cualquier exchange.",
      ]),
    ],
    // 3 · Token classification
    [
      s("Las directrices de ESMA sobre instrumentos financieros", [
        "ESMA publicó en 2024 directrices para determinar cuándo un criptoactivo es un instrumento financiero bajo MiFID II. El criterio central es el fondo sobre la forma: lo que importa son los derechos que confiere el token, no cómo se llame. Si da derechos económicos similares a una acción o a un bono, o se comporta como un derivado, se trata como tal, aunque su white paper diga lo contrario.",
      ]),
      s("Metodología práctica de clasificación", [
        "Un dictamen de clasificación bien hecho describe el token y sus derechos, analiza la documentación y los contratos, aplica la cascada MiFID II → EMT → ART → otros criptoactivos, considera las exclusiones (NFT únicos, DeFi plenamente descentralizado) y concluye con el régimen aplicable y los riesgos residuales. Debe revisarse si cambian las características del token, por ejemplo tras una votación de gobernanza que active un reparto de ingresos.",
      ], [
        s("Instrumentos financieros tokenizados", [
          "Si el token es un instrumento financiero, se aplican MiFID II, el reglamento de folletos y el resto de la normativa de valores. En España, la Ley 6/2023 permite representarlos en registros distribuidos.",
        ]),
        s("Derivados sobre criptoactivos", [
          "Futuros y perpetuos sobre criptoactivos son instrumentos financieros derivados aunque el subyacente no lo sea. Por eso las plataformas que los ofrecen en la UE necesitan licencia MiFID, no solo MiCA.",
        ]),
      ]),
      s("Consecuencias de clasificar mal", [
        "Una clasificación errónea puede convertir una oferta en una emisión de valores sin folleto o en una actividad sin la licencia necesaria, con sanciones administrativas, la posible nulidad de las ventas y la responsabilidad frente a los inversores. Por eso los exchanges serios exigen un análisis legal antes de admitir un token a negociación.",
      ]),
    ],
    // 4 · Compliance
    [
      s("Estructura de una función de cumplimiento", [
        "Un CASP necesita las tres líneas de defensa habituales en el sector financiero: las áreas de negocio que gestionan sus riesgos, una función de cumplimiento y de riesgos independiente que define políticas y supervisa, y una auditoría interna que revisa ambas. Los responsables de cumplimiento y de AML deben tener acceso directo al consejo de administración y recursos suficientes.",
      ]),
      s("La solicitud de licencia ante la CNMV", [
        "La solicitud incluye un programa de actividades, la estructura accionarial y de dirección, las políticas de gobierno, de conflictos de interés, de custodia y de reclamaciones, el plan de continuidad del negocio, la descripción de los sistemas y de su seguridad, y los procedimientos AML. La CNMV publica en su web guías y preguntas frecuentes para preparar la documentación, y el plazo de evaluación puede alargarse si la solicitud está incompleta.",
      ], [
        s("Relación con el supervisor", [
          "Mantener una comunicación fluida con el supervisor antes y durante el proceso —reuniones previas, respuestas rápidas a los requerimientos— es tan importante como la calidad de la documentación.",
        ]),
        s("Sandbox financiero", [
          "España tiene desde 2020 un espacio controlado de pruebas (sandbox) donde proyectos innovadores pueden probar servicios con supervisión de la CNMV, el Banco de España o la DGSFP, una vía interesante para startups en fase temprana.",
        ]),
      ]),
      s("Cumplimiento continuo y tecnología regulatoria", [
        "El cumplimiento no es un proyecto, es una operación permanente: revisiones periódicas de clientes, formación del personal, pruebas de los controles, actualización de políticas y reporting al supervisor. Las herramientas de RegTech —verificación de identidad, análisis on-chain, Travel Rule, monitorización de mercado— automatizan buena parte del trabajo, y saber elegirlas e integrarlas es una salida profesional en auge para perfiles legales con base técnica.",
      ]),
    ],
  ],
};
