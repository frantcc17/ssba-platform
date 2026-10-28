/** Subtemas desarrollados de Tokenization: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const tokenizationDeep: Record<string, Subtopic[]> = {
  "Activos del mundo real (RWA)": [
    s("Qué significa tokenizar", [
      "Tokenizar un activo es representar en una blockchain los derechos sobre él: la propiedad de un bono, una participación en un fondo, una fracción de un inmueble o una factura pendiente de cobro. El token se transfiere en la cadena y el derecho viaja con él.",
      "La tecnología cambia cómo se registra y transfiere el derecho, no el derecho en sí. Por eso toda tokenización necesita, además del token, un marco jurídico que reconozca ese registro y un emisor que responda del activo.",
    ]),
    s("Qué se gana", [
      "Las ventajas más citadas son la liquidación casi inmediata frente a los dos días habituales de los valores, la operativa a cualquier hora, el fraccionamiento para inversiones más pequeñas, la programabilidad (pagos de cupones o dividendos automáticos) y la posibilidad de usar el activo como colateral en otros protocolos.",
      "En la práctica, el ahorro no viene de la blockchain en sí, sino de rediseñar el proceso: eliminar conciliaciones entre intermediarios, pasos manuales y tiempos de espera.",
    ]),
    s("La cadena de valor de una tokenización", [
      "Una tokenización reúne varios actores: el emisor del activo, un agente que gestiona el registro de titulares, un custodio que guarda el activo subyacente, la plataforma tecnológica que emite el token, los distribuidores que lo venden y, a menudo, un proveedor de verificación de identidad de los inversores.",
      "Cada pieza es un punto de responsabilidad y de riesgo. Evaluar un producto tokenizado es entender quién hace cada cosa y qué pasa si alguno falla.",
    ]),
    s("Las clases de activos", [
      "Por valor en la cadena, lideran la deuda pública estadounidense y los fondos monetarios, seguidos del crédito privado, las materias primas (sobre todo oro) y los fondos de inversión. Los inmuebles y el arte, muy citados, son todavía una parte pequeña.",
      "Las cifras cambian deprisa: el panel de RWA.xyz es la fuente de referencia para consultar el valor actual de cada categoría. Conviene citarlo siempre con fecha.",
    ]),
    s("Crédito privado en la cadena", [
      "Protocolos como Maple, Centrifuge o Figure conectan a prestamistas en la cadena con préstamos a empresas fuera de ella: facturas, préstamos hipotecarios o financiación de comercio. Los inversores reciben tokens que representan su parte en esos préstamos.",
      "El riesgo es el de cualquier crédito: el impago. La blockchain aporta transparencia sobre los flujos, pero no elimina la necesidad de analizar a los prestatarios.",
    ]),
    s("Oro tokenizado", [
      "Tokens como PAXG o XAUT representan oro físico guardado en cámaras: cada token corresponde a una onza o a una fracción. Permiten comprar oro en fracciones pequeñas, a cualquier hora, y moverlo como cualquier token.",
      "Su valor depende de que el oro exista y esté bien custodiado: las auditorías de las cámaras y los oráculos de prueba de reservas son la garantía.",
    ]),
    s("Inmuebles tokenizados", [
      "La tokenización inmobiliaria suele hacerse a través de una sociedad propietaria del inmueble cuyas participaciones se emiten como tokens. Permite invertir pequeñas cantidades y repartir rentas de alquiler de forma automática.",
      "Sus obstáculos son jurídicos y prácticos: el registro de la propiedad sigue siendo el oficial, la liquidez secundaria suele ser escasa y la regulación de valores limita a quién se puede vender.",
    ]),
    s("Por qué ahora", [
      "La tokenización lleva años anunciándose. Lo que ha cambiado desde 2023 es la entrada de grandes gestoras y bancos, la madurez de las redes públicas y de las stablecoins para la pata de efectivo, y marcos legales como MiCA, el régimen piloto DLT o la ley DLT suiza.",
      "Los tipos de interés altos de 2023-2024 también ayudaron: hicieron atractivo para los inversores cripto mantener deuda pública tokenizada en lugar de stablecoins sin rendimiento.",
    ]),
  ],

  "Fondos monetarios y bonos tokenizados": [
    s("Qué es un fondo monetario tokenizado", [
      "Un fondo monetario invierte en deuda pública a corto plazo, repos y efectivo, y busca preservar el capital con un rendimiento cercano al tipo de interés oficial. En su versión tokenizada, las participaciones del fondo se registran como tokens en una blockchain.",
      "El fondo sigue teniendo gestora, custodio, auditor y regulación; lo que cambia es el registro de quién tiene cada participación y cómo se transfiere.",
    ]),
    s("Franklin Templeton y BENJI", [
      "En 2021, Franklin Templeton lanzó un fondo monetario registrado en EE. UU. que llevaba su registro oficial de participaciones en una blockchain pública, Stellar, y después en otras redes. Cada participación se representa con un token BENJI.",
      "Fue el primer fondo de su clase en hacerlo y demostró que un producto regulado podía usar una red pública como registro principal.",
    ]),
    s("BlackRock y BUIDL", [
      "En marzo de 2024, BlackRock lanzó BUIDL, un fondo que invierte en efectivo, letras del Tesoro y repos, emitido en Ethereum a través de Securitize y extendido después a otras cadenas. Solo pueden tenerlo inversores verificados.",
      "Reparte su rendimiento diariamente en forma de nuevos tokens y se ha usado como colateral en protocolos y exchanges. Se convirtió en uno de los mayores fondos tokenizados y en la referencia del segmento.",
    ]),
    s("Para qué los usan los inversores cripto", [
      "Para una tesorería cripto, un fondo monetario tokenizado es una forma de mantener liquidez con rendimiento sin salir de la cadena. Para un exchange o un protocolo, es un colateral de alta calidad que genera intereses.",
      "Stablecoins y protocolos como Sky han incorporado estos fondos a sus reservas o a su colateral.",
    ]),
    s("Bonos digitales: el BEI", [
      "En 2021, el Banco Europeo de Inversiones emitió un bono digital de 100 millones de euros en Ethereum, liquidado con una moneda digital de banco central experimental del Banco de Francia. Después repitió en otras plataformas, incluidas redes privadas.",
      "Su objetivo era probar la emisión, el registro y la liquidación de un bono de forma nativa digital, con grandes bancos como colocadores.",
    ]),
    s("Bonos digitales en España", [
      "En 2019, Banco Santander emitió un bono de 20 millones de dólares registrado de principio a fin en Ethereum, uno de los primeros de su tipo. Desde entonces, entidades españolas han participado en pilotos de bonos digitales y en las pruebas del BCE sobre liquidación en DLT.",
      "Con el régimen piloto DLT, las infraestructuras españolas pueden operar este tipo de emisiones con un marco legal específico.",
    ]),
    s("Liquidación entrega contra pago", [
      "En una liquidación entrega contra pago (DvP), el activo y el dinero cambian de manos a la vez, o no cambian. En una blockchain puede hacerse en una sola transacción atómica.",
      "Para eso hace falta que el dinero también esté en la cadena: stablecoins, depósitos tokenizados o dinero de banco central. Esa «pata de efectivo» es hoy el principal cuello de botella de la tokenización de valores.",
    ]),
    s("Colateral programable", [
      "Una participación de un fondo tokenizado puede depositarse como garantía en un exchange o en un protocolo de préstamo sin vender el activo. El acreedor puede verificar en la cadena que el colateral existe.",
      "Es una de las razones del interés de los operadores de derivados y de los mercados de repo por la tokenización: movilizar garantías en minutos en lugar de días.",
    ]),
  ],

  "NFTs más allá del arte": [
    s("Del boom especulativo a la utilidad", [
      "En 2021 y 2022, los NFTs se asociaron sobre todo a colecciones de arte digital y avatares que alcanzaron precios enormes y después cayeron con fuerza. La burbuja ocultó lo que un NFT es en realidad: un registro único, transferible y verificable de algo.",
      "Pasada la especulación, los usos con más futuro son aquellos en los que importa probar la autenticidad o la titularidad de algo único.",
    ]),
    s("Entradas y control de la reventa", [
      "Una entrada como NFT es fácil de verificar en la puerta y difícil de falsificar. El organizador puede programar reglas de reventa: un precio máximo, un porcentaje para el artista o restricciones de transferencia.",
      "Después del evento, la entrada puede servir de prueba de asistencia o dar acceso a ventajas futuras, convirtiéndose en una herramienta de fidelización.",
    ]),
    s("Fidelización y membresías", [
      "Marcas y comunidades usan NFTs como tarjetas de socio que dan acceso a descuentos, contenidos o eventos. A diferencia de un programa de puntos tradicional, el titular puede transferirlos o venderlos.",
      "El reto es la experiencia de usuario: la mayoría de los clientes no quiere gestionar una wallet, así que muchas empresas ocultan la tecnología tras una cuenta normal.",
    ]),
    s("Credenciales y títulos académicos", [
      "Un título, un certificado profesional o una acreditación pueden emitirse como credenciales verificables registradas en una blockchain. Cualquier empresa puede comprobar su autenticidad al instante sin preguntar a la institución emisora.",
      "Es el modelo con el que la UC3M emitió en 2018 sus primeros títulos certificados con Smart Degrees, y con el que SSBA registrará sus certificados. En este caso, los datos personales no se guardan en la cadena; solo la prueba de autenticidad.",
    ]),
    s("Propiedad intelectual y derechos", [
      "Tener un NFT no da por sí mismo derechos de autor sobre la imagen asociada. Lo que obtiene el titular depende de la licencia del emisor, que puede ir desde el uso personal hasta la explotación comercial.",
      "Para un jurista, la pregunta clave es qué contrato acompaña al token y si los términos son exigibles frente a quien lo adquiere en un mercado secundario.",
    ]),
    s("Dónde están los datos del NFT", [
      "Un NFT suele guardar en la cadena un enlace a sus metadatos y a su imagen. Si están en un servidor convencional, pueden cambiar o desaparecer, y el NFT apuntaría a nada.",
      "Para activos con valor duradero se usan almacenamientos direccionados por contenido, como IPFS o Arweave, o se guardan los datos en la propia cadena.",
    ]),
    s("NFTs en la regulación", [
      "MiCA excluye los criptoactivos únicos y no fungibles. Pero si se emiten en series grandes o se fraccionan, pueden considerarse fungibles y entrar en su ámbito.",
      "En materia fiscal, la compraventa de NFTs genera ganancias o pérdidas patrimoniales como cualquier otro activo.",
    ]),
  ],

  "Representación on-chain": [
    s("El vínculo entre token y derecho", [
      "Para que un token represente un activo, debe existir un vínculo jurídico entre ambos: un contrato, unos estatutos o una ley que diga que quien tiene el token tiene el derecho. Sin ese vínculo, el token es solo un registro informático.",
      "Las jurisdicciones lo resuelven de formas distintas: Suiza creó en 2021 los valores registrados en cadena; otras reconocen el registro como prueba de titularidad o lo vinculan a un registro oficial.",
    ]),
    s("Por qué un ERC-20 no basta para un valor", [
      "Un token ERC-20 estándar puede transferirse a cualquier dirección sin restricciones. Un valor regulado, en cambio, solo puede venderse a inversores elegibles y su emisor debe poder cumplir órdenes judiciales o recuperar tokens perdidos.",
      "Por eso la tokenización de valores usa estándares con permisos, que comprueban en cada transferencia si el receptor puede recibir el token.",
    ]),
    s("ERC-3643", [
      "ERC-3643 (antes T-REX) vincula cada wallet a una identidad verificada en la cadena y comprueba antes de cada transferencia que el receptor cumple las reglas del emisor: residencia, tipo de inversor o límites de tenencia.",
      "Permite también congelar tokens, forzar transferencias por orden judicial o recuperar tokens de un inversor que ha perdido su wallet. Es el estándar más usado para valores tokenizados.",
    ]),
    s("Identidad en la cadena", [
      "Las identidades de ERC-3643 se basan en afirmaciones (claims) firmadas por verificadores de confianza: este inversor ha pasado el KYC, es residente en la UE o es inversor profesional. La wallet no guarda los datos personales, solo las afirmaciones.",
      "Es una forma de combinar el cumplimiento normativo con la transferencia en la cadena sin publicar datos personales.",
    ]),
    s("Privacidad y protección de datos", [
      "Una blockchain pública muestra todas las transferencias. Para un inversor institucional, revelar sus posiciones es inaceptable, y el RGPD limita qué datos personales se pueden publicar.",
      "Las soluciones van desde redes permisionadas o capas de privacidad hasta pruebas de conocimiento cero que demuestran el cumplimiento de un requisito sin revelar los datos.",
    ]),
    s("El papel del custodio y del agente de registro", [
      "En un activo tokenizado alguien guarda el activo subyacente (el custodio) y alguien lleva el registro oficial de titulares (el agente de transferencias). En los fondos tokenizados de EE. UU., ese agente suele ser la propia plataforma de tokenización, autorizada por la SEC.",
      "Si la blockchain es el registro oficial o solo un reflejo de otro registro es una de las preguntas jurídicas más importantes de cualquier tokenización.",
    ]),
    s("Interoperabilidad entre cadenas", [
      "Muchos productos se emiten en varias cadenas a la vez para llegar a más inversores. Mover un token de una a otra exige puentes o protocolos de mensajería, con sus propios riesgos, y mantener sincronizado el registro de titulares.",
      "Es uno de los obstáculos técnicos que más citan los informes del sector y uno de los motivos del interés de los bancos por la mensajería entre cadenas.",
    ]),
  ],

  "Régimen piloto DLT de la UE": [
    s("Qué problema resuelve", [
      "Las normas europeas de mercados se escribieron para infraestructuras tradicionales. Exigen, por ejemplo, que los valores se registren en un depositario central y que los inversores minoristas accedan a través de intermediarios, requisitos difíciles de cumplir en una blockchain.",
      "El Reglamento (UE) 2022/858, aplicable desde el 23 de marzo de 2023, crea un régimen temporal que permite dispensar algunos de esos requisitos a infraestructuras basadas en tecnología de registro distribuido.",
    ]),
    s("Los tres tipos de infraestructura", [
      "El régimen define el sistema multilateral de negociación DLT (MTF DLT), para negociar; el sistema de liquidación DLT (SS DLT), para liquidar y registrar; y el sistema de negociación y liquidación DLT (TSS DLT), que combina ambas funciones.",
      "El TSS DLT es la gran novedad: en el mercado tradicional, negociación y liquidación están separadas por ley en entidades distintas.",
    ]),
    s("Los límites de tamaño", [
      "Para acotar el riesgo, solo admite instrumentos pequeños: acciones de empresas con capitalización inferior a 500 millones de euros, bonos con emisiones de menos de 1.000 millones y fondos UCITS de menos de 500 millones. Cada infraestructura tiene además un tope total de valor admitido.",
      "Por eso no es un régimen para grandes emisiones, sino un banco de pruebas.",
    ]),
    s("Las dispensas", [
      "Una infraestructura DLT puede, por ejemplo, admitir a inversores minoristas directamente, liquidar en la propia cadena en lugar de en un depositario central o usar tokens de dinero electrónico para la pata de efectivo.",
      "Cada dispensa se solicita y concede caso a caso, con medidas compensatorias que el supervisor considere necesarias.",
    ]),
    s("La adopción y la evaluación de la ESMA", [
      "La adopción ha sido más lenta de lo previsto: pocas infraestructuras autorizadas y volúmenes reducidos. Los participantes señalan los límites de tamaño y la falta de dinero de banco central en la cadena como principales obstáculos.",
      "La ESMA, en su informe de evaluación, ha planteado ampliar los límites y flexibilizar el régimen. La Comisión estudia cómo integrar las lecciones en la normativa general.",
    ]),
    s("El efectivo en la cadena", [
      "Para liquidar en la cadena hace falta efectivo en la cadena. El régimen permite usar dinero de banco comercial o tokens de dinero electrónico, pero el ideal para operaciones mayoristas es el dinero de banco central.",
      "El BCE realizó pruebas en 2024 y anunció en 2025 Pontes, una solución para liquidar operaciones de plataformas DLT contra dinero de banco central, como se estudia en el itinerario Institutional Finance.",
    ]),
    s("Comparación con otras jurisdicciones", [
      "Suiza aprobó en 2021 una ley DLT que creó la figura del valor registrado en cadena y un tipo de infraestructura de negociación DLT. Reino Unido lanzó su propio sandbox de mercados digitales.",
      "Comparar enfoques ayuda a distinguir qué decisiones son técnicas y cuáles son políticas: la UE eligió un banco de pruebas acotado antes de cambiar las reglas generales.",
    ]),
  ],

  "Casos de uso reales": [
    s("Cómo distinguir un caso real de un piloto", [
      "Muchos anuncios de tokenización son pilotos: una emisión única, con pocos participantes, para probar la tecnología. Un caso real tiene emisiones recurrentes, inversores que no son los promotores, un mercado secundario y un volumen que crece con el tiempo.",
      "Al evaluar un caso conviene preguntar cuánto valor hay, cuántos inversores, si hay operaciones después de la emisión y qué problema concreto resolvió.",
    ]),
    s("Deuda pública y fondos monetarios", [
      "Es el segmento más grande y el más maduro: fondos de BlackRock, Franklin Templeton, WisdomTree y otras gestoras, distribuidos a inversores cualificados y usados como colateral en el ecosistema cripto.",
      "Su éxito se explica por un activo sencillo, muy líquido y fácil de valorar, y por una demanda clara: los inversores cripto querían rendimiento sin salir de la cadena.",
    ]),
    s("Crédito privado", [
      "Es el otro gran segmento por valor. Plataformas como Figure han registrado en blockchain grandes volúmenes de préstamos, sobre todo hipotecarios, y protocolos como Maple o Centrifuge financian a empresas con capital de la cadena.",
      "Su atractivo es el rendimiento, más alto que el de la deuda pública, y su riesgo es el de impago de los prestatarios.",
    ]),
    s("Bonos de bancos y organismos públicos", [
      "El BEI, el Banco Mundial, Hong Kong, varios bancos europeos y gobiernos han emitido bonos digitales en redes públicas y privadas. Siguen siendo emisiones puntuales, pero cada vez de mayor tamaño.",
      "Su valor está en preparar la infraestructura: emisores, colocadores, custodios y supervisores aprenden a operar con ellos.",
    ]),
    s("Stablecoins como caso de tokenización", [
      "Las stablecoins son, en cierto modo, la tokenización más exitosa: dólares y euros representados en la cadena, con decenas de miles de millones en circulación y un uso diario masivo.",
      "Su crecimiento ha demostrado que hay demanda de activos tradicionales en la cadena cuando el producto es simple y útil.",
    ]),
    s("Casos en España", [
      "En España ha habido emisiones de bonos digitales de bancos, pruebas de entidades financieras en los ensayos del BCE, plataformas de tokenización inmobiliaria y la certificación de títulos académicos en blockchain, como la de la UC3M con Smart Degrees en 2018.",
      "Con MiCA y el régimen piloto DLT, el marco legal permite ya pasar de los pilotos a la operativa, y la CNMV ha publicado criterios para los proyectos que lo solicitan.",
    ]),
    s("Métricas para valorar un proyecto", [
      "Para valorar un proyecto de tokenización conviene mirar el valor emitido y en circulación, el número de titulares, el volumen secundario, el coste de emisión frente a la vía tradicional, el tiempo de liquidación y la calidad del marco jurídico.",
      "La métrica que más importa es si el producto resuelve un problema por el que alguien está dispuesto a pagar.",
    ]),
  ],
};
