/** Subtemas desarrollados de Wallets y custodia: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const custodyDeep: Record<string, Subtopic[]> = {
  "Tipos de wallet": [
    s("Qué es realmente una wallet", [
      "Una wallet es un programa o dispositivo que guarda claves privadas, deriva direcciones, construye transacciones y las firma. No contiene criptoactivos: estos existen como registros en la blockchain, y la wallet guarda la capacidad de moverlos.",
      "Por eso dos wallets distintas pueden mostrar los mismos fondos si comparten la misma semilla, y por eso perder el dispositivo no significa perder los fondos si se conserva la copia de seguridad.",
    ]),
    s("Custodiada frente a no custodiada", [
      "En una wallet custodiada, como la cuenta de un exchange, la empresa guarda las claves y el usuario tiene un derecho frente a ella. Es cómoda, permite recuperar el acceso con el correo y el documento de identidad y no exige conocimientos técnicos, pero expone al usuario a la quiebra, al bloqueo o al hackeo del custodio.",
      "En una no custodiada, el usuario tiene las claves. Nadie puede bloquear sus fondos, pero nadie puede ayudarle si las pierde. La elección depende de qué riesgo se prefiere asumir: el de contraparte o el operativo.",
    ]),
    s("Wallets calientes", [
      "Una wallet caliente guarda las claves en un dispositivo conectado a internet: una app móvil, una extensión de navegador o un programa de escritorio. Es la opción para el uso frecuente: pagos, DeFi, pruebas.",
      "Su riesgo es el malware y el phishing: cualquier programa malicioso en el mismo dispositivo podría leer las claves o manipular lo que se firma. Por eso se recomienda tener en ellas solo lo que se usa a menudo.",
    ]),
    s("Hardware wallets", [
      "Una hardware wallet guarda la clave en un chip seguro que nunca la expone. El ordenador o el móvil prepara la transacción; el dispositivo la muestra en su propia pantalla y, si el usuario confirma con un botón, devuelve solo la firma.",
      "Su defensa principal es esa pantalla independiente: si un malware cambia la dirección de destino en el ordenador, el usuario debería verlo en el dispositivo. Esa defensa solo funciona si el usuario lee lo que confirma y si el dispositivo puede mostrar la operación de forma comprensible.",
    ]),
    s("Wallets frías y air-gap", [
      "Una wallet fría es aquella cuya clave nunca ha tocado un dispositivo conectado. Una hardware wallet suele usarse así, pero no es lo mismo: conectada a diario a un ordenador, es menos fría de lo que su nombre sugiere.",
      "Las configuraciones air-gap llevan la idea al extremo: el dispositivo firmante nunca se conecta, ni por cable, y la transacción viaja mediante códigos QR o tarjetas de memoria. Reducen la superficie de ataque a cambio de comodidad.",
    ]),
    s("Wallets de navegador y de contrato", [
      "Las extensiones de navegador como MetaMask o Rabby son la puerta de entrada a DeFi: se conectan a las webs de los protocolos y piden firmas. Comparten entorno con todas las páginas que se visitan, de ahí la importancia de revisar cada solicitud.",
      "Las smart accounts (ERC-4337 o EIP-7702) son wallets cuya lógica vive en un contrato: permiten recuperación social, límites de gasto o pagar el gas con stablecoins. Combinan las ventajas de la autocustodia con mecanismos de seguridad programables.",
    ]),
    s("Wallets de solo lectura", [
      "Importando la clave pública extendida (xpub) de una cuenta, una wallet puede mostrar saldos y generar direcciones de recepción sin poder gastar. Es útil para vigilar los ahorros desde el móvil sin exponer la clave que los mueve, o para la contabilidad de una empresa.",
      "La xpub no permite robar fondos, pero revela todo el historial de la cuenta, así que también debe tratarse como información sensible.",
    ]),
  ],

  "Semillas BIP-39 y derivación BIP-32": [
    s("De la entropía a las palabras", [
      "BIP-39 parte de un número aleatorio de 128 a 256 bits (la entropía), le añade una suma de control calculada con SHA-256 y divide el resultado en grupos de 11 bits. Cada grupo selecciona una palabra de una lista de 2.048. Con 256 bits salen 24 palabras; con 128, 12.",
      "La suma de control hace que no cualquier combinación de palabras sea válida: la última depende de las anteriores. Así, si se transcribe mal una palabra, la wallet lo detecta al restaurar.",
    ]),
    s("La lista de palabras", [
      "Hay listas oficiales en varios idiomas, incluido el español. En la inglesa, las cuatro primeras letras identifican cada palabra de forma única, lo que permite grabarlas abreviadas en placas metálicas.",
      "Conviene usar la lista del idioma que se vaya a emplear al restaurar y no traducir las palabras: «abeja» en la lista española no equivale a «bee» en la inglesa.",
    ]),
    s("De las palabras a la semilla", [
      "Las palabras se convierten en la semilla binaria de 512 bits con PBKDF2, aplicando 2.048 iteraciones de HMAC-SHA512. Opcionalmente se añade una frase de paso, que se mezcla en ese cálculo.",
      "La semilla es la raíz de todas las claves de la wallet. Por eso las palabras son el dato más sensible que tiene un usuario: con ellas, cualquiera reconstruye la wallet completa.",
    ]),
    s("La frase de paso (palabra 25)", [
      "La frase de paso es un texto adicional que cambia por completo las claves derivadas. Con la misma semilla y otra frase de paso se obtiene otra wallet distinta, sin relación aparente.",
      "Protege frente a quien encuentre la semilla, porque sin la frase de paso solo verá una wallet vacía, y permite tener una wallet señuelo con poco dinero. Su riesgo es el olvido: si se pierde, los fondos son irrecuperables, y no hay suma de control que avise de un error al escribirla.",
    ]),
    s("Derivación jerárquica (BIP-32)", [
      "BIP-32 define cómo derivar de la semilla una clave maestra y, de ella, un árbol de claves hijas, nietas y así sucesivamente. Cada clave se identifica por una ruta de índices.",
      "Hay dos modos de derivación: la normal, que permite derivar claves públicas hijas a partir de la pública del padre (lo que hace posibles las xpub), y la reforzada (hardened), que no lo permite y protege a las ramas superiores si se filtra una clave hija.",
    ]),
    s("Rutas de derivación estándar", [
      "Las rutas siguen el formato m / propósito' / moneda' / cuenta' / cambio / índice. El propósito indica el tipo de dirección: 44 para las antiguas, 49 para SegWit anidado, 84 para SegWit nativo y 86 para Taproot. La moneda distingue Bitcoin (0), las redes de prueba (1) o Ethereum (60).",
      "Si al restaurar una semilla en otra wallet no aparecen los fondos, casi siempre es porque la nueva wallet usa otra ruta por defecto. Saber qué ruta usaba la original resuelve el problema.",
    ]),
    s("Copias de seguridad físicas", [
      "La semilla debe guardarse fuera de cualquier dispositivo conectado: en papel para cantidades pequeñas y en metal para cantidades relevantes, porque el papel se quema y se moja. La copia debe estar en un lugar distinto del dispositivo y protegida frente a robos.",
      "Nunca en una foto, un correo, un gestor de notas en la nube ni un documento del ordenador: son los primeros sitios donde busca el malware.",
    ]),
    s("Comprobar la copia", [
      "Una copia de seguridad que nunca se ha probado no es una copia de seguridad. Antes de depositar una cantidad relevante, conviene restaurar la semilla en un dispositivo limpio y comprobar que aparecen las mismas direcciones.",
      "Muchas hardware wallets incluyen una función para verificar la semilla sin restaurarla. Es un paso de cinco minutos que evita la peor sorpresa posible.",
    ]),
  ],

  "Multisig y MPC": [
    s("La lógica del umbral", [
      "Un esquema m de n exige m firmas de n claves posibles. El umbral equilibra dos riesgos opuestos: si m es bajo, pocos firmantes pueden ponerse de acuerdo para robar; si m es alto, perder unas pocas claves bloquea los fondos.",
      "2 de 3 es el punto de equilibrio más habitual para personas y familias: se tolera perder una clave y que roben otra. Las organizaciones suelen usar 3 de 5 o 4 de 7, con firmantes en distintos países o funciones.",
    ]),
    s("Montar una multifirma personal", [
      "Una configuración típica usa tres hardware wallets de fabricantes distintos, guardadas en tres lugares: casa, un familiar y una caja de seguridad. Un coordinador como Sparrow o Specter construye la wallet a partir de sus claves públicas y prepara las transacciones.",
      "Para gastar, el coordinador crea una transacción parcialmente firmada (PSBT) que se lleva a dos de los dispositivos para que firmen. Ninguna clave privada sale de su dispositivo.",
    ]),
    s("El descriptor: lo que no hay que olvidar", [
      "En una multifirma, las semillas no bastan para recuperar los fondos: hace falta también la descripción de la wallet, el descriptor, que indica qué claves públicas participan, en qué orden y con qué umbral.",
      "Sin el descriptor o las tres claves públicas no se puede reconstruir la dirección, aunque se tengan dos semillas. Por eso se recomienda guardar una copia del descriptor junto a cada semilla; no permite gastar, solo reconstruir.",
    ]),
    s("Multifirma en Ethereum con Safe", [
      "En Ethereum, la multifirma es un contrato. Safe permite definir los propietarios y el umbral, cambiarlos con el propio umbral y añadir módulos como límites de gasto o retrasos para ciertas operaciones.",
      "Como cada transacción se propone y firma a través de su interfaz, la seguridad depende también de esa interfaz y de que cada firmante compruebe lo que firma con una herramienta independiente.",
    ]),
    s("MPC en la custodia institucional", [
      "Con computación multipartita, los fragmentos de una clave se reparten entre servidores, dispositivos y personas, y firman juntos sin reconstruirla. La red ve una firma normal, sin coste adicional ni revelar la estructura de control.",
      "Permite políticas complejas: aprobaciones por importe, horarios, listas de direcciones permitidas o firmas de varios departamentos. Es el estándar de muchos custodios institucionales que operan en decenas de blockchains.",
    ]),
    s("Riesgos de cada modelo", [
      "La multifirma es transparente y auditada por años de uso, pero visible en la cadena, más cara en comisiones en Bitcoin y dependiente de que la red la admita. El MPC es flexible y discreto, pero su seguridad depende de protocolos complejos, de su implementación y del proveedor.",
      "En ambos casos, el punto débil suele ser humano: firmantes que aprueban sin verificar, claves concentradas en la misma organización o procedimientos que nadie ha ensayado.",
    ]),
    s("Políticas de firma en una organización", [
      "Una tesorería debe tener una política escrita: quién puede proponer, quién debe aprobar según el importe, cómo se verifica cada transacción, qué hacer si un firmante deja la organización y cómo se sustituye un dispositivo perdido.",
      "La política se revisa periódicamente y se ensaya con importes pequeños. En un incidente, la diferencia entre tener un procedimiento y no tenerlo se mide en horas, y en dinero.",
    ]),
  ],

  "Custodia institucional": [
    s("La custodia como servicio regulado", [
      "MiCA define la custodia y administración de criptoactivos por cuenta de clientes como un servicio de criptoactivos. Quien lo presta en la UE necesita autorización como CASP o, si es una entidad de crédito o una empresa de servicios de inversión, notificarlo a su supervisor.",
      "En España, la autoridad competente para los CASP es la CNMV. La autorización da pasaporte para prestar el servicio en toda la Unión.",
    ]),
    s("La política de custodia", [
      "El artículo 75 de MiCA exige al custodio una política de custodia que minimice el riesgo de pérdida por fraude, ciberamenazas o negligencia. Debe estar disponible para los clientes en formato electrónico.",
      "En la práctica, describe cómo se generan y guardan las claves, qué porcentaje de los fondos está en frío, quién puede autorizar movimientos, cómo se monitoriza y qué ocurre en caso de incidente.",
    ]),
    s("Segregación de los activos", [
      "El custodio debe mantener los criptoactivos de los clientes separados de los suyos propios, tanto jurídica como operativamente, y no puede usarlos por cuenta propia. Los activos segregados no forman parte de su masa en caso de insolvencia.",
      "Es la lección directa de FTX, donde los depósitos de los clientes financiaban a una empresa vinculada. La segregación protege, pero recuperar los activos tras una quiebra puede tardar.",
    ]),
    s("Registro de posiciones e información al cliente", [
      "El custodio debe llevar un registro de las posiciones de cada cliente y actualizarlo con cada movimiento. Al menos una vez cada tres meses, y siempre que el cliente lo pida, debe enviarle un estado con sus saldos y su valor.",
      "El registro es lo que permite devolver a cada cliente lo suyo incluso si los activos se guardan en direcciones comunes.",
    ]),
    s("Responsabilidad por las pérdidas", [
      "El custodio responde ante los clientes de la pérdida de criptoactivos o de los medios de acceso a ellos causada por un incidente que le sea imputable, con un límite ligado al valor de mercado de lo perdido en el momento de la pérdida.",
      "No responde de los fallos inherentes al propio protocolo que estén fuera de su control. Distinguir unos de otros es una de las cuestiones jurídicas más delicadas tras un incidente.",
    ]),
    s("Cómo custodian los grandes custodios", [
      "La práctica habitual combina varias capas: la mayor parte de los fondos en almacenamiento en frío, a menudo en instalaciones físicas protegidas; firmas umbral o multifirma con aprobaciones de varias personas; una parte caliente pequeña para atender retiradas; listas de direcciones permitidas; y monitorización continua.",
      "A ello se suman seguros que cubren parte de las pérdidas y auditorías independientes de los controles (como los informes SOC 2), que permiten a los clientes institucionales evaluar al custodio.",
    ]),
    s("Pruebas de reservas", [
      "Una prueba de reservas demuestra públicamente que el custodio controla ciertas direcciones con ciertos saldos, normalmente acompañada de un árbol de Merkle con los saldos de los clientes. Cualquiera puede comprobar sus datos.",
      "Es un complemento útil, pero no una auditoría: muestra activos en un momento concreto, no revisa los pasivos ni los controles, y no impide que los activos se muevan al día siguiente.",
    ]),
    s("Subcustodia", [
      "Muchos CASP delegan la custodia técnica en un custodio especializado. La responsabilidad frente al cliente sigue siendo del CASP, que debe seleccionar, supervisar y documentar a su subcustodio.",
      "Para una entidad financiera, el subcustodio es además un proveedor tecnológico crítico en el sentido de DORA, con las obligaciones de gestión de riesgos de terceros que eso conlleva.",
    ]),
  ],

  "Phishing y firma a ciegas": [
    s("El phishing clásico", [
      "El phishing clásico busca la semilla o la clave: webs que imitan a un exchange o a una wallet, correos de «soporte técnico», anuncios en buscadores que llevan a copias de aplicaciones conocidas o mensajes que alertan de un falso problema de seguridad.",
      "La regla que lo neutraliza es simple: ningún servicio legítimo pide nunca la semilla. Si alguien la pide, es un intento de robo.",
    ]),
    s("Las aprobaciones de tokens", [
      "Para que un protocolo mueva tus tokens, primero firmas una aprobación (approve) que le autoriza a gastar una cantidad. Muchas interfaces piden por comodidad una aprobación ilimitada.",
      "Si el contrato aprobado es malicioso o es hackeado más tarde, puede vaciar todos los tokens de ese tipo. Conviene aprobar solo la cantidad necesaria y revisar y revocar periódicamente las aprobaciones antiguas con herramientas como revoke.cash.",
    ]),
    s("Firmas de mensajes: permit y órdenes", [
      "Algunos tokens admiten permit (EIP-2612): una aprobación de gasto que se firma fuera de la cadena, sin transacción ni gas. Los atacantes la aprovechan porque al usuario le parece «solo firmar un mensaje».",
      "Lo mismo ocurre con las órdenes firmadas de los mercados de NFT o los sistemas de aprobación universal como Permit2. Una firma puede ser tan peligrosa como una transacción; hay que leer qué autoriza.",
    ]),
    s("Delegaciones maliciosas tras Pectra", [
      "Desde EIP-7702, una cuenta puede delegar su ejecución en un contrato firmando una autorización. Una autorización hacia un contrato malicioso entrega el control total de la cuenta.",
      "Tras Pectra aparecieron campañas que pedían estas firmas desde webs falsas. Las wallets responsables las muestran con avisos especiales; la regla práctica es no firmar nunca una delegación desde una web que no se conozca.",
    ]),
    s("La firma a ciegas", [
      "Se firma a ciegas cuando el dispositivo no puede mostrar qué hace la transacción en términos comprensibles: solo enseña datos codificados o un hash. El usuario confía entonces en lo que le dice la pantalla del ordenador.",
      "Si esa pantalla está manipulada, el usuario firma lo que el atacante quiere. Es exactamente lo que ocurrió en el robo a Bybit de febrero de 2025.",
    ]),
    s("Simulación y firma legible", [
      "Algunas wallets simulan la transacción antes de firmarla y muestran su efecto: qué tokens salen, cuáles entran, qué aprobaciones se conceden. Es la defensa más eficaz contra el phishing de firma.",
      "Los fabricantes de hardware wallets trabajan en la firma legible (clear signing): que el propio dispositivo muestre en lenguaje claro lo que hace la transacción. Mientras no esté generalizada, conviene firmar a ciegas solo con contratos conocidos y verificados.",
    ]),
    s("Envenenamiento de direcciones", [
      "El atacante envía una transacción de valor cero, o de un token falso, desde una dirección que empieza y termina igual que una que usas a menudo. Si después copias la dirección de tu historial, puedes copiar la del atacante.",
      "Se evita con una libreta de direcciones verificadas y comprobando siempre la dirección completa en el dispositivo, no solo los primeros y últimos caracteres.",
    ]),
    s("Ingeniería social dirigida", [
      "Los grupos más sofisticados, como los atribuidos a Corea del Norte, preparan durante meses sus ataques contra empresas: ofertas de empleo falsas, pruebas técnicas con malware, perfiles profesionales inventados o contactos que se hacen pasar por inversores.",
      "La defensa empieza por la formación del personal y por procedimientos que no dependan de que una sola persona detecte el engaño.",
    ]),
  ],

  "Recuperación y herencia": [
    s("El problema de la continuidad", [
      "En la autocustodia, si el titular fallece o queda incapacitado y nadie más sabe acceder a las claves, los fondos se pierden para siempre. No hay banco al que presentar un certificado de defunción.",
      "Las estimaciones del sector sitúan en varios millones los bitcoins que se consideran irrecuperables, en buena parte por claves perdidas. Planificar la continuidad es parte de la custodia responsable.",
    ]),
    s("El inventario", [
      "El primer paso es un inventario de qué hay: wallets, exchanges, tipos de activo y redes, sin incluir nunca semillas ni claves. Debe estar escrito de forma que lo entienda alguien sin conocimientos técnicos.",
      "El inventario sirve también para la herencia: los herederos tendrán que acreditar la existencia y el valor de los criptoactivos ante notario y Hacienda.",
    ]),
    s("Las instrucciones de acceso", [
      "Junto al inventario van las instrucciones: dónde está cada copia de seguridad, qué hace falta para usarla (semilla, frase de paso, descriptor, PIN) y qué software usar para restaurarla. Pueden guardarse en un lugar distinto de las copias.",
      "Lo importante es que ninguna pieza permita, por sí sola, mover los fondos antes de tiempo, y que el conjunto sí lo permita a las personas adecuadas cuando haga falta.",
    ]),
    s("Soluciones técnicas: multifirma y timelocks", [
      "Una multifirma en la que un familiar o un custodio de confianza tiene una de las claves permite recuperar los fondos sin que esa persona pueda moverlos sola. Con un timelock se puede añadir una ruta que solo se activa si los fondos no se mueven durante un periodo, por ejemplo un año.",
      "Wallets basadas en miniscript, como Liana, hacen accesibles estas configuraciones sin escribir código. Son la forma más robusta de planificar la herencia en Bitcoin.",
    ]),
    s("Custodia colaborativa", [
      "Algunos servicios guardan una de las claves de tu multifirma y te ayudan a recuperar el acceso o a transmitirlo a tus herederos, sin poder mover los fondos por su cuenta.",
      "Es un punto intermedio entre la autocustodia total y un exchange: el usuario mantiene el control, pero cuenta con un apoyo profesional en los momentos críticos.",
    ]),
    s("El testamento y sus límites", [
      "Un testamento es un documento que leen varias personas y que, en algunos casos, puede no ser privado. Por eso no debe contener la semilla, sino indicar que existen criptoactivos y dónde están las instrucciones.",
      "Conviene que el notario o el abogado conozcan la existencia del plan, y que las personas designadas sepan a quién acudir.",
    ]),
    s("La fiscalidad de la herencia", [
      "En España, los criptoactivos heredados forman parte del caudal hereditario y tributan en el Impuesto sobre Sucesiones, con las reducciones y bonificaciones de cada comunidad autónoma. Se valoran a la fecha del fallecimiento.",
      "Ese valor será el de adquisición para el heredero cuando los venda. Conservar el inventario y los justificantes facilita tanto la herencia como la declaración posterior.",
    ]),
    s("Probar la recuperación", [
      "Un plan que nunca se ha probado puede fallar justo cuando se necesita. Conviene ensayar la recuperación con una cantidad pequeña y pedir a una persona de confianza que siga las instrucciones para detectar lo que no se entiende.",
      "El plan se revisa cuando cambia algo: un dispositivo nuevo, una persona que ya no está disponible o un cambio legal.",
    ]),
  ],
};
