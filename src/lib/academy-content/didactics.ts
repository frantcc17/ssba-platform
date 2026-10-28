/**
 * Plantilla didáctica de las lecciones del currículo base: pregunta guía,
 * ejemplo resuelto, práctica sobre la cadena real y errores frecuentes.
 * Indexado por slug del módulo y título exacto de la lección (un test comprueba
 * que toda lección tenga su pregunta, su práctica y sus errores).
 */
import type { LessonSection } from "../academy";

export type Didactics = Pick<LessonSection, "question" | "example" | "practice" | "mistakes">;

export const lessonDidactics: Record<string, Record<string, Didactics>> = {
  "money-bitcoin": {
    "Breve historia del dinero": {
      question: "¿Por qué aceptas un billete de 20 € que no está respaldado por nada físico?",
      practice: [
        "Busca en la web del BCE la serie del agregado monetario M3 de la zona euro (portal de datos del BCE, «Monetary aggregates»).",
        "Anota cuánto ha crecido en los últimos 10 años y compáralo con la emisión de Bitcoin en el mismo periodo (consulta el suministro en mempool.space o en un explorador).",
        "Escribe en tres líneas qué función del dinero cumple mejor cada uno.",
      ],
      mistakes: [
        "«El euro está respaldado por oro.» No: desde 1971 las grandes divisas son fiduciarias; el oro de los bancos centrales es una reserva, no un respaldo convertible.",
        "«Dinero es lo mismo que moneda física.» La mayor parte del dinero son anotaciones en bancos comerciales, no billetes.",
      ],
    },
    "El problema del doble gasto": {
      question: "Si te envío una foto digital, me sigo quedando con ella. ¿Cómo se envía dinero digital sin quedarse una copia?",
      example: {
        title: "Un doble gasto frustrado",
        steps: [
          "Ana tiene 1 BTC y firma dos transacciones con esa misma salida: una a Berta y otra a Carlos.",
          "Ambas llegan a la red. Los nodos aceptan la primera que ven en su mempool y rechazan la segunda porque gasta una salida ya comprometida.",
          "Un minero incluye una de las dos en un bloque. En cuanto ese bloque se propaga, la otra transacción deja de ser válida para toda la red.",
          "Resultado: solo un destinatario recibe el bitcoin, sin que ningún banco haya arbitrado.",
        ],
      },
      practice: [
        "Abre mempool.space y observa la sección de transacciones pendientes (mempool).",
        "Elige una transacción reciente y comprueba cuántas confirmaciones tiene.",
        "Anota por qué un comerciante esperaría más confirmaciones para un pago grande que para un café.",
      ],
      mistakes: [
        "«Bitcoin evita el doble gasto con cifrado.» Lo evita con un orden único de transacciones acordado por consenso; la criptografía firma, no ordena.",
        "«Una transacción en la mempool ya es definitiva.» Hasta que entra en un bloque puede ser sustituida o descartada.",
      ],
    },
    "El whitepaper de Bitcoin": {
      question: "¿Qué tenía de nuevo un documento de nueve páginas que no inventaba ninguna pieza criptográfica?",
      practice: [
        "Descarga el whitepaper desde bitcoin.org/bitcoin.pdf y lee las secciones 1 a 5 (unos 20 minutos).",
        "Localiza la frase en la que Nakamoto define una moneda electrónica como «una cadena de firmas digitales».",
        "En un explorador, abre el bloque 0 (génesis) y busca el titular de The Times en su transacción coinbase.",
      ],
      mistakes: [
        "«El whitepaper explica el límite de 21 millones.» El límite está en el código; el documento no lo menciona expresamente.",
        "«Bitcoin se diseñó como reserva de valor.» El título habla de «efectivo electrónico entre pares»: la tesis de reserva de valor llegó después.",
      ],
    },
    "Claves, wallets y propiedad": {
      question: "Si pierdes el móvil donde tienes tu wallet, ¿has perdido tus bitcoins?",
      practice: [
        "Instala una wallet de pruebas en signet o testnet (por ejemplo, Sparrow en modo signet) y genera una semilla de 12 palabras.",
        "Recibe unos sats de prueba desde un faucet de signet y localiza la transacción en mempool.space/signet.",
        "Borra la wallet y restáurala solo con la semilla: comprueba que el saldo reaparece.",
      ],
      mistakes: [
        "«La wallet guarda los bitcoins.» Guarda las claves; los bitcoins están en la cadena.",
        "«Una foto de la semilla en la nube es una copia de seguridad.» Es un punto de robo: la semilla se guarda offline.",
        "«Un exchange es una wallet.» Es un custodio: si no tienes las claves, tienes un derecho de cobro frente a él.",
      ],
    },
  },
  blockchain: {
    "Bloques, hashing y encadenamiento": {
      question: "¿Cómo puede saber cualquiera, en segundos, que nadie ha cambiado una transacción de hace diez años?",
      example: {
        title: "Lo que cuesta alterar un bloque",
        steps: [
          "Calcula el SHA-256 de «hola» y de «Hola» en cualquier calculadora de hash: los resultados no se parecen en nada.",
          "En un bloque, el hash de la cabecera depende de todas sus transacciones a través de la raíz de Merkle.",
          "El bloque siguiente incluye ese hash. Si cambias una transacción, cambia la raíz, cambia el hash del bloque y el siguiente deja de apuntar a él.",
          "Para que la cadena vuelva a ser válida tendrías que rehacer el trabajo de ese bloque y de todos los posteriores más deprisa que el resto de la red.",
        ],
      },
      practice: [
        "En mempool.space abre el último bloque y localiza su hash, el hash del bloque anterior y la raíz de Merkle.",
        "Abre el bloque anterior y comprueba que su hash coincide con el que apuntaba el bloque actual.",
        "Cuenta cuántos ceros iniciales tiene el hash: es la huella visible de la prueba de trabajo.",
      ],
      mistakes: [
        "«Los datos de una blockchain están cifrados.» Están encadenados por hashes y son públicos; el hash no oculta nada, detecta cambios.",
        "«Un bloque se puede editar si se tiene permiso.» No hay permisos: solo rehaciendo la cadena con más trabajo o participación que la red.",
      ],
    },
    "Consenso: PoW vs PoS": {
      question: "Si cualquiera puede unirse a la red, ¿cómo se impide que alguien cree mil identidades falsas y decida el historial?",
      practice: [
        "Consulta el hashrate actual de Bitcoin en mempool.space (sección Mining).",
        "Consulta el número de validadores activos y el ETH en staking en beaconcha.in.",
        "Compara qué recurso escaso protege cada red: energía y hardware frente a capital en staking.",
      ],
      mistakes: [
        "«PoS es más seguro que PoW» (o al revés). Protegen con recursos distintos y tienen modos de fallo distintos; no hay una respuesta absoluta.",
        "«En PoS los ricos minan.» En PoS no hay minado: los validadores proponen y atestiguan bloques, y pueden perder parte de su depósito si actúan mal.",
      ],
    },
    "Nodos y la red P2P": {
      question: "¿Quién decide qué reglas sigue Bitcoin si no hay un servidor central?",
      practice: [
        "Consulta en bitnodes.io (o en el mapa de nodos de mempool.space) cuántos nodos públicos hay y en qué países.",
        "Busca los requisitos de Bitcoin Core para ejecutar un nodo completo (espacio en disco, ancho de banda).",
        "Anota qué ganarías ejecutando tu propio nodo frente a usar el de un tercero.",
      ],
      mistakes: [
        "«Los mineros deciden las reglas.» Los nodos completos las aplican: un bloque que las incumple se rechaza, lo haya minado quien lo haya minado.",
        "«Un nodo necesita un ordenador potente.» Un nodo completo de Bitcoin funciona en hardware modesto; lo exigente es minar.",
      ],
    },
    "Forks y finalidad": {
      question: "Si dos mineros encuentran un bloque a la vez, ¿cuál es el bueno?",
      practice: [
        "Busca en un explorador un bloque huérfano o una reorganización reciente (mempool.space muestra los bloques «stale»).",
        "En beaconcha.in localiza la última época finalizada de Ethereum y anota cuánto tiempo hace.",
        "Compara: ¿cuánto hay que esperar en cada red para considerar un pago irreversible?",
      ],
      mistakes: [
        "«Un hard fork siempre crea una moneda nueva.» Solo si una parte de la red se niega a actualizar; la mayoría de hard forks de Ethereum no dividieron la red.",
        "«La finalidad de Bitcoin es absoluta tras 6 bloques.» Es probabilística: revertirla es carísimo, no imposible.",
      ],
    },
  },
  ethereum: {
    "Cuentas y la EVM": {
      question: "¿En qué se diferencia tu dirección de Ethereum de la dirección de un contrato como Uniswap?",
      practice: [
        "Abre etherscan.io y busca la dirección de un contrato conocido, como el token USDC.",
        "Compara su pestaña «Contract» con la de una cuenta normal: la cuenta externa no tiene código.",
        "Anota su saldo, su nonce y si el código está verificado.",
      ],
      mistakes: [
        "«Un contrato puede iniciar una transacción por sí solo.» Solo reacciona a llamadas; toda transacción empieza en una cuenta con clave.",
        "«La EVM es un servidor de la Ethereum Foundation.» Es una especificación que cada nodo ejecuta localmente.",
      ],
    },
    "Gas y transacciones": {
      question: "¿Por qué la misma transferencia cuesta 0,10 $ un día y 5 $ otro?",
      example: {
        title: "Coste de una transferencia simple",
        steps: [
          "Una transferencia de ETH consume 21.000 unidades de gas.",
          "Supón una tarifa base de 8 gwei y una propina de 1 gwei: 21.000 × 9 = 189.000 gwei.",
          "189.000 gwei = 0,000189 ETH. Con ETH a 3.000 $, la transacción cuesta unos 0,57 $.",
          "De esos 9 gwei por unidad, los 8 de la tarifa base se queman; solo la propina llega al validador.",
        ],
      },
      practice: [
        "Consulta la tarifa base actual en etherscan.io/gastracker.",
        "Abre una transacción reciente y localiza «Gas Used», «Base Fee» y «Burnt Fees».",
        "Calcula a mano su coste y compáralo con el que muestra Etherscan.",
      ],
      mistakes: [
        "«El gas es una moneda.» Es una unidad de trabajo; se paga en ETH.",
        "«Si una transacción falla, no pagas.» Pagas el gas consumido hasta el fallo.",
      ],
    },
    "El modelo de world computer": {
      question: "Si todos los nodos ejecutan todo, ¿no es el ordenador más lento del mundo?",
      practice: [
        "Consulta en etherscan.io el número de transacciones diarias de Ethereum.",
        "Compáralo con las de una L2 grande (por ejemplo, Base o Arbitrum) en L2BEAT, sección Activity.",
        "Anota qué se gana y qué se pierde al ejecutar fuera de la cadena principal.",
      ],
      mistakes: [
        "«Ethereum sirve para guardar archivos grandes.» Guardar datos en la cadena es carísimo; se usan almacenamientos externos y se guarda solo su hash.",
        "«World computer significa que es rápido.» Significa que es verificable por cualquiera, a costa de velocidad.",
      ],
    },
    "De Ethereum a las L2": {
      question: "¿Cómo puede una red ser más barata que Ethereum y heredar su seguridad?",
      practice: [
        "Abre L2BEAT y ordena los rollups por valor asegurado.",
        "Elige uno y revisa su «stage» (0, 1 o 2) y sus riesgos: quién puede actualizar el contrato y si hay pruebas de fraude o de validez activas.",
        "Anota cuánto tardaría una retirada a Ethereum y por qué.",
      ],
      mistakes: [
        "«Todas las L2 son igual de seguras que Ethereum.» Depende de su etapa de madurez: muchas aún tienen consejos que pueden actualizar el sistema.",
        "«Una sidechain es una L2.» Una sidechain tiene su propio consenso; un rollup publica sus datos y pruebas en Ethereum.",
      ],
    },
  },
  "smart-contracts": {
    "Qué es un smart contract": {
      question: "Si un contrato no tiene abogado ni juez, ¿quién garantiza que se cumple?",
      practice: [
        "Abre remix.ethereum.org y carga el contrato de ejemplo «Storage».",
        "Compílalo y despliégalo en la máquina virtual de Remix.",
        "Llama a store(42) y después a retrieve(): comprueba que el estado persiste entre llamadas.",
      ],
      mistakes: [
        "«Un smart contract es un contrato legal.» Es código; puede o no tener efectos jurídicos según el acuerdo que lo acompañe.",
        "«Es inteligente.» Hace exactamente lo que está escrito, incluidos sus errores.",
      ],
    },
    "Fundamentos de Solidity": {
      question: "¿Por qué guardar un número en un contrato cuesta más que sumarlo?",
      example: {
        title: "Un contador mínimo",
        steps: [
          "Declara una variable de estado: uint256 public count; (vive en storage).",
          "Escribe function increment() external { count += 1; } — modifica storage y cuesta gas.",
          "Escribe function double(uint256 x) external pure returns (uint256) { return x * 2; } — no lee ni escribe estado.",
          "Llamar a double desde fuera de la cadena es gratis; increment requiere una transacción firmada.",
        ],
      },
      practice: [
        "En Remix, escribe el contador anterior y despliégalo.",
        "Llama a increment() tres veces y observa el gas de cada transacción en la consola.",
        "Añade un evento Incremented(uint256 newValue) y comprueba que aparece en los logs.",
      ],
      mistakes: [
        "«private oculta el dato.» Todo el storage es público y legible; private solo restringe el acceso desde otros contratos.",
        "«Una función view cuesta gas.» Solo si la llama otra transacción; consultada desde fuera es gratuita.",
      ],
    },
    "Estándares ERC-20 / 721 / 1155": {
      question: "¿Cómo sabe tu wallet mostrar un token que nunca ha visto antes?",
      practice: [
        "Genera un ERC-20 en wizard.openzeppelin.com con las opciones Mintable y Pausable.",
        "Ábrelo en Remix, despliégalo y llama a balanceOf con tu dirección.",
        "Busca en Etherscan el contrato de un NFT conocido y localiza las funciones ownerOf y tokenURI.",
      ],
      mistakes: [
        "«Un NFT contiene la imagen.» Normalmente contiene un enlace (tokenURI) a unos metadatos que apuntan a la imagen.",
        "«approve es inofensivo.» Una aprobación ilimitada permite al contrato mover todos tus tokens; revísalas con revoke.cash.",
      ],
    },
    "Patrones y errores comunes": {
      question: "¿Cómo se pierden 60 millones de dólares con una línea de código mal ordenada?",
      practice: [
        "Lee el resumen del hackeo de The DAO (2016) en el repositorio de casos de Rekt News o en la web de Ethereum.",
        "Escribe en Remix una función withdraw vulnerable (envía antes de poner el saldo a cero).",
        "Corrígela aplicando checks-effects-interactions y explica qué ha cambiado.",
      ],
      mistakes: [
        "«Solidity ≥0.8 ya protege de todo.» Protege de desbordamientos aritméticos, no de reentrancy ni de errores de permisos.",
        "«Una auditoría garantiza que no hay fallos.» Reduce el riesgo; muchos protocolos auditados han sido hackeados.",
      ],
    },
  },
  defi: {
    "AMMs y DEXs": {
      question: "¿Cómo se puede comprar un token sin que nadie esté vendiendo en ese momento?",
      example: {
        title: "Un swap en un pool x · y = k",
        steps: [
          "El pool tiene 100 ETH y 300.000 USDC: k = 30.000.000.",
          "Quieres vender 10 ETH. El pool pasa a tener 110 ETH, así que debe quedarse con 30.000.000 / 110 ≈ 272.727 USDC.",
          "Recibes 300.000 − 272.727 = 27.273 USDC (antes de comisiones): 2.727 USDC por ETH.",
          "El precio de mercado era 3.000: ese 9 % de diferencia es el deslizamiento, mayor cuanto más grande es la orden frente al pool.",
        ],
      },
      practice: [
        "Abre app.uniswap.org y simula (sin ejecutar) un swap pequeño y otro grande del mismo par.",
        "Anota el «price impact» que muestra en cada caso.",
        "Busca ese pool en info.uniswap.org y compara su liquidez con el tamaño de tu orden.",
      ],
      mistakes: [
        "«El AMM fija el precio de mercado.» Lo siguen los arbitrajistas, que corrigen el pool cuando se desvía de otros mercados.",
        "«Dar liquidez es un rendimiento sin riesgo.» Expone a pérdida impermanente si los precios divergen.",
      ],
    },
    "Lending y borrowing": {
      question: "¿Cómo te presta dinero alguien que no sabe quién eres?",
      example: {
        title: "Cuándo te liquidan",
        steps: [
          "Depositas 10 ETH a 3.000 $ (30.000 $) con un umbral de liquidación del 80 %.",
          "Pides prestados 18.000 USDC. Health factor = 30.000 × 0,8 / 18.000 = 1,33.",
          "Si el ETH cae a 2.250 $, el colateral vale 22.500 $: 22.500 × 0,8 / 18.000 = 1,0.",
          "Por debajo de ese precio cualquiera puede liquidar parte de tu deuda y quedarse tu colateral con descuento.",
        ],
      },
      practice: [
        "Entra en app.aave.com en modo lectura y elige un mercado (por ejemplo, USDC en Ethereum).",
        "Anota su tasa de utilización y los tipos de depósito y de préstamo.",
        "Explica por qué el tipo de préstamo sube cuando la utilización se acerca al 100 %.",
      ],
      mistakes: [
        "«DeFi presta sin garantías.» Casi todo el préstamo DeFi está sobrecolateralizado; la excepción son los flash loans.",
        "«Si baja el precio te avisan.» No hay aviso: la liquidación la ejecuta cualquiera en cuanto el contrato lo permite.",
      ],
    },
    Stablecoins: {
      question: "¿Qué hay detrás de una moneda que promete valer siempre un dólar?",
      practice: [
        "En defillama.com/stablecoins consulta la capitalización de las cinco mayores stablecoins.",
        "Clasifica cada una por su respaldo: reservas fiat, colateral cripto o algoritmo.",
        "Busca el último informe de reservas de una de ellas y anota quién lo firma y con qué fecha.",
      ],
      mistakes: [
        "«Todas las stablecoins son iguales.» Su riesgo depende por completo de lo que las respalda y de quién custodia las reservas.",
        "«Una stablecoin algorítmica es estable por diseño.» TerraUSD perdió su paridad en mayo de 2022 en pocos días.",
      ],
    },
    "Rendimiento y riesgo": {
      question: "Si un protocolo paga un 20 % anual, ¿quién lo está pagando?",
      practice: [
        "En DefiLlama, sección Yields, filtra por stablecoins y ordena por APY.",
        "Elige el rendimiento más alto y averigua su origen: comisiones, intereses o emisión de tokens.",
        "Revisa si el protocolo ha sufrido algún hackeo en rekt.news o en la sección Hacks de DefiLlama.",
      ],
      mistakes: [
        "«TVL alto significa seguro.» Mide cuánto dinero hay, no la calidad del código ni del diseño.",
        "«El APY es lo que vas a ganar.» Es una tasa instantánea: cambia con la demanda y suele incluir tokens que pueden perder valor.",
      ],
    },
  },
  tokenization: {
    "Activos del mundo real (RWA)": {
      question: "¿Qué gana un fondo de deuda pública por vivir en una blockchain?",
      practice: [
        "Abre app.rwa.xyz y anota el valor total de activos tokenizados (excluidas stablecoins).",
        "Identifica las tres categorías con más valor y sus principales emisores.",
        "Elige un producto y comprueba en qué cadenas está desplegado.",
      ],
      mistakes: [
        "«Tokenizar hace líquido cualquier activo.» La liquidez depende de que haya compradores; el token solo facilita el intercambio.",
        "«Un RWA es un activo descentralizado.» Depende de un emisor, un custodio y un marco legal.",
      ],
    },
    "NFTs más allá del arte": {
      question: "¿Qué tienen en común una entrada de concierto, un título universitario y un inmueble?",
      practice: [
        "Busca en OpenSea o en un explorador un NFT de tipo entrada o certificado (no artístico).",
        "Abre su tokenURI y lee los metadatos.",
        "Anota qué verifica el NFT y qué sigue dependiendo del emisor.",
      ],
      mistakes: [
        "«Tener el NFT es tener los derechos de autor.» Solo si la licencia del emisor lo dice expresamente.",
        "«Un NFT no se puede falsificar.» El token sí es único, pero cualquiera puede crear otro con la misma imagen: hay que verificar el contrato emisor.",
      ],
    },
    "Representación on-chain": {
      question: "Si el token dice que el edificio es tuyo, ¿qué pasa si el registro de la propiedad dice otra cosa?",
      practice: [
        "Lee la página de la especificación ERC-3643 (erc3643.org) y localiza cómo se comprueba la identidad del receptor.",
        "Compara su función transfer con la de un ERC-20 estándar.",
        "Anota tres situaciones en las que el emisor podría bloquear una transferencia.",
      ],
      mistakes: [
        "«El token sustituye al registro legal.» Solo si la ley lo reconoce; en la mayoría de casos el token refleja un derecho registrado fuera.",
        "«Un token de valor puede circular libremente.» Los valores regulados tienen restricciones de quién puede tenerlos.",
      ],
    },
    "Casos de uso reales": {
      question: "¿Qué productos tokenizados ya mueven miles de millones y cuáles siguen siendo pilotos?",
      practice: [
        "En rwa.xyz busca el fondo BUIDL de BlackRock y anota su valor y sus cadenas.",
        "Busca un caso europeo (por ejemplo, una emisión de bonos digitales de un banco o del BEI).",
        "Compara su tamaño y anota qué problema concreto resolvió la tokenización en cada uno.",
      ],
      mistakes: [
        "«Tokenización es una tendencia futura.» Ya hay productos regulados en producción.",
        "«Toda la tokenización usa blockchains públicas.» Muchos pilotos bancarios usan redes permisionadas.",
      ],
    },
  },
  regulation: {
    "MiCA en perspectiva": {
      question: "Desde el 1 de julio de 2026, ¿qué tiene que tener un exchange para darte servicio en España?",
      practice: [
        "Abre el registro provisional de MiCA en la web de la ESMA (Interim MiCA Register).",
        "Busca un exchange que uses y comprueba si figura como CASP autorizado y por qué país.",
        "Anota qué servicios tiene autorizados (custodia, intercambio, transferencia…).",
      ],
      mistakes: [
        "«MiCA regula Bitcoin.» Regula a quien emite o presta servicios sobre criptoactivos; el protocolo Bitcoin no tiene emisor.",
        "«Haber pedido la licencia basta para operar.» Desde el fin del periodo transitorio, la ESMA exige la autorización concedida.",
      ],
    },
    "AML / KYC": {
      question: "¿Por qué un exchange te pide el DNI si la blockchain ya es pública?",
      practice: [
        "Lee la sección de criptoactivos de la guía del GAFI para proveedores de activos virtuales (actualización de 2021).",
        "Busca en la web del SEPBLAC qué obligaciones tienen los proveedores de criptoactivos en España.",
        "Haz una lista de los datos que la Travel Rule exige que viajen con una transferencia.",
      ],
      mistakes: [
        "«La blockchain es anónima.» Es seudónima: las direcciones se pueden vincular a personas con análisis on-chain.",
        "«El KYC solo sirve para Hacienda.» Su finalidad principal es prevenir el blanqueo y la financiación del terrorismo.",
      ],
    },
    "Clasificación de tokens": {
      question: "¿Es lo mismo un token de gobernanza, una stablecoin y una acción tokenizada?",
      example: {
        title: "Clasificar tres tokens",
        steps: [
          "Token A: referenciado 1:1 al euro y canjeable a la par → EMT (e-money token).",
          "Token B: referenciado a una cesta de dólar, euro y oro → ART (token referenciado a activos).",
          "Token C: da derecho a dividendos de una sociedad → instrumento financiero: queda fuera de MiCA y se rige por MiFID II.",
          "Si no es ninguno de los anteriores (por ejemplo, un token de utilidad), es un «otro criptoactivo» del título II de MiCA.",
        ],
      },
      practice: [
        "Lee las directrices de la ESMA sobre la calificación de criptoactivos como instrumentos financieros.",
        "Aplica el test a un token que conozcas y escribe tu conclusión en cinco líneas.",
        "Compara con la clasificación que hizo su emisor en su white paper, si lo tiene.",
      ],
      mistakes: [
        "«Llamarlo token de utilidad lo saca de la regulación de valores.» Cuenta lo que es económicamente, no cómo se llama.",
        "«Toda stablecoin es un EMT.» Solo si está referenciada a una única divisa oficial.",
      ],
    },
    "Compliance en la práctica": {
      question: "¿Qué hace cada día el equipo de cumplimiento de un exchange?",
      practice: [
        "Descarga el white paper MiCA de un criptoactivo (los publica la ESMA en su registro).",
        "Localiza los apartados obligatorios: emisor, derechos, riesgos, tecnología e impacto ambiental.",
        "Redacta el índice de un white paper para un token ficticio siguiendo esa estructura.",
      ],
      mistakes: [
        "«Compliance es solo papeleo.» Incluye monitorizar transacciones, gestionar riesgos y responder ante el supervisor.",
        "«Las DAO no tienen obligaciones.» Si alguien presta un servicio regulado, la autoridad buscará a un responsable identificable.",
      ],
    },
  },
  building: {
    "Entorno de desarrollo con Foundry": {
      question: "¿Qué herramientas usan los equipos profesionales para escribir y probar contratos?",
      practice: [
        "Instala Foundry siguiendo book.getfoundry.sh (foundryup).",
        "Crea un proyecto con forge init mi-proyecto y explora las carpetas src, test y script.",
        "Ejecuta forge build y forge test sobre el contrato de ejemplo Counter.",
      ],
      mistakes: [
        "«Remix sirve para proyectos serios.» Es ideal para aprender; para proyectos reales se usan Foundry o Hardhat con control de versiones.",
        "«Instalar dependencias con copiar y pegar.» Usa forge install para fijar versiones exactas.",
      ],
    },
    "Tu primer contrato": {
      question: "¿Cuál es el contrato más pequeño que resuelve un problema real?",
      practice: [
        "Escribe un contrato de «libro de visitas»: cualquiera deja un mensaje y se guarda con su dirección.",
        "Emite un evento por cada mensaje.",
        "Compílalo con forge build y corrige los avisos del compilador.",
      ],
      mistakes: [
        "«Más funciones es mejor.» Cada función es superficie de ataque; empieza por lo mínimo.",
        "«Guardar textos largos en storage es normal.» Es caro: guarda hashes o usa eventos.",
      ],
    },
    "Tests y despliegue": {
      question: "¿Cómo demuestras que tu contrato hace lo que dice antes de que maneje dinero real?",
      practice: [
        "Escribe un test unitario y uno de fuzzing para tu libro de visitas.",
        "Consigue ETH de prueba en un faucet de Sepolia.",
        "Despliega con forge script y verifica el contrato en sepolia.etherscan.io.",
      ],
      mistakes: [
        "«Si compila, funciona.» Compilar solo comprueba la sintaxis y los tipos.",
        "«Probar en mainnet con poco dinero es suficiente.» Para eso existen las testnets y los forks locales.",
      ],
    },
    "Publica una mini dApp": {
      question: "¿Qué necesita alguien que no sabe programar para usar tu contrato?",
      practice: [
        "Crea un frontend mínimo (Scaffold-ETH 2 es un buen punto de partida) conectado a tu contrato de Sepolia.",
        "Añade un botón para conectar la wallet y otro para dejar un mensaje.",
        "Publica el frontend y añade al README la dirección del contrato verificado.",
      ],
      mistakes: [
        "«El frontend es la dApp.» La lógica y los fondos están en el contrato; la web es una interfaz sustituible.",
        "«Guardar la clave del despliegue en el frontend.» Nunca: las firmas las hace la wallet del usuario.",
      ],
    },
  },
};
