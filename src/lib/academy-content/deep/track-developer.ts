/** Subtemas desarrollados del itinerario Desarrollo: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackDeveloperDeep: Record<string, Subtopic[]> = {
  Solidity: [
    s("El layout del almacenamiento", [
      "El almacenamiento de un contrato es un espacio de 2^256 posiciones (slots) de 32 bytes. Las variables de estado se colocan en orden desde el slot 0, y las que caben juntas en 32 bytes se empaquetan en el mismo slot.",
      "Un mapping no ocupa slots consecutivos: el valor de la clave k en un mapping declarado en la posición p está en keccak256(k, p). Un array dinámico guarda su longitud en p y sus elementos a partir de keccak256(p). Conocer esta disposición es imprescindible para optimizar, para leer el estado de otro contrato y para entender los proxies.",
    ]),
    s("Control de acceso con roles", [
      "Ownable sirve para contratos con un único administrador. En sistemas más complejos, AccessControl de OpenZeppelin define roles (minter, pauser, admin) que se conceden y revocan por separado, de modo que cada actor tiene solo los permisos que necesita.",
      "El principio de mínimo privilegio reduce el daño si se compromete una clave. Conviene además que el rol de administrador de roles esté en una multifirma con timelock.",
    ]),
    s("Errores personalizados y revert", [
      "Un error personalizado como error InsufficientBalance(uint256 available, uint256 required) ocupa 4 bytes de selector más sus parámetros, mucho menos que una cadena de texto, y permite a las interfaces mostrar información precisa.",
      "En los tests de Foundry se comprueba con vm.expectRevert(abi.encodeWithSelector(...)), lo que hace las pruebas más exactas que comparar mensajes de texto.",
    ]),
    s("Firmas, EIP-712 y meta-transacciones", [
      "EIP-712 define cómo firmar datos estructurados de forma que la wallet los muestre legibles y la firma quede ligada a un contrato y a una cadena concretos (el dominio). Es la base de permit, de las órdenes fuera de la cadena y de las meta-transacciones, en las que un tercero envía la transacción y paga el gas.",
      "Una implementación correcta incluye un nonce por usuario y un plazo, y verifica la firma con ecrecover o con la librería ECDSA de OpenZeppelin, que rechaza las firmas maleables.",
    ]),
    s("Llamadas externas seguras", [
      "Toda llamada a otro contrato es un punto de riesgo: puede fallar, consumir todo el gas o reentrar. Las buenas prácticas son seguir checks-effects-interactions, comprobar el valor devuelto, usar SafeERC20 para los tokens y no confiar en contratos externos no verificados.",
      "Para enviar ETH, call con comprobación del resultado es hoy la forma recomendada, combinada con protección frente a reentrancy.",
    ]),
    s("Patrones de diseño de contratos", [
      "Algunos patrones aparecen una y otra vez: la fábrica (un contrato que despliega instancias de otro), el registro (un contrato que guarda direcciones de otros), el pull de pagos (cada usuario retira lo suyo), la máquina de estados (funciones permitidas según la fase) y el proxy para actualizaciones.",
      "Conocerlos permite leer código ajeno más deprisa y no reinventar soluciones con errores ya conocidos.",
    ]),
    s("Gas: dónde se gasta de verdad", [
      "La mayor parte del gas de una transacción típica se va en escrituras de almacenamiento, en el primer acceso a cuentas y slots («frío») y en las llamadas externas. Las operaciones aritméticas son casi gratuitas en comparación.",
      "Por eso las optimizaciones que importan son estructurales: menos escrituras, empaquetado de variables y menos llamadas. Medir con forge test --gas-report antes de optimizar evita perder tiempo en lo irrelevante.",
    ]),
  ],

  Foundry: [
    s("Tests unitarios bien estructurados", [
      "Un buen test sigue el esquema preparar, actuar, comprobar. La función setUp despliega los contratos y prepara el estado común, y cada test comprueba un comportamiento concreto con un nombre descriptivo (test_RevertWhen_NotOwner).",
      "Los tests son también documentación: un auditor o un nuevo miembro del equipo entiende qué debe hacer el contrato leyéndolos.",
    ]),
    s("Fuzzing", [
      "Cuando un test recibe parámetros, Foundry lo ejecuta con cientos de valores generados, incluidos los límites (cero, máximo, valores cercanos a potencias de dos). Si algún valor rompe la comprobación, reduce el caso hasta el ejemplo mínimo que falla.",
      "vm.assume y bound acotan los valores a los que tienen sentido. El número de ejecuciones se configura en foundry.toml y conviene aumentarlo en la integración continua.",
    ]),
    s("Invariantes y handlers", [
      "Un test de invariante define propiedades que deben cumplirse siempre y deja que el fuzzer llame a las funciones del contrato en secuencias aleatorias. Sin guía, el fuzzer pierde casi todas las llamadas en transacciones que revierten.",
      "Los handlers son contratos intermedios que acotan qué llamadas se hacen y con qué parámetros válidos, y llevan variables fantasma (ghost variables) para comprobar propiedades, como el total depositado. Diseñarlos bien es la diferencia entre un fuzzing útil y uno inútil.",
    ]),
    s("Tests de fork", [
      "Con --fork-url y un número de bloque, Foundry reproduce en local el estado real de una red. Permite probar una integración con Uniswap, Aave o un oráculo real, o reproducir un hackeo histórico para entenderlo.",
      "Fijar el bloque hace los tests reproducibles, y el caché de Foundry evita descargar el estado en cada ejecución.",
    ]),
    s("Scripts de despliegue reproducibles", [
      "forge script ejecuta un script en Solidity que despliega y configura los contratos. Con --broadcast envía las transacciones y guarda un registro de lo desplegado, de modo que el mismo script sirve en una red de prueba y en la red principal.",
      "Un despliegue reproducible, revisado como cualquier otro código, evita los errores manuales de parámetros que han causado incidentes graves.",
    ]),
    s("Despliegues con multifirma", [
      "Para contratos que custodian fondos, la propiedad debe pasar a una multifirma en el mismo despliegue. Los scripts pueden preparar las transacciones para que las firme una Safe en lugar de una clave individual.",
      "Así ninguna persona tiene, ni siquiera durante unos minutos, el control exclusivo del contrato.",
    ]),
    s("Gas snapshots", [
      "forge snapshot guarda el gas de cada test en un archivo. En cada cambio, se compara con la versión anterior para ver si una modificación encarece o abarata las funciones.",
      "Es una herramienta de revisión de código: un aumento inesperado de gas suele delatar un error o una lectura de almacenamiento innecesaria.",
    ]),
    s("Depuración y trazas", [
      "Con -vvvv, Foundry muestra la traza completa de un test: cada llamada, sus parámetros, los eventos y los valores devueltos. forge debug permite recorrer la ejecución instrucción a instrucción.",
      "Para entender por qué falla una transacción en una red real, cast run reproduce su ejecución con la traza completa.",
    ]),
  ],

  DeFi: [
    s("Integrar un oráculo de Chainlink", [
      "Leer un precio de Chainlink exige algo más que llamar a latestRoundData. Hay que comprobar que el precio es positivo, que la marca de tiempo de la actualización es reciente según el heartbeat del feed y, en las L2, que el secuenciador está funcionando, con el feed de estado del secuenciador.",
      "También hay que tener en cuenta los decimales del feed, que pueden no coincidir con los del token.",
    ]),
    s("Swaps seguros: mínimo de salida y plazo", [
      "Todo swap debe fijar un mínimo de salida (amountOutMinimum) calculado a partir de un precio fiable, no del propio pool, y un plazo (deadline). Sin mínimo, el contrato acepta cualquier precio; sin plazo, la transacción puede ejecutarse mucho después, en otras condiciones.",
      "Poner el mínimo a cero «para probar» y olvidarlo es un error recurrente en las auditorías.",
    ]),
    s("Composición con protocolos de préstamo", [
      "Integrar Aave o Compound significa depositar, pedir prestado y gestionar el health factor desde un contrato. Hay que prever qué pasa si el protocolo pausa un mercado, cambia sus parámetros o si la posición se liquida.",
      "Un contrato que compone protocolos hereda todos sus supuestos; documentarlos es parte del diseño.",
    ]),
    s("Redondeo y precisión", [
      "Solidity solo tiene enteros, así que cada división redondea hacia abajo. En operaciones repetidas, esos redondeos pueden acumularse a favor de un atacante que explote miles de operaciones pequeñas.",
      "La regla práctica es redondear siempre a favor del protocolo: hacia abajo lo que se entrega al usuario, hacia arriba lo que se le cobra. Las librerías de matemática de punto fijo, como las de Solady o PRBMath, ayudan a hacerlo bien.",
    ]),
    s("El ataque de inflación en bóvedas ERC-4626", [
      "En una bóveda recién creada, el primer depositante puede depositar una cantidad mínima y después donar tokens directamente al contrato para inflar el valor de cada participación. El siguiente depositante recibe cero participaciones por redondeo y el atacante se queda su depósito.",
      "Las mitigaciones son las participaciones y activos virtuales (como en la implementación de OpenZeppelin), un depósito inicial bloqueado o una comprobación de que se reciben participaciones.",
    ]),
    s("Flash loans en tu propio código", [
      "Un contrato que ofrece flash loans debe comprobar al final de la transacción que se ha devuelto el préstamo más la comisión. Un contrato que no los ofrece debe asumir que cualquier usuario puede disponer temporalmente de capital ilimitado.",
      "Cualquier lógica que dependa de saldos o precios en un instante debe ser robusta frente a esa posibilidad.",
    ]),
    s("Leer código de protocolos reales", [
      "La mejor forma de aprender a componer protocolos es leer el suyo: Uniswap v2 y v3, Aave v3, las bóvedas de Yearn o Morpho Blue son código abierto, documentado y auditado.",
      "Al leerlo conviene preguntarse qué supuestos hace cada función, qué valida y qué deja a quien lo integra.",
    ]),
  ],

  Seguridad: [
    s("Cómo es una auditoría profesional", [
      "Una auditoría empieza por fijar el alcance y entender el protocolo con su documentación y el equipo. Siguen varias pasadas de revisión manual, el uso de herramientas, pruebas de concepto para cada hipótesis y un informe con hallazgos clasificados por severidad.",
      "Después, el equipo corrige y el auditor revisa las correcciones. El informe final describe qué se revisó, qué se encontró y qué se corrigió.",
    ]),
    s("Las familias de vulnerabilidades", [
      "Las más frecuentes son el control de acceso deficiente, la reentrancy, los errores de validación de entradas, los de redondeo y precisión, la manipulación de oráculos, los fallos de inicialización y de proxies y los errores de lógica de negocio.",
      "Para cada función, el auditor se pregunta qué familia podría aplicarse y lo comprueba. El itinerario Seguridad las estudia una a una.",
    ]),
    s("Análisis estático con Slither", [
      "Slither, de Trail of Bits, analiza el código en segundos y detecta decenas de patrones conocidos: reentrancy, variables no inicializadas, llamadas peligrosas o comparaciones con tx.origin. Genera además gráficos de herencia y de llamadas.",
      "Sus avisos hay que revisarlos uno a uno: muchos son falsos positivos, y algunos son señales de un problema más profundo.",
    ]),
    s("Verificación formal en la práctica", [
      "La verificación formal demuestra que una propiedad se cumple para todas las entradas posibles. Herramientas como Certora, Halmos o el SMTChecker de Solidity se usan en los componentes más críticos de los grandes protocolos.",
      "El paso más difícil es escribir la especificación: qué debe cumplirse exactamente. A menudo, ese ejercicio revela fallos de diseño antes de ejecutar la herramienta.",
    ]),
    s("Concursos de auditoría y bug bounties", [
      "En plataformas como Code4rena, Sherlock o Cantina, los protocolos publican su código durante unos días y cientos de investigadores compiten por encontrar fallos. Se paga por hallazgo según su severidad.",
      "Los programas de bug bounty, como los de Immunefi, recompensan los fallos encontrados en código ya desplegado, con premios que pueden llegar a millones de dólares en los protocolos más grandes.",
    ]),
    s("Cómo empezar como auditor", [
      "El camino habitual es dominar Solidity y Foundry, estudiar los informes públicos de auditorías y concursos, resolver retos como Damn Vulnerable DeFi o Ethernaut y participar en concursos, al principio para aprender más que para ganar.",
      "Publicar los hallazgos y los análisis propios construye la reputación, que es el principal activo de un auditor.",
    ]),
    s("Divulgación responsable", [
      "Quien encuentra un fallo en un contrato desplegado debe comunicarlo de forma privada al equipo, a través de su programa de bug bounty o de sus canales de seguridad, y no publicarlo ni explotarlo hasta que esté corregido.",
      "Explotar un fallo no deja de ser delito porque el código lo permita. Los marcos de puerto seguro, como el de SEAL, definen cuándo un rescate de fondos de buena fe está protegido.",
    ]),
  ],

  "EVM a bajo nivel": [
    s("Los costes de acceso: frío y caliente", [
      "Desde EIP-2929 (2021), el primer acceso a una dirección o a un slot de almacenamiento en una transacción es «frío» y cuesta más (2.600 de gas para una cuenta, 2.100 para un slot); los siguientes son «calientes» y cuestan 100.",
      "Por eso leer dos veces la misma variable de almacenamiento en una función es barato la segunda vez, pero leerla una sola vez y guardarla en memoria sigue siendo una buena práctica.",
    ]),
    s("El coste de escribir en el almacenamiento", [
      "Escribir un valor distinto de cero en un slot vacío cuesta unos 22.100 de gas la primera vez en una transacción. Modificar un valor ya existente cuesta menos, y poner un slot a cero devuelve parte del gas.",
      "Diseñar el contrato para minimizar las escrituras de slots nuevos es la optimización más rentable.",
    ]),
    s("Almacenamiento transitorio (EIP-1153)", [
      "Desde Dencun existen TSTORE y TLOAD: un almacenamiento que dura solo la transacción y cuesta 100 de gas por operación. Al terminar la transacción, se borra.",
      "Es ideal para cerrojos de reentrancy, para pasar datos entre llamadas dentro de una misma transacción y para los mecanismos de contabilidad de Uniswap v4.",
    ]),
    s("Memoria y calldata", [
      "La memoria es lineal y su coste crece de forma cuadrática con el tamaño utilizado, así que copiar estructuras grandes a memoria puede salir caro. Los calldata son de solo lectura y los más baratos de leer.",
      "Declarar los parámetros de las funciones externas como calldata en lugar de memory evita copias innecesarias.",
    ]),
    s("Yul y assembly", [
      "Yul es el lenguaje intermedio de la EVM y se puede usar dentro de Solidity en bloques assembly. Permite operaciones que el lenguaje no expone y optimizaciones a mano.",
      "A cambio, elimina las comprobaciones de seguridad de Solidity: desbordamientos, límites de arrays o tipos. Solo se justifica en código muy usado y bien probado, y debe documentarse como si fuera a auditarse línea a línea, porque lo será.",
    ]),
    s("constant, immutable y el bytecode", [
      "Las variables constant se sustituyen por su valor en tiempo de compilación; las immutable se fijan en el constructor y se incrustan en el bytecode desplegado. Ninguna ocupa almacenamiento y leerlas cuesta casi nada.",
      "Es una forma sencilla de abaratar cualquier contrato que tenga direcciones o parámetros fijos.",
    ]),
    s("El tamaño del contrato", [
      "Un contrato desplegado no puede superar 24 KB de bytecode (EIP-170). Los contratos grandes se dividen en varios, se apoyan en librerías externas o usan patrones como el diamante (EIP-2535), que reparte funciones entre varias implementaciones.",
      "El límite obliga a diseñar sistemas modulares, lo que, bien hecho, también facilita la auditoría.",
    ]),
  ],

  "Proyecto final": [
    s("Elegir el proyecto", [
      "Un buen proyecto final custodia fondos de usuarios y tiene reglas que se puedan expresar como invariantes: una bóveda ERC-4626 que deposita en un protocolo de préstamo, un sistema de suscripciones con cobros periódicos, un mercado de predicción con oráculo o una multifirma mínima con timelock.",
      "Debe poder terminarse en cuatro semanas y explicarse en cinco minutos. Es mejor algo pequeño y sólido que algo ambicioso y a medias.",
    ]),
    s("La especificación", [
      "La especificación describe qué hace el protocolo, quién puede hacer qué, qué parámetros tiene y qué no debe ocurrir nunca. Es el documento contra el que se escriben los tests y contra el que se evalúa el proyecto.",
      "Escribirla antes del código ahorra rehacer el diseño a mitad del proyecto.",
    ]),
    s("El modelo de amenazas", [
      "El modelo de amenazas enumera los actores (usuarios, administrador, atacante externo, protocolos integrados), los activos que custodia el contrato y qué querría hacer cada actor. Para cada amenaza, se indica la mitigación y el test que la comprueba.",
      "Es la parte que más distingue un proyecto profesional de uno de práctica.",
    ]),
    s("Tests y cobertura", [
      "El proyecto debe incluir tests unitarios de cada función, tests de fuzzing de las funciones con entradas numéricas e invariantes de las propiedades críticas, con una cobertura de al menos el 90 %.",
      "Los tests que comprueban que algo falla cuando debe fallar son tan importantes como los que comprueban que funciona.",
    ]),
    s("Despliegue, verificación y documentación", [
      "El contrato se despliega en Sepolia con un script reproducible y se verifica en el explorador. El README explica el diseño, los supuestos, cómo ejecutar los tests y la dirección del contrato.",
      "Un revisor debería poder clonar el repositorio, ejecutar los tests y entender el proyecto en menos de media hora.",
    ]),
    s("Del proyecto a los concursos de auditoría", [
      "Tras el proyecto, comparar tu código con el de protocolos reales y participar en un concurso de auditoría es la forma más rápida de saber en qué nivel estás.",
      "Los informes finales de los concursos muestran qué tipo de fallos encuentran los mejores investigadores y en qué parte del código suelen esconderse.",
    ]),
  ],
};
