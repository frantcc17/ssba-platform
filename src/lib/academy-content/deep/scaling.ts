/** Subtemas desarrollados de Escalabilidad e interoperabilidad: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const scalingDeep: Record<string, Subtopic[]> = {
  "El trilema de escalabilidad": [
    s("Seguridad, descentralización y escalabilidad", [
      "La idea, popularizada por Vitalik Buterin, es que una blockchain difícilmente puede maximizar a la vez tres propiedades: seguridad (resistir ataques), descentralización (que muchos participantes independientes puedan verificar) y escalabilidad (procesar muchas transacciones).",
      "No es un teorema, sino una intuición de ingeniería: casi todas las formas sencillas de ganar una propiedad sacrifican otra. El interés está en las técnicas que consiguen escalar sin perder las otras dos.",
    ]),
    s("Por qué no basta con bloques más grandes", [
      "Más transacciones por bloque significan más datos que descargar, más cálculo que verificar y más estado que guardar. Si ejecutar un nodo exige un servidor caro, menos personas lo hacen, y la red depende de unos pocos operadores.",
      "La guerra de los bloques de Bitcoin (2015-2017) giró exactamente en torno a esta pregunta, y terminó con la escisión de Bitcoin Cash, que eligió bloques mayores.",
    ]),
    s("Escalar la capa base", [
      "Algunas redes, como Solana, aceptan requisitos de hardware altos a cambio de un gran rendimiento en una sola cadena. Otras optimizan el cliente para hacer más con el mismo hardware, como ejecutar transacciones en paralelo o reducir el estado.",
      "Ethereum también escala su capa base, con aumentos graduales del límite de gas, pero con la restricción explícita de que un nodo debe poder ejecutarse en hardware modesto.",
    ]),
    s("Canales de pago y Lightning", [
      "En un canal de pago, dos usuarios bloquean fondos en una transacción de la cadena y después se pagan intercambiando, fuera de ella, actualizaciones firmadas del reparto. Solo la apertura y el cierre tocan la cadena.",
      "Lightning, propuesta por Joseph Poon y Thaddeus Dryja en 2016, enlaza canales en una red, de modo que se puede pagar a alguien a través de intermediarios que no pueden quedarse los fondos. Funciona muy bien para pagos, pero no para aplicaciones generales como DeFi.",
    ]),
    s("Sidechains", [
      "Una sidechain es una blockchain independiente, con su propio consenso, conectada a otra mediante un puente. Puede ser rápida y barata, pero su seguridad es la de sus propios validadores, no la de la cadena principal.",
      "Muchas redes que se presentan como L2 son, técnicamente, sidechains. La diferencia importa: en una sidechain, si los validadores se coordinan, pueden robar los fondos puenteados.",
    ]),
    s("Plasma", [
      "Plasma, propuesto en 2017, publicaba en Ethereum solo compromisos del estado de una cadena secundaria, no sus datos. Si el operador se comportaba mal, los usuarios debían salir demostrando sus saldos.",
      "Su problema era la disponibilidad de datos: si el operador ocultaba los datos, los usuarios no podían construir sus pruebas. Los rollups resolvieron ese problema publicando los datos en la cadena principal.",
    ]),
    s("Sharding", [
      "El sharding reparte el trabajo de la red entre grupos de nodos, de modo que cada uno procesa solo una parte. Ethereum planeó durante años un sharding de ejecución, pero en 2020 cambió a una estrategia centrada en los rollups y en un sharding solo de datos (danksharding).",
      "Otras redes, como NEAR, sí reparten la ejecución entre fragmentos. Es un enfoque potente pero complejo, sobre todo para la comunicación entre fragmentos.",
    ]),
    s("La estrategia centrada en rollups", [
      "Ethereum ha elegido mantener una capa base segura y descentralizada que garantiza la disponibilidad de datos y la liquidación, y dejar la ejecución masiva a los rollups. Es la llamada hoja de ruta centrada en rollups.",
      "Su éxito depende de dos cosas: que los rollups maduren hasta no depender de operadores de confianza y que la fragmentación entre ellos no rompa la experiencia del usuario.",
    ]),
  ],

  "Rollups optimistas y ZK": [
    s("Qué publica un rollup en Ethereum", [
      "Un rollup ejecuta transacciones fuera de Ethereum y publica en un contrato de la capa 1 dos cosas: los datos comprimidos de las transacciones, para que cualquiera pueda reconstruir el estado, y un compromiso del nuevo estado (su raíz).",
      "El contrato custodia los fondos depositados en el rollup y solo permite retirarlos según el estado que considera válido. Cómo decide qué estado es válido es lo que distingue los dos tipos de rollup.",
    ]),
    s("Pruebas de fraude", [
      "En un rollup optimista, el estado publicado se acepta salvo que alguien demuestre que es incorrecto durante un periodo de disputa, normalmente de siete días. Basta un único verificador honesto que vigile y presente la prueba.",
      "Las pruebas de fraude interactivas dividen el cálculo en disputa en mitades sucesivas hasta aislar un único paso, que sí se ejecuta en Ethereum. Así una disputa sobre millones de operaciones se resuelve con un coste pequeño.",
    ]),
    s("Pruebas de validez", [
      "En un rollup ZK, cada lote va acompañado de una prueba criptográfica de que la transición de estado es correcta. El contrato de Ethereum verifica la prueba y, si es válida, acepta el estado sin periodo de disputa.",
      "Generar la prueba es costoso y exige hardware especializado, pero verificarla es barato y constante. El itinerario Conocimiento cero explica cómo funcionan estas pruebas.",
    ]),
    s("Tiempos de retirada", [
      "En un rollup optimista, una retirada nativa a Ethereum espera el periodo de disputa, unos siete días. En un rollup ZK, espera a que se genere y verifique la prueba del lote, normalmente horas o menos.",
      "Los puentes rápidos y los intents permiten salir en minutos: un intermediario adelanta el dinero con su propia liquidez y cobra después. Es cómodo, pero añade el riesgo de ese intermediario.",
    ]),
    s("zkEVM y compatibilidad", [
      "Un zkEVM genera pruebas de validez de la ejecución de la EVM, de modo que los contratos de Ethereum funcionan sin reescribirse. Vitalik Buterin propuso clasificarlos por tipos según su grado de equivalencia con Ethereum: desde idénticos a nivel de protocolo hasta compatibles solo con el lenguaje Solidity.",
      "Cuanto más equivalente, más fácil migrar aplicaciones y herramientas; cuanto menos, más eficiente puede ser la generación de pruebas.",
    ]),
    s("Secuenciadores e inclusión forzosa", [
      "Casi todos los rollups tienen un único secuenciador que ordena las transacciones y ofrece confirmaciones casi instantáneas. Si cae, el rollup se detiene; si censura, puede ignorar a un usuario.",
      "La inclusión forzosa permite enviar una transacción directamente al contrato del rollup en Ethereum, obligando al secuenciador a incluirla tras un plazo. Es la garantía mínima de que un usuario puede salir aunque el operador no quiera.",
    ]),
    s("Las etapas de L2BEAT", [
      "L2BEAT clasifica los rollups en tres etapas. En la etapa 0, el sistema depende en gran medida de sus operadores. En la 1, las pruebas funcionan y los usuarios pueden salir sin permiso, pero un consejo de seguridad puede intervenir. En la 2, el consejo solo puede actuar ante fallos demostrables en la cadena.",
      "La etapa es la medida más útil de cuánta confianza en personas exige un rollup. A octubre de 2026, buena parte del valor de las L2 sigue en sistemas de etapa 0 o 1.",
    ]),
    s("Riesgos de actualización", [
      "Los contratos de un rollup suelen ser actualizables. Si un administrador puede cambiarlos sin retraso, puede cambiar las reglas, incluidas las de retirada. L2BEAT muestra para cada red la «ventana de salida»: cuánto tiempo tienen los usuarios para retirarse si se anuncia una actualización.",
      "Una ventana de salida de 30 días o más, como exige la etapa 2, da a los usuarios una protección real frente a cambios no deseados.",
    ]),
  ],

  "Disponibilidad de datos y blobs": [
    s("El problema de la disponibilidad de datos", [
      "Para salir de un rollup sin ayuda del operador, o para demostrar un fraude, hay que poder reconstruir su estado, y para eso hacen falta los datos de todas sus transacciones. Si el operador publicara solo el nuevo estado y ocultara los datos, nadie podría demostrar sus saldos.",
      "Garantizar que los datos se han publicado y son accesibles es el problema de la disponibilidad de datos. Publicarlos es, además, el principal coste de un rollup.",
    ]),
    s("Calldata: la solución original", [
      "Hasta 2024, los rollups publicaban sus datos como calldata de transacciones normales, a 16 unidades de gas por byte. Competían por el espacio de bloque con todas las demás transacciones de Ethereum, así que sus costes subían con la congestión de la capa 1.",
      "La compresión de datos fue una de las grandes optimizaciones de esa época: cuanto menos se publicaba, más barato era el rollup.",
    ]),
    s("Blobs (EIP-4844)", [
      "Dencun introdujo en marzo de 2024 los blobs: bloques de datos de unos 128 KB que viajan con los bloques de Ethereum, tienen su propio mercado de comisiones y se borran tras unas dos semanas. No son accesibles para los contratos, solo su compromiso.",
      "Como basta con que los datos hayan estado disponibles el tiempo suficiente para verificar y disputar, no hace falta guardarlos para siempre. Las comisiones de las L2 cayeron en muchos casos más de un 90 %.",
    ]),
    s("El mercado de los blobs", [
      "Los blobs tienen una tarifa base propia que funciona como la de EIP-1559: si se usan menos blobs que el objetivo, su precio baja de forma exponencial; si se usan más, sube. Durante largos periodos, el precio de los blobs ha estado cerca del mínimo.",
      "Cuando la demanda de blobs supera la capacidad, su precio sube con rapidez. Por eso aumentar el número de blobs por bloque es la palanca principal para mantener baratas las L2.",
    ]),
    s("Muestreo de disponibilidad", [
      "Con códigos de borrado, un dato se amplía con redundancia de forma que basta con la mitad de los fragmentos para reconstruirlo. Si muchos nodos piden fragmentos al azar y todos los reciben, es casi seguro que el dato completo está disponible.",
      "Es el principio de PeerDAS, activado en Fusaka, y de las capas de disponibilidad especializadas. Permite aumentar la capacidad de datos sin que cada nodo tenga que descargarlo todo.",
    ]),
    s("Capas de disponibilidad alternativas", [
      "Celestia, EigenDA o Avail ofrecen disponibilidad de datos más barata que Ethereum. Celestia es una blockchain dedicada exclusivamente a ordenar y publicar datos con muestreo; EigenDA usa operadores que aseguran con restaking.",
      "Un rollup que publica sus datos en otra capa hereda la seguridad de esa capa para la disponibilidad. Es más barato, pero ya no depende solo de Ethereum.",
    ]),
    s("Validiums, optimiums y comités", [
      "Cuando una red usa pruebas de validez pero guarda los datos fuera de Ethereum, se llama validium; si usa pruebas de fraude, optimium. Muchos confían los datos a un comité de entidades conocidas que firman que los tienen.",
      "Si el comité oculta los datos, los usuarios no pueden reconstruir sus saldos, aunque las pruebas impidan un estado falso. Por eso L2BEAT no los clasifica como rollups.",
    ]),
    s("Rollups soberanos", [
      "Un rollup soberano publica sus datos en una capa de disponibilidad, pero no tiene un contrato de liquidación en otra cadena: sus propios nodos deciden qué estado es válido, igual que en una blockchain independiente.",
      "Gana independencia y flexibilidad para actualizarse, a costa de no heredar de ninguna otra cadena la seguridad de su ejecución.",
    ]),
  ],

  "Puentes y sus hackeos": [
    s("Bloquear y emitir", [
      "En el modelo más común, el usuario bloquea un activo en un contrato de la cadena de origen y el puente emite una representación (un token envuelto) en la de destino. Para volver, se quema la representación y se libera el original.",
      "El token envuelto vale lo mismo que el original solo mientras el contrato de origen conserve los fondos y el puente funcione correctamente. Si el puente es hackeado, la representación puede quedarse sin respaldo.",
    ]),
    s("Quemar y emitir", [
      "Cuando el emisor de un token controla su emisión en varias cadenas, puede moverlo quemándolo en una y emitiéndolo en otra, sin fondos bloqueados. Circle lo hace con USDC mediante su protocolo CCTP.",
      "Así el usuario recibe el token nativo en la cadena de destino, no una representación. Cuando existe esta opción, suele ser preferible a un token envuelto por un tercero.",
    ]),
    s("Redes de liquidez e intents", [
      "En lugar de mover el activo, el usuario expresa su intención («quiero 100 USDC en Base a cambio de mis 100 USDC en Arbitrum») y un intermediario se la cumple al instante con su propia liquidez. Después, el intermediario recupera sus fondos por la vía lenta.",
      "Es rápido y barato para el usuario. El riesgo lo asume el intermediario, y el estándar ERC-7683 busca que distintos protocolos compartan este modelo.",
    ]),
    s("Quién verifica los mensajes", [
      "El punto crítico de un puente es cómo se verifica que el depósito ocurrió en la otra cadena. Puede hacerlo un grupo de validadores o firmantes, una red de oráculos, un cliente ligero de la otra cadena o una prueba criptográfica.",
      "Cuanto menos dependa de un grupo pequeño de firmantes, más difícil es robarlo. Los puentes basados en clientes ligeros o pruebas ZK son los más seguros, pero también los más complejos.",
    ]),
    s("Ronin (2022)", [
      "En marzo de 2022, el puente de Ronin, la cadena del juego Axie Infinity, perdió unos 625 millones de dólares. Bastaban cinco de nueve firmas para liberar fondos, y el atacante consiguió cuatro comprometiendo a la empresa desarrolladora y la quinta por un permiso antiguo que nadie había revocado.",
      "El robo tardó seis días en descubrirse. El FBI lo atribuyó a un grupo vinculado a Corea del Norte. Es el ejemplo de referencia de un puente con pocas claves concentradas en la misma organización.",
    ]),
    s("Wormhole y Nomad (2022)", [
      "En febrero de 2022, un atacante explotó un fallo en la verificación de firmas del puente Wormhole entre Solana y Ethereum y emitió unos 120.000 ETH envueltos sin respaldo, unos 320 millones de dólares. La empresa matriz repuso los fondos.",
      "En agosto de 2022, un error de inicialización en el puente Nomad hizo que cualquier mensaje se considerara válido. Cientos de usuarios copiaron la transacción del primer atacante y vaciaron unos 190 millones en horas.",
    ]),
    s("Cómo evaluar un puente", [
      "Antes de usar un puente conviene preguntarse quién puede liberar los fondos bloqueados, cuántas claves o validadores harían falta para robarlos, si están realmente separados, si el puente tiene límites de valor y monitorización y qué pasa si se detiene.",
      "L2BEAT y otras herramientas analizan el modelo de seguridad de los principales puentes. Para cantidades grandes, el puente nativo del rollup, aunque sea lento, suele ser la opción más segura.",
    ]),
    s("Fondos robados y trazabilidad", [
      "Tras los grandes robos, los fondos suelen moverse por mezcladores y puentes para ocultar su origen. Los emisores de stablecoins pueden congelar direcciones, y las empresas de análisis de cadena rastrean los movimientos.",
      "En 2022, el Tesoro estadounidense sancionó a Tornado Cash por su uso en el blanqueo de estos fondos; en 2024 un tribunal de apelación concluyó que sus contratos inmutables no podían sancionarse. El caso muestra que los puentes son también un problema jurídico.",
    ]),
  ],

  "Mensajería entre cadenas": [
    s("De mover tokens a enviar mensajes", [
      "Un puente de tokens es un caso particular de algo más general: enviar un mensaje verificable de una cadena a otra. Con mensajería entre cadenas, un contrato puede pedir un préstamo en una red usando como garantía activos depositados en otra, o una DAO puede votar en una cadena y ejecutar en varias.",
      "La aplicación deja de vivir en una sola cadena y pasa a ser un sistema distribuido entre varias, con todos los retos de coordinación que eso implica.",
    ]),
    s("IBC: clientes ligeros", [
      "El protocolo IBC del ecosistema Cosmos es el ejemplo más puro: cada cadena ejecuta un cliente ligero de la otra, verifica sus cabeceras y sus pruebas de Merkle, y acepta los mensajes sin firmantes intermedios. Está en funcionamiento desde 2021.",
      "Funciona muy bien entre cadenas con finalidad rápida y diseñadas para ello. Conectar con cadenas de consenso muy distinto, como Ethereum, es más costoso.",
    ]),
    s("Protocolos basados en oráculos y validadores", [
      "En el mundo de Ethereum y las cadenas heterogéneas dominan protocolos como Chainlink CCIP, LayerZero, Wormhole o Hyperlane. Usan redes de oráculos, validadores o verificadores configurables para dar fe de los mensajes.",
      "Su seguridad depende de esas redes. Algunos permiten que cada aplicación elija su propio conjunto de verificadores, de modo que el nivel de seguridad es una decisión del desarrollador.",
    ]),
    s("Redes de gestión de riesgos", [
      "Chainlink CCIP incluye una red de gestión de riesgos independiente que vigila los mensajes y puede detenerlos si detecta una anomalía, como una emisión de tokens sin el depósito correspondiente.",
      "Este tipo de defensa en profundidad no impide un fallo, pero puede limitar su alcance. Es una pregunta que conviene hacer a cualquier protocolo de mensajería.",
    ]),
    s("Finalidad y mensajes", [
      "Un mensaje solo es seguro si el evento que lo origina ya no puede revertirse. Si un protocolo acepta mensajes de bloques no finalizados, una reorganización en la cadena de origen puede dejar un mensaje sin respaldo.",
      "Por eso la mensajería entre cadenas no es instantánea: cada protocolo espera un número de confirmaciones o la finalidad de la cadena de origen.",
    ]),
    s("Límites de velocidad", [
      "Muchos protocolos imponen un máximo de valor que puede salir por unidad de tiempo, por cadena o por token. No evitan un ataque, pero limitan cuánto se puede robar antes de que alguien reaccione.",
      "Es la misma lógica que el límite diario de una tarjeta bancaria.",
    ]),
    s("Interoperabilidad institucional", [
      "En 2023, SWIFT probó con varios bancos y Chainlink CCIP el envío de instrucciones sobre activos tokenizados a distintas blockchains desde su infraestructura actual. Proyectos del BIS como Agorá estudian plataformas comunes para depósitos tokenizados y dinero de banco central.",
      "Para la banca, la interoperabilidad es la condición para que la tokenización no cree nuevos silos: un activo en una red debe poder liquidarse contra dinero en otra.",
    ]),
    s("Abstracción de cadenas", [
      "La meta a largo plazo es que el usuario no tenga que saber en qué cadena están sus fondos: la wallet elige la ruta, mueve los activos y paga el gas donde haga falta. Es la idea de la abstracción de cadenas.",
      "Combina intents, mensajería, smart accounts y paymasters. Su reto es hacerlo sin concentrar el control en unos pocos intermediarios que conozcan y decidan todas las rutas.",
    ]),
  ],
};
