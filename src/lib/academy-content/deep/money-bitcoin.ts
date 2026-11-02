/**
 * Subtemas desarrollados de Dinero y Bitcoin: un subtema por concepto, con su
 * definición, cómo funciona, un ejemplo o dato y sus implicaciones.
 */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const moneyBitcoinDeep: Record<string, Subtopic[]> = {
  "Breve historia del dinero": [
    s("El trueque y la doble coincidencia de necesidades", [
      "Sin dinero, cada intercambio exige que las dos partes quieran justo lo que tiene la otra, en el mismo momento y en cantidades equivalentes. Los economistas llaman a esta condición «doble coincidencia de necesidades». Un pescador que quiere zapatos tiene que encontrar a un zapatero que quiera pescado hoy, y acordar cuántos peces vale un par.",
      "El coste de buscar esa coincidencia crece con el número de bienes: con 100 productos distintos habría 4.950 precios relativos que recordar. Un bien que todos aceptan como intermediario reduce esa complejidad a 100 precios, uno por producto. Esa es la función económica básica del dinero.",
      "La antropología ha matizado este relato: muchas sociedades antiguas funcionaban más con crédito y obligaciones sociales que con trueque puro. Pero el problema que describe, el coste de coordinar intercambios entre desconocidos, sigue siendo la razón de ser de cualquier sistema monetario, incluido Bitcoin.",
    ]),
    s("Medio de intercambio", [
      "Un medio de intercambio es aquello que se acepta a cambio de bienes y servicios con la intención de volver a gastarlo, no de consumirlo. Para cumplir bien esta función, el dinero tiene que ser ampliamente aceptado, fácil de transferir y barato de usar.",
      "La aceptación es un efecto de red: cuanta más gente acepta un medio de pago, más útil resulta, y más gente lo acepta. Por eso es tan difícil que una moneda nueva sustituya a otra establecida, y por eso la adopción de Bitcoin como medio de pago cotidiano ha sido mucho menor que como reserva de valor.",
      "En la práctica, Bitcoin funciona mejor como medio de intercambio en contextos concretos: pagos transfronterizos, economías con controles de capital o pagos pequeños a través de Lightning. En una economía con euros estables y pagos instantáneos, su ventaja es menor.",
    ]),
    s("Unidad de cuenta", [
      "La unidad de cuenta es la vara de medir el valor: la unidad en que se expresan precios, sueldos, contratos y contabilidad. Para cumplir esta función hace falta estabilidad: si los precios en una unidad cambian mucho de un día a otro, nadie puede planificar.",
      "Por eso casi nadie fija su alquiler o su nómina en bitcoins. La volatilidad trasladaría al inquilino o al trabajador un riesgo que no quiere asumir. Incluso quienes cobran en bitcoin suelen pensar en euros o dólares para decidir si algo es caro.",
      "Las stablecoins nacen precisamente de esta tensión: usan las redes cripto como sistema de pago pero conservan el dólar o el euro como unidad de cuenta. Es una forma de separar las funciones del dinero que la tecnología hace posible.",
    ]),
    s("Depósito de valor", [
      "Un depósito de valor permite trasladar poder adquisitivo al futuro: ahorrar hoy para gastar mañana sin perder demasiado por el camino. Un buen depósito de valor no se deteriora, no se puede producir a voluntad y conserva demanda a largo plazo.",
      "El oro ha cumplido esta función durante milenios porque su oferta crece muy despacio. El dinero fiduciario la cumple de forma imperfecta: con una inflación del 2 % anual, un euro pierde casi la mitad de su poder adquisitivo en 35 años. La tesis de Bitcoin como «oro digital» se apoya en su oferta fija y verificable.",
      "Esa tesis tiene una crítica seria: un activo con oferta fija puede perder valor real si cae su demanda, y la volatilidad de Bitcoin ha incluido caídas superiores al 70 % en varios ciclos. Un depósito de valor a largo plazo puede ser, a corto plazo, muy arriesgado.",
    ]),
    s("Las propiedades de un buen dinero", [
      "Los economistas clásicos resumían las cualidades que hacen a un bien apto como dinero: escasez (no se produce a voluntad), durabilidad (no se estropea), divisibilidad (se parte sin perder valor), portabilidad (se mueve con poco coste), fungibilidad (cada unidad equivale a otra) y verificabilidad (es fácil detectar una falsificación).",
      "Ningún dinero histórico las ha tenido todas a la vez. El oro es escaso y duradero pero poco portable; el papel es portable pero fácil de emitir en exceso. Bitcoin se diseñó para puntuar alto en todas en el plano digital: 21 millones de unidades como máximo, divisible hasta cien millonésimas (satoshis), transferible a cualquier parte y verificable por cualquier nodo.",
      "Su punto más discutido es la fungibilidad: como todas las transacciones son públicas, un bitcoin con un historial vinculado a un delito puede ser rechazado por un exchange. Es un ejemplo de cómo la transparencia, que da seguridad, puede restar fungibilidad.",
    ]),
    s("Dinero mercancía y patrón oro", [
      "Durante siglos, el dinero fue una mercancía con valor propio: metales preciosos acuñados en monedas. Después llegó el dinero representativo: billetes que eran un recibo canjeable por una cantidad fija de oro depositada en un banco.",
      "El patrón oro internacional, consolidado en el siglo XIX, fijaba el valor de cada moneda a una cantidad de oro. Su ventaja era la disciplina: un país no podía emitir dinero sin tener oro que lo respaldara. Su inconveniente, la rigidez: en las crisis, la oferta de dinero no podía expandirse, lo que agravó depresiones como la de los años treinta.",
      "Esa tensión entre disciplina y flexibilidad es la misma que aparece hoy en el debate entre Bitcoin, con oferta fija, y el dinero de los bancos centrales, que pueden ampliar la oferta para responder a una crisis.",
    ]),
    s("Bretton Woods y el Nixon Shock", [
      "Tras la Segunda Guerra Mundial, el sistema de Bretton Woods (1944) fijó el dólar al oro a 35 dólares la onza y el resto de monedas al dólar. El dólar se convirtió en la moneda de reserva mundial y Estados Unidos se comprometió a canjear dólares por oro a otros bancos centrales.",
      "En los años sesenta, los déficits estadounidenses hicieron que hubiera muchos más dólares en circulación que oro para respaldarlos. En agosto de 1971, Richard Nixon suspendió unilateralmente la convertibilidad: es el llamado «Nixon Shock». Desde entonces, las grandes monedas flotan entre sí y no están respaldadas por ningún activo físico.",
      "El episodio es una referencia constante en la cultura de Bitcoin: el bloque génesis y buena parte de su retórica se dirigen contra un dinero cuya oferta depende de decisiones políticas. Para un economista, es también el inicio del sistema monetario actual, con sus ventajas y sus riesgos.",
    ]),
    s("Dinero fiduciario y creación bancaria", [
      "El dinero fiduciario vale porque el Estado lo declara de curso legal y porque la gente confía en que otros lo aceptarán mañana. Su gestión la delegan los Estados en bancos centrales independientes, como el BCE, cuyo mandato principal es la estabilidad de precios.",
      "La mayor parte del dinero no lo crea el banco central, sino los bancos comerciales. Cuando un banco concede un préstamo, crea a la vez un depósito en la cuenta del cliente: dinero nuevo. El banco central controla la base monetaria (billetes y reservas) y fija el precio del dinero con los tipos de interés.",
      "Esta arquitectura de dos niveles es la que discuten hoy las stablecoins y el euro digital. Las primeras son dinero privado emitido fuera de los bancos; el segundo sería dinero de banco central directamente en manos del público. Entenderla es imprescindible para seguir esos debates.",
    ]),
    s("Precursores digitales: DigiCash y e-gold", [
      "Antes de Bitcoin hubo varios intentos de dinero digital. DigiCash, fundada por David Chaum en 1989, usaba firmas ciegas para permitir pagos electrónicos anónimos, pero dependía de un emisor central y quebró en 1998 por falta de adopción.",
      "e-gold, lanzado en 1996, era un dinero digital respaldado por oro físico. Llegó a tener millones de cuentas, pero, al no tener controles de identidad, se usó para fraudes y blanqueo; sus responsables fueron procesados en Estados Unidos y el servicio cerró en 2009.",
      "Ambos casos enseñan lo mismo: un dinero digital con un operador central es vulnerable a la quiebra, a la presión legal o al cierre. Bitcoin resolvió ese punto débil eliminando el operador, no añadiendo más seguridad a un operador.",
    ]),
  ],

  "El problema del doble gasto": [
    s("Por qué lo digital se puede copiar", [
      "En el mundo físico, entregar una moneda implica dejar de tenerla. En el digital, «enviar» un archivo es en realidad copiarlo: el original sigue en tu disco. Para una foto es una ventaja; para el dinero sería un desastre, porque cada copia sería una unidad que se puede volver a gastar.",
      "Este es el problema del doble gasto: impedir que la misma unidad de dinero digital se gaste dos veces. Cualquier sistema de dinero electrónico tiene que resolverlo, y la forma de hacerlo define su arquitectura.",
    ]),
    s("La solución tradicional: un intermediario", [
      "La solución clásica es nombrar a un árbitro de confianza que lleve el libro de cuentas: un banco, una red de tarjetas o una plataforma de pagos. El árbitro decide en qué orden llegaron las órdenes y rechaza cualquier intento de gastar un saldo ya gastado.",
      "Funciona bien y a gran escala, pero tiene costes. El intermediario cobra por su servicio, puede fallar o ser atacado, puede bloquear pagos por decisión propia o por orden de un tercero y conoce todas las operaciones de sus clientes. En el lenguaje de Nick Szabo, es un «agujero de seguridad».",
      "El objetivo de Bitcoin no era hacer un intermediario mejor, sino prescindir de él para la función concreta de ordenar transacciones.",
    ]),
    s("El problema de los generales bizantinos", [
      "En 1982, Leslie Lamport, Robert Shostak y Marshall Pease formalizaron el reto de fondo: un grupo de participantes que se comunican solo por mensajes, algunos de los cuales pueden mentir, tiene que llegar a un acuerdo fiable. Demostraron que, si los mensajes pueden falsificarse, el acuerdo exige que más de dos tercios sean honestos.",
      "El doble gasto en una red abierta es una versión de ese problema: nodos que no se conocen deben acordar un único orden de transacciones aunque algunos actúen de mala fe. Los algoritmos clásicos lo resolvían para grupos pequeños y conocidos; Bitcoin fue el primer sistema práctico que lo resolvía para una red abierta a cualquiera.",
    ]),
    s("El ataque Sybil", [
      "En una red abierta, votar «un nodo, un voto» no funciona: un atacante puede crear millones de nodos falsos casi gratis y ganar cualquier votación. Es el ataque Sybil, que toma su nombre de un caso clínico de personalidad múltiple.",
      "La prueba de trabajo resuelve el problema atando el voto a un recurso caro: la potencia de cálculo. Crear identidades no sirve de nada si no se multiplica también el gasto real en electricidad y hardware. La prueba de participación hace lo mismo con el capital depositado.",
    ]),
    s("Un orden único de transacciones", [
      "Bitcoin no impide que alguien firme dos transacciones contradictorias con los mismos fondos; impide que ambas acaben en la cadena. Los nodos rechazan cualquier transacción que gaste una salida ya gastada en la cadena que consideran válida, y los mineros solo pueden incluir una de las dos en un bloque.",
      "Cuando el bloque se propaga, la otra transacción deja de ser válida para toda la red. El resultado es un historial único en el que cada unidad se ha gastado una sola vez, sin que nadie haya tenido que decidirlo por los demás.",
    ]),
    s("Confirmaciones y probabilidad", [
      "Una transacción incluida en un bloque tiene una confirmación; cada bloque posterior añade otra. Revertirla exigiría reescribir ese bloque y todos los siguientes, rehaciendo su prueba de trabajo más deprisa que el resto de la red.",
      "La probabilidad de que un atacante con menos de la mitad de la potencia lo consiga cae de forma exponencial con cada confirmación. Con un atacante que controla el 10 % de la potencia, tras seis bloques es inferior al 0,1 %. De ahí la costumbre de esperar seis confirmaciones, alrededor de una hora, para pagos grandes.",
      "Para un café no hace falta tanto: el riesgo de un doble gasto es pequeño frente al importe. Cada comercio decide cuántas confirmaciones exige según lo que está en juego.",
    ]),
  ],

  "El whitepaper de Bitcoin": [
    s("El contexto: la crisis financiera de 2008", [
      "Satoshi Nakamoto publicó el whitepaper el 31 de octubre de 2008, seis semanas después de la quiebra de Lehman Brothers. Los gobiernos estaban rescatando bancos con dinero público y la confianza en el sistema financiero estaba en mínimos.",
      "El documento no menciona la crisis, pero el bloque génesis, minado el 3 de enero de 2009, incluye el titular de The Times de ese día sobre un segundo rescate bancario en el Reino Unido. Es a la vez una marca de tiempo y una declaración de intenciones.",
    ]),
    s("Una moneda como cadena de firmas", [
      "La sección 2 define una moneda electrónica como una cadena de firmas digitales: cada propietario transfiere la moneda firmando el hash de la transacción anterior y la clave pública del siguiente propietario. Cualquiera puede verificar la cadena de propiedad.",
      "Lo que esa definición no resuelve es el doble gasto: nada impide que el propietario firme dos transferencias. El resto del documento explica cómo una red sin árbitro decide cuál de las dos es válida.",
    ]),
    s("El servidor de sellado de tiempo", [
      "La sección 3 propone un servidor de sellado de tiempo: se toma el hash de un bloque de datos, se publica y cada nuevo sello incluye el anterior, formando una cadena. Cada sello refuerza a los anteriores, porque cambiar uno obligaría a cambiar todos los siguientes.",
      "La idea procede de Stuart Haber y W. Scott Stornetta, que en 1991 propusieron encadenar documentos con marcas de tiempo para demostrar que no se habían alterado. Nakamoto los cita en la bibliografía. Su aportación es hacer ese servidor distribuido, sin una entidad que lo controle.",
    ]),
    s("La prueba de trabajo", [
      "La sección 4 introduce la prueba de trabajo: para añadir un bloque hay que encontrar un número que haga que el hash del bloque empiece por un cierto número de ceros. Encontrarlo exige muchos intentos; comprobarlo, uno solo.",
      "La idea viene de hashcash, propuesto por Adam Back en 1997 para frenar el spam. En Bitcoin cumple dos funciones: decide quién propone el siguiente bloque y hace carísimo reescribir el historial. La cadena válida es la que acumula más trabajo, no la que tiene más bloques ni la que prefieren más nodos.",
    ]),
    s("La red en seis pasos", [
      "La sección 5 describe el funcionamiento en seis pasos: las nuevas transacciones se difunden a todos los nodos; cada nodo las reúne en un bloque; cada nodo busca la prueba de trabajo de su bloque; quien la encuentra lo difunde; los nodos lo aceptan si todas sus transacciones son válidas y no gastan dos veces; y lo expresan trabajando sobre él, usando su hash como «bloque anterior».",
      "Es una descripción sorprendentemente breve de un sistema que hoy asegura cientos de miles de millones de dólares, y sigue siendo, en lo esencial, cómo funciona la red.",
    ]),
    s("El incentivo", [
      "La sección 6 explica por qué alguien gastaría recursos en minar: la primera transacción de cada bloque crea monedas nuevas para quien lo mina, y además cobra las comisiones de las transacciones incluidas.",
      "Nakamoto añade un argumento de teoría de juegos: un atacante con mucha potencia ganaría más usándola para minar honestamente que para socavar un sistema que da valor a su propia riqueza. Ese razonamiento es la base de la seguridad económica de Bitcoin.",
    ]),
    s("Árboles de Merkle y espacio en disco", [
      "La sección 7 propone resumir las transacciones de cada bloque en un árbol de Merkle, de modo que se puedan borrar las transacciones antiguas ya gastadas sin romper los hashes de los bloques. Solo hace falta conservar la raíz.",
      "Ralph Merkle describió esta estructura en 1979. Además de ahorrar espacio, es la base de la verificación ligera de la sección siguiente.",
    ]),
    s("Verificación simplificada de pagos (SPV)", [
      "La sección 8 describe cómo un usuario puede verificar que un pago está en la cadena sin ser un nodo completo: le basta con guardar las cabeceras de los bloques (80 bytes cada una) y pedir la prueba de Merkle de su transacción.",
      "Es lo que hacen muchas wallets ligeras. La contrapartida es que confían en que la cadena con más trabajo es válida, sin comprobar ellas mismas todas las reglas. Nakamoto ya advertía de que las empresas que reciben pagos frecuentes deberían ejecutar su propio nodo.",
    ]),
    s("El modelo de privacidad", [
      "La sección 10 reconoce que las transacciones son públicas, pero propone mantener la privacidad separando la identidad de las claves: el público ve que alguien envía una cantidad a otro, pero no quiénes son. Recomienda usar una clave nueva para cada transacción.",
      "Hoy sabemos que ese modelo es más débil de lo que parecía: el análisis de la cadena permite agrupar direcciones y, combinado con los datos de identidad de los exchanges, vincularlas a personas. Bitcoin es seudónimo, no anónimo.",
    ]),
    s("La matemática del atacante", [
      "La sección 11 calcula la probabilidad de que un atacante con una fracción q de la potencia alcance a la cadena honesta, que tiene p = 1 − q, partiendo con z bloques de desventaja. Lo modela como un paseo aleatorio y obtiene que la probabilidad cae de forma exponencial con z si q < p.",
      "Nakamoto incluye una tabla: con q = 0,1, la probabilidad de éxito baja del 0,1 % a partir de cinco o seis bloques; con q = 0,3, hacen falta 24 bloques para bajar de ese umbral. De ahí salen las reglas prácticas de confirmaciones.",
    ]),
    s("Quién es Satoshi Nakamoto", [
      "Satoshi Nakamoto es un seudónimo. Su autor, o autores, participó en el desarrollo hasta 2010 y luego desapareció. Se calcula que minó alrededor de un millón de bitcoins en los primeros años, que nunca se han movido.",
      "Ha habido muchas atribuciones y ninguna se ha demostrado; un tribunal británico declaró en 2024 que uno de los aspirantes, Craig Wright, no era Satoshi. La ausencia de un fundador identificable se ha convertido en parte del diseño: no hay nadie a quien presionar o procesar para cambiar Bitcoin.",
    ]),
  ],

  "Transacciones y UTXO": [
    s("Qué es un UTXO", [
      "Un UTXO (unspent transaction output) es una salida de una transacción anterior que todavía no se ha gastado. Cada UTXO tiene una cantidad y una condición de gasto. El conjunto de todos los UTXO existentes es el estado completo de Bitcoin: quién puede gastar qué.",
      "Una analogía útil son los billetes de una cartera: no tienes «un saldo», tienes un billete de 20, otro de 5 y unas monedas. Para pagar, entregas billetes enteros y recibes cambio. La wallet suma tus UTXO para mostrarte un saldo, pero en la cadena no existe ese número.",
    ]),
    s("Entradas y salidas", [
      "Una transacción tiene entradas, cada una referida a un UTXO concreto (por el identificador de la transacción que lo creó y su posición), y salidas, cada una con una cantidad y una condición. Para que sea válida, la suma de las entradas tiene que ser al menos la de las salidas, y cada entrada tiene que demostrar que cumple la condición del UTXO que gasta.",
      "Una transacción gasta sus entradas por completo: no se puede gastar «parte» de un UTXO. Lo que no se asigna a las salidas no desaparece, sino que es la comisión.",
    ]),
    s("La salida de cambio", [
      "Si tienes un UTXO de 0,5 BTC y quieres pagar 0,3 BTC, la transacción gasta el UTXO entero y crea dos salidas: 0,3 para el destinatario y el resto, menos la comisión, para una dirección tuya. Esa segunda salida es el cambio.",
      "Las wallets envían el cambio a una dirección nueva para proteger tu privacidad. Olvidar la salida de cambio al construir una transacción a mano es un error clásico y caro: todo lo no asignado se lo queda el minero.",
    ]),
    s("La comisión y los bytes virtuales", [
      "La comisión es la diferencia entre entradas y salidas. No depende del importe, sino del espacio que ocupa la transacción en el bloque, medido en bytes virtuales (vB), y de la demanda de espacio en ese momento. Se expresa en satoshis por vbyte (sat/vB).",
      "Una transacción con muchas entradas pequeñas ocupa más que una con una sola entrada grande, así que paga más aunque mueva menos dinero. Por eso conviene consolidar UTXO pequeños cuando la red está tranquila y las comisiones son bajas.",
    ]),
    s("Selección de monedas y privacidad", [
      "Cuando tienes varios UTXO, la wallet tiene que elegir cuáles gastar: es la selección de monedas (coin selection). La elección afecta a la comisión, porque cada entrada ocupa espacio, y a la privacidad, porque gastar juntos dos UTXO revela que pertenecen a la misma persona.",
      "Herramientas como el control de monedas de Sparrow permiten elegir manualmente qué UTXO usar y etiquetarlos según su origen, una práctica habitual entre usuarios preocupados por su privacidad.",
    ]),
    s("Script: la condición de gasto", [
      "Cada UTXO lleva un pequeño programa, el script de bloqueo, que fija la condición para gastarlo. La más común exige una firma válida de una clave concreta; otras exigen varias firmas, esperar hasta una fecha o revelar un secreto.",
      "Script es deliberadamente limitado: no tiene bucles, así que cualquier nodo puede saber de antemano cuánto cuesta verificarlo. Es la base sobre la que se construyen multifirmas, canales de Lightning y planes de herencia, como verás en el itinerario Bitcoin.",
    ]),
    s("Transacciones atascadas: RBF y CPFP", [
      "Si pagas una comisión demasiado baja y la red se congestiona, tu transacción puede quedarse días en la mempool. Hay dos formas de acelerarla. Con RBF (replace-by-fee) la sustituyes por otra que gasta las mismas entradas y paga más. Con CPFP (child pays for parent), gastas una salida de la transacción atascada con una comisión alta que compense ambas.",
      "Desde 2024, Bitcoin Core acepta por defecto sustituciones de cualquier transacción no confirmada. Por eso un comercio no debe dar por buena una transacción hasta que tenga al menos una confirmación.",
    ]),
  ],

  "Minería, halving e incentivos": [
    s("La prueba de trabajo paso a paso", [
      "El minero arma un bloque con transacciones de la mempool y calcula el hash de su cabecera. Si el resultado, leído como número, es menor que el objetivo de dificultad, el bloque es válido. Si no, cambia el nonce (un campo de 32 bits) y prueba otra vez.",
      "Como 32 bits no bastan con la potencia actual, los mineros cambian también otros campos, como la marca de tiempo o un valor dentro de la transacción de recompensa. La red de Bitcoin calcula del orden de cientos de trillones de hashes por segundo: es la medida de su seguridad.",
    ]),
    s("La recompensa: subsidio y comisiones", [
      "Quien mina un bloque se queda con dos cosas: el subsidio, bitcoins nuevos creados por la primera transacción del bloque (la coinbase), y las comisiones de todas las transacciones que incluye.",
      "Hoy el subsidio es la mayor parte de los ingresos de los mineros; las comisiones suelen ser una fracción pequeña, aunque se disparan en momentos de congestión. La relación entre ambos es clave para el futuro de la seguridad de la red.",
    ]),
    s("El halving", [
      "El subsidio se reduce a la mitad cada 210.000 bloques, unos cuatro años. Empezó en 50 BTC en 2009, pasó a 25 en 2012, a 12,5 en 2016, a 6,25 en 2020 y a 3,125 en abril de 2024, en el bloque 840.000. El siguiente, previsto para 2028, lo dejará en 1,5625 BTC.",
      "La suma de esa serie converge a algo menos de 21 millones de bitcoins, y el último satoshi se emitirá en torno a 2140. Los halvings son también acontecimientos económicos: reducen de golpe los ingresos de los mineros y suelen reordenar la industria, expulsando a los menos eficientes.",
    ]),
    s("El ajuste de dificultad", [
      "Cada 2.016 bloques, unas dos semanas, los nodos comparan el tiempo real que tardaron en minarse con las dos semanas previstas y ajustan el objetivo para volver a un bloque cada diez minutos de media. El ajuste máximo es de cuatro veces arriba o abajo.",
      "Es el mecanismo que da a Bitcoin su ritmo de emisión predecible pase lo que pase con la potencia. Cuando China prohibió la minería en 2021 y la potencia de la red cayó a la mitad, los bloques se ralentizaron unos días, la dificultad bajó y la red siguió funcionando con normalidad.",
    ]),
    s("Pools de minería", [
      "La probabilidad de que un minero encuentre un bloque es proporcional a su parte de la potencia total. Un minero pequeño podría pasar años sin encontrar ninguno. Los pools reúnen la potencia de muchos y reparten la recompensa según la contribución de cada uno, lo que da ingresos regulares.",
      "El riesgo es la concentración: unos pocos pools deciden qué transacciones entran en los bloques. Protocolos como Stratum V2 permiten que cada minero elija sus propias transacciones aunque comparta la recompensa en un pool.",
    ]),
    s("Hardware: los ASIC", [
      "Los primeros bitcoins se minaban con el procesador de un ordenador personal. Después llegaron las tarjetas gráficas y, desde 2013, los ASIC: chips diseñados exclusivamente para calcular SHA-256, miles de veces más eficientes.",
      "Hoy la minería es una industria de centros de datos que compite por la electricidad más barata. La eficiencia de las máquinas, medida en julios por terahash, decide quién sobrevive tras cada halving.",
    ]),
    s("El presupuesto de seguridad", [
      "La seguridad de Bitcoin se paga con lo que ingresan los mineros: cuanto más cobran, más potencia hay y más caro es atacar la red. Como el subsidio se reduce a la mitad cada cuatro años, a largo plazo la seguridad dependerá de las comisiones.",
      "Si las comisiones no crecen lo suficiente, atacar la red sería más barato. Es uno de los debates abiertos más serios sobre Bitcoin. Las respuestas van desde confiar en un mercado de comisiones maduro, con un uso de la cadena base para liquidaciones de alto valor, hasta propuestas para que capas superiores generen más demanda de espacio de bloque.",
    ]),
  ],

  "Claves, wallets y propiedad": [
    s("La clave privada", [
      "La clave privada es un número aleatorio de 256 bits, es decir, un número entre 1 y aproximadamente 10 elevado a 77. Para hacerse una idea, hay del orden de 10 elevado a 80 átomos en el universo observable. Adivinar una clave ajena por fuerza bruta es, en la práctica, imposible.",
      "La seguridad depende por completo de que el número sea realmente aleatorio. Las claves generadas a partir de frases memorizadas («brain wallets») o con generadores débiles han sido vaciadas por atacantes que prueban sistemáticamente los candidatos más probables.",
    ]),
    s("La clave pública y la curva secp256k1", [
      "La clave pública se obtiene «multiplicando» un punto fijo de la curva elíptica secp256k1 por la clave privada. La operación es rápida en un sentido y, con los ordenadores actuales, imposible de invertir: es el problema del logaritmo discreto en curvas elípticas.",
      "La clave pública se puede compartir sin riesgo. Sirve para que cualquiera verifique las firmas hechas con la privada. La amenaza a largo plazo son los ordenadores cuánticos, como se explica en el módulo Criptografía.",
    ]),
    s("Direcciones y sus formatos", [
      "La dirección es lo que compartes para recibir fondos. En los formatos clásicos se obtiene aplicando SHA-256 y RIPEMD-160 a la clave pública y codificando el resultado con una suma de control que detecta errores de transcripción.",
      "Hoy conviven varios formatos: las direcciones antiguas que empiezan por 1, las de script que empiezan por 3, las SegWit nativas que empiezan por bc1q y las Taproot, por bc1p. Las más modernas ocupan menos en las transacciones y pagan menos comisión.",
    ]),
    s("Firmar sin revelar la clave", [
      "Para gastar un UTXO, el propietario firma la transacción con su clave privada. La firma demuestra que conoce la clave sin revelarla, y solo vale para esa transacción concreta: cambiar cualquier dato la invalida.",
      "Cualquier nodo verifica la firma con la clave pública. Así, la propiedad en Bitcoin no depende de un registro de titulares, sino de la capacidad de producir una firma válida.",
    ]),
    s("La frase semilla (BIP-39)", [
      "Las wallets modernas no guardan claves sueltas, sino una semilla de la que derivan todas. BIP-39 representa esa semilla como 12 o 24 palabras de un diccionario de 2.048, con una suma de control al final.",
      "Con la frase semilla se puede reconstruir la wallet entera en cualquier software compatible. Por eso quien tiene la semilla tiene los fondos, y por eso nunca debe guardarse en una foto, un correo o la nube, ni compartirse con nadie que la pida, por muy oficial que parezca.",
    ]),
    s("Derivación jerárquica (BIP-32 y BIP-44)", [
      "BIP-32 define cómo derivar de una semilla un árbol prácticamente ilimitado de claves. BIP-44 y sus sucesores organizan ese árbol en rutas estándar por propósito, moneda, cuenta y dirección.",
      "Gracias a ello, la wallet puede generar una dirección nueva para cada pago y recuperarlas todas a partir de la semilla. Si al restaurar no aparecen los fondos, la causa suele ser una ruta de derivación distinta, no una pérdida.",
    ]),
    s("Wallets calientes y frías", [
      "Una wallet caliente guarda las claves en un dispositivo conectado: cómoda para el día a día, más expuesta a malware. Una wallet fría las guarda en un entorno que no se conecta a internet, como una hardware wallet, que firma dentro de un chip seguro y muestra la operación en su propia pantalla.",
      "La regla práctica es la misma que con el efectivo: poco dinero en la cartera para gastar y los ahorros en un sitio más seguro.",
    ]),
    s("Custodia propia frente a exchanges", [
      "Dejar los fondos en un exchange es cómodo, pero la clave la tiene la plataforma: lo que tienes es un derecho de crédito frente a ella. El colapso de FTX en noviembre de 2022 dejó a millones de usuarios sin acceso a sus fondos.",
      "Bajo MiCA, los proveedores autorizados deben segregar los activos de los clientes y poder devolverlos, lo que reduce el riesgo sin eliminarlo. La regla del sector lo resume: «not your keys, not your coins». Elegir entre custodia propia y de terceros es elegir qué riesgo prefieres asumir.",
    ]),
    s("Multifirma", [
      "Una wallet multifirma exige varias firmas para mover los fondos, por ejemplo 2 de 3. Perder una clave no supone perder los fondos, y robar una no basta para vaciarlos. Es la configuración estándar de las tesorerías de empresas y DAOs, y la base de los servicios de custodia colaborativa.",
      "El módulo Wallets y custodia desarrolla cómo configurarla y qué hay que guardar, además de las semillas, para poder recuperarla.",
    ]),
  ],

  "Debates abiertos: energía y política de OP_RETURN": [
    s("Cómo se mide el consumo de Bitcoin", [
      "El índice de referencia es el CBECI del Cambridge Centre for Alternative Finance. Estima el consumo a partir de la potencia total de la red y de la eficiencia de las máquinas que probablemente la generan, con una horquilla entre un escenario mínimo y uno máximo.",
      "Conviene usar estas cifras con cuidado: son estimaciones con incertidumbre, y compararlas con el consumo de países sirve para dar escala, no para juzgar. La pregunta relevante es qué fuentes usa ese consumo y qué se obtiene a cambio.",
    ]),
    s("El origen de la energía", [
      "Los mineros buscan la electricidad más barata, que a menudo es la que nadie más quiere: excedentes hidroeléctricos en temporada de lluvias, energía eólica o solar en momentos de baja demanda, o gas que se quemaría en antorchas en los yacimientos petrolíferos.",
      "Los estudios de Cambridge y de la industria discrepan sobre el porcentaje de energía renovable, y las cifras cambian a medida que la minería se desplaza entre países. Para un análisis riguroso, lo correcto es citar la fuente, la fecha y la metodología de cada cifra.",
    ]),
    s("Minería y redes eléctricas", [
      "La minería es una carga flexible: puede apagarse en minutos. En mercados como Texas, los mineros firman acuerdos para reducir su consumo cuando la red está tensionada, a cambio de compensaciones, lo que ayuda a estabilizarla.",
      "Sus críticos responden que esa flexibilidad no compensa el consumo total ni las emisiones asociadas cuando la electricidad procede de combustibles fósiles. Es un debate con datos en ambos lados que conviene leer en las fuentes originales.",
    ]),
    s("Qué es OP_RETURN", [
      "OP_RETURN es un tipo de salida que marca los datos que contiene como no gastables. Permite incrustar información en una transacción, como un hash que demuestra la existencia de un documento, sin crear UTXO inútiles que los nodos tendrían que guardar para siempre.",
      "Bitcoin Core limitaba por defecto el tamaño de esos datos en su política de retransmisión. La versión 30, publicada en octubre de 2025, amplió mucho ese límite, con el argumento de que los datos se estaban incrustando igualmente por vías más perjudiciales para los nodos.",
    ]),
    s("La respuesta de la comunidad", [
      "Parte de la comunidad consideró el cambio una invitación al uso de Bitcoin como almacén de datos, a costa de su función monetaria, y migró a Bitcoin Knots, una implementación alternativa que mantiene filtros más estrictos. La cuota de nodos que ejecutan Knots creció notablemente tras el anuncio.",
      "El episodio es un buen ejemplo de cómo se gobierna Bitcoin: no hay votación ni consejo; cada operador de nodo elige qué software ejecutar, y las diferencias de política pueden convivir mientras no afecten a las reglas de consenso.",
    ]),
    s("Consenso frente a política", [
      "Las reglas de consenso definen qué bloques son válidos y todos los nodos las comparten: un bloque que las incumple se rechaza. La política de mempool solo decide qué transacciones no confirmadas retransmite cada nodo, y puede variar de uno a otro.",
      "Por eso un minero puede incluir en un bloque una transacción que tu nodo no habría retransmitido, y tu nodo aceptará el bloque si cumple el consenso. Entender esta distinción es imprescindible para valorar con criterio cualquier polémica sobre Bitcoin.",
    ]),
    s("Ordinals e inscripciones", [
      "Desde 2023, el protocolo Ordinals permite inscribir imágenes, textos y tokens en los datos de testigo de las transacciones, aprovechando el descuento que SegWit da a esos datos. Su popularidad disparó las comisiones en varios momentos.",
      "Para unos es un uso legítimo que paga comisiones y refuerza el presupuesto de seguridad; para otros, spam que encarece los pagos y desvía Bitcoin de su propósito. El debate sobre OP_RETURN es, en buena parte, una continuación de este.",
    ]),
  ],
};
