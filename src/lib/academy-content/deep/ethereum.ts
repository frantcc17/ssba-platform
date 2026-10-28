/** Subtemas desarrollados de Ethereum: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const ethereumDeep: Record<string, Subtopic[]> = {
  "Cuentas y la EVM": [
    s("Cuentas externas (EOA)", [
      "Una cuenta externa está controlada por una clave privada. Es la que crea una wallet como MetaMask. Su dirección son los últimos 20 bytes del hash Keccak-256 de su clave pública, escritos en hexadecimal con el prefijo 0x.",
      "Solo una cuenta externa puede iniciar una transacción: los contratos reaccionan a llamadas, pero no actúan por sí solos. Desde EIP-7702, una cuenta externa puede además delegar su ejecución en el código de un contrato, como se ve en la lección sobre Pectra.",
    ]),
    s("Cuentas de contrato", [
      "Una cuenta de contrato tiene código y almacenamiento, pero no clave privada. Su dirección se calcula a partir de la dirección de quien la despliega y de su nonce, o, con la instrucción CREATE2, a partir de un valor elegido y del código, lo que permite conocerla antes de desplegarla.",
      "El código de un contrato no se puede modificar una vez desplegado. Las actualizaciones se hacen con patrones como los proxies, que redirigen las llamadas a otro contrato.",
    ]),
    s("Los cuatro campos de una cuenta", [
      "Toda cuenta tiene cuatro campos: el nonce (número de transacciones enviadas, o de contratos creados en el caso de un contrato), el saldo en wei, el hash del código (vacío en una cuenta externa) y la raíz de su almacenamiento.",
      "El nonce impide repetir una transacción: cada una lleva el siguiente número, y la red rechaza las que repiten o se saltan alguno. Por eso una transacción atascada bloquea las siguientes de la misma cuenta.",
    ]),
    s("La máquina virtual de Ethereum", [
      "La EVM es una máquina de pila con palabras de 256 bits que ejecuta el bytecode de los contratos. Cada nodo de la red la ejecuta localmente con las mismas entradas y debe obtener exactamente el mismo resultado; por eso es determinista y no tiene acceso a internet, al reloj del sistema ni a números aleatorios reales.",
      "La EVM se ha convertido en un estándar de facto: la usan la mayoría de las L2 y muchas otras cadenas, lo que permite reutilizar contratos, herramientas y conocimiento.",
    ]),
    s("Pila, memoria, almacenamiento y calldata", [
      "La EVM trabaja con cuatro espacios. La pila guarda los operandos inmediatos. La memoria es temporal, se borra al terminar la llamada y su coste crece con el tamaño. El almacenamiento (storage) es persistente, ligado a cada contrato, y es lo más caro de escribir. Los calldata son los datos de entrada de la llamada, de solo lectura.",
      "Saber en qué espacio vive cada dato es la base de la optimización de gas y de muchos errores de seguridad.",
    ]),
    s("Del Solidity al bytecode", [
      "Los contratos se escriben en lenguajes de alto nivel, sobre todo Solidity y Vyper, y se compilan a bytecode de la EVM. El compilador genera también el ABI, la descripción en JSON de las funciones y eventos del contrato, que usan las wallets y las aplicaciones para hablar con él.",
      "Verificar un contrato en un explorador consiste en publicar su código fuente y demostrar que, compilado con la misma versión y opciones, produce exactamente el bytecode desplegado.",
    ]),
  ],

  "Gas y transacciones": [
    s("Qué es el gas", [
      "El gas mide el trabajo computacional que exige una operación. Cada instrucción de la EVM tiene un coste fijo o dinámico: sumar cuesta 3 unidades; escribir un valor nuevo en el almacenamiento, del orden de 20.000. Una transferencia simple de ETH cuesta 21.000.",
      "El gas existe para que la red no pueda bloquearse con cálculos infinitos y para que el precio de usarla refleje su coste real. Se paga en ETH, no es una moneda en sí.",
    ]),
    s("La tarifa base y EIP-1559", [
      "Desde la actualización London (agosto de 2021), cada bloque tiene una tarifa base por unidad de gas que fija el protocolo. Si el bloque anterior estaba lleno por encima del objetivo, la tarifa sube hasta un 12,5 %; si estaba por debajo, baja.",
      "La tarifa base se quema: se destruye en lugar de pagarse al validador. Eso hace más predecibles las comisiones y, en periodos de mucha actividad, ha llegado a reducir la oferta total de ETH.",
    ]),
    s("La propina y el máximo", [
      "Además de la tarifa base, el usuario ofrece una propina (priority fee) que sí cobra el validador y que decide el orden en momentos de congestión. También fija un máximo por unidad de gas que está dispuesto a pagar.",
      "Lo que se paga es la tarifa base más la propina, sin superar el máximo; la diferencia se devuelve. Por eso las wallets ponen máximos holgados sin que el usuario acabe pagándolos.",
    ]),
    s("El límite de gas de una transacción", [
      "Cada transacción declara cuánto gas puede consumir como máximo. Si se agota antes de terminar, la ejecución se revierte, pero el gas consumido se paga igualmente, porque los nodos ya hicieron el trabajo.",
      "Las wallets estiman el gas simulando la transacción. Si el estado cambia entre la simulación y la ejecución, la estimación puede quedarse corta. Es una causa habitual de transacciones fallidas en momentos de mucha actividad.",
    ]),
    s("El ciclo de vida de una transacción", [
      "El usuario firma la transacción en su wallet, que la envía a un nodo. El nodo la valida y la difunde a la mempool. Un constructor de bloques la incluye en un bloque, el proponente del slot lo publica y los validadores lo atestiguan. Unos 13 minutos después, el bloque queda finalizado.",
      "La transacción genera un recibo con su estado (éxito o fallo), el gas usado y los eventos emitidos. Los exploradores de bloques muestran todo este recorrido.",
    ]),
    s("Tipos de transacción", [
      "Ethereum ha ido añadiendo tipos de transacción: las heredadas, las de lista de acceso (EIP-2930), las de comisiones dinámicas de EIP-1559 (las habituales hoy), las de blobs de EIP-4844 para los rollups y las de delegación de EIP-7702.",
      "Cada tipo añade campos nuevos sin romper los anteriores. Una wallet o una librería desactualizada puede no saber construir los tipos más recientes.",
    ]),
    s("Por qué fallan las transacciones", [
      "Una transacción puede fallar por quedarse sin gas, porque el contrato la rechaza con un revert (por ejemplo, saldo insuficiente o deslizamiento superado) o porque el estado cambió desde que se preparó.",
      "El explorador muestra el motivo si el contrato lo indica. Entender el error evita repetir el intento y pagar otra vez el gas.",
    ]),
  ],

  "Validadores y staking": [
    s("Ser validador", [
      "Para validar en Ethereum hay que depositar al menos 32 ETH en el contrato de depósito y ejecutar tres programas: un cliente de ejecución, un cliente de consenso y el software del validador, con conexión permanente.",
      "El validador propone bloques cuando le toca, atestigua en cada época y participa en comités. Cobra recompensas por hacerlo bien y sufre penalizaciones si está desconectado o comete faltas.",
    ]),
    s("De dónde sale el rendimiento", [
      "El rendimiento del staking procede de dos fuentes: la emisión de ETH nuevo que el protocolo paga por las atestaciones y propuestas, y las propinas y el MEV de los bloques que el validador propone.",
      "La emisión depende del número total de validadores: cuanto más ETH hay en staking, menor es el rendimiento por validador. Por eso el rendimiento medio ha ido bajando a medida que crecía el staking.",
    ]),
    s("Staking en solitario y como servicio", [
      "El staking en solitario es la opción más descentralizada: el usuario controla las claves y el hardware. Exige 32 ETH, conocimientos técnicos y vigilancia.",
      "En el staking como servicio, un operador gestiona el hardware y la clave de firma, pero el usuario conserva la dirección de retirada, así que el operador no puede quedarse con los fondos, aunque sí provocar penalizaciones por mala gestión.",
    ]),
    s("Staking en pool y líquido", [
      "Los protocolos de staking líquido, como Lido o Rocket Pool, reúnen depósitos de cualquier tamaño y entregan a cambio un token (stETH, rETH) que representa el ETH en staking con sus recompensas.",
      "Ese token se puede usar en DeFi, lo que ha convertido el staking líquido en uno de los mayores bloques del ecosistema. Su riesgo es doble: el del protocolo y la posibilidad de que el token cotice por debajo del ETH en momentos de tensión.",
    ]),
    s("Staking en exchanges", [
      "Los exchanges ofrecen staking custodiado: el usuario deposita ETH y el exchange hace el resto. Es lo más cómodo, pero el usuario deja de tener las claves y asume el riesgo del exchange.",
      "Bajo MiCA, el staking como servicio en la UE plantea preguntas sobre su encaje como servicio de custodia; las autoridades europeas han ido publicando criterios.",
    ]),
    s("Riesgos del staking", [
      "Los riesgos incluyen penalizaciones por desconexión, slashing por faltas (normalmente por errores de configuración, como ejecutar el mismo validador en dos máquinas), fallos del operador, fallos de los contratos de staking líquido y la volatilidad del precio del ETH.",
      "También hay riesgo de liquidez: salir del staking pasa por una cola que, en momentos de mucha demanda, puede tardar días o semanas.",
    ]),
    s("Concentración y diversidad de clientes", [
      "Si un solo protocolo o un solo cliente de software controlara más de un tercio del staking, podría impedir la finalidad; con más de dos tercios, un fallo podría finalizar una cadena incorrecta.",
      "Por eso la comunidad vigila la cuota de Lido y de los grandes exchanges y promueve los clientes minoritarios. Elegir un operador o un cliente minoritario es una contribución concreta a la seguridad de la red.",
    ]),
    s("Retiradas y salida", [
      "Desde Shapella (abril de 2023), los validadores pueden retirar sus recompensas automáticamente y salir del staking para recuperar su depósito. Las salidas pasan por una cola que limita cuántos validadores salen por época.",
      "El límite protege la seguridad de la red frente a una salida masiva repentina, a costa de que salir pueda tardar.",
    ]),
  ],

  "El modelo de world computer": [
    s("Un ordenador compartido", [
      "Ethereum se presenta como un ordenador mundial: una única máquina lógica cuyo estado comparten todos los nodos y en la que cualquiera puede desplegar programas que nadie puede detener ni modificar.",
      "No es un ordenador rápido ni barato: cada operación la ejecutan miles de nodos. Su valor está en la verificabilidad y la neutralidad: los programas se ejecutan exactamente como están escritos, para cualquiera.",
    ]),
    s("Turing-completitud y gas", [
      "A diferencia del Script de Bitcoin, la EVM es Turing-completa: puede expresar cualquier cálculo, incluidos bucles. Eso plantea el problema de la parada: no se puede saber de antemano si un programa terminará.",
      "El gas lo resuelve en la práctica: cada operación cuesta, y si se agota el gas, la ejecución se detiene. Un bucle infinito solo consume el gas de quien lo provoca.",
    ]),
    s("Composabilidad", [
      "Cualquier contrato puede llamar a cualquier otro, sin pedir permiso. Un protocolo de préstamo puede usar un DEX para liquidar posiciones, y un agregador puede combinar diez protocolos en una sola transacción. Es la idea de los «legos del dinero».",
      "La composabilidad multiplica la innovación y también los riesgos: un protocolo hereda los fallos de los que integra, y un cambio en uno puede romper supuestos de otros.",
    ]),
    s("Atomicidad", [
      "Una transacción de Ethereum es atómica: o se ejecuta entera o no se ejecuta nada. Si cualquier paso falla, todo se revierte como si no hubiera ocurrido.",
      "Esa propiedad hace posibles los flash loans: se pide prestado, se usa y se devuelve en la misma transacción, y si no se devuelve, el préstamo nunca ocurrió.",
    ]),
    s("Llamadas entre contratos y delegatecall", [
      "Un contrato puede llamar a otro con call, que ejecuta el código del otro en su propio contexto, o con delegatecall, que ejecuta el código del otro en el contexto del que llama: con su almacenamiento y su saldo.",
      "delegatecall es la base de los proxies y de las librerías compartidas, y también la causa de vulnerabilidades graves cuando se usa sin cuidado, como el congelamiento de las wallets de Parity en 2017.",
    ]),
    s("El problema del oráculo", [
      "La EVM no puede consultar el mundo exterior: no sabe el precio del euro, el tiempo que hace ni el resultado de un partido. Esos datos tienen que llevarlos a la cadena los oráculos.",
      "Un contrato es tan fiable como los datos que recibe, por lo que la elección del oráculo es una decisión de seguridad crítica, como se ve en el módulo DeFi.",
    ]),
    s("Los límites del modelo", [
      "Cada operación es cara y pública. Ethereum no es adecuado para guardar archivos grandes, para cálculos intensivos ni para datos privados sin técnicas adicionales.",
      "La arquitectura actual responde a esos límites: los rollups ejecutan fuera de la capa base, los datos grandes se guardan en sistemas externos con solo su hash en la cadena y las pruebas de conocimiento cero añaden privacidad.",
    ]),
  ],

  "De Ethereum a las L2": [
    s("Qué es una capa 2", [
      "Una capa 2 es una red que ejecuta transacciones fuera de Ethereum pero ancla en él su seguridad: publica los datos o compromisos de sus transacciones y permite a los usuarios salir con sus fondos usando solo Ethereum, aunque el operador desaparezca.",
      "Esa última condición es la que distingue una verdadera L2 de una cadena independiente conectada por un puente.",
    ]),
    s("Rollups optimistas", [
      "Los rollups optimistas, como Arbitrum, OP Mainnet o Base, publican el nuevo estado y asumen que es correcto. Durante un periodo de disputa, de unos siete días, cualquiera puede presentar una prueba de fraude; si prospera, se revierte el lote.",
      "Su ventaja es la sencillez y la compatibilidad total con la EVM. Su inconveniente es que las retiradas nativas a Ethereum tardan una semana.",
    ]),
    s("Rollups ZK", [
      "Los rollups ZK, como zkSync, Starknet, Scroll o Linea, publican junto a cada lote una prueba de validez que el contrato de Ethereum verifica. Si la prueba es correcta, el estado lo es.",
      "Las retiradas no esperan un periodo de disputa. A cambio, generar las pruebas es costoso y técnicamente complejo, aunque la tecnología ha avanzado muy deprisa.",
    ]),
    s("Secuenciadores", [
      "El secuenciador ordena las transacciones de la L2 y las publica en Ethereum. Hoy casi todos los rollups tienen uno solo, operado por el equipo del proyecto.",
      "Un secuenciador único puede detenerse o censurar transacciones. La inclusión forzosa permite a un usuario enviar su transacción directamente al contrato del rollup en Ethereum para obligar a incluirla.",
    ]),
    s("Las etapas de madurez", [
      "L2BEAT clasifica los rollups en etapas: en la 0, el sistema depende en gran medida de sus operadores; en la 1, las pruebas funcionan pero un consejo de seguridad puede intervenir; en la 2, el consejo solo actúa ante fallos demostrables.",
      "La etapa indica cuánta confianza hay que depositar en las personas que gestionan el rollup. Es el dato más importante antes de mover dinero a una L2.",
    ]),
    s("Sidechains y validiums", [
      "Una sidechain es una cadena con su propio consenso conectada a Ethereum por un puente; su seguridad es la de sus validadores. Un validium usa pruebas de validez, pero guarda los datos fuera de Ethereum.",
      "Ambos pueden ser más baratos, pero no permiten a los usuarios salir solo con Ethereum si los operadores fallan. Muchas redes que se presentan como L2 pertenecen a estas categorías.",
    ]),
    s("Fragmentación e interoperabilidad", [
      "Con decenas de L2, la liquidez y los usuarios se reparten, y moverse entre ellas exige puentes. Es el coste de escalar con muchas redes en lugar de una.",
      "Iniciativas como los estándares de intents entre cadenas, la interoperabilidad nativa de las redes basadas en OP Stack o los secuenciadores compartidos buscan que el usuario perciba un único Ethereum.",
    ]),
  ],

  "Pectra y EIP-7702": [
    s("Qué incluyó Pectra", [
      "Pectra, activada el 7 de mayo de 2025, combinó las actualizaciones Prague (capa de ejecución) y Electra (capa de consenso). Incluyó, entre otras, EIP-7702 (delegación de cuentas), EIP-7251 (validadores de hasta 2.048 ETH), EIP-7691 (más blobs por bloque) y EIP-2537 (operaciones BLS nativas).",
      "Fue la actualización con más EIPs de la historia de Ethereum, y su preparación se alargó más de lo previsto por su complejidad.",
    ]),
    s("Cómo funciona EIP-7702", [
      "EIP-7702 introduce un nuevo tipo de transacción con una lista de autorizaciones. Cada autorización, firmada por una cuenta externa, indica la dirección de un contrato. A partir de ese momento, cuando alguien llama a la cuenta, se ejecuta el código de ese contrato en el contexto de la cuenta.",
      "La cuenta conserva su dirección, sus fondos y su clave. La delegación se puede cambiar o retirar con otra autorización.",
    ]),
    s("Qué permite: agrupar, patrocinar y limitar", [
      "Con una cuenta delegada, varias operaciones (aprobar un token y usarlo, por ejemplo) pueden ejecutarse en una sola transacción. Un tercero puede pagar el gas en nombre del usuario. Y se pueden fijar reglas como límites diarios o claves de sesión con permisos restringidos.",
      "Son funciones que antes solo tenían las smart accounts, que obligaban a migrar los fondos a una dirección nueva.",
    ]),
    s("Relación con ERC-4337", [
      "ERC-4337 creó en 2023 la infraestructura de abstracción de cuentas sin cambiar el protocolo: un contrato común (EntryPoint), una red de bundlers y los paymasters. EIP-7702 es complementaria: permite a una cuenta externa usar esa misma infraestructura.",
      "Juntas acercan Ethereum a un modelo en el que todas las cuentas pueden ser programables.",
    ]),
    s("Riesgos de seguridad", [
      "Firmar una autorización 7702 hacia un contrato malicioso entrega el control total de la cuenta. Las campañas de phishing que lo explotan aparecieron poco después de Pectra.",
      "Además, cambió un supuesto que muchos contratos usaban: que msg.sender == tx.origin garantizaba que el llamante era una persona y no un contrato. Con cuentas delegadas, esa comprobación deja de ser fiable.",
    ]),
    s("Validadores de hasta 2.048 ETH", [
      "EIP-7251 elevó el saldo efectivo máximo de un validador de 32 a 2.048 ETH. Los grandes operadores pueden consolidar muchos validadores en uno, lo que reduce los mensajes que circulan por la red.",
      "El mínimo para empezar sigue siendo 32 ETH, y las recompensas de un validador con más saldo se capitalizan automáticamente.",
    ]),
    s("Más blobs para las L2", [
      "EIP-7691 duplicó el objetivo de blobs por bloque, de 3 a 6, y elevó el máximo de 6 a 9. Más espacio de datos abarata la publicación de los rollups y, con ello, las comisiones de los usuarios de las L2.",
      "Fue un paso intermedio hasta PeerDAS, que permite aumentar los blobs de forma mucho más ambiciosa.",
    ]),
  ],

  "Hoja de ruta: Fusaka, PeerDAS y Glamsterdam": [
    s("Los blobs, desde Dencun", [
      "Dencun (marzo de 2024) introdujo los blobs con EIP-4844: espacios de datos de unos 128 KB que viajan con los bloques, tienen su propio mercado de comisiones y se borran tras unas dos semanas. Las comisiones de las L2 cayeron de inmediato.",
      "Su límite era que cada nodo tenía que descargar todos los blobs, lo que acotaba cuántos podían caber en cada bloque.",
    ]),
    s("PeerDAS", [
      "Fusaka, activada el 3 de diciembre de 2025, introdujo PeerDAS (EIP-7594). Los blobs se amplían con códigos de corrección de errores y se dividen en columnas; cada nodo descarga y guarda solo una parte y comprueba por muestreo que el resto está disponible.",
      "Con suficientes nodos muestreando, la red tiene una garantía estadística muy fuerte de que el blob completo se puede reconstruir, sin que ningún nodo tenga que descargarlo entero.",
    ]),
    s("Bifurcaciones solo de parámetros (BPO)", [
      "Tras Fusaka, la capacidad de blobs puede aumentar por etapas mediante bifurcaciones que solo cambian ese parámetro (Blob Parameter Only forks), sin esperar a una gran actualización con muchos cambios.",
      "Es una forma de subir la capacidad de forma gradual, comprobando en cada paso que los nodos la soportan.",
    ]),
    s("Disponibilidad de datos", [
      "Un rollup necesita que sus datos sean públicos para que cualquiera pueda reconstruir su estado y salir de él si el operador falla. Garantizar esa disponibilidad sin que cada nodo lo descargue todo es el problema central de la escalabilidad de Ethereum.",
      "PeerDAS es un paso hacia el danksharding completo, en el que la capacidad de datos podría multiplicarse sin encarecer la verificación.",
    ]),
    s("Glamsterdam: ePBS", [
      "La siguiente gran actualización, Glamsterdam, está en preparación y su fecha no estaba confirmada a octubre de 2026. Su pieza principal es la separación entre proponente y constructor dentro del protocolo (ePBS, EIP-7732).",
      "Hoy esa separación se hace fuera del protocolo con MEV-Boost, que depende de intermediarios de confianza (relays). ePBS la integraría en el consenso, reduciendo esa dependencia.",
    ]),
    s("Glamsterdam: listas de acceso a nivel de bloque", [
      "EIP-7928 propone que cada bloque declare qué cuentas y posiciones de almacenamiento tocan sus transacciones. Con esa información, los clientes pueden ejecutar transacciones en paralelo y precargar datos.",
      "Es una de las vías para subir el límite de gas de Ethereum sin exigir más hardware a los nodos.",
    ]),
    s("La hoja de ruta a largo plazo", [
      "Vitalik Buterin organiza la hoja de ruta en grandes bloques: escalabilidad (más datos y más ejecución), protección frente a la centralización del MEV, facilidad para ejecutar nodos (clientes sin estado), resistencia cuántica y simplificación del protocolo.",
      "Las fechas cambian a menudo: la fuente fiable es la página de la hoja de ruta de ethereum.org y las llamadas públicas de desarrolladores.",
    ]),
  ],
};
