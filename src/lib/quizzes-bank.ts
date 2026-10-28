/**
 * Preguntas adicionales de los exámenes de Fundamentals. Se suman a las de
 * `quizzes.ts` para que cada examen tenga 8 preguntas: con 3, el aprobado
 * (70 %) dependía de un solo fallo.
 *
 * Reparto: cada pregunta comprueba un objetivo del módulo, y la respuesta
 * correcta cambia de posición para que no se pueda acertar por patrón.
 */
import type { QuizQuestion } from "./quizzes";

export const extraQuizzes: Record<string, QuizQuestion[]> = {
  "money-bitcoin": [
    {
      q: "¿Cuál de las tres funciones del dinero cumple peor Bitcoin hoy, según la mayoría de economistas?",
      options: ["Medio de intercambio", "Depósito de valor", "Unidad de cuenta", "Ninguna: las cumple todas por igual"],
      answer: 2,
      explain:
        "Su volatilidad hace que casi nadie fije precios en bitcoins. Como depósito de valor y medio de intercambio entre particulares funciona mejor.",
    },
    {
      q: "¿Qué hizo el «Nixon Shock» de 1971?",
      options: [
        "Creó el sistema de Bretton Woods",
        "Suspendió la convertibilidad del dólar en oro",
        "Introdujo el euro como moneda de reserva",
        "Prohibió el dinero electrónico",
      ],
      answer: 1,
      explain:
        "Desde entonces las grandes divisas son dinero fiduciario puro: no representan ningún activo físico.",
    },
    {
      q: "¿Qué contiene en realidad una wallet de Bitcoin?",
      options: [
        "Los bitcoins del usuario",
        "Una copia completa de la blockchain",
        "La identidad del titular verificada por un banco",
        "Las claves privadas que controlan los fondos",
      ],
      answer: 3,
      explain:
        "Los bitcoins existen como entradas en el registro de la red. La wallet guarda las claves que permiten firmar su gasto.",
    },
    {
      q: "Pierdes tu hardware wallet pero conservas la frase semilla BIP-39 de 24 palabras. ¿Qué ocurre?",
      options: [
        "Puedes recuperar todas las direcciones en otra wallet compatible",
        "Los fondos se pierden: estaban en el dispositivo",
        "Tienes que pedir al fabricante que los restaure",
        "Solo recuperas la última dirección usada",
      ],
      answer: 0,
      explain:
        "Todas las claves de una wallet HD se derivan de la semilla, así que basta con ella para reconstruirlas en otro dispositivo.",
    },
    {
      q: "¿Por qué el bloque génesis de Bitcoin incluye un titular de The Times del 3 de enero de 2009?",
      options: [
        "Porque era obligatorio citar una fuente de prensa",
        "Para financiar la red con publicidad",
        "Como prueba de que no se minó antes de esa fecha",
        "Para identificar a Satoshi Nakamoto",
      ],
      answer: 2,
      explain:
        "Un titular de ese día no podía conocerse antes. Además, su contenido (un segundo rescate bancario) era un comentario político.",
    },
  ],
  blockchain: [
    {
      q: "Si alguien modifica una transacción de un bloque antiguo, ¿qué ocurre?",
      options: [
        "Nada: los bloques antiguos no se verifican",
        "Cambia el hash de ese bloque y se rompe el enlace con todos los siguientes",
        "Solo cambia la marca de tiempo",
        "La red acepta el cambio si lo firma un minero",
      ],
      answer: 1,
      explain:
        "Cada bloque incluye el hash del anterior. Alterar uno cambia su hash y obliga a rehacer todos los posteriores, lo que en PoW exige rehacer su trabajo.",
    },
    {
      q: "¿Qué hace un nodo completo que no hace un nodo ligero?",
      options: [
        "Valida por sí mismo todas las reglas y todas las transacciones",
        "Mina bloques",
        "Guarda solo las cabeceras de los bloques",
        "Necesita permiso de la red para conectarse",
      ],
      answer: 0,
      explain:
        "El nodo completo no confía en nadie: comprueba cada bloque contra las reglas de consenso. Minar es una función aparte.",
    },
    {
      q: "Un cambio de reglas que los nodos antiguos siguen aceptando como válido es:",
      options: ["Un hard fork", "Un ataque del 51 %", "Un soft fork", "Una reorganización"],
      answer: 2,
      explain:
        "Un soft fork endurece las reglas, así que los bloques nuevos siguen siendo válidos para los nodos sin actualizar. SegWit (2017) es un ejemplo.",
    },
    {
      q: "En el problema de los generales bizantinos, ¿qué se busca?",
      options: [
        "Cifrar los mensajes entre generales",
        "Elegir un líder permanente",
        "Que los mensajes lleguen más rápido",
        "Que los participantes honestos acuerden lo mismo aunque haya traidores",
      ],
      answer: 3,
      explain:
        "Es el problema de fondo de toda blockchain: consenso entre partes que no confían entre sí y entre las que puede haber deshonestas.",
    },
    {
      q: "¿Por qué en Bitcoin se suele esperar a 6 confirmaciones para pagos grandes?",
      options: [
        "Porque la ley lo exige",
        "Porque revertir 6 bloques exigiría rehacer su trabajo y es muy improbable",
        "Porque las comisiones se cobran tras 6 bloques",
        "Porque antes la transacción no es visible",
      ],
      answer: 1,
      explain:
        "La finalidad en PoW es probabilística: cada bloque añadido encima hace exponencialmente más caro revertir la transacción.",
    },
  ],
  ethereum: [
    {
      q: "Una transacción usa 21.000 de gas, la tarifa base es 10 gwei y la propina 2 gwei. ¿Cuánto pagas?",
      options: ["21.000 gwei", "210.000 gwei", "252.000 gwei", "42.000 gwei"],
      answer: 2,
      explain: "21.000 × (10 + 2) = 252.000 gwei, es decir, 0,000252 ETH. La parte de la tarifa base se quema.",
    },
    {
      q: "¿Por qué la ejecución de la EVM tiene que ser determinista?",
      options: [
        "Para que todos los nodos lleguen exactamente al mismo estado",
        "Para que las transacciones sean más baratas",
        "Para poder ejecutar código en cualquier lenguaje",
        "Para ocultar el código de los contratos",
      ],
      answer: 0,
      explain:
        "Miles de nodos reejecutan cada transacción. Si el resultado pudiera variar entre ellos, no habría consenso sobre el estado.",
    },
    {
      q: "¿Qué ventaja principal tiene un rollup ZK frente a uno optimista?",
      options: [
        "Es siempre más barato",
        "No necesita publicar datos en Ethereum",
        "No tiene secuenciador",
        "Las retiradas no esperan el periodo de disputa de unos 7 días",
      ],
      answer: 3,
      explain:
        "El rollup ZK publica una prueba de validez, así que no hace falta esperar a que alguien pueda impugnar el estado.",
    },
    {
      q: "Desde The Merge (2022), ¿cómo se elige quién propone cada bloque de Ethereum?",
      options: [
        "Por prueba de trabajo",
        "Por sorteo entre validadores con 32 ETH en staking",
        "Lo decide la Ethereum Foundation",
        "Por orden de llegada de las transacciones",
      ],
      answer: 1,
      explain: "Ethereum pasó a prueba de participación: los validadores depositan ETH y el protocolo elige al proponente de cada slot.",
    },
    {
      q: "¿Qué identifica de forma única una transacción en un explorador como Etherscan?",
      options: ["La dirección del remitente", "El número de bloque", "Su hash", "El precio del gas"],
      answer: 2,
      explain: "El hash de la transacción es su identificador único; el bloque y la dirección pueden compartirse con muchas otras.",
    },
  ],
  "smart-contracts": [
    {
      q: "¿Qué estándar usarías para una colección de 10.000 obras de arte únicas?",
      options: ["ERC-20", "ERC-721", "ERC-4626", "ERC-2612"],
      answer: 1,
      explain: "ERC-721 asigna un identificador único a cada token. ERC-1155 también serviría si se mezclaran tipos fungibles.",
    },
    {
      q: "En Solidity, ¿dónde se guardan los datos que deben persistir entre transacciones?",
      options: ["En memory", "En calldata", "En la pila", "En storage"],
      answer: 3,
      explain: "storage es el estado permanente del contrato y es la parte más cara de escribir; memory y calldata desaparecen al terminar la llamada.",
    },
    {
      q: "Una función que envía ETH antes de actualizar el saldo del usuario es vulnerable a:",
      options: ["Reentrancy", "Front-running", "Desbordamiento aritmético", "Firma duplicada"],
      answer: 0,
      explain:
        "El receptor puede volver a llamar a la función antes de que el saldo se actualice. El patrón checks-effects-interactions actualiza primero el estado.",
    },
    {
      q: "¿Qué se suele hacer para que una función solo la pueda llamar el administrador?",
      options: [
        "Ocultar su nombre",
        "Declararla private",
        "Añadir un modificador de control de acceso, como onlyOwner",
        "Cobrar una comisión alta",
      ],
      answer: 2,
      explain:
        "private solo impide llamarla desde otros contratos, no oculta nada. El control de acceso se comprueba con un modificador sobre msg.sender.",
    },
    {
      q: "¿Para qué sirve emitir eventos en un contrato?",
      options: [
        "Para cambiar el estado más barato",
        "Para que aplicaciones externas sigan lo que ocurre sin leer todo el estado",
        "Para cifrar los datos",
        "Para pagar el gas por adelantado",
      ],
      answer: 1,
      explain: "Los eventos quedan en los logs de la transacción. Exploradores, wallets e indexadores los leen para mostrar actividad.",
    },
  ],
  defi: [
    {
      q: "Un pool tiene 100 ETH y 300.000 USDC (x · y = k). ¿Qué precio marca para el ETH?",
      options: ["3.000 USDC", "300 USDC", "30.000 USDC", "1.000 USDC"],
      answer: 0,
      explain: "El precio instantáneo es la relación entre reservas: 300.000 / 100 = 3.000 USDC por ETH.",
    },
    {
      q: "En un protocolo de préstamo, una posición se liquida cuando:",
      options: [
        "El usuario lo pide",
        "Pasa un plazo fijo",
        "El tipo de interés baja",
        "Su health factor cae por debajo de 1",
      ],
      answer: 3,
      explain:
        "El health factor compara el colateral ajustado por riesgo con la deuda. Por debajo de 1, cualquiera puede liquidar parte de la posición.",
    },
    {
      q: "¿Qué respalda a una stablecoin como USDC?",
      options: [
        "Otros criptoactivos sobrecolateralizados",
        "Reservas en efectivo y deuda pública a corto plazo",
        "Un algoritmo que emite y quema un token gemelo",
        "Nada: su precio es libre",
      ],
      answer: 1,
      explain: "Es una stablecoin respaldada por reservas fiat. DAI usa colateral cripto, y TerraUSD era algorítmica.",
    },
    {
      q: "Un protocolo ofrece un 40 % anual en stablecoins sin explicar de dónde sale. ¿Qué es lo más prudente?",
      options: [
        "Entrar: el riesgo de una stablecoin es nulo",
        "Entrar solo si el TVL es alto",
        "Identificar la fuente del rendimiento antes de depositar",
        "Esperar a que suba al 60 %",
      ],
      answer: 2,
      explain:
        "Un rendimiento sostenible sale de comisiones o intereses pagados por alguien. Si no se puede explicar, suele venir de emisión de tokens o de riesgo oculto.",
    },
    {
      q: "¿Qué es un flash loan?",
      options: [
        "Un préstamo sin colateral que se devuelve en la misma transacción",
        "Un préstamo con tipo de interés variable",
        "Un préstamo garantizado con NFTs",
        "Un préstamo entre bancos centrales",
      ],
      answer: 0,
      explain: "Si no se devuelve en la misma transacción, todo se revierte. Se usa para arbitraje y, también, en muchos ataques.",
    },
  ],
  tokenization: [
    {
      q: "Al tokenizar un inmueble, ¿qué NO cambia por sí solo?",
      options: [
        "La forma de registrar quién tiene cada fracción",
        "La posibilidad de fraccionar la propiedad",
        "La velocidad de liquidación de una compraventa",
        "El derecho legal que el token representa",
      ],
      answer: 3,
      explain:
        "El token solo representa el derecho si el marco jurídico y el contrato lo reconocen. La tecnología cambia el registro, no el derecho.",
    },
    {
      q: "¿Qué añade ERC-3643 frente a un ERC-20 normal?",
      options: [
        "Transferencias más baratas",
        "Comprobación de identidad y elegibilidad antes de cada transferencia",
        "Metadatos con imagen",
        "Compatibilidad con Bitcoin",
      ],
      answer: 1,
      explain: "Vincula cada wallet a una identidad verificada y bloquea las transferencias a quien no cumpla los requisitos del emisor.",
    },
    {
      q: "¿Qué tipo de activo tokenizado ha concentrado más valor on-chain en 2025-2026?",
      options: [
        "Deuda pública estadounidense y fondos monetarios",
        "Obras de arte",
        "Derechos de autor musicales",
        "Bonos de carbono",
      ],
      answer: 0,
      explain:
        "Los fondos de letras del Tesoro tokenizados (como BUIDL de BlackRock) y el crédito privado lideran según RWA.xyz. Consulta la cifra actual en su panel.",
    },
    {
      q: "Una entrada de concierto como NFT aporta sobre todo:",
      options: [
        "Que nadie pueda revenderla nunca",
        "Que sea gratuita",
        "Autenticidad verificable y control programable de la reventa",
        "Que el concierto no se pueda cancelar",
      ],
      answer: 2,
      explain: "El emisor puede programar reglas de reventa y cualquiera puede verificar que la entrada es auténtica.",
    },
    {
      q: "¿Qué es un oráculo de prueba de reservas en tokenización?",
      options: [
        "Un servicio que publica en la cadena si el activo que respalda los tokens existe",
        "Un auditor que firma los contratos",
        "Un tipo de wallet fría",
        "Un mercado secundario",
      ],
      answer: 0,
      explain: "Conecta el registro on-chain con el activo real: si las reservas bajan, el contrato puede detectarlo.",
    },
  ],
  regulation: [
    {
      q: "Desde el 1 de julio de 2026, ¿qué necesita un exchange para dar servicio a clientes de la UE?",
      options: [
        "Haber solicitado la licencia MiCA",
        "Tener la autorización MiCA concedida como CASP",
        "Estar registrado en cualquier país del mundo",
        "Nada, si opera desde fuera de la UE",
      ],
      answer: 1,
      explain: "Terminaron los periodos transitorios y la ESMA aclaró que una solicitud pendiente no equivale a autorización.",
    },
    {
      q: "Un token referenciado a una cesta de divisas y oro es, según MiCA:",
      options: ["Un EMT", "Un instrumento financiero", "Un ART (token referenciado a activos)", "Un NFT"],
      answer: 2,
      explain: "El EMT se refiere a una sola divisa oficial. Si la referencia es una cesta o incluye otros activos, es un ART.",
    },
    {
      q: "¿Qué hace un exchange con la información KYC de sus clientes?",
      options: [
        "La publica en la blockchain",
        "La vende a terceros",
        "No la necesita si es descentralizado",
        "Verifica su identidad y la usa para detectar y reportar operaciones sospechosas",
      ],
      answer: 3,
      explain: "Es sujeto obligado de la normativa antiblanqueo: identifica, vigila y comunica al supervisor (en España, el SEPBLAC).",
    },
    {
      q: "Un residente en España con 60.000 € en cripto en un exchange extranjero a 31 de diciembre debe:",
      options: [
        "Presentar el modelo 721",
        "No hacer nada si no ha vendido",
        "Presentar el modelo 100 solo",
        "Comunicarlo a la CNMV",
      ],
      answer: 0,
      explain: "El modelo 721 es informativo y obligatorio por encima de 50.000 € en el extranjero, aunque no haya ventas ese año.",
    },
    {
      q: "¿Qué organismo supervisa en España a los proveedores de servicios de criptoactivos bajo MiCA?",
      options: ["El Banco de España", "La CNMV", "La Agencia Tributaria", "El SEPBLAC"],
      answer: 1,
      explain: "La CNMV es la autoridad competente para los CASP. El Banco de España supervisa a los emisores de stablecoins (ART y EMT).",
    },
  ],
  building: [
    {
      q: "¿Qué comando de Foundry compila el proyecto?",
      options: ["forge build", "cast compile", "anvil start", "forge deploy"],
      answer: 0,
      explain: "forge build compila; forge test ejecuta las pruebas; anvil levanta una red local y cast interactúa con contratos.",
    },
    {
      q: "En un test de fuzzing, ¿qué hace Foundry?",
      options: [
        "Revisa el estilo del código",
        "Despliega en mainnet",
        "Genera muchas entradas aleatorias para intentar romper una propiedad",
        "Mide la velocidad de la red",
      ],
      answer: 2,
      explain: "El fuzzer prueba cientos de valores por ti y te da el caso concreto que hace fallar el test.",
    },
    {
      q: "¿Para qué sirve verificar un contrato en Etherscan tras desplegarlo?",
      options: [
        "Para que sea más barato usarlo",
        "Para que cualquiera pueda leer el código fuente y comprobar que coincide con el desplegado",
        "Para impedir que nadie lo use",
        "Es obligatorio para que funcione",
      ],
      answer: 1,
      explain: "Sin verificar, solo se ve bytecode. Verificado, cualquiera puede auditar lo que hace antes de usarlo.",
    },
    {
      q: "¿Qué nunca debes subir al repositorio de tu dApp?",
      options: ["Los tests", "El README", "El ABI del contrato", "La clave privada de despliegue"],
      answer: 3,
      explain: "Una clave en un repositorio público se vacía en minutos. Usa variables de entorno o un keystore cifrado.",
    },
    {
      q: "¿Qué hace un frontend de dApp para enviar una transacción?",
      options: [
        "Pide al usuario que la firme en su wallet",
        "La firma con una clave guardada en el servidor",
        "La envía por correo al contrato",
        "La aprueba un administrador",
      ],
      answer: 0,
      explain: "La firma siempre ocurre en la wallet del usuario; la web solo prepara la transacción y la envía a la red.",
    },
  ],
};
