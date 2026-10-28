/**
 * Exámenes de los módulos nuevos de Fundamentals y preguntas sobre las
 * lecciones añadidas a los módulos existentes.
 */
import type { QuizQuestion } from "./quizzes";

export const newQuizzes: Record<string, QuizQuestion[]> = {
  cryptography: [
    {
      q: "¿Qué propiedad hace inviable encontrar un dato a partir de su hash?",
      options: ["Resistencia a colisiones", "Resistencia a la preimagen", "Efecto avalancha", "Longitud fija"],
      answer: 1,
      explain: "La resistencia a la preimagen impide invertir el hash. La resistencia a colisiones impide encontrar dos datos con la misma huella.",
    },
    {
      q: "Cambias una sola letra de un texto. ¿Qué le pasa a su SHA-256?",
      options: [
        "Cambia solo el último carácter",
        "No cambia: las letras se ignoran",
        "Cambia en promedio la mitad de sus bits",
        "Se alarga un carácter",
      ],
      answer: 2,
      explain: "Es el efecto avalancha: un cambio mínimo de la entrada produce una huella sin relación aparente con la anterior.",
    },
    {
      q: "¿Qué permite verificar una firma digital?",
      options: [
        "Que el titular de la clave privada autorizó ese mensaje concreto",
        "La identidad legal del firmante",
        "Que el mensaje es verdadero",
        "Que el firmante tiene fondos",
      ],
      answer: 0,
      explain: "La firma demuestra el control de la clave sobre un mensaje concreto. La identidad legal exige otra capa, como eIDAS.",
    },
    {
      q: "¿Qué ventaja aportan las firmas Schnorr (BIP-340) frente a ECDSA?",
      options: [
        "Son resistentes a ordenadores cuánticos",
        "No necesitan clave privada",
        "Son el doble de largas y más seguras",
        "Permiten combinar las claves y firmas de varios firmantes en una sola",
      ],
      answer: 3,
      explain: "Su linealidad permite protocolos como MuSig2: una multifirma puede parecer una firma normal en la cadena.",
    },
    {
      q: "Un bloque tiene 4.000 transacciones. ¿Cuántos hashes necesita, como mínimo, una prueba de Merkle de una de ellas?",
      options: ["4.000", "2.000", "12", "1"],
      answer: 2,
      explain: "Hace falta un hash por nivel del árbol: log2(4.000) ≈ 12, porque 2^12 = 4.096.",
    },
    {
      q: "¿Qué ocurre si una wallet firma dos transacciones ECDSA con el mismo nonce?",
      options: [
        "Una de las dos se rechaza",
        "Se puede calcular la clave privada",
        "La comisión se duplica",
        "Nada, el nonce es público",
      ],
      answer: 1,
      explain: "Con dos firmas que comparten nonce, la clave privada se despeja con álgebra sencilla. Es lo que pasó con las wallets de Android en 2013.",
    },
    {
      q: "¿Qué algoritmo cuántico amenaza directamente las firmas de Bitcoin y Ethereum?",
      options: ["El de Grover", "El de Dijkstra", "SHA-3", "El de Shor"],
      answer: 3,
      explain: "Shor resuelve el logaritmo discreto en curvas elípticas. Grover solo da una ventaja cuadrática contra las funciones hash.",
    },
    {
      q: "¿Qué bitcoins están más expuestos a un futuro ataque cuántico?",
      options: [
        "Los de salidas cuya clave pública ya es visible en la cadena",
        "Los de direcciones nunca usadas",
        "Todos por igual",
        "Solo los que están en exchanges",
      ],
      answer: 0,
      explain: "Si la clave pública no se ha revelado, el atacante solo ve su hash. Las salidas P2PK y las direcciones reutilizadas muestran la clave.",
    },
  ],
  custody: [
    {
      q: "Tienes tus cripto en la cuenta de un exchange. ¿Quién controla las claves privadas?",
      options: ["Tú", "El exchange", "La red Bitcoin", "Tu banco"],
      answer: 1,
      explain: "Es custodia de terceros: tienes un derecho frente al exchange, no el control directo de los fondos.",
    },
    {
      q: "Una frase semilla de 24 palabras BIP-39 codifica:",
      options: [
        "Solo la última dirección usada",
        "Tu contraseña de la wallet",
        "256 bits de entropía más una suma de control",
        "La clave pública de la cuenta",
      ],
      answer: 2,
      explain: "24 palabras × 11 bits = 264 bits: 256 de entropía y 8 de suma de control. De ella se derivan todas las claves.",
    },
    {
      q: "Restauras tu semilla en otra wallet y no ves tus fondos. ¿Cuál es la causa más probable?",
      options: [
        "Te los han robado",
        "La semilla ha caducado",
        "Hay que pagar una comisión de restauración",
        "La nueva wallet usa otra ruta de derivación o falta la frase de paso",
      ],
      answer: 3,
      explain: "Con otra ruta (o sin la palabra 25) se derivan otras claves. Hay que elegir la misma configuración que la wallet original.",
    },
    {
      q: "En una multifirma 2 de 3 de Bitcoin, ¿qué hace falta además de dos semillas para recuperarla?",
      options: [
        "El descriptor o las tres claves públicas",
        "Nada más",
        "Permiso del fabricante",
        "La dirección de correo del creador",
      ],
      answer: 0,
      explain: "Sin las tres claves públicas no se puede reconstruir la dirección multifirma, aunque se tengan dos semillas.",
    },
    {
      q: "Según MiCA, los criptoactivos que custodia un CASP para sus clientes:",
      options: [
        "Forman parte del patrimonio del CASP",
        "Pueden prestarse libremente",
        "Deben estar segregados del patrimonio propio del CASP",
        "Están garantizados por el Banco de España",
      ],
      answer: 2,
      explain: "El artículo 75 exige segregación y un registro de posiciones de cada cliente, para protegerlos en caso de insolvencia.",
    },
    {
      q: "¿Qué falló en el robo a Bybit de febrero de 2025?",
      options: [
        "Se rompió la criptografía de Ethereum",
        "Los firmantes aprobaron una transacción distinta de la que mostraba una interfaz manipulada",
        "Un empleado publicó la semilla",
        "La multifirma solo pedía una firma",
      ],
      answer: 1,
      explain: "La interfaz de Safe{Wallet} estaba comprometida: los firmantes veían una operación rutinaria y firmaron un cambio de control de la wallet.",
    },
    {
      q: "Una web te pide firmar un mensaje EIP-712 de tipo «permit». ¿Qué puede autorizar?",
      options: [
        "Nada: los mensajes no mueven fondos",
        "Solo iniciar sesión",
        "Cambiar tu contraseña",
        "Que un tercero gaste tus tokens sin otra transacción tuya",
      ],
      answer: 3,
      explain: "Un permit es una aprobación de gasto firmada fuera de la cadena: si es maliciosa, permite vaciar ese token.",
    },
    {
      q: "En un plan de herencia de criptoactivos, ¿qué NO debe incluirse en el testamento?",
      options: ["Que existen criptoactivos", "La frase semilla", "Dónde están las instrucciones", "Quién debe acceder"],
      answer: 1,
      explain: "El testamento lo leen varias personas. Debe indicar dónde están las instrucciones y las copias, no contener la semilla.",
    },
  ],
  scaling: [
    {
      q: "¿Por qué no se escala una blockchain simplemente con bloques mucho más grandes?",
      options: [
        "Porque es técnicamente imposible",
        "Porque las comisiones subirían",
        "Porque ejecutar un nodo se encarece y menos personas pueden verificar la red",
        "Porque lo prohíbe MiCA",
      ],
      answer: 2,
      explain: "Es el trilema: más capacidad en la capa base exige más hardware y reduce la descentralización.",
    },
    {
      q: "¿Por qué una retirada nativa de un rollup optimista tarda unos 7 días?",
      options: [
        "Por el periodo en el que cualquiera puede presentar una prueba de fraude",
        "Porque Ethereum procesa las retiradas por orden",
        "Por motivos regulatorios",
        "Porque la prueba ZK tarda en generarse",
      ],
      answer: 0,
      explain: "El estado se considera válido salvo impugnación; hay que dar tiempo a que alguien demuestre un fraude.",
    },
    {
      q: "En L2BEAT, ¿qué caracteriza a una L2 en etapa 2?",
      options: [
        "Tiene más de 2.000 millones asegurados",
        "Su consejo de seguridad solo puede intervenir ante fallos demostrables en la cadena",
        "Tiene dos secuenciadores",
        "Lleva dos años en funcionamiento",
      ],
      answer: 1,
      explain: "La etapa mide cuánto depende la seguridad de personas: en la 2, las pruebas mandan y el consejo tiene un papel muy limitado.",
    },
    {
      q: "¿Qué introdujo EIP-4844 (Dencun, 2024)?",
      options: [
        "La prueba de participación",
        "Las cuentas inteligentes",
        "La quema de comisiones",
        "Los blobs: espacio de datos temporal y barato para los rollups",
      ],
      answer: 3,
      explain: "Los blobs tienen su propio mercado de comisiones y se borran tras unas dos semanas; abarataron mucho las L2.",
    },
    {
      q: "Una red publica sus datos en un comité externo en lugar de en Ethereum. L2BEAT la clasifica como:",
      options: ["Rollup", "Sidechain de Bitcoin", "Validium u optimium", "Appchain de Cosmos"],
      answer: 2,
      explain: "Si los datos no están en Ethereum, su seguridad depende de quien los guarda: deja de ser un rollup en sentido estricto.",
    },
    {
      q: "¿Qué permitió el robo de 625 millones al puente Ronin en 2022?",
      options: [
        "Un fallo en la criptografía de Ethereum",
        "Un ataque del 51 % a Ethereum",
        "Un error de un usuario",
        "Que el atacante consiguió 5 de las 9 claves de los validadores del puente",
      ],
      answer: 3,
      explain: "Bastaban cinco firmas para liberar los fondos, y varias claves estaban bajo el control de una misma organización.",
    },
    {
      q: "Mueves ETH a otra cadena con un puente de bloquear y emitir. ¿Qué recibes?",
      options: [
        "Una representación respaldada por el ETH bloqueado en el puente",
        "El mismo ETH, movido de cadena",
        "ETH nuevo emitido por Ethereum",
        "Un NFT",
      ],
      answer: 0,
      explain: "El token envuelto vale lo mismo mientras el puente conserve el ETH bloqueado y funcione correctamente.",
    },
    {
      q: "¿En qué se basa IBC para verificar mensajes entre cadenas?",
      options: [
        "En un comité de firmantes de confianza",
        "En clientes ligeros que verifican las cabeceras y pruebas de la otra cadena",
        "En un oráculo de precios",
        "En un servidor central de Cosmos",
      ],
      answer: 1,
      explain: "Cada cadena verifica el consenso de la otra, sin intermediarios que puedan firmar mensajes falsos.",
    },
  ],
  ecosystems: [
    {
      q: "¿Qué hace Proof of History en Solana?",
      options: [
        "Sustituye al consenso de los validadores",
        "Guarda el historial completo en cada wallet",
        "Ofrece un reloj verificable para ordenar las transacciones antes del consenso",
        "Calcula las comisiones",
      ],
      answer: 2,
      explain: "Es una secuencia de hashes que demuestra el paso del tiempo; el consenso lo siguen alcanzando los validadores.",
    },
    {
      q: "¿Qué permite a Solana ejecutar transacciones en paralelo?",
      options: [
        "Que cada transacción declara de antemano las cuentas que leerá y escribirá",
        "Que usa varias blockchains",
        "Que no tiene contratos",
        "Que los bloques duran una hora",
      ],
      answer: 0,
      explain: "Si dos transacciones no tocan las mismas cuentas, pueden ejecutarse a la vez sin conflictos.",
    },
    {
      q: "¿Cuál es la contrapartida principal del diseño de Solana?",
      options: [
        "Comisiones muy altas",
        "No admite tokens",
        "Finalidad de una semana",
        "Requisitos de hardware altos para los validadores",
      ],
      answer: 3,
      explain: "El rendimiento se consigue con servidores potentes y mucho ancho de banda, lo que limita quién puede validar.",
    },
    {
      q: "¿Qué distingue a Polkadot de Cosmos?",
      options: [
        "Polkadot no tiene token",
        "Polkadot ofrece seguridad compartida a través de su cadena central",
        "Cosmos usa prueba de trabajo",
        "Cosmos no permite comunicar cadenas",
      ],
      answer: 1,
      explain: "En Cosmos cada cadena se asegura con su propio staking; en Polkadot, la relay chain valida a las demás.",
    },
    {
      q: "En un producto de «DeFi sobre Bitcoin», ¿qué es lo primero que conviene averiguar?",
      options: ["Su APY", "Su logo", "Quién custodia los bitcoins depositados", "Cuántos seguidores tiene"],
      answer: 2,
      explain: "Muchos productos emiten una representación contra bitcoins custodiados por un tercero o una federación.",
    },
    {
      q: "Alastria es:",
      options: [
        "Un consorcio español que opera redes blockchain con empresas, universidades y administraciones",
        "Una stablecoin del Banco de España",
        "Una L2 de Ethereum",
        "Un exchange regulado por la CNMV",
      ],
      answer: 0,
      explain: "Reúne desde 2017 a socios públicos y privados y trabaja, entre otras cosas, en identidad digital.",
    },
    {
      q: "¿Cuándo tiene sentido una blockchain frente a una base de datos tradicional?",
      options: [
        "Siempre: es más rápida",
        "Cuando hay una entidad en la que todos confían",
        "Cuando se quieren guardar muchos datos",
        "Cuando varias partes que no confían del todo entre sí necesitan un registro que nadie pueda alterar solo",
      ],
      answer: 3,
      explain: "Si hay un tercero de confianza, una base de datos con auditoría es más barata y rápida.",
    },
    {
      q: "¿Qué mide el coeficiente de Nakamoto?",
      options: [
        "El número de transacciones por segundo",
        "El número mínimo de entidades que tendrían que coludir para comprometer la red",
        "El precio del token",
        "El número de desarrolladores",
      ],
      answer: 1,
      explain: "Cuanto más alto, más difícil es que unos pocos actores controlen un subsistema crítico como la producción de bloques.",
    },
  ],
  "money-bitcoin": [
    {
      q: "Gastas un UTXO de 0,5 BTC para pagar 0,3 BTC. ¿Qué ocurre con el resto?",
      options: [
        "Se queda en el UTXO original",
        "Se crea una salida de cambio hacia ti; lo que no asignes es comisión",
        "Se devuelve automáticamente a tu banco",
        "Se pierde",
      ],
      answer: 1,
      explain: "Los UTXO se gastan enteros. La transacción crea el pago y el cambio; la diferencia entre entradas y salidas es la comisión.",
    },
    {
      q: "¿Cuál es el subsidio por bloque desde el halving de abril de 2024?",
      options: ["6,25 BTC", "50 BTC", "1,5625 BTC", "3,125 BTC"],
      answer: 3,
      explain: "Se reduce a la mitad cada 210.000 bloques. El próximo halving, previsto para 2028, lo dejará en 1,5625 BTC.",
    },
  ],
  blockchain: [
    {
      q: "En un sistema BFT clásico, ¿qué proporción de participantes deshonestos se puede tolerar?",
      options: ["Menos de un tercio", "Menos de la mitad", "Hasta dos tercios", "Cualquiera"],
      answer: 0,
      explain: "Lamport, Shostak y Pease demostraron que el acuerdo exige que más de dos tercios sean honestos.",
    },
    {
      q: "¿Qué le pasa a un validador de Ethereum que firma dos bloques distintos para el mismo slot?",
      options: [
        "Cobra doble recompensa",
        "Nada, se elige uno al azar",
        "Sufre slashing: pierde parte de su depósito y es expulsado",
        "Se le cobra una multa en euros",
      ],
      answer: 2,
      explain: "Es una falta demostrable en la cadena y el protocolo la castiga automáticamente.",
    },
  ],
  ethereum: [
    {
      q: "¿Qué permite EIP-7702, activada con Pectra en mayo de 2025?",
      options: [
        "Que una cuenta externa delegue su ejecución en el código de un contrato",
        "Que los validadores voten con su DNI",
        "Que Ethereum vuelva a la prueba de trabajo",
        "Que los blobs se guarden para siempre",
      ],
      answer: 0,
      explain: "La cuenta conserva su dirección y gana funciones de wallet inteligente: agrupar operaciones, gas patrocinado, límites.",
    },
    {
      q: "¿Qué aportó PeerDAS, activado en Fusaka (diciembre de 2025)?",
      options: [
        "Transacciones privadas",
        "Que los nodos comprueben la disponibilidad de los blobs muestreando fragmentos",
        "Un nuevo token",
        "La eliminación de las comisiones",
      ],
      answer: 1,
      explain: "Al no tener que descargar todos los blobs, la red puede admitir muchos más, lo que abarata las L2.",
    },
  ],
  "smart-contracts": [
    {
      q: "En un contrato con proxy, ¿qué cambia al actualizarlo?",
      options: [
        "La dirección del contrato",
        "Los saldos de los usuarios",
        "La implementación a la que el proxy reenvía las llamadas",
        "Nada, los contratos no se actualizan",
      ],
      answer: 2,
      explain: "El proxy conserva dirección y estado; la actualización apunta a otro código. Por eso importa quién controla esa función.",
    },
    {
      q: "En ERC-4337, ¿qué hace un paymaster?",
      options: [
        "Mina los bloques",
        "Custodia las claves del usuario",
        "Audita los contratos",
        "Paga el gas de una operación en nombre del usuario",
      ],
      answer: 3,
      explain: "Permite que una app cubra el gas o que el usuario lo pague en otro token.",
    },
  ],
  defi: [
    {
      q: "¿Por qué el precio instantáneo de un DEX es un mal oráculo?",
      options: [
        "Porque se puede manipular con un flash loan en la misma transacción",
        "Porque siempre es más alto",
        "Porque está en otra cadena",
        "Porque cambia cada semana",
      ],
      answer: 0,
      explain: "Un atacante mueve el precio, lo usa en otro protocolo y lo devuelve, todo en una transacción.",
    },
    {
      q: "En un ataque sándwich, el atacante:",
      options: [
        "Roba la clave privada de la víctima",
        "Compra justo antes de la víctima y vende justo después",
        "Bloquea la red",
        "Cambia el contrato del DEX",
      ],
      answer: 1,
      explain: "Aprovecha el deslizamiento de la orden de la víctima. Un deslizamiento máximo bajo y las mempools privadas lo reducen.",
    },
  ],
  tokenization: [
    {
      q: "¿Qué permite el régimen piloto DLT de la UE (Reglamento 2022/858)?",
      options: [
        "Emitir stablecoins sin licencia",
        "Evitar MiCA",
        "Que infraestructuras de mercado usen DLT para negociar y liquidar valores con algunas dispensas",
        "Tokenizar cualquier activo sin límite de tamaño",
      ],
      answer: 2,
      explain: "Es un banco de pruebas para valores tradicionales en DLT, con límites de tamaño por instrumento y por infraestructura.",
    },
    {
      q: "¿Qué invierte un fondo monetario tokenizado como BUIDL?",
      options: ["Bitcoins", "Acciones tecnológicas", "Obras de arte", "Efectivo, letras del Tesoro de EE. UU. y repos"],
      answer: 3,
      explain: "Es deuda pública a corto plazo de siempre; lo nuevo es el registro y la transferencia en la cadena.",
    },
  ],
  regulation: [
    {
      q: "Cambias 1 BTC por ETH sin pasar por euros. En el IRPF, esa operación:",
      options: [
        "Es una permuta que genera ganancia o pérdida patrimonial",
        "No tributa hasta que pases a euros",
        "Solo tributa si superas 50.000 €",
        "Tributa como rendimiento del trabajo",
      ],
      answer: 0,
      explain: "Intercambiar un criptoactivo por otro es una transmisión: hay que calcular la diferencia entre su valor de transmisión y el de adquisición.",
    },
    {
      q: "¿Qué exige la GENIUS Act estadounidense (2025) a los emisores de stablecoins de pago?",
      options: [
        "Pagar intereses a los tenedores",
        "Respaldo 1:1 con activos líquidos y reembolso a la par",
        "Registrarse en la ESMA",
        "Usar solo la red Bitcoin",
      ],
      answer: 1,
      explain: "Además prohíbe que el emisor pague intereses al tenedor, igual que MiCA para los tokens de dinero electrónico.",
    },
  ],
  building: [
    {
      q: "En una dApp, ¿quién firma las transacciones del usuario?",
      options: ["El servidor de la web", "La librería wagmi", "La wallet del usuario", "El contrato"],
      answer: 2,
      explain: "La web prepara la llamada con viem o wagmi, pero la firma siempre la hace la wallet, que guarda las claves.",
    },
    {
      q: "¿Qué describe el ABI de un contrato?",
      options: [
        "Su saldo",
        "Quién lo desplegó",
        "Su código fuente",
        "Sus funciones y eventos, para poder codificar llamadas y leer respuestas",
      ],
      answer: 3,
      explain: "Es la interfaz en JSON que usan las librerías para hablar con el contrato. Foundry lo genera al compilar.",
    },
  ],
};
