/** Subtemas desarrollados de Blockchain: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const blockchainDeep: Record<string, Subtopic[]> = {
  "Bloques, hashing y encadenamiento": [
    s("Anatomía de un bloque", [
      "Un bloque de Bitcoin tiene dos partes: la cabecera y la lista de transacciones. La cabecera ocupa exactamente 80 bytes y contiene seis campos: la versión, el hash del bloque anterior, la raíz de Merkle de las transacciones, la marca de tiempo, el objetivo de dificultad codificado (bits) y el nonce.",
      "El hash del bloque es el hash de esa cabecera, no de todo el bloque. Como la cabecera incluye la raíz de Merkle, el hash compromete indirectamente todas las transacciones: cambiar una alteraría la raíz y, con ella, el hash.",
      "En Ethereum la cabecera es más rica: incluye además la raíz del estado, la de los recibos, el límite y el consumo de gas o la tarifa base. La idea de fondo es la misma: un resumen breve que compromete todo el contenido del bloque.",
    ]),
    s("El puntero hash", [
      "Cada bloque guarda el hash del anterior. Ese dato funciona como un puntero que, además de indicar dónde está el bloque anterior, permite comprobar que no ha cambiado: si alguien lo alterara, su hash ya no coincidiría con el guardado.",
      "Encadenar punteros hash crea una estructura en la que cada bloque protege a todos los anteriores. El bloque más reciente resume, de forma indirecta, todo el historial desde el bloque génesis.",
    ]),
    s("Por qué el historial es prácticamente inmutable", [
      "Para modificar una transacción antigua habría que cambiar su bloque, recalcular su prueba de trabajo, y después hacer lo mismo con todos los bloques posteriores, porque cada uno incluye el hash del anterior. Y todo ello más deprisa que el resto de la red, que sigue añadiendo bloques.",
      "La inmutabilidad no es absoluta: es económica. Un bloque de hace un mes está protegido por el trabajo de miles de bloques posteriores, cuyo coste de rehacer supera con mucho cualquier beneficio imaginable.",
    ]),
    s("La raíz de Merkle en la cabecera", [
      "La raíz de Merkle resume todas las transacciones del bloque en 32 bytes. Gracias a ella, la cabecera puede ser pequeña y de tamaño fijo independientemente de cuántas transacciones contenga el bloque.",
      "Es también lo que permite a los clientes ligeros comprobar que una transacción está en un bloque sin descargarlo, con una prueba de unos pocos hashes.",
    ]),
    s("La marca de tiempo y sus reglas", [
      "Cada bloque declara su hora, pero no hay un reloj central que la imponga. Bitcoin acepta una marca de tiempo si es posterior a la mediana de los once bloques anteriores y no está más de dos horas por delante de la hora de la red.",
      "Por eso la hora de un bloque es aproximada: sirve para ajustar la dificultad y para los timelocks, pero no es un sello notarial al segundo. Ethereum, con slots de 12 segundos, tiene marcas de tiempo mucho más regulares.",
    ]),
    s("Tamaño, peso y capacidad", [
      "Desde SegWit, la capacidad de un bloque de Bitcoin se mide en unidades de peso: el límite es de 4 millones, y los datos de firmas cuentan una cuarta parte que el resto. En la práctica, los bloques ocupan entre 1 y 2 MB y caben unas pocas miles de transacciones.",
      "En Ethereum, la capacidad no se mide en bytes sino en gas: cada bloque tiene un límite de gas que los validadores pueden ajustar poco a poco, y que se ha elevado varias veces en los últimos años.",
    ]),
    s("El antecedente de Haber y Stornetta", [
      "En 1991, Stuart Haber y W. Scott Stornetta publicaron un método para sellar documentos digitales en el tiempo encadenando sus hashes, de forma que nadie, ni siquiera el servicio de sellado, pudiera antedatarlos. Llegaron a publicar los hashes en los anuncios clasificados del New York Times.",
      "El whitepaper de Bitcoin cita tres de sus trabajos. La aportación de Nakamoto fue quitar al servicio central y sustituirlo por una red con prueba de trabajo.",
    ]),
  ],

  "Tolerancia bizantina": [
    s("El problema de los generales bizantinos", [
      "Varios generales rodean una ciudad y deben decidir si atacan o se retiran; solo se comunican por mensajeros y algunos generales pueden ser traidores que envían mensajes contradictorios. Los leales necesitan acordar el mismo plan, sea cual sea el comportamiento de los traidores.",
      "Lamport, Shostak y Pease plantearon el problema en 1982 como metáfora de los sistemas informáticos en los que algunos componentes pueden fallar de forma arbitraria. Es exactamente la situación de una blockchain: nodos que no se conocen, algunos maliciosos, que deben acordar un único historial.",
    ]),
    s("El umbral de un tercio", [
      "Los autores demostraron que, si los mensajes pueden falsificarse, el acuerdo solo es posible si hay al menos 3f + 1 participantes para tolerar f traidores; es decir, menos de un tercio pueden ser deshonestos.",
      "Este umbral reaparece en casi todos los protocolos de prueba de participación: la finalidad de Ethereum exige que dos tercios del ETH en staking voten lo mismo, y un ataque a la finalidad exige controlar al menos un tercio.",
    ]),
    s("PBFT y los protocolos clásicos", [
      "En 1999, Miguel Castro y Barbara Liskov presentaron PBFT (Practical Byzantine Fault Tolerance), el primer protocolo eficiente para este problema. Funciona por rondas de votación entre un conjunto conocido de réplicas y alcanza finalidad inmediata.",
      "Su limitación es la escala: el número de mensajes crece con el cuadrado de los participantes, así que funciona con decenas de nodos, no con miles. Los protocolos modernos de tipo BFT, como Tendermint o HotStuff, reducen ese coste y son la base de muchas blockchains de prueba de participación.",
    ]),
    s("Por qué hace falta resistencia Sybil", [
      "Los protocolos BFT clásicos asumen que se sabe quién participa. En una red abierta, cualquiera puede crear identidades, así que un atacante podría crear las suficientes para superar el tercio.",
      "Las blockchains abiertas resuelven esto haciendo que cada voto cueste algo escaso: potencia de cálculo en la prueba de trabajo, capital depositado en la prueba de participación. La resistencia Sybil es el ingrediente que convierte un protocolo de consenso cerrado en uno abierto.",
    ]),
    s("El teorema FLP", [
      "En 1985, Fischer, Lynch y Paterson demostraron que, en una red totalmente asíncrona en la que los mensajes pueden tardar un tiempo arbitrario, ningún protocolo determinista puede garantizar el acuerdo si puede fallar un solo participante.",
      "Las blockchains lo sortean de dos formas: asumiendo una sincronía parcial (los mensajes acaban llegando en un tiempo acotado, aunque no se sepa cuándo) e introduciendo aleatoriedad, como el sorteo de quién propone el siguiente bloque.",
    ]),
    s("Seguridad frente a vivacidad", [
      "Un protocolo de consenso promete dos cosas: seguridad (nunca se confirman dos historias contradictorias) y vivacidad (el sistema sigue avanzando). Cuando la red se parte en dos grupos que no se comunican, no se pueden garantizar ambas a la vez.",
      "Bitcoin elige la vivacidad: siempre produce bloques, y si la red se parte, cada lado sigue su cadena y luego una se impone. Los protocolos BFT eligen la seguridad: se detienen antes que finalizar algo que podría contradecirse. Ethereum combina ambos: sigue produciendo bloques, pero deja de finalizarlos si no hay dos tercios de acuerdo.",
    ]),
    s("Consenso de Nakamoto", [
      "La aportación de Bitcoin se conoce como consenso de Nakamoto: en lugar de votar, los participantes compiten por proponer el siguiente bloque gastando trabajo, y todos siguen la cadena con más trabajo acumulado. El acuerdo es probabilístico y se refuerza con cada bloque.",
      "Su gran ventaja es que funciona con miles de participantes anónimos que entran y salen libremente. Su precio es la ausencia de finalidad inmediata y el coste energético de la competencia.",
    ]),
  ],

  "Consenso: PoW vs PoS": [
    s("Qué recurso protege cada red", [
      "En la prueba de trabajo, el recurso escaso es la potencia de cálculo, respaldada por hardware especializado y electricidad. En la prueba de participación, es el capital depositado en el propio activo de la red.",
      "Ambos convierten la influencia sobre el consenso en algo caro. La diferencia es dónde está el coste: fuera de la red (energía y máquinas) o dentro (tokens que se pueden perder).",
    ]),
    s("Prueba de trabajo: la cadena con más trabajo", [
      "Los mineros compiten por encontrar un hash por debajo del objetivo. Quien lo logra propone el bloque, y los nodos siguen siempre la cadena válida que acumula más trabajo total. Si aparecen dos bloques a la vez, la red se divide brevemente hasta que uno de los dos lados mina el siguiente.",
      "El coste de atacar es el coste de reunir más potencia que el resto de la red durante el tiempo del ataque. Para Bitcoin, eso exige hardware que no existe en el mercado en cantidad suficiente, lo que hace el ataque inviable en la práctica.",
    ]),
    s("Prueba de participación: elegir por depósito", [
      "Los validadores depositan tokens y el protocolo elige al azar, en proporción al depósito, quién propone cada bloque y quién lo vota. Los votos firmados se pueden demostrar en la cadena, así que el mal comportamiento se puede castigar destruyendo parte del depósito.",
      "La seguridad se mide en el valor que un atacante tendría que poner en juego y perder. En Ethereum, revertir un bloque finalizado exigiría que un tercio del ETH en staking firmara mensajes contradictorios, y ese ETH sería destruido.",
    ]),
    s("El ataque del 51 % en cada modelo", [
      "En prueba de trabajo, quien controla más de la mitad de la potencia puede reordenar bloques recientes, hacer dobles gastos y censurar transacciones, pero no robar fondos ajenos ni crear monedas fuera de las reglas. Cuando el ataque termina, la red sigue funcionando.",
      "En prueba de participación, controlar un tercio basta para impedir la finalidad, y dos tercios para finalizar bloques a voluntad. La defensa es distinta: un ataque demostrable puede castigarse con slashing, y la comunidad puede, como último recurso, coordinar una bifurcación que deje fuera al atacante.",
    ]),
    s("Nada en juego y ataques de largo alcance", [
      "Las primeras propuestas de prueba de participación tenían un problema: votar en varias cadenas a la vez no cuesta nada, así que un validador podría apoyar todas las bifurcaciones (problema de «nada en juego»). La solución es el slashing: firmar dos bloques contradictorios es una falta demostrable que se castiga.",
      "El ataque de largo alcance consiste en usar claves de validadores que ya retiraron su depósito para reescribir la historia desde muy atrás. Se mitiga con la subjetividad débil: un nodo nuevo se sincroniza a partir de un punto de control reciente obtenido de una fuente de confianza.",
    ]),
    s("Energía y externalidades", [
      "La prueba de trabajo consume tanta energía como sea rentable gastar para obtener la recompensa; ese consumo es la seguridad. The Merge redujo el consumo de Ethereum en torno a un 99,95 %, según la Ethereum Foundation, al pasar a prueba de participación.",
      "Los defensores de la prueba de trabajo responden que su coste externo es precisamente lo que la hace difícil de capturar, y que la energía que usa es cada vez más excedente. El debate combina argumentos técnicos, económicos y medioambientales.",
    ]),
    s("Centralización en ambos modelos", [
      "En prueba de trabajo, la concentración aparece en los pools de minería y en los fabricantes de hardware: unos pocos pools producen la mayoría de los bloques. En prueba de participación, aparece en los grandes proveedores de staking y en los protocolos de staking líquido.",
      "Ningún modelo garantiza por sí solo la descentralización. Lo que importa es medirla con datos (coeficiente de Nakamoto, cuota de los mayores actores, diversidad de clientes) y diseñar incentivos que la favorezcan.",
    ]),
    s("Otros mecanismos de consenso", [
      "La prueba de autoridad usa un conjunto fijo de validadores conocidos; es habitual en redes permisionadas y de pruebas. La prueba de participación delegada elige a un número pequeño de validadores por votación de los titulares. Solana combina prueba de participación con Proof of History, un reloj verificable que ordena los eventos antes de votar.",
      "Cada variante desplaza el equilibrio entre rendimiento, apertura y seguridad. Conocerlas permite evaluar con criterio cualquier red nueva.",
    ]),
  ],

  "Prueba de participación y finalidad": [
    s("Slots y épocas", [
      "En Ethereum, el tiempo se divide en slots de 12 segundos. En cada slot puede producirse un bloque. Treinta y dos slots forman una época, de 6,4 minutos.",
      "Las épocas son la unidad en la que se organizan los comités de validadores y en la que se calcula la finalidad. Si un proponente no produce su bloque, el slot queda vacío y la cadena sigue en el siguiente.",
    ]),
    s("Proponentes y comités", [
      "En cada slot, el protocolo elige al azar, en proporción al saldo efectivo, a un validador que propone el bloque. Además, reparte a todos los validadores en comités, de modo que cada uno vota una vez por época.",
      "La aleatoriedad procede de RANDAO, un mecanismo en el que cada proponente mezcla un valor que no puede elegir libremente. Así nadie puede predecir con mucha antelación quién propondrá, lo que dificulta los ataques dirigidos.",
    ]),
    s("Atestaciones", [
      "Una atestación es el voto firmado de un validador. Indica qué bloque considera la cabeza de la cadena y qué puntos de control de época considera válidos. Los validadores ganan recompensas por atestiguar a tiempo y correctamente.",
      "Las firmas BLS permiten agregar miles de atestaciones en una sola, lo que hace manejable que cientos de miles de validadores voten cada época.",
    ]),
    s("Casper FFG: justificación y finalidad", [
      "Casper FFG trabaja con puntos de control, el primer bloque de cada época. Cuando dos tercios del saldo en staking votan un enlace entre dos puntos de control, el segundo queda justificado. Cuando un punto de control justificado es seguido por otro justificado en la época siguiente, el primero queda finalizado.",
      "En condiciones normales, un bloque queda finalizado en unas dos épocas, unos 13 minutos. Revertirlo exigiría que al menos un tercio de los validadores firmara votos contradictorios, una falta castigada con la destrucción de su depósito.",
    ]),
    s("LMD-GHOST: la regla de elección", [
      "Mientras un bloque no está finalizado, los nodos necesitan decidir qué rama seguir si aparece una bifurcación. LMD-GHOST elige, en cada bifurcación, la rama que acumula más peso de los votos más recientes de los validadores.",
      "Casper FFG (finalidad) y LMD-GHOST (elección de la cabeza) forman juntos Gasper, el protocolo de consenso de Ethereum.",
    ]),
    s("Slashing: las faltas castigadas", [
      "Hay dos tipos de faltas que se castigan con slashing: proponer dos bloques distintos para el mismo slot y emitir atestaciones contradictorias (votar dos destinos distintos para la misma época, o un voto que «rodea» a otro).",
      "El validador infractor pierde una parte inicial de su depósito, es expulsado y sufre una penalización adicional proporcional a cuántos validadores fueron castigados en el mismo periodo. Un error aislado cuesta poco; un ataque coordinado, casi todo el depósito.",
    ]),
    s("La fuga por inactividad", [
      "Si más de un tercio de los validadores deja de participar, por ejemplo por una caída masiva de un cliente, la cadena no puede finalizar. Entonces se activa la fuga por inactividad: el saldo de los validadores inactivos se reduce progresivamente hasta que los activos vuelven a representar dos tercios.",
      "Es el mecanismo que garantiza que Ethereum acaba recuperando la finalidad incluso tras un fallo grave, aunque a costa de los validadores que no estaban en línea.",
    ]),
    s("Subjetividad débil", [
      "Un nodo nuevo que se conecta a la red no puede distinguir, solo con la cadena, una historia legítima de otra construida con claves antiguas de validadores que ya salieron. Por eso necesita un punto de control reciente obtenido de una fuente en la que confíe: un amigo, un explorador o su propio nodo anterior.",
      "Es la llamada subjetividad débil. Se considera un supuesto aceptable porque solo afecta a quien lleva mucho tiempo desconectado y porque los puntos de control recientes son fáciles de contrastar.",
    ]),
    s("Hacia la finalidad en un solo slot", [
      "La hoja de ruta de Ethereum contempla reducir la finalidad de unos 13 minutos a un solo slot. Requiere procesar los votos de todos los validadores en 12 segundos, lo que motiva cambios como la consolidación de validadores de EIP-7251.",
      "Una finalidad más rápida mejoraría la experiencia de los puentes, los exchanges y las aplicaciones que hoy esperan varios minutos para dar por definitiva una operación.",
    ]),
  ],

  "Nodos y la red P2P": [
    s("Tipos de nodo", [
      "Un nodo completo descarga y valida todos los bloques según las reglas de consenso. Un nodo podado valida igual, pero borra los bloques antiguos tras validarlos para ahorrar espacio. Un nodo de archivo conserva además todos los estados históricos, útil para exploradores y analistas. Un cliente ligero solo guarda cabeceras y pide pruebas.",
      "En Ethereum, un validador necesita además un cliente de consenso y su software de validador. Todos los validadores son nodos completos, pero no todos los nodos son validadores.",
    ]),
    s("Descubrimiento de pares", [
      "Al arrancar, un nodo necesita encontrar a otros. Bitcoin usa semillas DNS mantenidas por desarrolladores y listas de direcciones conocidas; Ethereum usa un protocolo de descubrimiento basado en una tabla distribuida.",
      "Después, los nodos intercambian direcciones de otros pares, de modo que cada uno mantiene conexiones con varias decenas de nodos elegidos para dificultar que un atacante lo aísle.",
    ]),
    s("Propagación: gossip y la mempool", [
      "Cuando un nodo recibe una transacción válida, la reenvía a sus pares, que hacen lo mismo: es un protocolo de cotilleo (gossip). En segundos, la transacción llega a casi toda la red y queda en la mempool de cada nodo, esperando a ser incluida en un bloque.",
      "No existe una única mempool: cada nodo tiene la suya, según las transacciones que ha recibido y su política. Por eso dos exploradores pueden mostrar mempools ligeramente distintas.",
    ]),
    s("Por qué ejecutar tu propio nodo", [
      "Un nodo propio verifica por sí mismo cada regla: sabes que un pago recibido es real sin confiar en nadie. Mejora tu privacidad, porque no consultas tus direcciones a un servidor ajeno, y refuerza la red, porque eres un participante más que aplica las reglas.",
      "En Bitcoin basta con un ordenador modesto y unos cientos de GB de disco, o menos en modo podado. En Ethereum, un nodo completo exige más disco y una conexión estable, pero sigue al alcance de un usuario particular.",
    ]),
    s("Diversidad de clientes", [
      "Ethereum tiene varios clientes independientes de ejecución (Geth, Nethermind, Besu, Erigon, Reth) y de consenso (Prysm, Lighthouse, Teku, Nimbus, Lodestar). Si un cliente con más de dos tercios de los validadores tuviera un fallo, podría finalizar una cadena incorrecta, con consecuencias muy graves.",
      "Por eso la comunidad promueve usar clientes minoritarios. En Bitcoin, Bitcoin Core domina, y alternativas como Knots o btcd tienen una cuota pequeña.",
    ]),
    s("Ataques a la capa de red", [
      "Un ataque eclipse consiste en rodear a un nodo con pares controlados por el atacante para aislarlo de la red real y mostrarle una versión falsa de la cadena. Los nodos se defienden diversificando sus conexiones y limitando cuántas aceptan de una misma red.",
      "Otros ataques son el secuestro de rutas de internet (BGP) para partir la red, o la creación masiva de nodos para espiar el origen de las transacciones. Ejecutar el nodo a través de Tor dificulta vincular una transacción con la dirección IP de quien la envía.",
    ]),
  ],

  "Forks y finalidad": [
    s("Bifurcaciones temporales", [
      "Cuando dos mineros encuentran un bloque casi a la vez, parte de la red ve uno y parte el otro. Durante unos minutos coexisten dos cadenas. Cuando se mina el siguiente bloque sobre una de ellas, esa pasa a tener más trabajo y todos la adoptan; el bloque de la otra queda huérfano.",
      "Las transacciones del bloque huérfano vuelven a la mempool y, normalmente, se incluyen en un bloque posterior. Por eso una transacción con una sola confirmación todavía puede cambiar de bloque.",
    ]),
    s("Reorganizaciones", [
      "Una reorganización ocurre cuando un nodo cambia de cadena porque aparece otra con más trabajo, deshaciendo uno o varios bloques. Las de un bloque son normales en Bitcoin; las de varios bloques son raras y suelen indicar un problema o un ataque.",
      "En Ethereum, desde la prueba de participación, las reorganizaciones profundas son prácticamente imposibles una vez que un bloque está finalizado.",
    ]),
    s("Soft fork", [
      "Un soft fork endurece las reglas: los bloques nuevos son válidos también para los nodos que no se actualizan, que siguen funcionando aunque no comprendan las nuevas reglas. SegWit (2017) y Taproot (2021) fueron soft forks.",
      "Su ventaja es que evitan dividir la red. Su riesgo es que los nodos no actualizados validan menos de lo que creen, porque no comprueban las reglas nuevas.",
    ]),
    s("Hard fork", [
      "Un hard fork relaja o cambia las reglas de forma incompatible: los nodos antiguos rechazan los bloques nuevos. Si toda la red se actualiza, no pasa nada visible; es como Ethereum aplica casi todas sus actualizaciones con nombre (Dencun, Pectra, Fusaka).",
      "Si una parte se niega a actualizar, la red se divide en dos cadenas con un historial común hasta el punto de la bifurcación, y cada una sigue su camino con su propia moneda.",
    ]),
    s("Casos históricos: Bitcoin Cash y Ethereum Classic", [
      "En 2016, tras el hackeo de The DAO, Ethereum aplicó un hard fork que devolvía los fondos; una minoría mantuvo la cadena original, que se convirtió en Ethereum Classic. En 2017, tras años de debate sobre el tamaño del bloque, un grupo partidario de bloques mayores separó Bitcoin Cash de Bitcoin.",
      "En ambos casos, quienes tenían monedas antes de la división pasaron a tener monedas en las dos cadenas. Los dos episodios muestran que, en última instancia, son los usuarios y los nodos quienes deciden qué reglas siguen.",
    ]),
    s("Ataques del 51 % reales", [
      "Las cadenas pequeñas que comparten algoritmo con otras mayores son vulnerables a que alguien alquile potencia y reescriba su historial. Ethereum Classic sufrió varios ataques de este tipo en agosto de 2020, con reorganizaciones de miles de bloques y dobles gastos contra exchanges.",
      "La respuesta habitual de los exchanges es exigir muchas más confirmaciones para los depósitos de esas cadenas. La finalidad probabilística depende del tamaño de la red que la sostiene.",
    ]),
    s("Finalidad probabilística y económica", [
      "En Bitcoin, la finalidad es probabilística: cada bloque añadido encima hace exponencialmente más improbable revertir una transacción, pero nunca imposible. En Ethereum, la finalidad es económica: un bloque finalizado solo se puede revertir si un tercio de los validadores acepta perder su depósito.",
      "Para un usuario, la diferencia práctica es cuánto esperar: una hora en Bitcoin para pagos grandes, unos 13 minutos en Ethereum para la finalidad completa.",
    ]),
    s("Finalidad en rollups y puentes", [
      "En un rollup hay varias finalidades: la confirmación rápida del secuenciador, la publicación de los datos en Ethereum y la finalidad de esa publicación en la capa 1. En los rollups optimistas hay además el periodo de disputa de unos siete días.",
      "Los puentes y los exchanges tienen que decidir en cuál de esos puntos dan por definitiva una operación. Confundir la confirmación del secuenciador con la finalidad real ha sido la causa de varios incidentes.",
    ]),
    s("Gobernanza de las actualizaciones", [
      "En Bitcoin, las propuestas de cambio se escriben como BIPs y se debaten durante años antes de activarse, si llegan a hacerlo. En Ethereum, las EIPs se discuten en las llamadas públicas de desarrolladores, se prueban en redes de prueba y se agrupan en actualizaciones con nombre.",
      "En ningún caso hay una autoridad que imponga el cambio: cada operador decide si instala el software nuevo. La gobernanza real es la coordinación social de desarrolladores, mineros o validadores, exchanges y usuarios.",
    ]),
  ],
};
