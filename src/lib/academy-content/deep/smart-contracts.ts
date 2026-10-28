/** Subtemas desarrollados de Smart Contracts: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const smartContractsDeep: Record<string, Subtopic[]> = {
  "Qué es un smart contract": [
    s("La idea de Nick Szabo", [
      "Nick Szabo acuñó el término en los años noventa con el ejemplo de una máquina expendedora: introduces una moneda, eliges un producto y la máquina ejecuta el acuerdo sin dependiente. Un contrato inteligente era, para él, un protocolo que incorpora las cláusulas de un acuerdo en hardware o software para que su incumplimiento sea caro o imposible.",
      "Ethereum hizo realidad esa idea en 2015 con una plataforma en la que cualquiera puede desplegar programas que custodian activos y se ejecutan exactamente como están escritos.",
    ]),
    s("Contrato inteligente frente a contrato legal", [
      "Un smart contract es código, no un contrato en sentido jurídico. Puede ejecutar parte de un acuerdo (pagar si se cumple una condición), pero no recoge por sí mismo la voluntad de las partes, la interpretación de buena fe ni los remedios ante un error.",
      "En el Reino Unido, el UK Jurisdiction Taskforce concluyó en 2019 que un smart contract puede ser un contrato vinculante si cumple los requisitos habituales. En la práctica, muchos acuerdos combinan un contrato legal escrito con un smart contract que ejecuta las partes automatizables.",
    ]),
    s("Despliegue", [
      "Desplegar un contrato es enviar una transacción sin destinatario cuyo contenido es el bytecode de creación. La EVM ejecuta ese código, que puede inicializar variables, y guarda en la nueva dirección el código resultante.",
      "Tras el despliegue, el código no se puede cambiar. Cualquier error se queda ahí, salvo que se haya previsto un mecanismo de actualización.",
    ]),
    s("Direcciones deterministas: CREATE y CREATE2", [
      "Con CREATE, la dirección del contrato depende de la dirección del desplegador y de su nonce. Con CREATE2, depende del desplegador, de un valor elegido (salt) y del hash del código, así que se puede calcular antes de desplegar.",
      "CREATE2 permite, por ejemplo, que una wallet inteligente tenga dirección antes de existir en la cadena, o que una fábrica de pools despliegue cada pool en una dirección predecible.",
    ]),
    s("Interacción y eventos", [
      "Se interactúa con un contrato enviándole transacciones que llaman a sus funciones (para cambiar estado) o consultándolo sin transacción (para leerlo, gratis). Las funciones pueden emitir eventos: registros en los logs de la transacción que el propio contrato no puede leer, pero sí las aplicaciones externas.",
      "Los eventos son la forma en que wallets, exploradores e interfaces se enteran de lo que ocurre: una transferencia, un intercambio o un cambio de propietario.",
    ]),
    s("Indexadores", [
      "Leer todo el historial de un contrato directamente desde un nodo es lento. Los indexadores, como The Graph o soluciones propias, recorren los eventos y los organizan en bases de datos consultables.",
      "Casi todas las interfaces de DeFi dependen de un indexador para mostrar historiales y estadísticas. Es una pieza fuera de la cadena que conviene tener en cuenta al evaluar la descentralización de una aplicación.",
    ]),
    s("Qué hace a un contrato digno de confianza", [
      "La confianza en un contrato se apoya en que su código sea público y esté verificado, en que haya sido auditado y probado, en quién puede cambiarlo o pausarlo y en su historial: cuánto tiempo y cuánto dinero ha custodiado sin incidentes.",
      "Un contrato inmutable y sin administrador ofrece las garantías más fuertes, pero tampoco permite corregir errores. Es un compromiso de diseño.",
    ]),
  ],

  "Fundamentos de Solidity": [
    s("La estructura de un contrato", [
      "Un archivo de Solidity empieza con la licencia y la versión del compilador (pragma). Dentro del contrato se declaran variables de estado, eventos, errores, modificadores, un constructor y funciones.",
      "La sintaxis recuerda a JavaScript o C++, pero el modelo mental es distinto: cada función puede ser llamada por cualquiera, con cualquier dato, en cualquier orden, y cada escritura cuesta dinero.",
    ]),
    s("Tipos de datos", [
      "Los tipos básicos son los enteros con y sin signo (uint256 es el más usado), los booleanos, las direcciones (address), los bytes de tamaño fijo y los textos y bytes dinámicos. Desde la versión 0.8, las operaciones aritméticas revierten si se desbordan.",
      "No hay números decimales: los importes se expresan en la unidad mínima del token (wei para el ETH, con 18 decimales; 6 para USDC). Confundir los decimales de dos tokens es un error frecuente y caro.",
    ]),
    s("Mappings, structs y arrays", [
      "Un mapping asocia claves a valores, como mapping(address => uint256) para los saldos. No se puede recorrer ni conocer su tamaño, porque solo existe cada valor que se ha escrito. Un struct agrupa campos y un array guarda listas.",
      "Recorrer arrays grandes en una función es peligroso: si la lista crece, el gas puede superar el límite del bloque y la función quedar inutilizable. Es una forma de denegación de servicio.",
    ]),
    s("Visibilidad de las funciones", [
      "Una función public se puede llamar desde fuera y desde el propio contrato; external, solo desde fuera; internal, desde el contrato y sus herederos; private, solo desde el propio contrato.",
      "private no oculta nada: cualquiera puede leer todo el almacenamiento y el código. Solo restringe quién puede llamar a la función desde otro contrato.",
    ]),
    s("Mutabilidad: view, pure y payable", [
      "Una función view lee el estado sin modificarlo; una pure ni siquiera lo lee. Ambas se pueden consultar gratis desde fuera. Una función payable puede recibir ETH junto con la llamada; las demás rechazan cualquier envío.",
      "Declarar bien la mutabilidad documenta la intención y permite al compilador detectar errores.",
    ]),
    s("Modificadores y control de acceso", [
      "Un modificador es un fragmento de código que se ejecuta antes (o después) de una función, por ejemplo para comprobar que quien llama es el propietario: modifier onlyOwner. Se usan para el control de acceso y para comprobaciones repetidas.",
      "Para sistemas con varios roles, librerías como AccessControl de OpenZeppelin permiten definir permisos por rol y cambiarlos de forma controlada.",
    ]),
    s("Herencia, interfaces y librerías", [
      "Solidity permite heredar de otros contratos, lo que facilita reutilizar código auditado, como los contratos de OpenZeppelin. Las interfaces declaran funciones sin implementarlas y sirven para llamar a otros contratos; las librerías agrupan funciones reutilizables.",
      "La herencia múltiple tiene un orden de resolución que conviene conocer: un error al combinar contratos puede saltarse una comprobación.",
    ]),
    s("Errores: require, revert y errores personalizados", [
      "Si una condición no se cumple, la función revierte: deshace todos los cambios y devuelve un error. require(condición, \"mensaje\") es la forma clásica; los errores personalizados (error NotOwner()) ocupan menos y permiten devolver datos.",
      "El gas consumido hasta el revert se paga igualmente. Por eso conviene comprobar las condiciones lo antes posible.",
    ]),
    s("Versiones del compilador y buenas prácticas", [
      "Conviene fijar una versión concreta y reciente del compilador, activar el optimizador con criterio y no ignorar sus avisos. Cada versión corrige errores y a veces cambia comportamientos.",
      "Las guías de estilo de Solidity y los contratos de OpenZeppelin son la mejor referencia de cómo se escribe código profesional: funciones pequeñas, nombres claros, comprobaciones al principio y eventos para cada cambio importante.",
    ]),
  ],

  "Estándares ERC-20 / 721 / 1155": [
    s("Qué es un estándar ERC", [
      "Un ERC (Ethereum Request for Comments) es una propuesta de estándar para aplicaciones, publicada como EIP. Define una interfaz común: qué funciones y eventos debe tener un contrato para que cualquier wallet, exchange o protocolo sepa interactuar con él.",
      "Gracias a los estándares, un token nuevo funciona desde el primer día en miles de aplicaciones sin que nadie tenga que integrarlo a mano.",
    ]),
    s("ERC-20 por dentro", [
      "ERC-20 (2015) define los tokens fungibles: totalSupply, balanceOf, transfer, approve, allowance y transferFrom, y los eventos Transfer y Approval. Es el estándar de las stablecoins, los tokens de gobernanza y casi todos los tokens de DeFi.",
      "El par approve/transferFrom permite que un contrato mueva tokens de un usuario con su permiso. Es lo que hace posible depositar en un protocolo, y también el origen de muchos robos cuando el permiso se concede a un contrato malicioso.",
    ]),
    s("Revisar y revocar aprobaciones", [
      "Cada aprobación queda registrada hasta que se cambia. Muchas interfaces piden aprobaciones ilimitadas por comodidad, que siguen vigentes años después de dejar de usar el protocolo.",
      "Herramientas como revoke.cash o la sección de aprobaciones de Etherscan muestran todas las aprobaciones de una dirección y permiten revocarlas. Revisarlas periódicamente es una de las prácticas de seguridad más rentables.",
    ]),
    s("Tokens con comportamiento no estándar", [
      "No todos los tokens siguen el estándar al pie de la letra. Algunos no devuelven un valor en transfer, otros cobran una comisión en cada transferencia, otros cambian los saldos automáticamente (rebase) o tienen decimales poco habituales.",
      "Un protocolo que asuma un comportamiento estándar puede romperse con ellos. Librerías como SafeERC20 de OpenZeppelin y una lista explícita de tokens admitidos reducen el riesgo.",
    ]),
    s("ERC-721: tokens no fungibles", [
      "ERC-721 (2018) define tokens únicos, cada uno con un identificador (tokenId) y un propietario. Incluye ownerOf, transferencias seguras que comprueban que el receptor puede recibir NFTs y aprobaciones por token o para todos los tokens de una colección.",
      "Es el estándar de las colecciones de arte digital, pero también de entradas, certificados, nombres de dominio o representaciones de activos únicos.",
    ]),
    s("Metadatos y dónde se guardan", [
      "Un NFT suele guardar en la cadena solo un enlace (tokenURI) a un archivo de metadatos con su nombre, descripción, imagen y atributos. Si ese archivo está en un servidor convencional, puede cambiar o desaparecer.",
      "Por eso muchas colecciones usan almacenamiento direccionado por contenido, como IPFS o Arweave, o guardan los metadatos directamente en la cadena. Al evaluar un NFT conviene comprobar dónde vive lo que representa.",
    ]),
    s("ERC-1155: el estándar múltiple", [
      "ERC-1155 permite gestionar en un solo contrato muchos tipos de token, fungibles y no fungibles, con transferencias por lotes. Es eficiente para juegos (monedas, objetos, ediciones limitadas) y para colecciones con varias copias de cada pieza.",
      "Ahorra gas y despliegues, a cambio de una interfaz algo más compleja que la de ERC-20 o ERC-721.",
    ]),
    s("Otros estándares que conviene conocer", [
      "ERC-4626 estandariza las bóvedas que generan rendimiento, de modo que cualquier protocolo puede integrar cualquier bóveda. ERC-2612 añade permit a ERC-20: aprobaciones firmadas fuera de la cadena. ERC-3643 define tokens de valores con controles de identidad para la tokenización regulada.",
      "ERC-4337 y EIP-7702 se ocupan de las cuentas, y ERC-6551 permite que un NFT tenga su propia cuenta. Conocerlos ahorra reinventar soluciones que ya están estandarizadas.",
    ]),
  ],

  "Contratos actualizables (proxies)": [
    s("Por qué hacen falta", [
      "Un contrato desplegado no puede cambiar. Si tiene un error o hay que añadir funciones, la alternativa sin proxies es desplegar uno nuevo y pedir a todos los usuarios que migren sus fondos, algo costoso y arriesgado.",
      "Los proxies separan el estado de la lógica para que la lógica se pueda sustituir manteniendo la dirección y los datos.",
    ]),
    s("Cómo funciona un proxy", [
      "El usuario llama al proxy, que no tiene casi lógica propia. El proxy reenvía cada llamada, con delegatecall, al contrato de implementación, que ejecuta su código sobre el almacenamiento del proxy.",
      "Para actualizar, el administrador cambia la dirección de la implementación guardada en el proxy. Desde ese momento, todas las llamadas ejecutan el código nuevo sobre los mismos datos.",
    ]),
    s("Proxy transparente", [
      "En el patrón transparente, la lógica de actualización vive en el proxy y solo la puede usar el administrador; cualquier otra llamada del administrador se rechaza para evitar confusiones entre funciones del proxy y de la implementación.",
      "Es el patrón más sencillo de razonar, a costa de un pequeño coste de gas adicional en cada llamada.",
    ]),
    s("UUPS", [
      "En UUPS (ERC-1822), la función de actualización está en la implementación, no en el proxy. Cada llamada es algo más barata, pero cada nueva implementación debe incluir esa función.",
      "Si se despliega una versión sin ella, el contrato queda bloqueado para siempre en esa versión. Las librerías de OpenZeppelin incluyen comprobaciones para evitar ese error.",
    ]),
    s("Proxy beacon", [
      "En el patrón beacon, muchos proxies consultan a un único contrato (el beacon) qué implementación usar. Actualizando el beacon se actualizan todos a la vez.",
      "Es útil cuando un protocolo despliega muchas instancias iguales, como una bóveda por usuario o un pool por par.",
    ]),
    s("Colisiones de almacenamiento", [
      "Como la implementación escribe en el almacenamiento del proxy, ambos deben coincidir exactamente en qué guarda cada posición. Si una nueva versión reordena o elimina variables, los datos existentes se interpretan mal.",
      "EIP-1967 fija posiciones reservadas para la dirección de la implementación y del administrador, y las herramientas de OpenZeppelin comprueban que una nueva versión es compatible con la disposición anterior.",
    ]),
    s("Inicializadores", [
      "El constructor de la implementación se ejecuta en el contexto de la implementación, no del proxy, así que no sirve para inicializar el estado del proxy. Se usa una función initialize que solo puede llamarse una vez.",
      "Olvidar llamarla, o dejar la implementación sin inicializar, ha permitido a atacantes tomar el control de contratos. Fue el origen del congelamiento de las wallets de Parity en 2017.",
    ]),
    s("Quién controla la actualización", [
      "La actualizabilidad es un compromiso de confianza: quien controla el administrador puede cambiar las reglas, incluso para quedarse con los fondos. Por eso los protocolos serios la protegen con multifirmas, timelocks que dan días a los usuarios para salir y, con el tiempo, renuncian a ella.",
      "Al evaluar un protocolo, saber quién puede actualizarlo y con qué retraso es tan importante como saber si está auditado.",
    ]),
  ],

  "Abstracción de cuentas (ERC-4337)": [
    s("El problema de las cuentas externas", [
      "Una cuenta externa tiene reglas fijas: una única clave, un único tipo de firma y el gas siempre en ETH. Si se pierde la clave, se pierde todo; si alguien la roba, puede vaciarla.",
      "La abstracción de cuentas convierte la cuenta en un contrato programable, de modo que sus reglas las decide el usuario: varias firmas, recuperación, límites o claves temporales.",
    ]),
    s("UserOperations y bundlers", [
      "En ERC-4337, el usuario no envía una transacción, sino una UserOperation: un objeto firmado que describe lo que quiere hacer. Las UserOperations van a una mempool propia, donde los bundlers las recogen, las agrupan y las envían en una transacción normal.",
      "El bundler adelanta el gas y lo recupera de la cuenta o del paymaster. Así, ERC-4337 funcionó desde marzo de 2023 sin cambiar el protocolo de Ethereum.",
    ]),
    s("El EntryPoint", [
      "El EntryPoint es un contrato común que recibe los lotes de los bundlers. Para cada UserOperation, llama primero a la cuenta para que valide la firma según sus propias reglas y después ejecuta la operación.",
      "Al ser un contrato compartido y muy auditado, concentra la lógica delicada y permite que cada wallet solo implemente su validación.",
    ]),
    s("Paymasters", [
      "Un paymaster es un contrato que paga el gas en nombre del usuario. Puede hacerlo gratis, como parte de una aplicación que quiere que sus usuarios no necesiten ETH, o a cambio de otro token, como una stablecoin.",
      "Es una de las piezas que más mejoran la experiencia de uso: permite que alguien use una aplicación cripto sin haber comprado nunca ETH.",
    ]),
    s("Recuperación social", [
      "Una smart account puede designar guardianes: personas, dispositivos o servicios que, por mayoría, pueden autorizar una nueva clave si el usuario pierde la suya. Ningún guardián puede mover los fondos.",
      "Es una alternativa a la frase semilla para usuarios que no quieren gestionarla, con un equilibrio entre autocustodia y comodidad.",
    ]),
    s("Passkeys", [
      "Los móviles y los ordenadores guardan passkeys: claves protegidas por la huella o la cara que firman con la curva P-256. Una smart account puede verificar esas firmas en su código y usar el móvil como wallet sin semilla.",
      "Las precompilaciones para P-256 han abaratado mucho esa verificación. Es la vía por la que muchas aplicaciones están llevando cripto a usuarios no técnicos.",
    ]),
    s("Claves de sesión y límites", [
      "Una clave de sesión es una clave temporal con permisos limitados: por ejemplo, hacer jugadas en un juego durante una hora o gastar hasta 50 euros al día en una aplicación, sin poder mover el resto de fondos.",
      "Combinadas con límites de gasto y listas de direcciones permitidas, reducen el daño de un robo y evitan pedir una firma para cada acción.",
    ]),
    s("Riesgos de las smart accounts", [
      "Una smart account es código, y su código puede tener errores. Además, depende de la infraestructura de bundlers y del EntryPoint, y su dirección puede no existir en otra cadena si no se despliega allí.",
      "Conviene usar implementaciones auditadas y ampliamente usadas, y entender qué módulos o permisos se añaden a la cuenta.",
    ]),
  ],

  "Patrones y errores comunes": [
    s("Reentrancy: el caso The DAO", [
      "La reentrancy ocurre cuando un contrato llama a otro antes de actualizar su propio estado, y el otro vuelve a llamar al primero aprovechando el estado antiguo. En 2016, un atacante drenó así un tercio de The DAO: la función de retirada enviaba ETH antes de poner el saldo a cero.",
      "Sigue siendo uno de los fallos más conocidos y, aunque hoy es más fácil de prevenir, aparece en variantes nuevas.",
    ]),
    s("Checks-effects-interactions", [
      "El patrón defensivo básico es ordenar cada función en tres fases: comprobar las condiciones (checks), actualizar el estado (effects) y, solo al final, interactuar con otros contratos o enviar fondos (interactions).",
      "Como el estado ya está actualizado cuando se llama fuera, una reentrada no puede aprovechar valores antiguos. Se complementa con cerrojos (nonReentrant) en las funciones críticas.",
    ]),
    s("Reentrancy entre funciones y de solo lectura", [
      "La reentrada no tiene por qué ser en la misma función: un atacante puede reentrar en otra función que comparte estado. También existe la reentrancy de solo lectura: otro protocolo lee un valor del contrato mientras está a mitad de una operación y obtiene un dato inconsistente.",
      "Por eso los cerrojos deben proteger todas las funciones que comparten estado, y las funciones de consulta que usan otros protocolos deben tenerlo en cuenta.",
    ]),
    s("Control de acceso deficiente", [
      "Las funciones críticas (acuñar tokens, cambiar parámetros, retirar fondos, actualizar el contrato) deben estar protegidas. Una función olvidada sin modificador, o un inicializador que cualquiera puede llamar, ha causado algunas de las mayores pérdidas del sector.",
      "La revisión de control de acceso es la primera tarea de cualquier auditoría: hacer la lista de funciones y preguntar, para cada una, quién debería poder llamarla.",
    ]),
    s("Pull frente a push", [
      "Enviar fondos a muchos destinatarios en una sola función (push) es frágil: si un destinatario rechaza el pago, la función entera falla, y un atacante puede bloquearla a propósito.",
      "El patrón pull invierte la lógica: el contrato anota cuánto corresponde a cada uno y cada destinatario lo retira cuando quiere. Es más seguro y más barato.",
    ]),
    s("Manipulación de precios y oráculos", [
      "Un contrato que calcula un precio a partir del saldo de un pool puede ser engañado: un atacante mueve el pool con un préstamo flash, usa el precio falso y lo devuelve en la misma transacción.",
      "La defensa es usar oráculos resistentes a la manipulación, como precios medios en el tiempo o redes de oráculos, y comprobar que los datos son recientes.",
    ]),
    s("Front-running y deslizamiento", [
      "Las transacciones pendientes son públicas, así que alguien puede ver la tuya y adelantarse pagando más comisión. En un intercambio, eso permite el ataque sándwich.",
      "Los contratos se protegen exigiendo un mínimo de salida (deslizamiento máximo) y un plazo, y los usuarios pueden enviar sus transacciones por canales privados.",
    ]),
    s("Seguridad operativa", [
      "Muchos incidentes no se deben al código, sino a la operación: claves de administración en un portátil comprometido, despliegues con parámetros erróneos o interfaces web manipuladas.",
      "Las buenas prácticas incluyen multifirmas para las funciones de administración, scripts de despliegue revisados y reproducibles, monitorización de los contratos y un plan de respuesta a incidentes.",
    ]),
  ],
};
