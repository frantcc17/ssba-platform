import { s } from "../../academy-subtopics/helpers";
import type { NewTrack } from "./types";

export const institutionalTrack: NewTrack = {
  slug: "institutional",
  title: "Finanzas institucionales",
  tagline: "Banca, bancos centrales y mercados ante los activos digitales: capital, custodia, euro digital y tokenización.",
  sources:
    "A partir del estándar prudencial de Basilea para criptoactivos (SCO60), los informes económicos anuales del BIS de 2023 y 2025, la propuesta de Reglamento del euro digital, el Reglamento del régimen piloto DLT, la documentación del BCE sobre Pontes y Appia, el Proyecto Agorá y el curso 15.S12 del MIT.",
  overview: [
    "Los activos digitales han entrado en el núcleo del sistema financiero. Las mayores gestoras emiten fondos en blockchains públicas, los bancos piden licencias para custodiar criptoactivos, los bancos centrales ensayan la liquidación de operaciones tokenizadas con dinero de banco central y la Unión Europea legisla un euro digital. Este itinerario estudia ese cambio desde dentro de las instituciones que lo protagonizan.",
    "El recorrido empieza por el marco prudencial y la custodia, que deciden si un banco puede participar y con cuánto capital; sigue con la gran pregunta monetaria del momento, qué forma tendrá el dinero digital (depósitos tokenizados, stablecoins o dinero de banco central); continúa con el euro digital y la infraestructura de mercado; y termina con los productos que ya se venden a clientes: ETF, fondos tokenizados y tesorerías corporativas.",
    "El proyecto final es un informe para el comité de riesgos de un banco que estudia entrar en la custodia de criptoactivos, con el nivel de exigencia de una propuesta real.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "La cuestión de fondo es monetaria: qué dinero usará la economía digital y quién lo emitirá. El BIS sostiene que un sistema monetario sano exige tres propiedades: que el dinero de cualquier emisor valga lo mismo (unicidad), que su oferta se adapte a la demanda de la economía (elasticidad) y que no se use para actividades ilícitas (integridad). Según su informe de 2025, las stablecoins fallan en las tres, mientras que los depósitos tokenizados y el dinero de banco central sobre un registro común podrían cumplirlas.",
    },
    {
      lens: "Legal",
      text: "Para un banco europeo confluyen varias normas: MiCA para los servicios de criptoactivos y la emisión de tokens de dinero electrónico, la normativa de capital (CRR) que incorpora el estándar de Basilea, el régimen piloto DLT para infraestructuras de mercado, DORA para el riesgo tecnológico y, en el futuro, el Reglamento del euro digital. Entender cómo encajan es imprescindible para cualquier jurista que trabaje en banca.",
    },
    {
      lens: "Ingeniería",
      text: "La banca no necesita una blockchain para ser eficiente; necesita interoperar. Los sistemas de liquidación actuales están fragmentados por país, divisa y tipo de activo. Lo que aporta la tecnología de registro distribuido es la posibilidad de un registro programable y compartido en el que efectivo y activos se liquiden a la vez. Los proyectos del BIS y del BCE son, sobre todo, ejercicios de ingeniería de sistemas: cómo conectar dinero tokenizado de distintos emisores sin crear nuevos silos.",
    },
    {
      lens: "Cypherpunk",
      text: "Para la cultura cypherpunk, la entrada de los bancos y de los bancos centrales es ambivalente. Por un lado, confirma que la tecnología funciona; por otro, reintroduce a los intermediarios que Bitcoin quería evitar, a veces con más control que antes. El debate sobre la privacidad del euro digital, los límites de tenencia o la programabilidad del dinero es el lugar donde esa tensión es más visible.",
    },
    {
      lens: "Banca y finanzas",
      text: "Para una entidad financiera, los activos digitales son a la vez una oportunidad de negocio (custodia, intermediación, emisión, nuevos productos) y una fuente de riesgos (de mercado, operativo, de blanqueo, de reputación). La pregunta estratégica no es si participar, sino en qué segmento, con qué socios tecnológicos y con qué apetito de riesgo. Este itinerario está pensado para dar las herramientas con las que se toma esa decisión.",
    },
  ],
  concepts: [
    {
      term: "SCO60",
      definition: "El capítulo del marco de Basilea que fija el tratamiento de capital de las exposiciones de los bancos a criptoactivos, aplicable desde el 1 de enero de 2026.",
    },
    {
      term: "Depósito tokenizado",
      definition: "Depósito bancario representado como token en un registro distribuido: es dinero de banco comercial, con su regulación y su garantía.",
    },
    {
      term: "CBDC",
      definition: "Moneda digital de banco central. Puede ser minorista (para el público, como el euro digital) o mayorista (para liquidar entre entidades financieras).",
    },
    {
      term: "Registro unificado",
      definition: "Propuesta del BIS de una plataforma programable en la que convivan dinero de banco central, depósitos tokenizados y activos tokenizados.",
    },
    {
      term: "Liquidación entrega contra pago (DvP)",
      definition: "Intercambio en el que el activo y el dinero cambian de manos a la vez, o no cambian, eliminando el riesgo de que una parte cumpla y la otra no.",
    },
  ],
  stages: [
    {
      title: "Custodia regulada y tratamiento prudencial",
      detail: "Cómo se calcula el capital de un banco por sus exposiciones a cripto y qué exige custodiarlas.",
      question: "¿Por qué a un banco le cuesta 12 veces más capital tener bitcoins que bonos del Estado?",
      content: [
        "El estándar del Comité de Basilea sobre exposiciones a criptoactivos, aplicable desde el 1 de enero de 2026, clasifica los activos en dos grupos. El Grupo 1 incluye los activos tradicionales tokenizados (Grupo 1a), que reciben el mismo tratamiento que el activo subyacente, y las stablecoins que cumplen requisitos estrictos de reservas y reembolso (Grupo 1b). El Grupo 2 recoge el resto, incluidos Bitcoin y Ether, con un tratamiento mucho más severo.",
        "Las exposiciones del Grupo 2b reciben una ponderación de riesgo del 1.250 %: en la práctica, el banco debe mantener capital por todo el valor de la exposición. Además, el total de exposiciones del Grupo 2 no debe superar el 2 % del capital de nivel 1 y, en general, debería quedarse por debajo del 1 %. El Comité acordó en noviembre de 2025 acelerar una revisión de partes concretas del estándar, cuyo resultado conviene comprobar en la web del BIS.",
        "La custodia es distinta de la exposición: si el banco guarda criptoactivos de sus clientes de forma segregada, no los tiene en su balance, pero asume riesgo operativo. Bajo MiCA, una entidad de crédito puede prestar servicios de criptoactivos notificándolo a su supervisor, sin pedir una autorización nueva, siempre que cumpla las obligaciones de custodia del artículo 75.",
      ],
      example: {
        title: "Capital por una exposición del Grupo 2b",
        steps: [
          "Un banco tiene 10 millones de euros en bitcoins en su balance.",
          "Ponderación del 1.250 %: activos ponderados por riesgo = 125 millones.",
          "Con un requisito de capital total del 8 %, el capital exigido es 125 × 0,08 = 10 millones: el 100 % de la exposición.",
          "La misma exposición en deuda soberana de la zona euro pondera al 0 % y no consume capital por riesgo de crédito.",
        ],
      },
      practice: [
        "Lee en la web del BIS el resumen del estándar de criptoactivos (SCO60) y localiza los criterios de clasificación del Grupo 1.",
        "En el registro de la ESMA, busca entidades de crédito que hayan notificado servicios de criptoactivos.",
        "Calcula el capital que exigiría una exposición de 5 millones a una stablecoin que no cumple los requisitos del Grupo 1b.",
      ],
      mistakes: [
        "«Los bancos tienen prohibido tener cripto.» Pueden, con un tratamiento de capital muy exigente y límites de exposición.",
        "«Custodiar es lo mismo que invertir.» La custodia segregada no entra en el balance; el riesgo es operativo.",
      ],
      subtopics: [
        s("La clasificación de Basilea, grupo a grupo", [
          "El Grupo 1a lo forman los activos tradicionales tokenizados: un bono, una acción o un depósito representados en una blockchain. Si el token da los mismos derechos que el activo original y el riesgo legal está resuelto, recibe el mismo tratamiento que ese activo. Es el grupo que favorece la tokenización de valores y depósitos.",
          "El Grupo 1b son las stablecoins con mecanismos de estabilización eficaces: reservas de alta calidad, derecho de reembolso a la par y supervisión del emisor. Tras las modificaciones de julio de 2024, los requisitos sobre la composición y la gestión de las reservas son más estrictos.",
          "El Grupo 2 incluye todo lo demás. El 2a admite cierto reconocimiento de coberturas si el activo cumple criterios de liquidez; el 2b, sin coberturas reconocidas, recibe la ponderación máxima. Bitcoin y Ether suelen quedar en el Grupo 2.",
        ]),
        s("La ponderación del 1.250 %", [
          "En la normativa de Basilea, una ponderación del 1.250 % equivale a exigir capital por el importe íntegro de la exposición, porque 1.250 % multiplicado por el 8 % de requisito mínimo da el 100 %. Es el tratamiento que se reserva para los activos de mayor riesgo.",
          "La consecuencia práctica es que a un banco apenas le compensa tener cripto del Grupo 2 en su balance por cuenta propia. Su negocio natural está en la custodia y en la intermediación por cuenta de clientes, que no consumen capital del mismo modo.",
        ]),
        s("El límite de exposición del Grupo 2", [
          "Además de la ponderación, el estándar fija un límite: el conjunto de las exposiciones del Grupo 2 no debe superar el 2 % del capital de nivel 1 del banco y, en general, debería quedar por debajo del 1 %. Superar el 1 % obliga a aplicar el tratamiento más severo a todas las exposiciones del grupo.",
          "El objetivo es que, aunque el valor de los criptoactivos cayera a cero, la solvencia del banco no se viera comprometida.",
        ]),
        s("La incorporación en la UE", [
          "En la Unión Europea, las normas de Basilea se aplican a través del Reglamento de requisitos de capital (CRR). La última reforma (CRR3) incorporó un tratamiento transitorio para los criptoactivos a la espera de una legislación específica que trasponga el estándar.",
          "Para un analista, la regla práctica es comprobar siempre qué versión está vigente en cada jurisdicción: Basilea es un estándar internacional, pero lo que obliga a un banco es la norma nacional o europea que lo incorpora.",
        ]),
        s("Custodia bancaria bajo MiCA", [
          "MiCA permite a las entidades de crédito prestar servicios de criptoactivos sin una autorización CASP adicional: basta con notificarlo a su autoridad competente con cierta antelación y aportar la información exigida. Siguen sujetas a las obligaciones de conducta y de custodia del Reglamento.",
          "En España, varias entidades empezaron en 2025 a ofrecer a sus clientes la compraventa y custodia de bitcoin y ether por esta vía. Es un indicador claro de que el marco europeo ha abierto la puerta a la banca tradicional.",
        ]),
      ],
    },
    {
      title: "Depósitos tokenizados, stablecoins y CBDC",
      detail: "Las tres formas de dinero digital que compiten por el futuro y cómo las evalúa el BIS.",
      question: "Si mañana todos pagáramos con tokens, ¿qué token debería ser el dinero?",
      content: [
        "Hay tres candidatos a ser el dinero de una economía tokenizada. Las stablecoins son emitidas por empresas privadas, normalmente no bancarias, y respaldadas por reservas. Los depósitos tokenizados son dinero de banco comercial de siempre, con su supervisión y su garantía de depósitos, representado en un registro distribuido. Y las CBDC son dinero de banco central en formato digital, mayorista para las entidades o minorista para el público.",
        "El BIS, en sus informes de 2023 y 2025, propone evaluar cualquier forma de dinero con tres pruebas. Unicidad: que un euro de un emisor valga siempre lo mismo que un euro de otro, sin descuentos. Elasticidad: que el sistema pueda proporcionar la liquidez que la economía necesita, como hacen hoy los bancos al conceder crédito. Integridad: que no se pueda usar con facilidad para blanqueo o financiación del terrorismo.",
        "Su conclusión es que las stablecoins, aunque útiles en la tokenización, fallan en las tres: cotizan con pequeñas primas o descuentos según el emisor, su oferta está limitada por las reservas y, al circular entre wallets anónimas, son difíciles de controlar. Propone en su lugar un registro unificado en el que convivan reservas de banco central, depósitos tokenizados y activos tokenizados. El sector privado discute esa conclusión y señala que las stablecoins ya funcionan a gran escala.",
      ],
      practice: [
        "Lee el capítulo III del informe económico anual del BIS de 2025 y resume en tres líneas cada una de las tres pruebas.",
        "En DefiLlama, consulta si las mayores stablecoins han cotizado alguna vez por debajo de su paridad y cuánto.",
        "Elabora una tabla comparando stablecoin, depósito tokenizado y CBDC minorista por emisor, garantía, remuneración y privacidad.",
      ],
      mistakes: [
        "«Una stablecoin es un depósito.» No tiene garantía de depósitos y su emisor no es, en general, un banco.",
        "«Una CBDC sustituirá a los bancos.» Los diseños actuales, como el euro digital, la conciben como complemento, con límites de tenencia.",
      ],
      subtopics: [
        s("Unicidad del dinero", [
          "Hoy, un euro en una cuenta del Banco Santander vale exactamente lo mismo que un euro en BBVA o un billete. Esa equivalencia no es natural: la garantiza que los depósitos se pueden convertir a la par en dinero de banco central, que existe un supervisor y que hay un fondo de garantía.",
          "Las stablecoins no tienen ese ancla: su precio depende de la confianza en las reservas de cada emisor. Por eso pueden cotizar a 0,998 o a 1,002 dólares según el mercado, y en momentos de tensión, como USDC en marzo de 2023, por debajo de 0,90. Para el BIS, un dinero que no vale lo mismo según quién lo emite no puede ser la base de un sistema de pagos.",
        ]),
        s("Elasticidad", [
          "Una economía necesita más dinero en unos momentos que en otros: al final de mes, en una crisis, cuando crecen las empresas. Los bancos aportan esa elasticidad creando depósitos al conceder préstamos, respaldados por el acceso a la liquidez del banco central.",
          "Una stablecoin totalmente respaldada solo puede crecer si alguien entrega antes los dólares equivalentes. Eso la hace segura, pero también rígida: no puede expandir el crédito. Es una de las razones por las que el BIS la ve como un complemento y no como el núcleo del sistema.",
        ]),
        s("Integridad", [
          "Los depósitos bancarios circulan entre clientes identificados por entidades obligadas a prevenir el blanqueo. Una stablecoin, una vez emitida, puede pasar entre wallets sin identificar a velocidad global.",
          "Los emisores pueden congelar direcciones vinculadas a actividades ilícitas, y lo hacen, pero solo a posteriori. La normativa europea (Travel Rule, AMLR) actúa sobre los proveedores que dan entrada y salida, no sobre cada transferencia entre particulares.",
        ]),
        s("Depósitos tokenizados en la práctica", [
          "Varios grandes bancos han lanzado redes de depósitos tokenizados para sus clientes corporativos: pagos entre filiales a cualquier hora, liquidación programada o pagos condicionados a un evento. Son sistemas cerrados a los clientes de cada banco, lo que limita su alcance.",
          "El reto es la interoperabilidad: que un depósito tokenizado de un banco pueda pagar a un cliente de otro con la misma facilidad que una transferencia, y liquidarse en dinero de banco central. Es exactamente lo que estudian Agorá y las iniciativas del BCE.",
        ]),
        s("El registro unificado del BIS", [
          "En su informe de 2023, el BIS propuso un «registro unificado»: una plataforma programable en la que el dinero de banco central, los depósitos tokenizados y los activos tokenizados convivan y puedan combinarse en una misma operación, por ejemplo, entregar un bono y pagarlo a la vez.",
          "No es una blockchain pública ni un sistema único mundial: es un concepto de arquitectura que cada jurisdicción podría implementar. Sus críticos señalan el riesgo de concentración de control y de pérdida de privacidad; sus defensores, la eficiencia de eliminar la conciliación entre sistemas.",
        ]),
      ],
    },
    {
      title: "El euro digital",
      detail: "Qué es, cómo funcionaría, qué ha decidido el BCE y en qué punto está la legislación.",
      question: "Si ya pagas con el móvil, ¿para qué haría falta un euro digital?",
      content: [
        "El euro digital sería dinero de banco central para el público en formato digital: el equivalente electrónico de los billetes. Hoy, todos los pagos digitales en euros usan dinero de bancos comerciales y, en buena parte, redes de tarjetas no europeas. El BCE defiende que un euro digital preservaría el papel del dinero público en la era digital, reforzaría la autonomía estratégica europea en pagos y ofrecería una opción gratuita y aceptada en toda la zona euro.",
        "El BCE estudió el proyecto entre 2021 y 2023 y desde noviembre de 2023 trabaja en una fase de preparación: reglas del sistema, selección de proveedores y pruebas. El diseño contempla pagos en línea y fuera de línea (con un nivel de privacidad similar al del efectivo en los pagos offline), límites de tenencia por persona para no drenar los depósitos bancarios, ausencia de remuneración y distribución a través de bancos y proveedores de pagos.",
        "Su emisión depende del Reglamento del euro digital, que la Comisión propuso en junio de 2023. El Consejo fijó su posición en diciembre de 2025 y el Parlamento Europeo aprobó su mandato de negociación en 2026, de modo que a octubre de 2026 el texto está en negociación entre las instituciones (trílogo). Las fechas de emisión que circulan en la prensa dependen de que la ley se apruebe; compruébalas en la web del BCE.",
      ],
      practice: [
        "Lee la sección de preguntas frecuentes del euro digital en la web del BCE y anota qué dice sobre privacidad y límites de tenencia.",
        "Localiza en EUR-Lex la propuesta de Reglamento del euro digital (COM(2023) 369) y su artículo sobre el curso legal.",
        "Busca la última nota de prensa del Consejo o del Parlamento sobre la negociación y anota en qué fase está.",
      ],
      mistakes: [
        "«El euro digital será una criptomoneda.» No: es dinero de banco central, con su valor garantizado y su emisión decidida por el BCE.",
        "«El euro digital sustituye al efectivo.» Se concibe como complemento; la misma negociación incluye normas para proteger el efectivo.",
      ],
      subtopics: [
        s("Por qué ahora: soberanía en pagos", [
          "En la zona euro, la mayoría de los pagos con tarjeta se procesan por redes internacionales y los pagos móviles dependen de grandes plataformas tecnológicas no europeas. El BCE y la Comisión presentan el euro digital como una infraestructura pública que reduciría esa dependencia.",
          "El argumento ha ganado peso con el auge de las stablecoins en dólares: si se generalizaran en Europa, una parte de los pagos se haría en una moneda emitida fuera de la UE y bajo regulación extranjera.",
        ]),
        s("Límites de tenencia", [
          "Para evitar que los ciudadanos trasladen masivamente sus depósitos al euro digital, sobre todo en una crisis, el diseño prevé un límite máximo por persona. El BCE ha manejado cifras orientativas de unos pocos miles de euros; el importe definitivo lo fijaría el propio BCE dentro del marco legal.",
          "Un mecanismo de «cascada» permitiría vincular la wallet del euro digital a una cuenta bancaria, de modo que los importes por encima del límite pasen automáticamente a la cuenta.",
        ]),
        s("Privacidad online y offline", [
          "En los pagos en línea, el BCE no vería la identidad de los usuarios: la verían los intermediarios, como ocurre hoy con los pagos bancarios, sujetos a la normativa antiblanqueo.",
          "En los pagos fuera de línea, entre dispositivos próximos y sin conexión, el diseño busca una privacidad comparable a la del efectivo. Es el punto más debatido y uno de los que más modificaciones ha recibido en la negociación.",
        ]),
        s("Programabilidad", [
          "El BCE ha descartado que el euro digital sea «dinero programable», es decir, dinero con restricciones sobre cómo o dónde se puede gastar. Sí admite pagos programables, como un pago automático cuando se cumple una condición acordada por el usuario.",
          "La distinción es importante para entender el debate: buena parte de la crítica pública confunde ambas ideas.",
        ]),
        s("Impacto en la banca", [
          "Los bancos temen perder depósitos, que son su financiación más barata, y asumir costes de distribución sin una remuneración clara. El diseño intenta mitigarlo con los límites de tenencia, la ausencia de intereses y un modelo de compensación a los intermediarios.",
          "Para las entidades, el euro digital es también una oportunidad de ofrecer servicios de pago en toda la zona euro con una infraestructura común.",
        ]),
      ],
    },
    {
      title: "Infraestructura de mercado: régimen piloto DLT y proyectos del BIS",
      detail: "Cómo se liquidan los activos tokenizados con dinero de banco central en Europa y en el mundo.",
      question: "Si un bono tokenizado se liquida en segundos, ¿con qué dinero se paga?",
      content: [
        "La tokenización de activos solo aporta todo su valor si el pago también está en la cadena. Si el bono se entrega en un registro distribuido pero el dinero viaja por los sistemas tradicionales, se pierde la liquidación simultánea y vuelve el riesgo de que una parte cumpla y la otra no. Por eso los bancos centrales estudian cómo llevar dinero de banco central a las plataformas DLT.",
        "En Europa, el Reglamento del régimen piloto DLT (2022/858) permite desde 2023 que infraestructuras autorizadas negocien y liquiden valores en DLT con algunas dispensas. Entre mayo y noviembre de 2024, el BCE realizó pruebas con decenas de entidades para liquidar operaciones DLT en dinero de banco central. En 2025 anunció dos líneas de trabajo: Pontes, una solución a corto plazo que conecta plataformas DLT del mercado con el sistema de liquidación del Eurosistema, y Appia, una visión a largo plazo de un ecosistema financiero integrado.",
        "A escala mundial, el Proyecto Agorá, lanzado por el BIS en 2024 con siete bancos centrales y decenas de entidades privadas, explora una plataforma común de depósitos tokenizados y dinero mayorista de banco central para pagos transfronterizos. Es la aplicación más ambiciosa de la idea del registro unificado.",
      ],
      practice: [
        "Lee la página del BCE sobre tokenización y DLT y resume en qué se diferencian Pontes y Appia.",
        "Lee la página del BIS sobre el Proyecto Agorá y anota qué bancos centrales participan.",
        "Explica en cinco líneas por qué la liquidación entrega contra pago necesita que el dinero esté en la misma plataforma que el activo.",
      ],
      mistakes: [
        "«El régimen piloto es para criptomonedas.» Es para valores tradicionales (acciones, bonos, fondos) en DLT.",
        "«Agorá es una CBDC global.» Es un proyecto de investigación sobre una plataforma común, no una moneda.",
      ],
      subtopics: [
        s("Liquidación en dinero de banco central", [
          "Las operaciones entre grandes entidades se liquidan en dinero de banco central porque no tiene riesgo de crédito: el banco central no puede quebrar en su propia moneda. Es el principio de los sistemas de pago de importancia sistémica.",
          "Llevar ese dinero a las plataformas DLT es el eslabón que falta para que la tokenización de valores funcione a gran escala sin introducir nuevos riesgos.",
        ]),
        s("Pontes y Appia", [
          "Pontes es la solución a corto plazo del Eurosistema: un puente entre las plataformas DLT de los operadores de mercado y TARGET, el sistema de liquidación del BCE, para que las operaciones tokenizadas en euros puedan liquidarse contra dinero de banco central.",
          "Appia es una iniciativa a más largo plazo para diseñar un ecosistema financiero europeo integrado basado en la tokenización. Ambas forman la respuesta del BCE a la pregunta de cómo debe participar el dinero público en los mercados tokenizados.",
        ]),
        s("El régimen piloto, en cifras", [
          "El régimen limita los instrumentos admitidos: acciones de empresas con capitalización inferior a 500 millones de euros, bonos con emisiones de menos de 1.000 millones y fondos UCITS de menos de 500 millones, con un tope total por infraestructura.",
          "Su adopción ha sido modesta, y la ESMA ha recomendado ampliarlo y flexibilizarlo. La Comisión estudia cómo integrar estas lecciones en la normativa general de mercados.",
        ]),
        s("Proyecto Agorá", [
          "Agorá reúne a los bancos centrales de Francia (en nombre del Eurosistema), Japón, Corea, México, Suiza, Reino Unido y la Reserva Federal de Nueva York, con más de 40 entidades financieras privadas convocadas por el Instituto de Finanzas Internacionales.",
          "Su objetivo es comprobar si una plataforma común con depósitos tokenizados y dinero mayorista de banco central puede abaratar y acelerar los pagos transfronterizos, que hoy pasan por cadenas de bancos corresponsales.",
        ]),
        s("Otras experiencias internacionales", [
          "Suiza, con su ley DLT de 2021 y la liquidación en franco digital mayorista del Proyecto Helvetia, y Singapur, con el Proyecto Guardian de tokenización de activos, son dos de las jurisdicciones más avanzadas.",
          "Comparar sus enfoques con el europeo ayuda a distinguir qué decisiones son técnicas y cuáles son políticas.",
        ]),
      ],
    },
    {
      title: "Productos: ETF, fondos tokenizados y tesorería corporativa",
      detail: "Los productos de activos digitales que ya se venden a clientes institucionales y minoristas.",
      question: "¿Cómo invierte un fondo de pensiones en bitcoin sin custodiar una sola clave?",
      content: [
        "En enero de 2024, la SEC estadounidense autorizó los primeros ETF de bitcoin al contado, y en julio de ese año empezaron a cotizar los de ether. Permiten a cualquier inversor comprar exposición a estos activos en su cuenta de valores habitual, con un custodio regulado que guarda las claves. En pocos meses acumularon decenas de miles de millones de dólares y se convirtieron en uno de los lanzamientos de fondos más exitosos de la historia.",
        "En Europa, la normativa de fondos UCITS no permite invertir directamente en criptoactivos, así que la exposición se ofrece sobre todo mediante ETP o ETN, productos cotizados respaldados físicamente por los activos. En paralelo crecen los fondos tokenizados, como los fondos monetarios de BlackRock o Franklin Templeton, que no dan exposición a cripto, sino que usan la blockchain como registro.",
        "Algunas empresas han ido más lejos y mantienen bitcoin en su tesorería. Strategy (antes MicroStrategy) es el caso más conocido, financiando sus compras con emisiones de acciones y deuda convertible. Desde 2025, las normas contables estadounidenses (FASB ASU 2023-08) permiten valorar estos activos a valor razonable, lo que ha facilitado su adopción. En las normas internacionales (NIIF), los criptoactivos suelen contabilizarse como activos intangibles, con un tratamiento menos favorable.",
      ],
      practice: [
        "Compara las comisiones de gestión y el custodio de tres ETF de bitcoin al contado en sus folletos.",
        "Busca un ETP de bitcoin cotizado en una bolsa europea y localiza quién custodia los bitcoins que lo respaldan.",
        "Analiza el balance de una empresa con bitcoin en tesorería: qué porcentaje de sus activos representa y cómo lo financia.",
      ],
      mistakes: [
        "«Un ETF de bitcoin es lo mismo que tener bitcoins.» Tienes participaciones de un fondo; no puedes retirar los bitcoins a tu wallet.",
        "«En Europa se venden los mismos ETF que en EE. UU.» La normativa UCITS lo impide; se usan ETP y ETN con otra estructura.",
      ],
      subtopics: [
        s("Cómo funciona un ETF al contado", [
          "El fondo compra los bitcoins y los deposita en un custodio regulado. Unos participantes autorizados crean o reembolsan participaciones a cambio de efectivo, lo que mantiene el precio del ETF cerca del valor de sus activos.",
          "El inversor asume el riesgo del activo y una comisión de gestión, pero evita la operativa de las claves. A cambio, depende de la cadena de intermediarios: gestora, custodio y mercado.",
        ]),
        s("ETP y ETN en Europa", [
          "Un ETP físico emite títulos respaldados por criptoactivos custodiados; un ETN es un título de deuda del emisor cuya rentabilidad sigue a un activo. La diferencia importa: en el segundo, el inversor asume el riesgo de crédito del emisor.",
          "Antes de comprar, conviene leer el folleto y comprobar si el producto está respaldado físicamente y quién custodia el colateral.",
        ]),
        s("Tesorería corporativa en bitcoin", [
          "Una empresa que mantiene bitcoin en su balance busca protegerse de la inflación o diferenciar su perfil para los inversores. Su riesgo es la volatilidad: una caída fuerte del precio puede afectar a sus resultados y a su capacidad de financiarse.",
          "El modelo de Strategy, que emite acciones y deuda para comprar bitcoin, ha sido imitado por otras empresas cotizadas. Los analistas lo evalúan comparando el valor de la empresa con el de los bitcoins que posee.",
        ]),
        s("Contabilidad: FASB frente a NIIF", [
          "En Estados Unidos, la norma ASU 2023-08 obliga desde 2025 a valorar ciertos criptoactivos a valor razonable, con los cambios en la cuenta de resultados. Antes, solo se reconocían las pérdidas por deterioro, lo que penalizaba a las empresas que los tenían.",
          "Las NIIF, aplicadas en Europa, no tienen una norma específica: los criptoactivos suelen tratarse como intangibles o, en algunos casos, como existencias. El IASB ha estudiado el tema sin aprobar todavía un cambio.",
        ]),
        s("La banca minorista y los criptoactivos", [
          "Con MiCA, los bancos europeos pueden ofrecer compraventa y custodia de criptoactivos a sus clientes. Su ventaja frente a los exchanges es la confianza y la integración con la cuenta; su desventaja, una oferta más limitada.",
          "Para el cliente, la decisión entre un banco, un exchange regulado o la autocustodia combina coste, comodidad y riesgo de contraparte.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Informe para el comité de riesgos de un banco que estudia lanzar un servicio de custodia de criptoactivos.",
      question: "¿Aprobarías, como comité de riesgos, que tu banco custodie bitcoins de sus clientes?",
      content: [
        "El proyecto final simula un encargo real: un banco español de tamaño medio estudia ofrecer custodia y compraventa de bitcoin y ether a sus clientes. Debes preparar el informe que su comité de riesgos usaría para decidir: oportunidad de negocio, marco regulatorio, modelo operativo (custodia propia o subcustodio), riesgos y controles, impacto en capital y recomendación.",
        "El informe debe estar documentado con fuentes oficiales (MiCA, CRR, estándar de Basilea, DORA, guías de la ESMA y la EBA) y presentar alternativas con sus costes y riesgos. Lo que se valora es el rigor y la claridad para un público que decide, no la extensión.",
      ],
      practice: [
        "Define el alcance del servicio y el perfil de cliente objetivo.",
        "Analiza el marco regulatorio y el procedimiento de notificación ante el supervisor.",
        "Compara custodia propia y subcustodia, y elabora la matriz de riesgos con sus controles.",
        "Redacta el informe y una página de resumen con la recomendación.",
      ],
      mistakes: [
        "«Recomendar sin cuantificar.» El comité necesita cifras: inversión, ingresos esperados, capital y pérdidas potenciales.",
        "«Ignorar el riesgo de reputación.» Para un banco, un incidente con cripto tiene un coste que va más allá del importe perdido.",
      ],
      project: {
        brief:
          "Prepara el informe para el comité de riesgos de un banco que estudia lanzar un servicio de custodia y compraventa de criptoactivos para sus clientes.",
        deliverable:
          "Informe (máximo 10 páginas) con resumen ejecutivo, marco regulatorio, modelo operativo, matriz de riesgos y controles, impacto en capital y recomendación.",
        rubric: [
          { criterion: "Marco regulatorio", excellent: "Identifica con precisión las obligaciones de MiCA, CRR/Basilea, DORA y antiblanqueo." },
          { criterion: "Modelo operativo", excellent: "Compara alternativas de custodia con costes, riesgos y proveedores." },
          { criterion: "Riesgos y controles", excellent: "Matriz completa con probabilidad, impacto y controles concretos." },
          { criterion: "Recomendación", excellent: "Decisión clara, cuantificada y con condiciones de seguimiento." },
        ],
      },
      subtopics: [
        s("Estructura de un informe para comité", [
          "Resumen ejecutivo con la recomendación en la primera página, contexto, análisis, riesgos, alternativas, impacto financiero y próximos pasos.",
          "Cada afirmación relevante debe llevar su fuente; cada cifra, su supuesto.",
        ]),
        s("La matriz de riesgos", [
          "Para cada riesgo (operativo, tecnológico, de blanqueo, legal, de reputación, de mercado) se estima probabilidad e impacto, se describen los controles y se calcula el riesgo residual.",
          "El comité decide si el riesgo residual encaja con el apetito de riesgo de la entidad.",
        ]),
        s("Custodia propia frente a subcustodia", [
          "La custodia propia exige invertir en tecnología, personal y procedimientos, pero da control total. La subcustodia con un proveedor especializado acelera el lanzamiento, a cambio de dependencia y de un riesgo de tercero que DORA obliga a gestionar.",
          "Muchas entidades empiezan con subcustodia y valoran internalizar cuando el volumen lo justifica.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [
    { url: "https://www.youtube.com/watch?v=K8cSyT7nYbs", source: "Banco de España", lang: "es" },
    { url: "https://www.youtube.com/watch?v=MHIZr9po4cI", source: "Finanzas para todos (CNMV y Banco de España)", lang: "es" },
    { url: "https://www.youtube.com/watch?v=b-ZcFOthPnM", source: "Bank for International Settlements", lang: "en" },
  ],
  bibliography: [
    {
      title: "Prudential treatment of cryptoasset exposures (SCO60)",
      author: "Basel Committee on Banking Supervision",
      year: 2022,
      publisher: "Bank for International Settlements",
      url: "https://www.bis.org/bcbs/publ/d545.htm",
      tier: "normativa",
      required: true,
      note: "El estándar de capital para las exposiciones de los bancos a criptoactivos.",
    },
    {
      title: "Annual Economic Report 2025, cap. III: The next-generation monetary and financial system",
      author: "Bank for International Settlements",
      year: 2025,
      publisher: "BIS",
      url: "https://www.bis.org/publ/arpdf/ar2025e3.htm",
      tier: "normativa",
      required: true,
      note: "Las pruebas de unicidad, elasticidad e integridad aplicadas a las stablecoins.",
    },
    {
      title: "Annual Economic Report 2023, cap. III: Blueprint for the future monetary system",
      author: "Bank for International Settlements",
      year: 2023,
      publisher: "BIS",
      url: "https://www.bis.org/publ/arpdf/ar2023e3.htm",
      tier: "normativa",
      note: "La propuesta del registro unificado.",
    },
    {
      title: "Digital euro",
      author: "Banco Central Europeo",
      year: 2026,
      publisher: "ecb.europa.eu",
      url: "https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html",
      tier: "normativa",
      required: true,
      note: "El diseño, la fase de preparación y las preguntas frecuentes del euro digital.",
    },
    {
      title: "Propuesta de Reglamento relativo al establecimiento del euro digital (COM(2023) 369)",
      author: "Comisión Europea",
      year: 2023,
      publisher: "EUR-Lex",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52023PC0369",
      tier: "normativa",
      note: "El texto legislativo en negociación.",
    },
    {
      title: "Tokenisation and DLT (Pontes y Appia)",
      author: "Banco Central Europeo",
      year: 2025,
      publisher: "ecb.europa.eu",
      url: "https://www.ecb.europa.eu/paym/integration/distributed/html/index.en.html",
      tier: "normativa",
      note: "La estrategia del Eurosistema para la liquidación de operaciones DLT.",
    },
    {
      title: "Reglamento (UE) 2022/858 (régimen piloto DLT)",
      author: "Parlamento Europeo y Consejo",
      year: 2022,
      publisher: "Diario Oficial de la Unión Europea",
      url: "https://eur-lex.europa.eu/eli/reg/2022/858/oj",
      tier: "normativa",
      note: "El marco para infraestructuras de mercado basadas en DLT.",
    },
    {
      title: "Project Agorá",
      author: "BIS Innovation Hub",
      year: 2024,
      publisher: "Bank for International Settlements",
      url: "https://www.bis.org/about/bisih/topics/fmis/agora.htm",
      tier: "normativa",
      note: "Plataforma común de depósitos tokenizados y dinero mayorista de banco central.",
    },
    {
      title: "15.S12 Blockchain and Money",
      author: "Gary Gensler · MIT OpenCourseWare",
      year: 2018,
      publisher: "Massachusetts Institute of Technology",
      url: "https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/",
      tier: "académica",
      note: "El curso universitario de referencia sobre blockchain y finanzas.",
    },
  ],
};
