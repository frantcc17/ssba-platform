import type { Subtopic } from "../academy";
import { s } from "./helpers";

/** Subtemas de los módulos 5-8 de Fundamentals, por lección (mismo orden que `lessons`). */
export const modulesB: Record<string, Subtopic[][]> = {
  defi: [
    // 1 · AMMs y DEXs
    [
      s("La fórmula x·y=k con un ejemplo", [
        "Imagina un pool con 100 ETH y 300.000 USDC: k = 30.000.000 y el precio implícito es 3.000 USDC por ETH. Si alguien compra 10 ETH, el pool debe quedar con 90 ETH, así que necesita 30.000.000 / 90 ≈ 333.333 USDC: el comprador paga unos 33.333 USDC, a una media de 3.333 por ETH, un 11 % por encima del precio inicial. Esa diferencia es el impacto de precio, y explica por qué los pools con poca liquidez son caros para operaciones grandes.",
      ]),
      s("Pérdida impermanente", [
        "Si el precio de los activos de un pool cambia respecto al momento del depósito, el proveedor de liquidez acaba con más del activo que bajó y menos del que subió: su posición vale menos que si simplemente hubiera guardado los dos activos. Es la pérdida impermanente; se llama así porque desaparece si el precio vuelve al punto de partida. Con un movimiento de precio de 2x, la pérdida frente a mantener ronda el 5,7 %; con 5x, supera el 25 %. Las comisiones cobradas tienen que compensarla para que aportar liquidez merezca la pena.",
      ], [
        s("Loss-versus-rebalancing (LVR)", [
          "Investigaciones recientes miden el coste de ser LP de forma más precisa: los arbitrajistas actualizan el precio del pool cada vez que se mueve el mercado externo y se quedan con la diferencia. Ese flujo constante hacia los arbitrajistas, llamado LVR, explica por qué muchos pools de pares volátiles no son rentables para el LP medio.",
        ]),
        s("Hooks y la siguiente generación de AMMs", [
          "Uniswap v4 (2025) introduce hooks: contratos que se ejecutan en momentos concretos del ciclo de un pool y permiten comisiones dinámicas, órdenes límite on-chain o mecanismos para recuperar parte del valor que hoy capturan los arbitrajistas.",
        ]),
      ]),
      s("Agregadores, order books on-chain y RFQ", [
        "Un agregador (1inch, CoW Swap, el enrutador de Uniswap, entre otros) busca la mejor ruta para una operación repartiéndola entre varios pools y DEXs. Junto a los AMMs conviven libros de órdenes on-chain en cadenas de alto rendimiento y sistemas de petición de cotización (RFQ), donde creadores de mercado profesionales firman precios fuera de cadena que se ejecutan on-chain. Los modelos basados en «intents» —el usuario expresa qué quiere y competidores llamados solvers se encargan de cómo— son una de las tendencias más claras del sector.",
      ]),
    ],
    // 2 · Lending y borrowing
    [
      s("Por qué se pide prestado sobrecolateralizado", [
        "Pedir 1.000 USDC dejando 1.500 en ETH parece absurdo hasta que se ven los usos: obtener liquidez sin vender (y sin realizar una ganancia fiscal), apalancarse en un activo (pedir stablecoins para comprar más ETH), o cubrir una posición. Como el protocolo no conoce al prestatario ni puede reclamarle judicialmente, el colateral excedente es su única garantía.",
      ]),
      s("Parámetros de riesgo de cada activo", [
        "Cada activo aceptado como colateral tiene su propio loan-to-value máximo (cuánto se puede pedir contra él), su umbral de liquidación, su bonificación de liquidación y, a menudo, un tope de suministro. Un activo líquido y estable como ETH admite ratios más altos que un token pequeño y volátil. En los grandes protocolos, estos parámetros los proponen gestores de riesgo especializados y se aprueban por gobernanza.",
      ], [
        s("E-mode y activos correlacionados", [
          "Cuando colateral y deuda se mueven juntos —ETH y stETH, o dos stablecoins—, el riesgo de liquidación es mucho menor. Aave ofrece un modo de eficiencia (e-mode) con ratios más altos para esas parejas, lo que permite estrategias de apalancamiento en staking que serían arriesgadas con activos no correlacionados.",
        ]),
        s("Malas deudas y fondos de seguridad", [
          "Si el colateral cae tan rápido que no da tiempo a liquidar, el protocolo acumula deuda incobrable. Los grandes protocolos mantienen fondos de seguridad o mecanismos de backstop para absorberla, y la gobernanza decide cómo repartir las pérdidas si esos fondos no bastan.",
        ]),
      ]),
      s("Mercados aislados y préstamos con riesgo de crédito", [
        "Frente a los grandes pools compartidos, han ganado peso los mercados aislados (Morpho, Euler y otros), donde cada mercado empareja un colateral y un activo prestado con parámetros propios, de modo que un problema en uno no contamina al resto. Y existen protocolos de crédito institucional, como Maple, que prestan a empresas con valoración de riesgo fuera de cadena: más cerca de la banca tradicional, con riesgo de impago real.",
      ]),
    ],
    // 3 · Stablecoins
    [
      s("Reservas, auditorías y atestaciones", [
        "No es lo mismo una auditoría completa que una atestación: esta última solo certifica, en una fecha concreta, que las reservas existen y cubren los tokens emitidos. Circle publica atestaciones mensuales y detalla la composición de las reservas de USDC; Tether ha recibido durante años críticas por la menor transparencia de las suyas. Bajo MiCA, los emisores de stablecoins que operen en la UE deben mantener la mayor parte de sus reservas en depósitos bancarios y activos muy líquidos, y garantizar el reembolso a la par.",
      ]),
      s("Cómo se defiende un peg", [
        "La paridad de una stablecoin fiat se sostiene por arbitraje: si cotiza a 0,99 dólares, quien tenga acceso a emisión y reembolso la compra en el mercado y la canjea por 1 dólar con el emisor. Cuando ese canal se interrumpe, el peg sufre. En marzo de 2023, la quiebra de Silicon Valley Bank, donde Circle tenía parte de sus reservas, llevó a USDC por debajo de 0,90 dólares durante un fin de semana, hasta que se confirmó la protección de los depósitos.",
      ], [
        s("Stablecoins en euros", [
          "Bajo MiCA, las stablecoins en euros (EURC de Circle, entre otras) son e-money tokens y su emisor debe ser una entidad de dinero electrónico o de crédito autorizada. Aunque su volumen es muy inferior al de las de dólar, es uno de los segmentos que más crece en Europa.",
        ]),
        s("Stablecoins con rendimiento", [
          "Algunas stablecoins trasladan al titular el rendimiento de sus reservas o de estrategias de cobertura. Ese rendimiento puede convertirlas en algo parecido a un valor o a un fondo a ojos del regulador, y MiCA prohíbe expresamente pagar intereses a los titulares de EMT y ART.",
        ]),
      ]),
      s("Stablecoins y el sistema de pagos", [
        "Las stablecoins mueven anualmente volúmenes de billones de dólares y se han convertido en el principal uso práctico de las blockchains públicas: pagos transfronterizos, remesas, liquidación entre exchanges y refugio frente a la inflación en economías con monedas débiles. Bancos centrales y reguladores las observan por su impacto en la soberanía monetaria y en la estabilidad financiera, y en Estados Unidos la ley GENIUS (2025) creó un marco federal para su emisión.",
      ]),
    ],
    // 4 · Rendimiento y riesgo
    [
      s("Leer un APY con escepticismo", [
        "Un APY alto se descompone siempre en fuentes: comisiones, intereses, recompensas en tokens o apalancamiento. Las recompensas en el token propio del protocolo se valoran al precio de hoy, pero si muchos usuarios las venden a la vez el precio cae y el rendimiento real se desploma. La pregunta clave es quién paga ese rendimiento y por qué; si la respuesta no está clara, el producto probablemente se paga con dinero de nuevos depositantes o con emisión inflacionaria.",
      ], [
        s("APR frente a APY", [
          "El APR es el tipo anual simple; el APY incluye la capitalización de intereses. Un 20 % APR capitalizado a diario equivale a un 22,1 % APY. Algunos productos muestran el APY para parecer más atractivos, aunque la capitalización exija acciones manuales y pago de gas.",
        ]),
        s("Rendimiento nativo: staking y tesoros tokenizados", [
          "El rendimiento del staking de ETH (en torno al 3 % anual en los últimos años) y el de letras del Tesoro tokenizadas son lo más parecido a un tipo «libre de riesgo» on-chain, aunque no lo son del todo: tienen riesgos de contrato, de custodia y regulatorios.",
        ]),
      ]),
      s("Una checklist antes de depositar", [
        "Antes de depositar fondos en un protocolo conviene revisar: cuánto tiempo lleva operando con dinero real, quién lo ha auditado y si la auditoría cubre la versión desplegada, quién controla las claves de administración y si hay timelock, de qué oráculos depende, cuánto del TVL está concentrado en pocas direcciones y si existe un programa de recompensas por errores (bug bounty). Agregadores como DeFiLlama y evaluaciones como las de L2BEAT ayudan a contrastar los datos.",
      ]),
      s("Grandes incidentes y lo que enseñaron", [
        "La historia de DeFi es también la de sus fallos: el hackeo del puente de Ronin (2022, unos 600 millones de dólares, por claves de validadores comprometidas), el de Wormhole (2022, por un error de verificación de firmas), el colapso de Terra, la crisis de los prestamistas centralizados como Celsius y la manipulación de Mango Markets. Casi todos responden a uno de cuatro patrones: claves comprometidas, bugs de contrato, oráculos manipulables o diseños económicos que solo funcionaban mientras entraba dinero nuevo.",
      ]),
    ],
  ],

  tokenization: [
    // 1 · Activos del mundo real (RWA)
    [
      s("La cadena de valor de una tokenización", [
        "En una tokenización intervienen varios actores: el originador que aporta el activo, el vehículo legal que lo posee, un agente de transferencias o registrador que mantiene el registro oficial de titulares, un custodio del activo subyacente, la plataforma tecnológica que emite el token, el oráculo o administrador que publica datos como el valor liquidativo, y los distribuidores que lo ponen en manos de inversores. El token es solo la última pieza visible de una estructura en la que la mayor parte del trabajo es legal y operativo.",
      ]),
      s("Clases de activos tokenizables", [
        "Se tokenizan activos financieros (deuda pública, bonos corporativos, fondos, acciones), crédito privado (préstamos a empresas, facturas), inmuebles, materias primas (oro sobre todo) y activos alternativos como arte o vino. El crédito privado y los fondos del mercado monetario concentran la mayor parte del valor tokenizado, según datos públicos como los de rwa.xyz.",
      ], [
        s("Crédito privado on-chain", [
          "Plataformas como Centrifuge, Maple o Figure llevan a cadena préstamos a empresas o hipotecas. Ofrecen rendimientos superiores a la deuda pública a cambio de riesgo de crédito real: si el prestatario no paga, el token pierde valor, y recuperar el colateral depende de procesos legales fuera de la cadena.",
        ]),
        s("Oro tokenizado", [
          "Tokens como PAXG o XAUT representan onzas de oro custodiadas en cámaras acorazadas. Son de los RWA más antiguos y sencillos: un activo físico estandarizado, un custodio y la posibilidad de canje, aunque con requisitos mínimos.",
        ]),
      ]),
      s("Interoperabilidad entre cadenas y con sistemas tradicionales", [
        "Un activo tokenizado tiene que poder moverse entre blockchains y comunicarse con la infraestructura bancaria existente. Iniciativas como el protocolo CCIP de Chainlink, trabajado en pilotos con Swift y grandes bancos, buscan que una entidad pueda instruir operaciones con activos tokenizados usando sus sistemas actuales. El Eurosistema, por su parte, explora cómo liquidar operaciones on-chain en dinero de banco central, una pieza clave para que la tokenización escale en Europa.",
      ]),
    ],
    // 2 · NFTs más allá del arte
    [
      s("Del boom especulativo a la utilidad", [
        "Entre 2021 y 2022, los NFTs de arte y coleccionables vivieron una burbuja con volúmenes de miles de millones de dólares que después se desplomaron. Lo que quedó fue la tecnología: un estándar barato y bien soportado para representar propiedad única. Hoy sus usos con más recorrido son menos visibles: entradas, programas de fidelización, títulos de propiedad, certificados y objetos en videojuegos.",
      ]),
      s("Entradas, fidelización y membresías", [
        "Un NFT como entrada permite verificar la autenticidad en la puerta, controlar la reventa y fijar comisiones para el organizador en el mercado secundario. En fidelización, una marca puede emitir NFTs que dan acceso a ventajas y que el cliente realmente posee, lo que facilita alianzas entre marcas sin compartir bases de datos.",
      ], [
        s("Experiencia de usuario sin cripto visible", [
          "Los proyectos que han llegado al gran público ocultan la complejidad: wallets creadas con un email, gas patrocinado por la empresa y pagos con tarjeta. La blockchain queda como infraestructura, igual que nadie piensa en el protocolo TCP/IP al abrir una web.",
        ]),
        s("Propiedad intelectual y derechos", [
          "Comprar un NFT no implica, salvo que se diga expresamente, adquirir los derechos de autor de la obra asociada. Las licencias varían mucho entre proyectos, y en España el régimen de propiedad intelectual sigue aplicando igual que fuera de la cadena.",
        ]),
      ]),
      s("Credenciales verificables y títulos académicos", [
        "Un título universitario emitido como credencial verificable puede comprobarlo cualquier empleador sin llamar a la universidad. En Europa, la infraestructura EBSI y la cartera europea de identidad digital (EUDI Wallet), impulsada por el reglamento eIDAS 2, apuestan por credenciales verificables con estándares abiertos; no siempre usan NFTs, pero comparten la idea de que el titular controle sus credenciales y las presente sin intermediarios.",
      ]),
    ],
    // 3 · Representación on-chain
    [
      s("ERC-3643 y tokens con permisos", [
        "ERC-3643 (antes T-REX) es el estándar más extendido para valores tokenizados: cada transferencia consulta un registro de identidades verificadas y un módulo de cumplimiento con reglas configurables —inversores cualificados, límites por país, número máximo de titulares—. El emisor puede además congelar o recuperar tokens por orden judicial, algo impensable en un ERC-20 normal pero exigido en un valor regulado.",
      ]),
      s("Identidad on-chain para cumplimiento", [
        "Los tokens con permisos necesitan saber quién es apto para tenerlos sin publicar sus datos personales en la cadena. La solución habitual son las atestaciones: un verificador autorizado comprueba la identidad del inversor fuera de la cadena y asocia a su dirección una afirmación del tipo «inversor verificado, residente en la UE», sin revelar nada más.",
      ], [
        s("Privacidad y protección de datos", [
          "Un registro público es difícil de compatibilizar con el RGPD, que da derecho a la supresión de datos personales. Por eso nunca se escriben datos personales en la cadena: solo pruebas, hashes o identificadores revocables.",
        ]),
        s("Pruebas de conocimiento cero para KYC", [
          "Con pruebas ZK un inversor podría demostrar que es mayor de edad o que no está en una lista de sanciones sin revelar su identidad. Varias iniciativas exploran este enfoque, que encaja con el principio de minimización de datos del RGPD.",
        ]),
      ]),
      s("Liquidación: la pata de efectivo", [
        "Tokenizar el activo resuelve la mitad del problema; la otra mitad es pagar. Para una liquidación entrega contra pago atómica, el dinero también tiene que estar en la cadena: stablecoins, depósitos bancarios tokenizados o, en el futuro, dinero de banco central mayorista. Sin esa pata, la operación vuelve a depender de una transferencia bancaria tradicional y se pierde buena parte de la ventaja.",
      ]),
    ],
    // 4 · Casos de uso reales
    [
      s("Casos en España", [
        "La Ley 6/2023 del Mercado de Valores y de los Servicios de Inversión reconoce expresamente la representación de valores mediante sistemas basados en tecnología de registros distribuidos. Desde entonces varias entidades han emitido bonos y participaciones tokenizadas, y el Banco de España participó en 2024 en los trabajos exploratorios del Eurosistema para liquidar operaciones DLT con dinero de banco central.",
      ]),
      s("Bonos digitales y el papel de los bancos", [
        "Los bonos digitales se han convertido en el campo de prueba favorito de la gran banca: el Banco Europeo de Inversiones ha emitido varios bonos digitales en blockchain desde 2021, y bancos como Santander o BBVA han participado en emisiones y pilotos de bonos y depósitos tokenizados. La lógica es reducir intermediarios en la emisión y acortar los plazos de liquidación.",
      ], [
        s("Régimen Piloto DLT", [
          "El Régimen Piloto de la UE (Reglamento 2022/858) permite a infraestructuras de mercado operar sistemas de negociación y liquidación basados en DLT con exenciones temporales. Es el puente entre la experimentación y la regulación definitiva de los valores tokenizados.",
        ]),
        s("Depósitos tokenizados frente a stablecoins", [
          "Un depósito tokenizado es dinero de un banco comercial representado en una blockchain: sigue siendo un depósito, con su regulación y garantía. Una stablecoin la emite una entidad de dinero electrónico con reservas segregadas. Los bancos prefieren el primero; el mercado cripto usa sobre todo el segundo.",
        ]),
      ]),
      s("Métricas para valorar un proyecto de tokenización", [
        "Para separar proyectos reales de anuncios de prensa conviene mirar el valor realmente emitido y en circulación (no el «comprometido»), el número de titulares distintos, el volumen en mercado secundario, si existe un canal de reembolso, quién es el custodio del activo y en qué jurisdicción se ejecutarían los derechos del inversor. Muchos pilotos de grandes entidades se quedan en una emisión única sin actividad posterior.",
      ]),
    ],
  ],

  regulation: [
    // 1 · MiCA en perspectiva
    [
      s("Calendario de aplicación", [
        "MiCA entró en vigor en junio de 2023, aplicó las normas sobre stablecoins (EMT y ART) desde el 30 de junio de 2024 y el resto del reglamento, incluidos los proveedores de servicios, desde el 30 de diciembre de 2024. Los Estados miembros pudieron conceder un periodo transitorio de hasta 18 meses a los proveedores que ya operaban; España lo fijó inicialmente en 12 meses y después lo amplió hasta el máximo, de forma que el 1 de julio de 2026 terminó el plazo para operar sin autorización MiCA.",
      ]),
      s("Los servicios de criptoactivos regulados", [
        "MiCA enumera los servicios que exigen licencia de CASP: custodia y administración por cuenta de clientes, gestión de plataformas de negociación, canje por fondos o por otros criptoactivos, ejecución y recepción y transmisión de órdenes, colocación, asesoramiento, gestión de carteras y servicios de transferencia. Cada servicio exige un capital mínimo distinto, de 50.000 a 150.000 euros según la categoría.",
      ], [
        s("Pasaporte europeo", [
          "Una vez autorizado en un Estado miembro, un CASP puede prestar servicios en toda la UE notificándolo a través de su supervisor nacional, sin pedir nuevas licencias. Ha generado competencia entre supervisores por atraer empresas, y ESMA vigila que no se concedan licencias con estándares más laxos.",
        ]),
        s("Quién no necesita licencia", [
          "Las entidades ya reguladas —bancos, empresas de servicios de inversión, entidades de dinero electrónico— pueden prestar ciertos servicios de criptoactivos con una simple notificación, sin una licencia CASP completa. Es la vía por la que varios bancos españoles han empezado a ofrecer compraventa de criptoactivos.",
        ]),
      ]),
      s("MiCA frente a otras jurisdicciones", [
        "Estados Unidos ha avanzado por otra vía: regulación caso a caso por la SEC y la CFTC durante años y, desde 2025, leyes específicas como la GENIUS Act para stablecoins, con un marco más amplio para la estructura del mercado en debate. Reino Unido, Suiza, Singapur, Hong Kong o Emiratos tienen sus propios regímenes. La ventaja de MiCA es la seguridad jurídica y el mercado único; su crítica principal, el coste de cumplimiento para empresas pequeñas.",
      ]),
    ],
    // 2 · AML / KYC
    [
      s("Qué implica KYC en la práctica", [
        "La diligencia debida del cliente incluye identificarlo con un documento oficial, verificar que es quien dice ser (a menudo con biometría), conocer el origen de sus fondos cuando el riesgo lo exige, comprobarlo contra listas de sanciones y de personas políticamente expuestas, y repetir la revisión periódicamente. El nivel de exigencia se ajusta al riesgo: no se pide lo mismo para comprar 50 euros que para mover 500.000.",
      ]),
      s("Análisis on-chain", [
        "Empresas como Chainalysis, Elliptic o TRM Labs analizan el grafo de transacciones públicas para identificar fondos procedentes de hackeos, mercados ilegales o direcciones sancionadas. Los exchanges usan estas herramientas para puntuar el riesgo de cada depósito y retirada. La transparencia de las blockchains públicas, que muchos asocian con anonimato, hace en realidad que seguir el dinero sea a menudo más fácil que en el sistema bancario.",
      ], [
        s("Mixers y sanciones", [
          "En 2022, Estados Unidos sancionó Tornado Cash, un protocolo para mezclar fondos y romper el rastro on-chain. El caso abrió un intenso debate legal sobre si se puede sancionar código inmutable, y en 2025 el Tesoro estadounidense retiró la sanción tras varias resoluciones judiciales.",
        ]),
        s("Privacidad legítima frente a opacidad", [
          "No todo deseo de privacidad es sospechoso: un salario pagado en cripto revela todo el patrimonio del trabajador a quien conozca su dirección. El reto regulatorio es permitir privacidad financiera razonable sin abrir la puerta al blanqueo, y las pruebas de conocimiento cero son uno de los caminos que se exploran.",
        ]),
      ]),
      s("La Travel Rule paso a paso", [
        "Cuando un usuario retira criptoactivos de un exchange a otro, el exchange de origen debe enviar al de destino el nombre y la dirección del ordenante y el nombre del beneficiario, entre otros datos. En la UE esta obligación no tiene umbral mínimo para transferencias entre proveedores. Si el exchange de destino no recibe los datos, debe decidir si rechaza, suspende o acepta la transferencia y, si se repite, considerar al proveedor de origen como de riesgo.",
      ]),
    ],
    // 3 · Clasificación de tokens
    [
      s("El white paper: contenido y responsabilidad", [
        "Quien ofrece al público un criptoactivo o solicita su admisión a negociación debe publicar un white paper con un contenido mínimo definido por MiCA y notificarlo al supervisor. A diferencia del folleto de valores, no requiere aprobación previa para «otros criptoactivos», pero el oferente responde civilmente por la información incompleta o engañosa. Además, debe usar un formato legible por máquina, para que supervisores y analistas puedan comparar proyectos.",
      ]),
      s("Casos frontera", [
        "Algunos tokens no encajan con claridad. Un token de gobernanza puede parecerse a una acción si da derecho a una parte de los ingresos del protocolo; un NFT emitido en una colección de 10.000 piezas idénticas puede ser fungible de facto; un token de staking líquido plantea si es un nuevo criptoactivo o un derecho sobre el original. ESMA ha publicado directrices para ayudar a decidir cuándo un criptoactivo es en realidad un instrumento financiero.",
      ], [
        s("Tokens de utilidad", [
          "MiCA define el utility token como el que da acceso a un bien o servicio prestado por su emisor. Si el servicio ya existe y funciona, ciertas ofertas quedan exentas del white paper; si el token solo promete un servicio futuro, se trata como cualquier otro criptoactivo.",
        ]),
        s("DeFi «plenamente descentralizado»", [
          "MiCA excluye los servicios prestados de forma totalmente descentralizada, sin intermediario, pero no define con precisión qué significa eso. Si un equipo conserva claves de administración o cobra comisiones, podría considerarse proveedor. Es uno de los puntos que la Comisión debía revisar en sus informes de evaluación.",
        ]),
      ]),
      s("El test de Howey y la mirada estadounidense", [
        "En Estados Unidos, la pregunta de si un token es un valor se ha resuelto tradicionalmente con el test de Howey (1946): hay contrato de inversión si hay inversión de dinero en una empresa común con expectativa de beneficios derivados del esfuerzo de otros. El caso SEC contra Ripple (2023) distinguió entre ventas a institucionales y ventas en mercado secundario. Para un proyecto español con usuarios estadounidenses, este análisis corre en paralelo al de MiCA.",
      ]),
    ],
    // 4 · Compliance en la práctica
    [
      s("Protección del inversor y publicidad", [
        "MiCA exige que la comunicación comercial de criptoactivos sea imparcial, clara y no engañosa, identificable como publicidad y coherente con el white paper. En España, la CNMV ya regulaba desde 2022 la publicidad de criptoactivos, con avisos obligatorios sobre su riesgo y obligaciones específicas para influencers y campañas masivas. Las campañas que prometen rentabilidades sin explicar riesgos son una de las primeras cosas que miran los supervisores.",
      ]),
      s("Abuso de mercado en criptoactivos", [
        "MiCA introduce por primera vez un régimen de abuso de mercado para criptoactivos: prohíbe el uso de información privilegiada, su comunicación ilícita y la manipulación de mercado, como las campañas coordinadas de «pump and dump» o la difusión de noticias falsas. Las plataformas deben tener sistemas para detectar y comunicar órdenes y operaciones sospechosas al supervisor.",
      ], [
        s("Insiders en un mercado sin empresas cotizadas", [
          "En cripto, la información privilegiada puede ser la inminente admisión de un token en un exchange grande, una actualización de protocolo o un hackeo aún no público. Los empleados de plataformas y equipos de proyectos son el foco natural de estas obligaciones.",
        ]),
        s("Wash trading y volúmenes inflados", [
          "Operar contra uno mismo para inflar volumen es manipulación de mercado. Varios estudios han estimado que una parte importante del volumen declarado por exchanges no regulados era ficticio, una de las motivaciones del nuevo régimen.",
        ]),
      ]),
      s("DORA y la resiliencia operativa", [
        "Desde enero de 2025, el Reglamento DORA exige a las entidades financieras de la UE, incluidos los CASP, un marco de gestión de riesgos tecnológicos: inventario de sistemas, pruebas de resiliencia, notificación de incidentes graves y control de los proveedores críticos de tecnología, como los servicios en la nube. Para un exchange, un hackeo ya no es solo una pérdida: es un incidente regulatorio con plazos de notificación estrictos.",
      ]),
    ],
  ],

  building: [
    // 1 · Entorno de desarrollo con Foundry
    [
      s("Las cuatro herramientas de Foundry", [
        "Foundry agrupa forge (compilar, probar y desplegar), cast (una navaja suiza en la línea de comandos para leer la cadena, enviar transacciones o codificar datos), anvil (un nodo local de Ethereum para desarrollo, capaz de bifurcar el estado de una red real) y chisel (un intérprete interactivo de Solidity para probar fragmentos de código). Dominar cast y anvil ahorra muchísimo tiempo de depuración.",
      ]),
      s("Configuración y gestión segura de claves", [
        "Nunca se debe guardar una clave privada en texto plano dentro del proyecto ni subirla a un repositorio. Foundry permite importar claves en un almacén cifrado con cast wallet import y usarlas por nombre al desplegar, o firmar con una hardware wallet. Las URLs de RPC y las claves de API se guardan en un archivo .env excluido del control de versiones.",
      ], [
        s("foundry.toml: perfiles y optimizador", [
          "En foundry.toml se fijan la versión del compilador, las ejecuciones del optimizador (más ejecuciones abaratan las llamadas a cambio de un despliegue más caro), las rutas de las dependencias y perfiles distintos para desarrollo, CI y producción.",
        ]),
        s("Integración continua", [
          "Un flujo de GitHub Actions que ejecute forge build, forge test y forge fmt --check en cada pull request evita que cambios sin probar lleguen a la rama principal. Es una práctica estándar en cualquier repositorio de contratos serio.",
        ]),
      ]),
      s("Alternativas y ecosistema", [
        "Hardhat sigue siendo popular, sobre todo en equipos que prefieren escribir tests en TypeScript, y su versión 3 incorporó tests en Solidity. Remix es un IDE en el navegador ideal para aprender o para prototipos rápidos. Para otros ecosistemas existen herramientas equivalentes, como Anchor en Solana o Scarb y Starknet Foundry en Starknet. Lo importante no es la herramienta, sino tener un flujo reproducible de compilación, tests y despliegue.",
      ]),
    ],
    // 2 · Tu primer contrato
    [
      s("Ejemplo guiado: un token ERC-20 con OpenZeppelin", [
        "El contrato mínimo hereda de ERC20 y llama en el constructor a _mint para crear la oferta inicial a favor del desplegador. Con unas pocas líneas tienes un token completo y compatible con cualquier wallet. A partir de ahí se pueden añadir extensiones de la propia librería: ERC20Burnable para quemar, ERC20Permit para aprobaciones con firma o ERC20Votes para gobernanza. El asistente OpenZeppelin Wizard genera este código con un formulario.",
      ]),
      s("Pensar en estado y permisos antes de programar", [
        "Antes de escribir código conviene responder por escrito: qué datos guarda el contrato, quién puede cambiar cada uno, qué eventos necesita el frontend y qué debe ser imposible que ocurra (por ejemplo, que la suma de saldos supere la oferta total). Esa lista de invariantes será después la base de los tests.",
      ], [
        s("Ownable2Step y la transferencia segura de la propiedad", [
          "Transferir la propiedad a una dirección mal escrita deja el contrato sin dueño para siempre. Ownable2Step exige que el nuevo propietario acepte la transferencia con su propia transacción, lo que demuestra que controla la dirección.",
        ]),
        s("Pausable y frenos de emergencia", [
          "Un mecanismo de pausa permite detener funciones críticas ante un incidente. Es una herramienta valiosa, pero también un poder centralizado: conviene documentar quién puede pausar y bajo qué condiciones.",
        ]),
      ]),
      s("Optimizar gas sin sacrificar claridad", [
        "Las optimizaciones con más impacto suelen ser sencillas: evitar escrituras innecesarias en storage, usar calldata en lugar de memory para parámetros de solo lectura, declarar constant o immutable los valores que no cambian, usar custom errors y empaquetar variables pequeñas en el mismo slot. Las micro-optimizaciones en ensamblador solo tienen sentido en contratos muy usados y después de tener una suite de tests sólida.",
      ]),
    ],
    // 3 · Tests y despliegue
    [
      s("Cheatcodes de Foundry", [
        "Foundry expone cheatcodes a través del objeto vm que permiten manipular el entorno de prueba: vm.prank cambia quién llama a la siguiente función, vm.deal asigna ETH a una dirección, vm.warp mueve el reloj del bloque, vm.expectRevert comprueba que una llamada falla con el error esperado y vm.expectEmit, que se emite un evento concreto. Con ellos se prueban casos como «un usuario sin permisos no puede retirar» o «el préstamo vence tras 30 días» sin esperar ni crear cuentas reales.",
      ]),
      s("Fuzzing e invariantes para principiantes", [
        "Si una función de test recibe parámetros, Foundry la ejecuta cientos de veces con valores aleatorios: es fuzzing. Un test como «depositar x y retirar x deja el saldo igual» probado con miles de valores de x encuentra casos límite —cero, máximos, redondeos— que un humano no suele imaginar. Las pruebas de invariante van más allá y comprueban propiedades globales tras secuencias aleatorias de llamadas.",
      ], [
        s("Tests de fork contra mainnet", [
          "Con la opción --fork-url, los tests se ejecutan sobre una copia del estado real de la red. Es la forma de comprobar que una integración con Uniswap o Aave funciona de verdad, usando los contratos y la liquidez reales sin gastar dinero.",
        ]),
        s("Análisis estático en el flujo de trabajo", [
          "Ejecutar Slither o Aderyn sobre el código detecta patrones peligrosos conocidos en segundos. No sustituyen a una auditoría, pero eliminan errores evidentes antes de que alguien más revise el código.",
        ]),
      ]),
      s("Verificación y despliegue multi-cadena", [
        "Verificar un contrato publica su código fuente en el explorador de bloques y demuestra que corresponde al bytecode desplegado: sin verificación, los usuarios no pueden saber qué hace. Forge puede verificar automáticamente al desplegar con la opción --verify. Para desplegar en varias L2 se reutiliza el mismo script cambiando la RPC, y conviene mantener un registro de las direcciones desplegadas en cada red dentro del repositorio.",
      ]),
    ],
    // 4 · Publica una mini dApp
    [
      s("Arquitectura de una dApp", [
        "Una dApp típica tiene tres capas: los contratos en la cadena (la lógica y el estado que importan), un frontend web que los lee y construye las transacciones, y opcionalmente servicios auxiliares como un indexador para consultas complejas o un servidor de metadatos. El frontend no guarda ningún secreto: todo lo que hace lo firma el usuario en su wallet, y cualquiera podría escribir otro frontend para los mismos contratos.",
      ]),
      s("Conectar wallets y leer la cadena con Wagmi y Viem", [
        "Viem es una librería de bajo nivel en TypeScript para hablar con nodos de Ethereum: leer contratos, enviar transacciones, decodificar eventos. Wagmi construye sobre Viem hooks de React como useAccount, useReadContract o useWriteContract, que gestionan la conexión con la wallet y el estado de las peticiones. Kits como RainbowKit o ConnectKit añaden el botón de conexión con soporte para decenas de wallets.",
      ], [
        s("Estados de una transacción en la interfaz", [
          "Una buena interfaz distingue entre esperando la firma del usuario, transacción enviada, confirmada y fallida, y enlaza al explorador de bloques. Mostrar el error decodificado del contrato evita que el usuario se quede ante un mensaje genérico.",
        ]),
        s("Redes, cadenas y cambio de red", [
          "La dApp debe comprobar que la wallet está en la red correcta y ofrecer el cambio con un clic. Leer datos de la red equivocada es una fuente frecuente de confusión en los primeros prototipos.",
        ]),
      ]),
      s("Publicar y enseñar tu trabajo", [
        "Un frontend estático puede desplegarse gratis en servicios como Vercel o en IPFS para que sea más resistente a la censura. Para que el proyecto cuente en tu portfolio, acompáñalo de un README que explique el problema, la arquitectura, cómo ejecutar los tests y las direcciones desplegadas. Presentarlo en un Demo Day o en un hackathon de SSBA es la mejor forma de recibir feedback y de que te vean posibles empleadores.",
      ]),
    ],
  ],
};
