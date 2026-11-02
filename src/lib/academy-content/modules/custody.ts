import { s } from "../../academy-subtopics/helpers";
import type { NewModule } from "./types";

export const custody: NewModule = {
  slug: "custody",
  title: "Wallets y custodia",
  summary: "Cómo se guardan las claves, de una wallet personal a la cámara acorazada de un custodio, y cómo se pierden.",
  duration: "3 h",
  sources:
    "A partir de los estándares BIP-32, BIP-39 y BIP-174, el artículo 75 de MiCA, el estándar prudencial de Basilea para criptoactivos, el aviso del FBI sobre el hackeo de Bybit (2025) y «Mastering Bitcoin» (3ª ed.).",
  overview: [
    "En cripto, quien controla la clave controla el dinero. Eso convierte la custodia en la decisión más importante de cualquier usuario o empresa: dónde se generan las claves, dónde se guardan, quién puede usarlas y qué pasa si se pierden. No hay un banco que deshaga un error.",
    "Este módulo recorre el espectro completo. Empieza por los tipos de wallet y por la frase semilla que permite recuperarlo todo; sigue con la multifirma y la custodia institucional que exige MiCA; y termina con lo que más dinero hace perder hoy: no los fallos criptográficos, sino el engaño a las personas que firman.",
    "La idea que atraviesa todo el módulo es que la seguridad es un procedimiento, no un producto. La mejor hardware wallet no protege a quien firma sin leer, y la mejor multifirma no protege a una empresa que no ha ensayado qué hacer si falta uno de sus firmantes.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "La custodia es un intercambio entre dos riesgos: el de perder tú las claves y el de que las pierda, o se las lleve, un tercero. La autocustodia elimina el riesgo de contraparte, el que hizo perder sus fondos a los clientes de FTX o Mt. Gox, pero traslada al usuario el riesgo operativo. Para la mayoría de personas, la solución eficiente combina ambas: pequeñas cantidades en una wallet cómoda y el ahorro en una configuración más robusta, igual que nadie lleva sus ahorros en la cartera.",
    },
    {
      lens: "Legal",
      text: "MiCA regula la custodia como un servicio específico. El artículo 75 exige a los proveedores una política de custodia, la segregación de los criptoactivos de los clientes respecto del patrimonio propio, un registro de las posiciones de cada cliente y su devolución en caso de insolvencia. También los hace responsables de las pérdidas causadas por incidentes que les sean imputables. En el plano personal, los criptoactivos forman parte de la herencia, y si los herederos no pueden acceder a las claves, el derecho existe pero el dinero no se recupera.",
    },
    {
      lens: "Ingeniería",
      text: "Los ingenieros de seguridad piensan en términos de superficie de ataque y de puntos únicos de fallo. Una hardware wallet reduce la superficie porque la clave nunca sale del dispositivo; una multifirma elimina el punto único de fallo porque ninguna clave basta por sí sola. Pero ambas dependen de la última milla: la pantalla en la que el usuario comprueba qué firma. El hackeo de Bybit en 2025 atacó exactamente esa milla.",
    },
    {
      lens: "Cypherpunk",
      text: "«Not your keys, not your coins» es el lema más repetido del sector, y resume una idea cypherpunk: el control efectivo de un bien es lo que da libertad, no un derecho de cobro frente a una empresa. Nick Szabo escribió en 2001 que «los terceros de confianza son agujeros de seguridad». La autocustodia es la forma práctica de esa idea, con la contrapartida de una responsabilidad que muchas personas no quieren asumir.",
    },
    {
      lens: "Banca y finanzas",
      text: "Para un banco, custodiar criptoactivos es muy distinto de custodiar valores. No hay un depositario central en el que figure la propiedad: la clave es el activo. Por eso el estándar del Comité de Basilea para exposiciones a criptoactivos, de 2022, trata con especial cautela los activos en blockchains sin permisos, y los custodios institucionales combinan almacenamiento en frío, firmas umbral, seguros y auditorías de controles. La entrada de grandes bancos en la custodia es uno de los indicadores más claros de la madurez del sector.",
    },
  ],
  concepts: [
    {
      term: "Wallet caliente / fría",
      definition:
        "Caliente: las claves están en un dispositivo conectado a internet. Fría: la clave nunca toca un dispositivo conectado. Una hardware wallet suele usarse como fría, pero no son sinónimos.",
    },
    {
      term: "Frase semilla (BIP-39)",
      definition:
        "Lista de 12 o 24 palabras de un diccionario de 2.048 que codifica la semilla de la que se derivan todas las claves de una wallet.",
    },
    {
      term: "Wallet HD (BIP-32)",
      definition:
        "Wallet determinista jerárquica: deriva infinitas claves de una sola semilla siguiendo rutas estándar, de modo que basta con la semilla para recuperarlas todas.",
    },
    {
      term: "PSBT (BIP-174)",
      definition:
        "Formato de transacción de Bitcoin parcialmente firmada, que permite que varios dispositivos o personas añadan su firma por turnos sin compartir sus claves.",
    },
    {
      term: "Firma a ciegas",
      definition:
        "Firmar una transacción cuyo contenido real no se puede leer o comprobar en el dispositivo de firma. Es la puerta de entrada de muchos robos.",
    },
  ],
  quote: {
    text: "Trusted third parties are security holes.",
    author: "Nick Szabo",
    source: "Trusted Third Parties are Security Holes (2001)",
  },
  lessons: [
    {
      title: "Tipos de wallet",
      summary: "Caliente o fría, custodiada o no: qué decide cada opción y para qué sirve cada una.",
      question: "¿Dónde guardarías 50 € en cripto? ¿Y 50.000 €?",
      content: [
        "Una wallet es un programa o dispositivo que guarda claves y firma transacciones. Se clasifican por dos ejes. Primero, quién tiene las claves: en una wallet no custodiada las tienes tú; en una custodiada, como la cuenta de un exchange, las tiene la empresa y tú tienes un derecho frente a ella. Segundo, dónde están las claves: en una wallet caliente, en un dispositivo conectado (móvil, navegador); en una fría, en un entorno que nunca se conecta a internet.",
        "Las hardware wallets son dispositivos diseñados para firmar sin que la clave salga de un chip seguro. El ordenador o el móvil prepara la transacción, el dispositivo la muestra en su propia pantalla y, si el usuario confirma, devuelve solo la firma. Esa pantalla es su principal defensa: si un malware cambia la dirección de destino en el ordenador, el usuario debería verlo en el dispositivo.",
        "No hay una wallet mejor para todo. Para pagos frecuentes y pequeños, una wallet caliente en el móvil es razonable. Para ahorros, una hardware wallet con la semilla bien guardada. Para cantidades grandes o para una organización, una multifirma con claves en distintos dispositivos y lugares. La decisión depende del importe, de la frecuencia de uso y de quién tiene que poder acceder si tú no puedes.",
      ],
      practice: [
        "Haz una tabla con tus criptoactivos (reales o hipotéticos) y anota para cada uno el tipo de wallet, quién tiene las claves y dónde está la copia de seguridad.",
        "Marca qué pasaría con cada uno si mañana perdieras el móvil.",
        "Decide si cambiarías algo y por qué.",
      ],
      mistakes: [
        "«Hardware wallet y wallet fría son lo mismo.» Una hardware wallet conectada a diario a un ordenador infectado no es tan fría como su nombre sugiere.",
        "«Los exchanges son tan seguros como un banco.» Desde MiCA deben segregar los fondos de sus clientes, pero siguen siendo un riesgo de contraparte.",
      ],
      subtopics: [
        s("Wallets de navegador", [
          "Las extensiones como MetaMask o Rabby son la puerta de entrada a DeFi. Su comodidad tiene un coste: comparten entorno con todas las webs que visitas.",
          "Muchas permiten conectar una hardware wallet para que la firma final la haga el dispositivo.",
        ]),
        s("Wallets de solo lectura", [
          "Una wallet de solo lectura importa la clave pública extendida (xpub) para ver saldos y generar direcciones de recepción, sin poder gastar.",
          "Es útil para vigilar los ahorros sin exponer la clave que los mueve.",
        ]),
        s("Air-gap", [
          "Algunas wallets firman sin ninguna conexión, ni siquiera por cable: intercambian la transacción mediante códigos QR o tarjetas microSD.",
          "Reducen aún más la superficie de ataque, a costa de comodidad.",
        ]),
      ],
    },
    {
      title: "Semillas BIP-39 y derivación BIP-32",
      summary: "Cómo 24 palabras guardan infinitas claves, y cómo guardarlas a ellas.",
      question: "¿Cómo puede una lista de palabras restaurar cien direcciones distintas en otra marca de wallet?",
      content: [
        "BIP-39 convierte un número aleatorio de 128 o 256 bits en 12 o 24 palabras de un diccionario de 2.048, con una suma de control al final que detecta errores de transcripción. Esas palabras, procesadas con una función de derivación, producen la semilla de la wallet. Es un formato pensado para humanos: es más fácil copiar sin errores 24 palabras que 64 caracteres hexadecimales.",
        "BIP-32 define cómo derivar de esa semilla un árbol de claves. Cada clave se identifica por una ruta, como m/84'/0'/0'/0/5, que indica el propósito (84 = direcciones SegWit nativas), la moneda, la cuenta, si es de recepción o de cambio y el índice. Como la derivación es determinista, cualquier wallet compatible que conozca la semilla y la ruta regenera exactamente las mismas claves.",
        "Opcionalmente, se puede añadir una frase de paso (la «palabra 25»). Cambia por completo las claves derivadas: con la misma semilla y otra frase de paso, se obtiene otra wallet distinta. Protege frente a quien encuentre la semilla, pero si se olvida la frase de paso, los fondos son irrecuperables.",
      ],
      example: {
        title: "Por qué 24 palabras son 256 bits",
        steps: [
          "Cada palabra es una de 2.048 = 2^11 opciones, así que codifica 11 bits.",
          "24 palabras × 11 bits = 264 bits.",
          "De ellos, 256 son la entropía aleatoria y 8 son la suma de control (256 / 32).",
          "Por eso no vale cualquier combinación de 24 palabras: la última depende de las anteriores.",
        ],
      },
      practice: [
        "Abre la lista de palabras en inglés de BIP-39 en el repositorio de BIPs y comprueba que basta con las cuatro primeras letras para identificar cada palabra.",
        "En una wallet de pruebas (signet), genera una semilla, anota la ruta de derivación que usa y restaura la wallet en otro programa compatible.",
        "Prueba a restaurarla con una frase de paso: comprueba que aparece una wallet vacía distinta.",
      ],
      mistakes: [
        "«Puedo inventar mis 24 palabras.» El cerebro humano es un mal generador aleatorio, y la suma de control obliga a que la última palabra sea concreta.",
        "«Una foto de la semilla en la galería del móvil es una copia de seguridad.» Es una copia para cualquier malware o cuenta en la nube comprometida.",
        "«Si restauro y no veo mis fondos, se han perdido.» A menudo es una ruta de derivación distinta: hay que elegir la misma que usaba la wallet original.",
      ],
      subtopics: [
        s("Copias en metal", [
          "El papel se quema y se moja. Para cantidades relevantes se usan placas de acero en las que se graban o encajan las palabras.",
          "La copia debe estar en un lugar distinto del dispositivo y protegida frente a robos, no solo frente al fuego.",
        ]),
        s("Claves públicas extendidas (xpub)", [
          "Una xpub permite derivar todas las direcciones públicas de una cuenta sin poder firmar. Se comparte con wallets de solo lectura o con programas de contabilidad.",
          "Compartirla revela todo tu historial de esa cuenta, así que también es un dato sensible.",
        ]),
        s("SLIP-39 y semillas fragmentadas", [
          "SLIP-39 aplica el reparto de secretos de Shamir a las semillas: se generan, por ejemplo, cinco fragmentos de palabras y bastan tres para recuperar la wallet.",
          "Evita que una sola copia robada baste, a cambio de gestionar más fragmentos.",
        ]),
      ],
    },
    {
      title: "Multisig y MPC",
      summary: "Configurar una custodia sin punto único de fallo, para personas y organizaciones.",
      question: "¿Cómo protege una familia o una empresa unos fondos para que ni un robo ni una pérdida basten para perderlos?",
      content: [
        "Una multifirma 2 de 3 es la configuración robusta más habitual para particulares: tres claves en tres dispositivos de marcas distintas, guardados en tres lugares, y bastan dos para mover los fondos. Se tolera perder una clave y que roben otra. Para coordinar las firmas se usan programas como Sparrow o Specter en Bitcoin y Safe en Ethereum, y en Bitcoin la transacción viaja entre firmantes en formato PSBT.",
        "En una multifirma de Bitcoin, además de las semillas hay que guardar la descripción de la wallet (el «descriptor»): qué claves públicas participan y con qué umbral. Sin ella, tener dos semillas no basta para reconstruir la wallet. Es el error más común de quien monta su primera multifirma.",
        "Las organizaciones grandes suelen preferir MPC: los fragmentos de una clave se reparten entre servidores, dispositivos y personas, y firman juntos sin reconstruirla. Su ventaja es que funciona en cualquier red y permite políticas complejas (límites, horarios, aprobaciones por importe). Su inconveniente es que depende del software del proveedor y es menos transparente que una multifirma visible en la cadena.",
      ],
      practice: [
        "En Sparrow Wallet (modo signet), crea una multifirma 2 de 3 con tres wallets de software de prueba.",
        "Exporta el descriptor y guárdalo.",
        "Recibe fondos de prueba y gástalos firmando con dos de las tres claves mediante PSBT.",
      ],
      mistakes: [
        "«Con dos semillas de una 2 de 3 recupero los fondos.» Sin el descriptor o las tres claves públicas no puedes reconstruir la dirección.",
        "«Tres dispositivos iguales en el mismo cajón son una multifirma segura.» Comparten fallos de fabricante y de ubicación.",
      ],
      subtopics: [
        s("Diversidad de fabricantes", [
          "Usar dispositivos de distintos fabricantes evita que un fallo de firmware o de cadena de suministro afecte a todas las claves a la vez.",
          "Es el mismo principio que la diversidad de clientes en Ethereum.",
        ]),
        s("Políticas de firma en una organización", [
          "Una tesorería define quién firma qué: por ejemplo, pagos de menos de 10.000 € con dos firmas y de más con tres, incluida la del director financiero.",
          "La política tiene que estar escrita, ensayada y revisada cuando alguien entra o sale de la organización.",
        ]),
        s("Timelocks como red de seguridad", [
          "Una wallet puede combinar una multifirma con una condición temporal: si en un año no se mueven los fondos, basta una clave de recuperación.",
          "Herramientas basadas en miniscript permiten escribir estas políticas de forma segura.",
        ]),
      ],
    },
    {
      title: "Custodia institucional",
      summary: "Qué exige MiCA a quien custodia criptoactivos ajenos y cómo lo hacen los grandes custodios.",
      question: "Si un exchange quiebra, ¿son tuyos los bitcoins que tenías en tu cuenta?",
      content: [
        "Bajo MiCA, la custodia y administración de criptoactivos por cuenta de clientes es un servicio que exige autorización como CASP. El artículo 75 obliga a tener una política de custodia, a segregar los activos de los clientes de los propios, a llevar un registro de las posiciones de cada cliente, a informarles al menos trimestralmente y a devolverles los activos. Los activos segregados no forman parte de la masa de la quiebra del custodio.",
        "Los custodios institucionales combinan varias capas: la mayor parte de los fondos en frío, con claves en instalaciones físicas protegidas; firmas umbral o multifirma con aprobaciones de varias personas; una parte caliente pequeña para atender retiradas; seguros que cubren parte de las pérdidas; y auditorías independientes de sus controles. Las pruebas de reservas son un complemento público, no un sustituto de esa auditoría.",
        "Para los bancos, el marco prudencial es el estándar del Comité de Basilea sobre exposiciones a criptoactivos, que la UE incorpora en su normativa de capital. Custodiar no supone, en general, exposición de balance, pero sí riesgo operativo: si el banco pierde las claves, responde ante el cliente.",
      ],
      practice: [
        "En el registro provisional de MiCA de la ESMA, filtra por el servicio de custodia y anota tres entidades autorizadas en España o en otro país de la UE.",
        "Lee en EUR-Lex el artículo 75 del Reglamento (UE) 2023/1114 y subraya las obligaciones concretas.",
        "Busca la política de custodia publicada por un exchange europeo y comprueba qué porcentaje dice guardar en frío.",
      ],
      mistakes: [
        "«Si el exchange quiebra, mis cripto entran en el concurso.» Con MiCA deben estar segregadas, aunque recuperarlas puede tardar.",
        "«Una prueba de reservas es una auditoría.» Muestra activos en un momento; no revisa pasivos ni controles.",
      ],
      subtopics: [
        s("Omnibus frente a cuentas segregadas", [
          "Un custodio puede guardar los activos de todos sus clientes en direcciones comunes (omnibus) o en direcciones separadas por cliente.",
          "MiCA permite ambas siempre que el registro identifique con exactitud qué corresponde a cada uno.",
        ]),
        s("El deber de devolución", [
          "El custodio debe devolver los criptoactivos o los medios de acceso a ellos. Responde de las pérdidas causadas por incidentes que le sean imputables, con un límite ligado al valor de mercado del activo perdido.",
          "No responde de los fallos propios del protocolo que estén fuera de su control.",
        ]),
        s("Subcustodia", [
          "Muchos CASP delegan la custodia en un custodio especializado. La responsabilidad frente al cliente sigue siendo del CASP.",
          "Por eso la elección y la supervisión del subcustodio es parte de la política de custodia.",
        ]),
      ],
    },
    {
      title: "Phishing y firma a ciegas",
      summary: "El vector de ataque que más dinero mueve hoy: engañar a quien firma.",
      question: "Si tu hardware wallet te pide confirmar «0x4f3a…», ¿sabes qué estás firmando?",
      content: [
        "La mayor parte de los robos actuales no rompen ninguna clave: consiguen que su dueño firme. El phishing clásico lleva a una web falsa que pide la semilla. El phishing de firma es más sutil: una web aparentemente legítima pide aprobar un gasto ilimitado de un token, firmar un permit que autoriza movimientos sin transacción o, desde Pectra, delegar la cuenta en un contrato malicioso.",
        "La firma a ciegas ocurre cuando el dispositivo no puede mostrar qué hace la transacción en términos comprensibles: solo enseña datos codificados. El usuario confirma lo que la pantalla del ordenador dice que va a firmar, y si esa pantalla está manipulada, firma lo que el atacante quiere. Es exactamente lo que ocurrió en el robo a Bybit de febrero de 2025.",
        "Las defensas son de procedimiento y de herramientas: verificar en el propio dispositivo la dirección y el importe; usar wallets que decodifiquen y simulen las transacciones antes de firmar; desconfiar de cualquier prisa; revisar y revocar periódicamente las aprobaciones de tokens; y, en organizaciones, que al menos un firmante compruebe la transacción con una herramienta independiente de la interfaz habitual.",
      ],
      practice: [
        "Entra en revoke.cash con la dirección de una wallet que uses (solo lectura) y revisa sus aprobaciones de tokens.",
        "Identifica alguna aprobación ilimitada a un contrato que ya no uses.",
        "Con una wallet que simule transacciones (por ejemplo, Rabby), prepara una operación de prueba y lee el resultado simulado antes de firmar.",
      ],
      mistakes: [
        "«Firmar un mensaje no es peligroso porque no es una transacción.» Una firma EIP-712 de tipo permit puede autorizar el gasto de tus tokens.",
        "«Si la web es la oficial, es segura.» El caso Bybit demostró que la interfaz oficial puede estar comprometida.",
        "«El soporte técnico me pidió la semilla para ayudarme.» Ningún servicio legítimo la pide nunca.",
      ],
      subtopics: [
        s("Ingeniería social dirigida", [
          "Los grupos más sofisticados, como los atribuidos a Corea del Norte, estudian durante meses a los empleados de una empresa: ofertas de trabajo falsas, documentos con malware, perfiles profesionales inventados.",
          "La defensa empieza por la formación del personal, no por la tecnología.",
        ]),
        s("Envenenamiento de direcciones", [
          "El atacante envía una transacción de valor cero desde una dirección que empieza y termina igual que una de tus contactos habituales, para que la copies de tu historial.",
          "La regla: no copies direcciones del historial; usa una libreta verificada.",
        ]),
        s("Firma legible (clear signing)", [
          "Los fabricantes trabajan en que el dispositivo muestre en lenguaje claro qué hace una transacción: «enviar 1.000 USDC a esta dirección» o «cambiar el propietario de la wallet».",
          "Mientras no esté generalizado, conviene firmar a ciegas solo con contratos conocidos y verificados.",
        ]),
      ],
    },
    {
      title: "Recuperación y herencia",
      summary: "Que tus fondos sobrevivan a un accidente, y que tus herederos puedan recibirlos.",
      question: "Si mañana te pasara algo, ¿podría tu familia acceder a tus criptoactivos?",
      content: [
        "La autocustodia tiene un riesgo que los bancos resolvieron hace siglos: la continuidad. Si el titular fallece o queda incapacitado y nadie más sabe dónde están las claves, los fondos se pierden para siempre. Se estima que una parte significativa de los bitcoins en circulación es irrecuperable, en buena medida por claves perdidas.",
        "Un plan de recuperación responde a tres preguntas: qué hay (un inventario de wallets y servicios, sin las claves), cómo se accede (dónde está cada copia de seguridad y qué hace falta para usarla) y quién debe poder hacerlo (personas de confianza y en qué circunstancias). Debe ser comprensible para alguien que no sepa nada de cripto y no debe permitir a nadie, por sí solo, llevarse los fondos antes de tiempo.",
        "Las herramientas técnicas ayudan: multifirmas en las que un familiar o un custodio tiene una de las claves, o wallets con un camino de recuperación que solo se activa tras un periodo de inactividad. En España, los criptoactivos forman parte del caudal hereditario y tributan en el Impuesto sobre Sucesiones; los herederos tendrán que acreditar su existencia y valor, así que el inventario sirve también para eso.",
      ],
      practice: [
        "Redacta un documento de inventario de tus wallets sin incluir ninguna semilla ni clave.",
        "Añade, para cada una, dónde está la copia de seguridad y qué conocimientos haría falta para usarla.",
        "Pide a una persona de confianza que lo lea y te diga qué no entiende: eso es lo que tienes que mejorar.",
      ],
      mistakes: [
        "«Pongo la semilla en el testamento.» El testamento lo leen varias personas y puede no ser privado: indica dónde está la copia, no la copia.",
        "«Mi familia ya sabrá qué hacer.» Sin instrucciones, es muy probable que no sepan ni que existen los fondos.",
      ],
      subtopics: [
        s("Prueba de recuperación", [
          "Una copia de seguridad que nunca se ha probado no es una copia de seguridad. Restaura periódicamente tus wallets en un dispositivo limpio con una cantidad pequeña.",
          "Así compruebas que la semilla, la frase de paso y la ruta de derivación son correctas.",
        ]),
        s("Custodia colaborativa", [
          "Algunos servicios guardan una de las tres claves de tu multifirma y te ayudan a recuperar en caso de pérdida, sin poder mover los fondos solos.",
          "Es un punto intermedio entre la autocustodia total y un exchange.",
        ]),
        s("Aspectos fiscales de la herencia", [
          "Los criptoactivos heredados se valoran a la fecha del fallecimiento y entran en la base del Impuesto sobre Sucesiones, con las reducciones de cada comunidad autónoma.",
          "El valor de adquisición para el heredero, cuando venda, será el valor declarado en la herencia.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [
    { url: "https://www.youtube.com/watch?v=NbmcjF_7uoY", source: "Bit2Me Academy", lang: "es" },
    { url: "https://www.youtube.com/watch?v=5TVXGtBEJJc", source: "Blockstream", lang: "en" },
  ],
  bibliography: [
    {
      title: "BIP-39: Mnemonic code for generating deterministic keys",
      author: "M. Palatinus, P. Rusnak, A. Voisine, S. Bowe",
      year: 2013,
      publisher: "Bitcoin Improvement Proposals",
      url: "https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki",
      tier: "primaria",
      required: true,
      note: "El estándar de las frases semilla, con la lista de palabras en español.",
    },
    {
      title: "BIP-32: Hierarchical Deterministic Wallets",
      author: "Pieter Wuille",
      year: 2012,
      publisher: "Bitcoin Improvement Proposals",
      url: "https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki",
      tier: "primaria",
      note: "Cómo se deriva un árbol de claves a partir de una semilla.",
    },
    {
      title: "BIP-174: Partially Signed Bitcoin Transaction Format",
      author: "Andrew Chow",
      year: 2017,
      publisher: "Bitcoin Improvement Proposals",
      url: "https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki",
      tier: "primaria",
      note: "El formato con el que se coordinan las multifirmas en Bitcoin.",
    },
    {
      title: "Mastering Bitcoin (3ª ed.), caps. 4-5: claves, direcciones y wallets",
      author: "Andreas M. Antonopoulos, David A. Harding",
      year: 2023,
      publisher: "O'Reilly Media",
      url: "https://github.com/bitcoinbook/bitcoinbook",
      tier: "académica",
      required: true,
      note: "La explicación de referencia sobre claves y wallets, libre en GitHub.",
    },
    {
      title: "Reglamento (UE) 2023/1114 (MiCA), artículo 75",
      author: "Parlamento Europeo y Consejo",
      year: 2023,
      publisher: "Diario Oficial de la Unión Europea",
      url: "https://eur-lex.europa.eu/eli/reg/2023/1114/oj",
      tier: "normativa",
      required: true,
      note: "Las obligaciones de los proveedores que custodian criptoactivos.",
    },
    {
      title: "North Korea Responsible for $1.5 Billion Bybit Hack",
      author: "FBI · Internet Crime Complaint Center",
      year: 2025,
      publisher: "IC3 Public Service Announcement",
      url: "https://www.ic3.gov/PSA/2025/PSA250226",
      tier: "normativa",
      note: "La atribución oficial del mayor robo de la historia del sector.",
    },
    {
      title: "Prudential treatment of cryptoasset exposures",
      author: "Basel Committee on Banking Supervision",
      year: 2022,
      publisher: "Bank for International Settlements",
      url: "https://www.bis.org/bcbs/publ/d545.htm",
      tier: "normativa",
      note: "El marco de capital de los bancos para criptoactivos.",
    },
    {
      title: "Fast Multiparty Threshold ECDSA with Fast Trustless Setup",
      author: "Rosario Gennaro, Steven Goldfeder",
      year: 2018,
      publisher: "ACM CCS · IACR ePrint 2019/114",
      url: "https://eprint.iacr.org/2019/114",
      tier: "académica",
      note: "Uno de los protocolos de firma umbral en los que se basa la custodia MPC.",
    },
    {
      title: "Trusted Third Parties are Security Holes",
      author: "Nick Szabo",
      year: 2001,
      publisher: "Satoshi Nakamoto Institute",
      url: "https://nakamotoinstitute.org/library/trusted-third-parties/",
      tier: "primaria",
      note: "El ensayo que resume por qué la custodia de terceros es un riesgo de diseño.",
    },
  ],
  caseStudy: {
    title: "El robo a Bybit: 1.500 millones con una interfaz manipulada (2025)",
    content: [
      "El 21 de febrero de 2025, el exchange Bybit perdió unos 400.000 ETH, alrededor de 1.500 millones de dólares, de una de sus wallets frías: una multifirma Safe que exigía varias firmas de empleados con hardware wallets. Los atacantes habían comprometido el equipo de un desarrollador de Safe{Wallet} e inyectado código en la interfaz web que usaban los firmantes. La pantalla les mostraba una transferencia rutinaria; lo que firmaron fue un cambio de la lógica de la wallet que daba el control al atacante. El FBI atribuyó el ataque a Corea del Norte cinco días después.",
      "Desde la ingeniería, la multifirma funcionó como estaba diseñada: hicieron falta varias firmas, y se obtuvieron. El punto débil fue la firma a ciegas, porque los dispositivos no mostraban de forma comprensible que la transacción cambiaba el contrato. Las respuestas del sector han sido la verificación independiente de cada transacción y la presión para que las hardware wallets muestren en claro qué se firma.",
      "Desde la economía y la banca, Bybit cubrió el agujero en pocos días con fondos propios y préstamos, y siguió atendiendo retiradas. Fue una prueba de solvencia en tiempo real y un ejemplo de por qué los supervisores exigen capital y planes de contingencia a los custodios.",
      "Desde las perspectivas legal y cypherpunk, el caso muestra dos caras de la misma moneda. Para el regulador, refuerza la necesidad de exigir controles de seguridad a los custodios. Para quien defiende la autocustodia, confirma que concentrar fondos de millones de usuarios en un solo lugar crea un objetivo irresistible.",
    ],
  },
};
