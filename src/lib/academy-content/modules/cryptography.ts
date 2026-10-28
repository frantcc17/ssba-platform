import { s } from "../../academy-subtopics/helpers";
import type { NewModule } from "./types";

export const cryptography: NewModule = {
  slug: "cryptography",
  title: "Cryptography",
  summary: "Hashes, firmas digitales y árboles de Merkle: las tres piezas sobre las que se apoya toda blockchain.",
  duration: "4 h",
  sources:
    "A partir de Diffie y Hellman (1976), los estándares FIPS del NIST, BIP-340, el manual de Princeton «Bitcoin and Cryptocurrency Technologies», el curso de Boneh y Shoup y la hoja de ruta cuántica del BIS (2025).",
  overview: [
    "Una blockchain no es una tecnología nueva, sino una combinación ingeniosa de criptografía conocida desde hace décadas. Tres piezas hacen casi todo el trabajo: las funciones hash, que dan a cada dato una huella única; las firmas digitales, que demuestran quién autoriza una operación sin revelar su secreto; y los árboles de Merkle, que permiten comprobar un dato entre millones con unos pocos cálculos.",
    "Entender estas piezas cambia cómo se razona sobre la seguridad. La pregunta deja de ser «¿es seguro Bitcoin?» y pasa a ser «¿qué garantiza exactamente cada pieza y qué tendría que romperse para atacarlo?». Casi ningún hackeo del sector ha roto la criptografía; casi todos han explotado cómo se usaba: claves mal generadas, firmas a ciegas, contratos mal escritos.",
    "El módulo termina con la amenaza cuántica. Un ordenador cuántico suficientemente grande rompería las firmas que usan hoy Bitcoin y Ethereum. No existe todavía, pero los reguladores y el sector ya preparan la migración, porque cambiar la criptografía de una red descentralizada lleva años.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "La criptografía abarata la confianza. Comprobar una firma cuesta una fracción de céntimo y no exige conocer a la otra parte, mientras que verificar una identidad o un documento en el mundo físico exige notarios, registros e intermediarios. Ronald Coase explicó que las empresas existen para reducir costes de transacción; las blockchains hacen lo mismo con la verificación, y por eso su valor económico está menos en la velocidad que en poder confiar en un dato sin pagar a un tercero para que lo garantice.",
    },
    {
      lens: "Legal",
      text: "En la UE, el Reglamento eIDAS (910/2014) reconoce tres niveles de firma electrónica: simple, avanzada y cualificada. Solo la cualificada, emitida por un prestador de confianza, equivale legalmente a la manuscrita. Una firma de una wallet es criptográficamente fuerte, pero jurídicamente suele ser una firma simple o, como mucho, avanzada. En protección de datos, el Comité Europeo de Protección de Datos ha advertido en sus directrices de 2025 sobre blockchain que el hash de un dato personal sigue siendo, por lo general, un dato personal seudonimizado, no anónimo, así que el RGPD se sigue aplicando.",
    },
    {
      lens: "Ingeniería",
      text: "La primera regla de la ingeniería criptográfica es no inventar tu propia criptografía. Bitcoin Core usa libsecp256k1, una librería auditada durante años y optimizada para ejecutarse en tiempo constante, de forma que el tiempo de cálculo no filtre información sobre la clave. Los fallos reales suelen estar en los bordes: generadores de números aleatorios débiles, reutilización de nonces en firmas ECDSA o claves guardadas en memoria sin protección. La seguridad depende tanto de la implementación como del algoritmo.",
    },
    {
      lens: "Cypherpunk",
      text: "En los años noventa, el Gobierno de Estados Unidos trató la criptografía fuerte como material de guerra y restringió su exportación. Phil Zimmermann publicó PGP en 1991 para que cualquiera pudiera cifrar su correo y fue investigado durante tres años. Aquellas «guerras criptográficas» terminaron con la liberalización a finales de la década, y su lección inspira el lema cypherpunk: la privacidad no se pide, se construye con matemáticas que funcionan igual para un ciudadano que para un Estado.",
    },
    {
      lens: "Banca y finanzas",
      text: "La banca usa criptografía desde hace décadas: módulos de seguridad hardware (HSM) para guardar claves, cifrado en las redes de tarjetas y firmas en los mensajes interbancarios. Lo nuevo es la amenaza cuántica, que afecta a todo ese sistema a la vez. El BIS publicó en 2025 una hoja de ruta para preparar al sistema financiero: inventariar dónde se usa criptografía vulnerable, priorizar los sistemas con datos de larga vida y migrar a los nuevos estándares poscuánticos del NIST. Las entidades que custodian criptoactivos tienen ese mismo deber, multiplicado.",
    },
  ],
  concepts: [
    {
      term: "Función hash criptográfica",
      definition:
        "Función que convierte cualquier dato en una huella de tamaño fijo (256 bits en SHA-256), de forma que es inviable encontrar el dato a partir de la huella o dos datos con la misma huella.",
    },
    {
      term: "Firma digital",
      definition:
        "Prueba matemática de que el titular de una clave privada autorizó un mensaje concreto. Se verifica con la clave pública, sin conocer la privada.",
    },
    {
      term: "Curva elíptica secp256k1",
      definition: "La curva sobre la que se construyen las claves de Bitcoin y Ethereum. Sus parámetros están publicados en el estándar SEC 2.",
    },
    {
      term: "Raíz de Merkle",
      definition:
        "El hash final de un árbol en el que cada nodo es el hash de sus dos hijos. Resume todas las transacciones de un bloque en 32 bytes.",
    },
    {
      term: "Criptografía poscuántica",
      definition:
        "Algoritmos diseñados para resistir ataques de ordenadores cuánticos. El NIST publicó en 2024 sus primeros estándares: ML-KEM (FIPS 203), ML-DSA (FIPS 204) y SLH-DSA (FIPS 205).",
    },
  ],
  quote: {
    text: "We stand today on the brink of a revolution in cryptography.",
    author: "Whitfield Diffie y Martin Hellman",
    source: "New Directions in Cryptography (1976)",
  },
  lessons: [
    {
      title: "Funciones hash",
      summary: "Por qué un cambio mínimo cambia todo el resultado y qué garantiza eso.",
      question: "¿Cómo se puede comprobar que un archivo de 500 GB no ha cambiado sin compararlo byte a byte?",
      content: [
        "Una función hash toma un dato de cualquier tamaño y devuelve una cadena de longitud fija. SHA-256, la que usa Bitcoin, devuelve siempre 256 bits, que se escriben como 64 caracteres hexadecimales, tanto si la entrada es una letra como si es una película. El cálculo es rápido en un sentido y, en la práctica, imposible de invertir.",
        "Una función hash criptográfica debe cumplir tres propiedades. Resistencia a la preimagen: dada una huella, no se puede encontrar un dato que la produzca. Resistencia a la segunda preimagen: dado un dato, no se puede encontrar otro distinto con la misma huella. Resistencia a colisiones: no se pueden encontrar dos datos cualesquiera con la misma huella. A eso se suma el efecto avalancha: cambiar un solo bit de la entrada cambia, en promedio, la mitad de los bits de la salida.",
        "En las blockchains, los hashes están en todas partes. Identifican transacciones y bloques, encadenan cada bloque con el anterior, forman las direcciones a partir de las claves públicas y son el «puzle» de la minería. Bitcoin aplica SHA-256 dos veces y usa RIPEMD-160 para acortar las direcciones; Ethereum usa Keccak-256, la variante original del algoritmo que el NIST estandarizó después como SHA-3 con un pequeño cambio.",
      ],
      example: {
        title: "El efecto avalancha",
        steps: [
          "Calcula SHA-256 de «SSBA» con cualquier herramienta (por ejemplo, el comando sha256sum o una calculadora web).",
          "Calcula SHA-256 de «ssba». Las dos huellas no comparten ningún patrón visible.",
          "Encontrar a mano un texto cuya huella empiece por un cero hexadecimal exige probar, de media, 16 textos; por diez ceros, más de un billón.",
          "Eso es exactamente lo que hacen los mineros: buscar una huella con muchos ceros iniciales cambiando un número (el nonce).",
        ],
      },
      practice: [
        "Abre una terminal y ejecuta: echo -n \"SSBA\" | sha256sum (en Windows, usa Get-FileHash en PowerShell sobre un archivo).",
        "Cambia una letra y compara las dos huellas carácter a carácter.",
        "En mempool.space abre un bloque y fíjate en cuántos ceros iniciales tiene su hash.",
      ],
      mistakes: [
        "«Hashear es cifrar.» Un cifrado se descifra con una clave; un hash no se puede invertir.",
        "«El hash de un dato personal es anónimo.» Si el dato es predecible (un DNI, un email), basta con probar candidatos: es un seudónimo, no un anonimato.",
        "«SHA-1 o MD5 sirven igual.» Ambos tienen colisiones prácticas conocidas; no se usan para seguridad.",
      ],
      subtopics: [
        s("La paradoja del cumpleaños", [
          "En un grupo de 23 personas, la probabilidad de que dos compartan cumpleaños supera el 50 %. Con los hashes ocurre lo mismo: para encontrar una colisión en una función de n bits basta con unos 2^(n/2) intentos, no 2^n.",
          "Por eso SHA-256 ofrece 128 bits de seguridad frente a colisiones, que siguen siendo inalcanzables con la tecnología actual.",
        ]),
        s("Compromisos criptográficos", [
          "Publicar el hash de un dato permite comprometerse con él sin revelarlo: más tarde se revela el dato y cualquiera comprueba que coincide.",
          "Se usa en subastas, en votaciones y en esquemas de commit-reveal dentro de contratos para que nadie se adelante a una jugada.",
        ]),
        s("Funciones hash para contraseñas", [
          "Para guardar contraseñas no se usa SHA-256 a secas, porque es demasiado rápido y facilita probar millones de candidatas. Se usan funciones lentas a propósito, como Argon2, scrypt o bcrypt, con una sal aleatoria por usuario.",
          "Las wallets que cifran la semilla con una contraseña aplican el mismo principio.",
        ]),
      ],
    },
    {
      title: "Clave pública, ECDSA y Schnorr",
      summary: "Cómo se firma una transacción sin revelar nunca el secreto que la autoriza.",
      question: "¿Cómo puede cualquiera comprobar que eres tú quien firma, si nunca le enseñas tu clave?",
      content: [
        "En 1976, Whitfield Diffie y Martin Hellman propusieron la criptografía de clave pública: un par de claves matemáticamente relacionadas, una privada que solo conoce su dueño y una pública que puede conocer todo el mundo. Lo que firma la privada lo verifica la pública, y conocer la pública no permite deducir la privada.",
        "Bitcoin y Ethereum usan criptografía de curva elíptica sobre la curva secp256k1. La clave privada es un número aleatorio de 256 bits; la pública es el resultado de «multiplicar» un punto fijo de la curva por ese número, una operación fácil en un sentido y, con los ordenadores actuales, imposible de deshacer. Es el problema del logaritmo discreto en curvas elípticas.",
        "El algoritmo de firma original de ambas redes es ECDSA. Desde la actualización Taproot de Bitcoin (noviembre de 2021) existen también las firmas Schnorr (BIP-340): más simples de analizar y lineales, lo que permite sumar las claves y firmas de varios participantes en una sola. Una multifirma de tres personas puede así parecer, en la cadena, una firma normal, más barata y más privada.",
      ],
      practice: [
        "Lee el resumen y la motivación de BIP-340 en el repositorio de BIPs de Bitcoin (enlace en la bibliografía).",
        "En mempool.space, abre una transacción Taproot (direcciones que empiezan por bc1p) y localiza la firma en los datos de testigo: ocupa 64 bytes.",
        "Compara su tamaño con una firma ECDSA de una dirección bc1q (unos 71-72 bytes).",
      ],
      mistakes: [
        "«La dirección es la clave pública.» En Bitcoin suele ser un hash de la clave pública, que solo se revela al gastar.",
        "«Una firma sirve para cualquier transacción.» Firma un mensaje concreto: cambiar un solo dato la invalida.",
        "«Firmar dos veces con el mismo nonce no pasa nada.» En ECDSA, reutilizar el número aleatorio de la firma permite calcular la clave privada.",
      ],
      subtopics: [
        s("Firmas en tiempo constante", [
          "Si el tiempo que tarda una firma depende de los bits de la clave, un atacante que mida tiempos puede reconstruirla. Es un ataque de canal lateral.",
          "Las librerías serias, como libsecp256k1, se diseñan para que cada operación tarde lo mismo sea cual sea la clave.",
        ]),
        s("Nonces deterministas (RFC 6979)", [
          "Para evitar nonces repetidos o predecibles, el RFC 6979 define cómo derivar el nonce de la propia clave y del mensaje. Así no depende de un generador aleatorio que podría fallar.",
          "Las wallets modernas lo aplican por defecto; los fallos históricos vinieron de no hacerlo.",
        ]),
        s("Agregación de claves con MuSig2", [
          "Con Schnorr, varias personas pueden combinar sus claves públicas en una sola y firmar conjuntamente con el protocolo MuSig2 (BIP-327).",
          "El resultado es indistinguible de una firma individual: nadie sabe, mirando la cadena, que había varios firmantes.",
        ]),
      ],
    },
    {
      title: "Árboles de Merkle",
      summary: "Verificar un dato entre millones con unos pocos hashes.",
      question: "¿Cómo comprueba tu móvil que tu pago está en un bloque sin descargar el bloque entero?",
      content: [
        "Ralph Merkle describió en 1979 una estructura que hoy está en todas las blockchains. Se hashea cada transacción; después se hashean por parejas esos hashes; después las parejas de parejas, y así hasta llegar a un único hash, la raíz. Si cambia una sola transacción, cambia su hash, el de su pareja, el del siguiente nivel y, finalmente, la raíz.",
        "La cabecera de cada bloque de Bitcoin incluye esa raíz. Para demostrar que una transacción está en el bloque, basta con dar los hashes «hermanos» del camino desde la transacción hasta la raíz: una prueba de Merkle. Con 4.000 transacciones en un bloque, la prueba solo necesita 12 hashes, porque 2^12 = 4.096.",
        "Este truco permite a los clientes ligeros (SPV, simplified payment verification, descritos ya en el whitepaper) comprobar pagos guardando solo las cabeceras. Ethereum usa una variante, el árbol Merkle-Patricia, para resumir todo el estado de la red en un hash. Los rollups, los puentes y las pruebas de reservas de los exchanges usan el mismo principio.",
      ],
      example: {
        title: "Una prueba de Merkle con cuatro transacciones",
        steps: [
          "Transacciones A, B, C y D. Hojas: H(A), H(B), H(C), H(D).",
          "Nivel 1: H(AB) = H(H(A) ‖ H(B)) y H(CD) = H(H(C) ‖ H(D)). Raíz: R = H(H(AB) ‖ H(CD)).",
          "Para demostrar que C está en el bloque, basta con aportar H(D) y H(AB).",
          "El verificador calcula H(C), luego H(CD) con H(D), luego R con H(AB), y compara con la raíz de la cabecera.",
        ],
      },
      practice: [
        "Calcula, con cualquier calculadora SHA-256, la raíz de un árbol de cuatro palabras siguiendo el ejemplo.",
        "Cambia una de las palabras y comprueba que la raíz cambia.",
        "Busca la página de prueba de reservas de un exchange y localiza cómo te permite verificar tu saldo con un árbol de Merkle.",
      ],
      mistakes: [
        "«La raíz de Merkle cifra las transacciones.» Las resume; las transacciones siguen siendo públicas.",
        "«Una prueba de reservas demuestra la solvencia.» Demuestra los activos; sin demostrar también los pasivos, no prueba que se puedan cubrir.",
      ],
      subtopics: [
        s("Clientes ligeros", [
          "Un cliente SPV descarga solo las cabeceras (80 bytes por bloque en Bitcoin) y pide pruebas de Merkle de sus transacciones.",
          "Confía en que la cadena con más trabajo es la válida, pero no comprueba por sí mismo todas las reglas como un nodo completo.",
        ]),
        s("El árbol de estado de Ethereum", [
          "En Ethereum, la raíz de estado resume los saldos, el código y el almacenamiento de todas las cuentas. Cada bloque incluye la raíz tras ejecutar sus transacciones.",
          "Ethereum estudia sustituir ese árbol por estructuras con pruebas más pequeñas para facilitar los clientes sin estado.",
        ]),
        s("Árboles de Merkle en las pruebas de reservas", [
          "Tras la quiebra de FTX, varios exchanges publicaron árboles de Merkle con los saldos de sus clientes. Cada cliente puede comprobar que su saldo está incluido.",
          "Combinados con la demostración de las direcciones que controla el exchange, ofrecen una auditoría parcial verificable por cualquiera.",
        ]),
      ],
    },
    {
      title: "Multifirma y firmas umbral",
      summary: "Repartir el control de unos fondos para que nadie, solo, pueda moverlos.",
      question: "¿Cómo se custodian mil millones sin que un solo empleado pueda llevárselos?",
      content: [
        "Una multifirma (multisig) exige m firmas de n claves posibles para mover unos fondos: por ejemplo, 2 de 3. Si se pierde una clave, las otras dos bastan; si se roba una, no alcanza. En Bitcoin se expresa en el script de la salida, y en Ethereum se implementa con un contrato, como Safe, que custodia buena parte de las tesorerías del sector.",
        "Las firmas umbral (threshold signatures) consiguen lo mismo con otra técnica. Mediante computación multipartita (MPC), varios participantes generan y usan una clave sin que ninguno llegue a tenerla entera: cada uno guarda un fragmento y firman juntos. En la cadena aparece una sola firma normal. Los custodios institucionales las usan porque no dependen de que la red admita multifirmas.",
        "Una técnica distinta es el reparto de secretos de Shamir (1979): una semilla se divide en n partes y bastan m para reconstruirla. Sirve para copias de seguridad, pero, a diferencia de las anteriores, en algún momento la semilla completa vuelve a existir en un solo sitio.",
      ],
      practice: [
        "En app.safe.global, en modo lectura, busca la Safe de la tesorería de un protocolo conocido (suelen publicarse en su documentación).",
        "Anota cuántos firmantes tiene y cuál es el umbral.",
        "Revisa sus últimas transacciones y cuántas firmas recibió cada una.",
      ],
      mistakes: [
        "«Una multifirma es invulnerable.» Si todos los firmantes aprueban lo que les muestra una interfaz manipulada, firman igual el robo (caso Bybit, 2025).",
        "«MPC y multisig son lo mismo.» La multifirma es visible en la cadena; con MPC la red ve una sola firma.",
      ],
      subtopics: [
        s("Esquemas habituales", [
          "2 de 3 es el clásico personal: una clave en casa, otra en otro lugar y una tercera con un custodio. 3 de 5 o 4 de 7 son habituales en empresas y DAOs.",
          "El umbral equilibra dos riesgos: perder acceso (umbral alto) y que unos pocos se pongan de acuerdo para robar (umbral bajo).",
        ]),
        s("FROST", [
          "FROST es un protocolo de firma umbral para Schnorr que permite firmar a cualquier subconjunto de m participantes sin reconstruir la clave.",
          "Se considera el sucesor natural de las multifirmas en Bitcoin tras Taproot.",
        ]),
        s("Ceremonias de generación de claves", [
          "Los custodios generan sus claves en ceremonias documentadas, con hardware aislado, varios testigos y grabación.",
          "La seguridad no está solo en el algoritmo: también en el procedimiento.",
        ]),
      ],
    },
    {
      title: "Amenaza cuántica y criptografía poscuántica",
      summary: "Qué rompería un ordenador cuántico, cuándo podría pasar y cómo se prepara el sector.",
      question: "Si mañana existiera un ordenador cuántico potente, ¿qué bitcoins estarían en peligro?",
      content: [
        "En 1994, Peter Shor publicó un algoritmo cuántico capaz de resolver eficientemente el logaritmo discreto y la factorización. Un ordenador cuántico lo bastante grande y estable podría, por tanto, calcular una clave privada a partir de su clave pública, lo que rompería ECDSA y Schnorr. Las funciones hash sufren menos: el algoritmo de Grover solo reduce a la mitad sus bits efectivos de seguridad, y 128 bits siguen siendo suficientes.",
        "El riesgo inmediato depende de si la clave pública es visible. En Bitcoin, las salidas antiguas de tipo P2PK y las direcciones reutilizadas ya muestran su clave pública en la cadena, mientras que las direcciones nunca usadas solo muestran un hash de ella. Por eso se habla de millones de bitcoins especialmente expuestos, incluidos muchos de los primeros años.",
        "El NIST publicó en agosto de 2024 sus primeros estándares poscuánticos: ML-KEM (FIPS 203) para intercambio de claves y ML-DSA (FIPS 204) y SLH-DSA (FIPS 205) para firmas. El BIS y la UE han publicado hojas de ruta para migrar el sistema financiero. En Bitcoin y Ethereum hay propuestas para añadir firmas poscuánticas, pero ninguna se ha activado: las firmas resultantes son mucho más grandes y cambiarlas exige un consenso amplio. Nadie sabe cuándo existirá un ordenador así; la migración se prepara precisamente porque llevará años.",
      ],
      practice: [
        "Lee el resumen de la hoja de ruta del BIS «Quantum-readiness for the financial system» (enlace en la bibliografía).",
        "Abre en mempool.space el bloque 9 de Bitcoin y observa que su salida es de tipo P2PK: la clave pública está a la vista.",
        "Compara el tamaño de una firma ML-DSA (unos 2,4 KB en su nivel básico) con una Schnorr de 64 bytes y calcula cuántas veces más ocupa.",
      ],
      mistakes: [
        "«Los ordenadores cuánticos romperán el SHA-256 de la minería.» Grover solo da una ventaja cuadrática; la minería no es el punto débil.",
        "«El problema es cosa del futuro, no hay que hacer nada.» Migrar una red descentralizada lleva años; por eso se empieza antes de que exista la amenaza.",
        "«Mis fondos en una dirección sin usar son vulnerables ya.» Mientras no se revele la clave pública, el atacante solo ve un hash.",
      ],
      subtopics: [
        s("Almacenar ahora, descifrar después", [
          "Para el cifrado, el riesgo ya existe: un atacante puede guardar hoy comunicaciones cifradas y descifrarlas cuando tenga el ordenador cuántico.",
          "Para las firmas el riesgo es distinto: solo importa en el momento en que se puede falsificar una firma, no antes.",
        ]),
        s("Firmas poscuánticas basadas en hashes", [
          "SLH-DSA (antes SPHINCS+) basa su seguridad solo en funciones hash, una suposición muy conservadora.",
          "Su inconveniente es el tamaño de la firma, de varios kilobytes, un problema serio en una blockchain donde cada byte cuesta.",
        ]),
        s("El debate sobre las monedas expuestas", [
          "Si llegara la amenaza, ¿deberían congelarse los bitcoins con clave pública expuesta para que no los robe un atacante cuántico? Unos lo ven como protección; otros, como una violación de la propiedad.",
          "Es un ejemplo de cómo un problema técnico acaba siendo, sobre todo, una cuestión de gobernanza.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [
    { url: "https://www.youtube.com/watch?v=FRBIc0udwv0", source: "Universidad Politécnica de Madrid", lang: "es" },
    { url: "https://www.youtube.com/watch?v=bBC-nXj3Ng4", source: "3Blue1Brown", lang: "en" },
  ],
  bibliography: [
    {
      title: "New Directions in Cryptography",
      author: "Whitfield Diffie, Martin E. Hellman",
      year: 1976,
      publisher: "IEEE Transactions on Information Theory 22(6)",
      url: "https://ee.stanford.edu/~hellman/publications/24.pdf",
      tier: "primaria",
      required: true,
      note: "El artículo que inventó la criptografía de clave pública; las dos primeras secciones se leen sin matemáticas avanzadas.",
    },
    {
      title: "Bitcoin and Cryptocurrency Technologies (cap. 1)",
      author: "Arvind Narayanan, Joseph Bonneau, Edward Felten, Andrew Miller, Steven Goldfeder",
      year: 2016,
      publisher: "Princeton University Press",
      url: "https://bitcoinbook.cs.princeton.edu/",
      tier: "académica",
      required: true,
      note: "El primer capítulo explica hashes, punteros hash y firmas con el nivel justo para este módulo.",
    },
    {
      title: "FIPS 180-4: Secure Hash Standard",
      author: "NIST",
      year: 2015,
      publisher: "National Institute of Standards and Technology",
      url: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final",
      tier: "normativa",
      note: "La especificación oficial de SHA-256.",
    },
    {
      title: "BIP-340: Schnorr Signatures for secp256k1",
      author: "Pieter Wuille, Jonas Nick, Tim Ruffing",
      year: 2020,
      publisher: "Bitcoin Improvement Proposals",
      url: "https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki",
      tier: "primaria",
      note: "Las firmas Schnorr que activó Taproot y su motivación.",
    },
    {
      title: "FIPS 204: Module-Lattice-Based Digital Signature Standard",
      author: "NIST",
      year: 2024,
      publisher: "National Institute of Standards and Technology",
      url: "https://csrc.nist.gov/pubs/fips/204/final",
      tier: "normativa",
      note: "El estándar de firma poscuántica ML-DSA.",
    },
    {
      title: "Quantum-readiness for the financial system: a roadmap",
      author: "Bank for International Settlements",
      year: 2025,
      publisher: "BIS Papers n.º 158",
      url: "https://www.bis.org/publ/bppdf/bispap158.htm",
      tier: "normativa",
      required: true,
      note: "Cómo planifica el sistema financiero la migración a criptografía poscuántica.",
    },
    {
      title: "A Graduate Course in Applied Cryptography",
      author: "Dan Boneh, Victor Shoup",
      year: 2023,
      publisher: "cryptobook.us (versión 0.6)",
      url: "https://toc.cryptobook.us/",
      tier: "académica",
      note: "Para profundizar con rigor matemático; de nivel universitario avanzado.",
    },
    {
      title: "Reglamento (UE) n.º 910/2014 (eIDAS)",
      author: "Parlamento Europeo y Consejo",
      year: 2014,
      publisher: "Diario Oficial de la Unión Europea",
      url: "https://eur-lex.europa.eu/eli/reg/2014/910/oj",
      tier: "normativa",
      note: "Los niveles legales de firma electrónica en la UE.",
    },
    {
      title: "Why I Wrote PGP",
      author: "Philip Zimmermann",
      year: 1991,
      publisher: "philzimmermann.com",
      url: "https://www.philzimmermann.com/EN/essays/WhyIWrotePGP.html",
      tier: "primaria",
      note: "El texto que resume la visión cypherpunk de la criptografía como derecho civil.",
    },
  ],
  caseStudy: {
    title: "El fallo de aleatoriedad de las wallets de Android (2013)",
    content: [
      "En agosto de 2013, varios usuarios de wallets de Bitcoin para Android vieron cómo sus fondos desaparecían. La causa no estaba en Bitcoin, sino en el generador de números aleatorios del sistema operativo: en ciertas condiciones producía valores repetidos. Las wallets usaban esos valores como nonce de sus firmas ECDSA, y dos firmas con el mismo nonce permiten calcular la clave privada con álgebra de secundaria.",
      "Desde la ingeniería, es el ejemplo perfecto de que la criptografía casi nunca se rompe por el algoritmo, sino por su implementación. La respuesta fue doble: parchear el generador y extender los nonces deterministas (RFC 6979), que no dependen de la aleatoriedad del sistema. Desde la economía, el coste del fallo recayó por completo en los usuarios: no había a quién reclamar.",
      "Desde la perspectiva legal y de banca, el caso anticipa una pregunta que hoy regulan MiCA y las normas de custodia: quién responde de la seguridad del software que gestiona las claves. Un custodio regulado debe demostrar controles sobre cómo genera y usa sus claves; un usuario con su propia wallet asume ese riesgo él solo.",
      "Desde la perspectiva cypherpunk, el episodio no invalida la autocustodia, pero recuerda que «ser tu propio banco» incluye elegir bien el software y el hardware en los que confías. Las wallets de código abierto y auditadas existen precisamente para que esa confianza se pueda verificar.",
    ],
  },
};
