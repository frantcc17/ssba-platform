import { s } from "../../academy-subtopics/helpers";
import type { NewTrack } from "./types";

export const zkTrack: NewTrack = {
  slug: "zero-knowledge",
  title: "Conocimiento cero (ZK)",
  tagline: "Demostrar sin revelar: las matemáticas, los sistemas de prueba y las aplicaciones de la criptografía ZK.",
  sources:
    "A partir de Goldwasser, Micali y Rackoff (1985), «Proofs, Arguments, and Zero-Knowledge» de Justin Thaler (2022), los artículos de Groth16, PLONK y STARK, el libro de ZK de RareSkills, la documentación de Circom y Noir, los recursos de 0xPARC y el debate sobre privacidad y cumplimiento.",
  overview: [
    "Una prueba de conocimiento cero permite convencer a alguien de que una afirmación es cierta sin revelarle nada más. Puedes demostrar que eres mayor de edad sin enseñar tu fecha de nacimiento, que tienes fondos suficientes sin mostrar tu saldo o que un lote de diez mil transacciones es correcto sin que nadie tenga que reejecutarlas. Es, probablemente, la tecnología criptográfica con más impacto de la década.",
    "En blockchain tiene dos grandes usos. El primero es la escalabilidad: los rollups ZK publican una prueba breve de que su estado es correcto, y Ethereum solo tiene que verificarla. El segundo es la privacidad: transacciones, identidades o votos que se pueden comprobar sin exponer los datos. Ambos están transformando cómo se diseñan las redes.",
    "El itinerario va de la intuición a la práctica: qué es una prueba ZK y qué garantiza, las matemáticas mínimas para entenderla, cómo funcionan los grandes sistemas (SNARK y STARK), cómo se escribe un circuito y qué aplicaciones existen, incluido el difícil equilibrio entre privacidad y prevención del blanqueo. El proyecto final es un circuito propio verificado en un contrato.",
  ],
  perspectives: [
    {
      lens: "Económica",
      text: "Las pruebas ZK abaratan la verificación hasta casi eliminarla: comprobar una prueba cuesta lo mismo tanto si demuestra una operación como un millón. Eso cambia la economía de cualquier sistema que dependa de que muchas partes verifiquen lo mismo, desde una blockchain hasta una auditoría. El coste se traslada a quien genera la prueba, y de ahí ha surgido un mercado de generación de pruebas con hardware especializado.",
    },
    {
      lens: "Legal",
      text: "La criptografía ZK ofrece algo que el derecho pide a menudo y la tecnología rara vez da: minimización de datos. El RGPD exige tratar solo los datos necesarios, y una prueba ZK permite verificar un requisito sin recibir el dato. Al mismo tiempo, la privacidad fuerte choca con la normativa antiblanqueo: el Reglamento (UE) 2024/1624 prohíbe a los proveedores de criptoactivos gestionar cuentas anónimas y criptoactivos que mejoran el anonimato a partir de julio de 2027. El caso Tornado Cash en Estados Unidos muestra hasta dónde llega el conflicto.",
    },
    {
      lens: "Ingeniería",
      text: "Escribir un sistema ZK es un ejercicio de ingeniería distinto de la programación habitual. El programa se expresa como un circuito de restricciones aritméticas sobre un cuerpo finito, y un fallo frecuente no es que el código haga algo mal, sino que no restrinja lo suficiente: el circuito acepta pruebas de afirmaciones falsas. Por eso los circuitos se auditan con herramientas específicas, y la elección entre sistemas de prueba es un compromiso entre tamaño de la prueba, tiempo de generación y supuestos de seguridad.",
    },
    {
      lens: "Cypherpunk",
      text: "Las pruebas de conocimiento cero son la herramienta que los cypherpunks soñaban: privacidad verificable. Eric Hughes escribió que la privacidad es «el poder de revelarse selectivamente al mundo», y una prueba ZK es exactamente eso. Zcash, lanzada en 2016, fue la primera gran aplicación; hoy la misma tecnología permite identidades digitales que no exponen más de lo necesario y votaciones secretas pero auditables.",
    },
    {
      lens: "Banca y finanzas",
      text: "Para la banca, la privacidad es un requisito, no una preferencia: ninguna entidad puede mostrar sus posiciones o las de sus clientes en un registro público. Las pruebas ZK permiten operar en redes compartidas sin revelar datos sensibles y demostrar cumplimiento (solvencia, límites, sanciones) sin exponerlos. Varios proyectos de tokenización y de redes interbancarias estudian estas técnicas, y los supervisores empiezan a preguntarse cómo auditar sistemas cuya información es, por diseño, privada.",
    },
  ],
  concepts: [
    {
      term: "Prueba de conocimiento cero",
      definition: "Protocolo por el que un probador convence a un verificador de que una afirmación es cierta sin revelarle nada más que su veracidad.",
    },
    {
      term: "SNARK",
      definition: "Argumento de conocimiento sucinto y no interactivo: una prueba breve, rápida de verificar y que no exige intercambio de mensajes.",
    },
    {
      term: "STARK",
      definition: "Prueba escalable y transparente, basada en funciones hash, sin configuración de confianza y considerada resistente a ataques cuánticos.",
    },
    {
      term: "Circuito",
      definition: "Representación de un cálculo como un sistema de restricciones aritméticas que la prueba demuestra que se satisfacen.",
    },
    {
      term: "Configuración de confianza",
      definition: "Ceremonia en la que se generan los parámetros públicos de algunos SNARK; si todos sus participantes conservaran el secreto, podrían falsificar pruebas.",
    },
  ],
  quote: {
    text: "Privacy is the power to selectively reveal oneself to the world.",
    author: "Eric Hughes",
    source: "A Cypherpunk's Manifesto (1993)",
  },
  stages: [
    {
      title: "Qué es una prueba de conocimiento cero",
      detail: "Completitud, solidez y conocimiento cero, con ejemplos que se entienden sin matemáticas.",
      question: "¿Cómo convences a alguien de que sabes un secreto sin decírselo?",
      content: [
        "Shafi Goldwasser, Silvio Micali y Charles Rackoff definieron en 1985 las pruebas de conocimiento cero, un trabajo por el que Goldwasser y Micali recibieron el premio Turing. Una prueba de este tipo cumple tres propiedades. Completitud: si la afirmación es cierta y el probador es honesto, el verificador acaba convencido. Solidez: si la afirmación es falsa, un probador tramposo no puede convencerlo salvo con una probabilidad despreciable. Conocimiento cero: el verificador no aprende nada salvo que la afirmación es cierta.",
        "El ejemplo clásico es la cueva de Alí Babá: una cueva circular con una puerta mágica en el fondo que solo se abre con una palabra secreta. El verificador espera fuera, el probador entra por un lado al azar, y el verificador le pide salir por el lado que él elija. Si el probador conoce la palabra, siempre puede; si no, acierta la mitad de las veces. Tras veinte rondas, la probabilidad de engañar es menor de una entre un millón, y el verificador no ha oído nunca la palabra.",
        "Las primeras pruebas eran interactivas: exigían varias rondas de preguntas y respuestas. La transformación de Fiat-Shamir (1986) permite convertirlas en no interactivas, sustituyendo las preguntas aleatorias del verificador por el resultado de una función hash. Así una prueba se convierte en un dato que cualquiera puede verificar en cualquier momento, que es lo que necesita una blockchain.",
      ],
      practice: [
        "Juega a la cueva de Alí Babá con un compañero usando una moneda: haz diez rondas y calcula la probabilidad de que un tramposo hubiera pasado.",
        "Lee el capítulo 1 del libro de Thaler (enlace en la bibliografía) y anota la definición formal de solidez.",
        "Busca un ejemplo cotidiano de verificación en el que se revela más de lo necesario y explica cómo lo mejoraría una prueba ZK.",
      ],
      mistakes: [
        "«Conocimiento cero significa que la prueba está cifrada.» Significa que no revela nada; no hay nada que descifrar.",
        "«Una prueba ZK demuestra que el dato es verdadero en el mundo real.» Demuestra una afirmación matemática sobre los datos que se le dan.",
      ],
      subtopics: [
        s("Completitud", [
          "La completitud garantiza que un probador honesto nunca falla: si la afirmación es cierta y sigue el protocolo, el verificador la acepta siempre (o con una probabilidad abrumadora).",
          "Parece obvia, pero tiene consecuencias de diseño: un sistema que rechazara pruebas honestas por errores de redondeo o por límites de tamaño sería inútil en la práctica.",
        ]),
        s("Solidez", [
          "La solidez es la propiedad de seguridad central: nadie puede demostrar algo falso. Se expresa como una probabilidad de error, que en los sistemas reales es del orden de 2 elevado a −128, una cifra que ningún ordenador puede superar por fuerza bruta.",
          "Cuando la solidez depende de que el probador no tenga un poder de cálculo ilimitado, se habla de argumento en lugar de prueba. Por eso SNARK significa «argumento» de conocimiento: es sólido frente a atacantes con recursos realistas.",
          "Un fallo de solidez en un circuito (una restricción que falta) es el error más grave posible: permitiría, por ejemplo, retirar fondos de un rollup con una prueba falsa.",
        ]),
        s("Conocimiento cero", [
          "Formalmente, una prueba es de conocimiento cero si existe un simulador capaz de generar, sin conocer el secreto, transcripciones indistinguibles de las reales. Si el verificador podría haber fabricado lo que ve sin ayuda, no ha aprendido nada.",
          "En muchos rollups no se usa esta propiedad: lo que importa es que la prueba sea breve y fácil de verificar. Por eso se habla de «rollups ZK» aunque sus datos sean públicos.",
        ]),
        s("Pruebas de conocimiento", [
          "Una prueba de conocimiento demuestra algo más fuerte que «la afirmación es cierta»: que el probador conoce un dato (el testigo) que la hace cierta, por ejemplo, la clave privada de una dirección o la preimagen de un hash.",
          "Se formaliza con un extractor: un algoritmo que, interactuando con el probador, podría obtener el testigo. Esta propiedad es la que permite que una prueba sustituya a una firma.",
        ]),
        s("Fiat-Shamir", [
          "Amos Fiat y Adi Shamir propusieron en 1986 sustituir la aleatoriedad del verificador por el hash de la conversación hasta ese punto. Como nadie puede predecir el hash, el probador no puede preparar respuestas tramposas.",
          "Aplicarla mal, por ejemplo olvidando incluir algún dato en el hash, ha causado vulnerabilidades reales en implementaciones de sistemas de prueba. Es uno de los puntos que revisan las auditorías de criptografía.",
        ]),
      ],
    },
    {
      title: "Las matemáticas necesarias",
      detail: "Cuerpos finitos, curvas elípticas, polinomios y compromisos: lo justo para entender los sistemas de prueba.",
      question: "¿Por qué casi todos los sistemas ZK convierten un programa en polinomios?",
      content: [
        "Los sistemas de prueba trabajan con aritmética en cuerpos finitos: los números de 0 a p − 1, con p primo, donde las operaciones se hacen módulo p. En un cuerpo finito, sumar, restar, multiplicar y dividir siempre dan otro elemento del cuerpo, y no hay redondeos ni desbordamientos. Todo cálculo que se quiera probar se traduce a esa aritmética.",
        "La idea central es representar el cálculo con polinomios. Si un programa es correcto, ciertos polinomios construidos a partir de su ejecución cumplen una identidad. Y comprobar una identidad entre polinomios es muy barato gracias al lema de Schwartz-Zippel: si dos polinomios distintos de grado d se evalúan en un punto aleatorio de un cuerpo grande, coinciden con una probabilidad de como mucho d/p, prácticamente cero. Basta con comprobar un punto.",
        "Para que el probador no pueda cambiar su polinomio después de conocer el punto, se usan compromisos polinómicos: el probador publica un compromiso breve con su polinomio y luego demuestra su valor en el punto pedido. KZG, basado en curvas elípticas con emparejamientos, produce compromisos y pruebas de tamaño constante; FRI, basado en funciones hash, no necesita configuración de confianza. La elección del compromiso define buena parte de las propiedades del sistema.",
      ],
      example: {
        title: "Aritmética módulo 7",
        steps: [
          "En el cuerpo de 7 elementos: 5 + 4 = 9 ≡ 2 (mod 7).",
          "3 × 5 = 15 ≡ 1 (mod 7), así que 5 es el inverso de 3: dividir entre 3 es multiplicar por 5.",
          "Comprobar que x = 3 cumple x² − 2 = 0 en este cuerpo: 9 − 2 = 7 ≡ 0. Sí lo cumple.",
          "Los cuerpos reales tienen p de unos 254 bits, pero las reglas son exactamente estas.",
        ],
      },
      practice: [
        "Con Python (o una calculadora), calcula inversos módulo 101 usando pow(a, -1, 101).",
        "Comprueba el lema de Schwartz-Zippel: toma dos polinomios distintos de grado 3 y evalúalos en 100 puntos aleatorios módulo un primo grande; cuenta las coincidencias.",
        "Lee en el libro de ZK de RareSkills el capítulo sobre cuerpos finitos y haz sus ejercicios.",
      ],
      mistakes: [
        "«Hace falta un grado en matemáticas para entender ZK.» Para usarlo basta con aritmética modular y la intuición de los polinomios.",
        "«En un circuito, 1/0 da error como en programación.» En un cuerpo finito no hay división por cero definida: el circuito debe impedir ese caso con restricciones.",
      ],
      subtopics: [
        s("Cuerpos finitos", [
          "Un cuerpo finito Fp contiene los enteros de 0 a p − 1 con suma y multiplicación módulo p. Como p es primo, todo elemento distinto de cero tiene inverso, así que se puede dividir.",
          "Los sistemas de prueba eligen p para que las operaciones sean eficientes y encajen con la curva elíptica que usan. Por ejemplo, la curva BN254 trabaja con un primo de 254 bits, y muchos STARK usan primos pequeños, como el de Goldilocks (2^64 − 2^32 + 1), para acelerar el cálculo.",
          "Una consecuencia práctica: un circuito que trabaja con números «normales», como saldos de 256 bits, debe descomponerlos o comprobar que no superan p, porque en el cuerpo los números dan la vuelta.",
        ]),
        s("Curvas elípticas y emparejamientos", [
          "Una curva elíptica sobre un cuerpo finito es un conjunto de puntos con una operación de suma. Multiplicar un punto por un número es fácil, pero recuperar el número a partir del resultado es inviable: es el problema del logaritmo discreto, la base de las firmas de Bitcoin.",
          "Algunas curvas admiten un emparejamiento: una función que toma dos puntos y devuelve un elemento de otro grupo, de forma que se pueden comprobar relaciones multiplicativas entre valores ocultos. Groth16 y KZG se basan en esta propiedad, y Ethereum incluye precompilaciones para los emparejamientos de BN254 y, desde Pectra, de BLS12-381.",
        ]),
        s("Polinomios e interpolación", [
          "Dados n puntos, existe un único polinomio de grado menor que n que pasa por todos ellos. Esta interpolación permite codificar una lista de valores (por ejemplo, los pasos de una ejecución) como un polinomio.",
          "Muchas comprobaciones sobre la lista se convierten así en comprobaciones sobre el polinomio: «todos estos valores cumplen una restricción» equivale a «este polinomio es divisible por otro». Esa divisibilidad se demuestra con un polinomio cociente.",
        ]),
        s("El lema de Schwartz-Zippel", [
          "Si dos polinomios de grado d son distintos, solo pueden coincidir en como mucho d puntos. En un cuerpo de 2^254 elementos, la probabilidad de que coincidan en un punto aleatorio es d / 2^254: despreciable incluso para millones de restricciones.",
          "Es la razón por la que una prueba puede ser breve: en lugar de comprobar millones de restricciones, el verificador comprueba una identidad polinómica en un punto aleatorio.",
        ]),
        s("Compromisos polinómicos: KZG y FRI", [
          "KZG (Kate, Zaverucha y Goldberg, 2010) permite comprometerse con un polinomio mediante un único punto de una curva y demostrar su valor en cualquier punto con otra prueba de tamaño constante. Exige una configuración de confianza. Ethereum lo usa también para los blobs de EIP-4844.",
          "FRI demuestra que una función está cerca de un polinomio de grado bajo usando solo funciones hash y árboles de Merkle. Sus pruebas son más grandes, pero no necesita configuración de confianza y resiste ataques cuánticos. Es la base de los STARK.",
        ]),
      ],
    },
    {
      title: "SNARKs y STARKs",
      detail: "Groth16, PLONK y STARK: cómo funcionan, qué garantizan y cuándo usar cada uno.",
      question: "¿Por qué unas pruebas ocupan 200 bytes y otras 100 KB, si demuestran lo mismo?",
      content: [
        "Groth16, publicado por Jens Groth en 2016, es el SNARK más compacto: la prueba son tres puntos de una curva elíptica, unos 200 bytes, y se verifica con unos pocos emparejamientos, lo que lo hace muy barato en Ethereum. Su inconveniente es que necesita una configuración de confianza específica para cada circuito: si se cambia el circuito, hay que repetir la ceremonia.",
        "PLONK (2019) introdujo una configuración de confianza universal y actualizable: una sola ceremonia sirve para cualquier circuito hasta cierto tamaño, y cualquiera puede añadir su contribución. Sus pruebas son algo mayores que las de Groth16, pero su flexibilidad y sus variantes (con puertas personalizadas y tablas de búsqueda) lo han convertido en la base de muchos sistemas modernos.",
        "Los STARK (Ben-Sasson y otros, 2018) no necesitan ninguna configuración de confianza y basan su seguridad solo en funciones hash, por lo que se consideran resistentes a ataques cuánticos. Sus pruebas son mucho mayores, de decenas a cientos de kilobytes, pero generarlas es muy eficiente para cálculos grandes. Por eso muchos sistemas combinan ambos: generan un STARK de la ejecución y lo comprimen en un SNARK pequeño para verificarlo en Ethereum.",
      ],
      practice: [
        "Compara en una tabla Groth16, PLONK y un STARK por tamaño de prueba, coste de verificación, configuración y seguridad poscuántica.",
        "Lee la sección sobre ceremonias de configuración de confianza de la documentación de Zcash o de Ethereum (la ceremonia KZG de 2023) y anota cuántas personas participaron.",
        "Busca qué sistema de prueba usa un rollup ZK concreto en su documentación o en L2BEAT.",
      ],
      mistakes: [
        "«Los STARK son mejores que los SNARK.» Son mejores en unas dimensiones (transparencia, seguridad poscuántica) y peores en otras (tamaño de la prueba).",
        "«Una configuración de confianza significa confiar en una empresa.» Basta con que un solo participante de la ceremonia sea honesto y destruya su secreto.",
      ],
      subtopics: [
        s("Groth16", [
          "Groth16 representa el circuito como un sistema R1CS (restricciones de rango uno: cada una es un producto de dos combinaciones lineales igual a una tercera) y lo convierte en una identidad polinómica que se comprueba con emparejamientos.",
          "Sus pruebas son de tamaño constante (tres elementos de grupo) independientemente del tamaño del circuito, y verificarlas en Ethereum cuesta del orden de 200.000 de gas. Es la opción habitual cuando el circuito es estable y se va a verificar muchas veces, como en Tornado Cash o en algunas aplicaciones de identidad.",
        ]),
        s("PLONK y la aritmetización moderna", [
          "PLONK usa un sistema de puertas con una ecuación general por puerta y una «permutación» que enlaza las salidas de unas puertas con las entradas de otras. Esta representación facilita añadir puertas personalizadas para operaciones frecuentes.",
          "Las tablas de búsqueda (lookups), introducidas en variantes como Plookup, permiten demostrar que un valor está en una tabla precalculada en lugar de reconstruir la operación con muchas restricciones. Abaratan enormemente operaciones como las comprobaciones de rango o los hashes tradicionales.",
        ]),
        s("STARK", [
          "Un STARK representa la ejecución como una tabla (la traza), en la que cada fila es un paso del cálculo, y expresa las reglas como restricciones entre filas consecutivas. Después usa FRI para demostrar que los polinomios que codifican la traza cumplen esas restricciones.",
          "Su seguridad depende solo de funciones hash, así que no hay configuración de confianza ni supuestos sobre curvas elípticas. Starknet y varios zkVM se basan en este enfoque.",
        ]),
        s("Configuraciones de confianza", [
          "En una ceremonia multiparte, cada participante añade aleatoriedad a los parámetros y destruye su parte secreta. Mientras al menos uno lo haga de verdad, nadie conoce el secreto completo y nadie puede falsificar pruebas.",
          "La ceremonia KZG de Ethereum de 2023, preparatoria de EIP-4844, reunió más de 140.000 contribuciones, lo que hace prácticamente imposible que todas hayan sido maliciosas.",
        ]),
        s("Recursión y agregación", [
          "Una prueba puede verificar otra prueba dentro de su circuito. Así se encadenan pruebas (recursión) o se agrupan muchas en una sola (agregación), lo que permite, por ejemplo, demostrar un bloque entero con una prueba pequeña.",
          "Los zkVM modernos, que demuestran la ejecución de programas escritos en lenguajes normales como Rust, se apoyan en la recursión para dividir el trabajo y luego comprimir el resultado.",
        ]),
      ],
    },
    {
      title: "Circuitos en la práctica",
      detail: "Escribir, probar y auditar circuitos con Circom y Noir, y cuándo usar un zkVM.",
      question: "¿Cómo se escribe un programa que, en lugar de calcular un resultado, demuestra que lo has calculado bien?",
      content: [
        "Un circuito describe las restricciones que debe cumplir un cálculo correcto. En Circom, el lenguaje más usado durante años, se escriben plantillas con señales de entrada, salida e intermedias, y se fijan restricciones con el operador ===. Una herramienta como snarkjs genera después las claves, las pruebas Groth16 o PLONK y hasta un contrato verificador en Solidity.",
        "Noir, desarrollado por Aztec, se parece más a Rust y abstrae parte de la complejidad: el programador escribe una función que comprueba condiciones con assert, y el compilador genera las restricciones. Para cálculos complejos se usan zkVM como RISC Zero o SP1, que demuestran la ejecución de un programa en Rust sin escribir circuitos a mano, a cambio de pruebas más costosas de generar.",
        "El error más peligroso en un circuito es la restricción que falta. En Circom, asignar un valor a una señal (<--) no la restringe; si se olvida añadir la restricción correspondiente, un probador malicioso puede elegir cualquier valor y generar una prueba válida de algo falso. Por eso existen herramientas de análisis específicas, como Circomspect, y auditores especializados en circuitos.",
      ],
      example: {
        title: "Un circuito que demuestra conocer los factores de un número",
        steps: [
          "Entradas privadas: a y b. Entrada pública: n = 33.",
          "Restricción: a × b === n.",
          "Restricciones adicionales: a ≠ 1 y b ≠ 1, para que no valga la solución trivial 1 × 33.",
          "El probador genera una prueba con a = 3 y b = 11; el verificador comprueba que 33 tiene factores no triviales sin saber cuáles son.",
        ],
      },
      practice: [
        "Instala Noir (noirup) y escribe el circuito de los factores del ejemplo.",
        "Genera y verifica una prueba con nargo prove y nargo verify.",
        "Quita la restricción a ≠ 1 y demuestra que el circuito acepta ahora la solución trivial: es una vulnerabilidad de restricción insuficiente.",
      ],
      mistakes: [
        "«Si el circuito compila y la prueba se verifica, es correcto.» Puede aceptar también pruebas falsas si faltan restricciones.",
        "«Las entradas públicas no importan.» Si no se incluyen correctamente en la verificación, la prueba puede reutilizarse para otra afirmación.",
      ],
      subtopics: [
        s("Señales y restricciones en Circom", [
          "En Circom, una señal es un valor del circuito: de entrada, de salida o intermedio. El operador <== asigna y restringe a la vez; <-- solo asigna, y === solo restringe. Usar <-- sin la restricción correspondiente es la fuente de muchos fallos.",
          "Las plantillas se combinan como componentes, y la librería circomlib ofrece piezas comunes: comparadores, hashes como Poseidon y verificación de firmas.",
        ]),
        s("Noir", [
          "Noir compila a una representación intermedia (ACIR) que puede usar distintos sistemas de prueba. El programador escribe funciones con tipos y estructuras de datos, y las condiciones con assert.",
          "Su objetivo es que escribir circuitos se parezca a programar, sin renunciar al control. Es el lenguaje de la red privada Aztec y se usa cada vez más en aplicaciones de identidad.",
        ]),
        s("Funciones hash amigables con ZK", [
          "SHA-256 y Keccak, diseñados para procesadores, son muy caros dentro de un circuito porque usan operaciones de bits. Hashes como Poseidon, diseñados para la aritmética de cuerpos finitos, cuestan decenas de veces menos restricciones.",
          "Por eso muchos sistemas ZK usan Poseidon para sus árboles de Merkle internos, aunque luego tengan que conectar con datos de Ethereum hasheados con Keccak.",
        ]),
        s("zkVM", [
          "Un zkVM es una máquina virtual cuya ejecución se demuestra: el programador escribe código normal, por ejemplo en Rust, y obtiene una prueba de que se ejecutó correctamente con ciertas entradas.",
          "Simplifican enormemente el desarrollo, pero generar las pruebas es más costoso que con un circuito optimizado a mano. Se usan para demostrar bloques de Ethereum, cálculos fuera de la cadena o la lógica de puentes.",
        ]),
        s("Auditar circuitos", [
          "Las auditorías de circuitos buscan restricciones insuficientes, desbordamientos del cuerpo, entradas públicas mal vinculadas y errores en la transformación de Fiat-Shamir.",
          "Herramientas como Circomspect o los verificadores formales de circuitos ayudan, pero la revisión manual sigue siendo imprescindible.",
        ]),
      ],
    },
    {
      title: "Aplicaciones: rollups, identidad y privacidad frente a AML",
      detail: "Dónde se usa ZK hoy y cómo se busca un equilibrio entre privacidad y cumplimiento.",
      question: "¿Puede una transacción ser privada y, a la vez, demostrar que no viene de fondos robados?",
      content: [
        "La aplicación con más valor económico son los rollups ZK, que demuestran con una sola prueba la ejecución de miles de transacciones. Un objetivo a más largo plazo de Ethereum es demostrar con ZK los propios bloques de la capa 1, de modo que cualquier dispositivo, incluso un móvil, pueda verificar la cadena sin reejecutarla.",
        "En identidad, las pruebas ZK permiten la divulgación selectiva: demostrar que tienes más de 18 años, que eres residente en la UE o que tu pasaporte es válido sin revelar el resto de datos. Proyectos basados en el chip de los pasaportes electrónicos y la cartera europea de identidad digital exploran estas técnicas. Semaphore, de la Ethereum Foundation, permite demostrar que perteneces a un grupo y votar o enviar mensajes de forma anónima pero sin votos dobles.",
        "La privacidad de los pagos es el terreno más delicado. Zcash ofrece transacciones protegidas desde 2016. Tornado Cash, un mezclador en Ethereum, fue sancionado por el Tesoro estadounidense en 2022 por su uso en el blanqueo de fondos robados; en 2024 un tribunal de apelación concluyó que sus contratos inmutables no podían sancionarse y en 2025 se levantaron las sanciones. Propuestas como Privacy Pools buscan un equilibrio: el usuario demuestra, sin revelar su transacción, que sus fondos no proceden de un conjunto de direcciones ilícitas.",
      ],
      practice: [
        "Lee el resumen del artículo de Privacy Pools (Buterin y otros, 2023) y explica en cinco líneas su propuesta.",
        "Busca en EUR-Lex el artículo del Reglamento (UE) 2024/1624 sobre cuentas anónimas y criptoactivos que mejoran el anonimato, y anota desde cuándo se aplica.",
        "Diseña, para un caso de verificación de edad, qué demostraría la prueba y qué datos quedarían fuera.",
      ],
      mistakes: [
        "«Privacidad y cumplimiento son incompatibles.» Las pruebas ZK permiten demostrar cumplimiento sin revelar los datos.",
        "«Un rollup ZK es privado.» La mayoría publica sus datos; usa ZK para la verificación, no para la privacidad.",
      ],
      subtopics: [
        s("Rollups ZK y la verificación de Ethereum", [
          "Un rollup ZK publica en Ethereum los datos de sus transacciones y una prueba de validez del nuevo estado. El contrato verifica la prueba en una sola operación, independientemente de cuántas transacciones contenga el lote.",
          "La misma idea aplicada a la capa 1 permitiría que los nodos verificaran bloques sin reejecutarlos, lo que haría posible subir la capacidad de Ethereum sin encarecer la verificación. Es una de las líneas más ambiciosas de su hoja de ruta.",
        ]),
        s("Identidad con divulgación selectiva", [
          "Un documento firmado por un emisor (un pasaporte, un título, una credencial) puede usarse como entrada privada de un circuito que demuestra solo una propiedad: la edad, la nacionalidad o la vigencia.",
          "El verificador recibe la prueba y comprueba la firma del emisor dentro de ella, sin ver el documento. Es la forma más prometedora de cumplir los requisitos de identificación sin crear bases de datos de documentos personales.",
        ]),
        s("Zcash", [
          "Zcash, lanzada en 2016, fue la primera criptomoneda con transacciones protegidas mediante zk-SNARK: emisor, receptor e importe quedan ocultos, pero la red puede comprobar que no se crea dinero de la nada.",
          "Sus actualizaciones posteriores eliminaron la necesidad de una configuración de confianza con el sistema Halo 2. Su protocolo está documentado con detalle en una especificación pública.",
        ]),
        s("Tornado Cash y los mezcladores", [
          "Tornado Cash permitía depositar ETH en un contrato y retirarlo después a otra dirección, demostrando con una prueba ZK que se había depositado sin revelar cuál fue el depósito. Rompía el vínculo entre las dos direcciones.",
          "Su uso por grupos que blanqueaban fondos robados llevó a las sanciones de 2022 y a procesos penales contra sus desarrolladores. El caso es central en el debate sobre si se puede responsabilizar a quien escribe código de privacidad.",
        ]),
        s("Privacidad y normativa europea", [
          "El Reglamento (UE) 2024/1624, parte del paquete antiblanqueo, prohíbe a los proveedores de criptoactivos gestionar cuentas anónimas y criptoactivos que mejoran el anonimato a partir de julio de 2027.",
          "No prohíbe la criptografía ZK, pero obliga a diseñar soluciones en las que el proveedor pueda cumplir sus obligaciones de identificación. Las propuestas de privacidad con cumplimiento demostrable intentan encajar en ese marco.",
        ]),
      ],
    },
    {
      title: "Proyecto final",
      detail: "Un circuito propio, con su prueba verificada en un contrato desplegado en una red de pruebas.",
      question: "¿Podrías demostrar algo en Ethereum sin revelar los datos que lo prueban?",
      content: [
        "El proyecto final consiste en diseñar e implementar una aplicación ZK pequeña y completa: un circuito que demuestre una propiedad útil sin revelar los datos (pertenencia a una lista, conocimiento de una preimagen, un rango de edad o de saldo), la generación de la prueba fuera de la cadena y un contrato verificador desplegado en Sepolia que la compruebe.",
        "Se valora tanto la corrección técnica como el análisis: qué se revela y qué no, qué podría hacer un probador malicioso, por qué las restricciones del circuito lo impiden y qué sistema de prueba se ha elegido y por qué.",
      ],
      practice: [
        "Semana 1: define la afirmación, qué entradas son públicas y cuáles privadas, y el modelo de amenazas.",
        "Semana 2: escribe el circuito en Noir o Circom con sus tests, incluidos casos que deben fallar.",
        "Semana 3: genera el verificador, despliégalo en Sepolia y verifica una prueba desde un script.",
        "Semana 4: documenta el diseño y el análisis de seguridad.",
      ],
      mistakes: [
        "«Probar solo los casos que funcionan.» Los tests más importantes son los de pruebas que el circuito debe rechazar.",
        "«Olvidar vincular la prueba a quien la usa.» Sin vincularla a una dirección o a un nonce, alguien podría reutilizar tu prueba.",
      ],
      project: {
        brief:
          "Implementa una aplicación ZK completa: un circuito que demuestre una propiedad sin revelar los datos, su prueba generada fuera de la cadena y un contrato verificador desplegado en Sepolia.",
        deliverable:
          "Repositorio con el circuito, los tests (incluidos casos que deben fallar), el contrato verificador verificado en Sepolia y un documento de diseño y seguridad.",
        rubric: [
          { criterion: "Diseño de la afirmación", excellent: "Separación clara de entradas públicas y privadas y análisis de lo que se revela." },
          { criterion: "Circuito", excellent: "Restricciones completas; tests que demuestran que se rechazan pruebas falsas." },
          { criterion: "Integración", excellent: "Verificador desplegado y prueba verificada en la cadena, con protección frente a la reutilización." },
          { criterion: "Análisis de seguridad", excellent: "Modelo de amenazas y justificación del sistema de prueba elegido." },
        ],
      },
      subtopics: [
        s("Ideas de proyecto", [
          "Demostrar pertenencia a una lista blanca con un árbol de Merkle sin revelar la dirección; demostrar que un número secreto está en un rango; un voto anónimo con prevención de dobles votos; demostrar el conocimiento de la solución de un sudoku.",
          "Elige algo que puedas explicar en un minuto y terminar en cuatro semanas.",
        ]),
        s("Protección frente a la reutilización", [
          "Una prueba válida puede copiarse. Para evitarlo, se incluyen entre las entradas públicas datos que la vinculan a su uso: la dirección que la presenta, un identificador de la aplicación o un nullifier, un valor que se registra en el contrato para impedir usarla dos veces.",
          "Es el mismo mecanismo que usan Semaphore o Tornado Cash para evitar dobles votos y dobles retiradas.",
        ]),
        s("Del proyecto a la investigación", [
          "Los programas de 0xPARC, las competiciones de ZK Hack y las becas de la Privacy & Scaling Explorations de la Ethereum Foundation son la continuación natural de este itinerario.",
          "La criptografía ZK es un campo donde un buen proyecto de estudiante puede convertirse en una contribución real.",
        ]),
      ],
    },
  ],
  outcomes: [],
  videoUrl: null,
  videos: [
    { url: "https://www.youtube.com/watch?v=fOGdb1CTu5c", source: "WIRED", lang: "en" },
    { url: "https://www.youtube.com/watch?v=i2FZJBHhy2U", source: "Cyfrin Updraft", lang: "en" },
  ],
  bibliography: [
    {
      title: "Proofs, Arguments, and Zero-Knowledge",
      author: "Justin Thaler",
      year: 2022,
      publisher: "Foundations and Trends in Privacy and Security",
      url: "https://people.cs.georgetown.edu/jthaler/ProofsArgsAndZK.pdf",
      tier: "académica",
      required: true,
      note: "El manual de referencia, libre en PDF; los capítulos 1 y 2 sirven de introducción.",
    },
    {
      title: "The ZK Book",
      author: "RareSkills",
      year: 2025,
      publisher: "rareskills.io",
      url: "https://rareskills.io/zk-book",
      tier: "industria",
      required: true,
      note: "Un recorrido práctico desde los cuerpos finitos hasta Groth16, con ejercicios.",
    },
    {
      title: "The Knowledge Complexity of Interactive Proof Systems",
      author: "Shafi Goldwasser, Silvio Micali, Charles Rackoff",
      year: 1985,
      publisher: "Proceedings of STOC '85, ACM",
      url: "https://doi.org/10.1145/22145.22178",
      tier: "primaria",
      note: "El artículo que definió las pruebas de conocimiento cero.",
    },
    {
      title: "On the Size of Pairing-based Non-interactive Arguments (Groth16)",
      author: "Jens Groth",
      year: 2016,
      publisher: "EUROCRYPT 2016 · IACR ePrint 2016/260",
      url: "https://eprint.iacr.org/2016/260",
      tier: "primaria",
      note: "El SNARK más compacto y más usado en Ethereum.",
    },
    {
      title: "PLONK: Permutations over Lagrange-bases for Oecumenical Noninteractive arguments of Knowledge",
      author: "Ariel Gabizon, Zachary J. Williamson, Oana Ciobotaru",
      year: 2019,
      publisher: "IACR ePrint 2019/953",
      url: "https://eprint.iacr.org/2019/953",
      tier: "primaria",
      note: "El sistema con configuración universal en el que se basan muchos sistemas modernos.",
    },
    {
      title: "Scalable, transparent, and post-quantum secure computational integrity (STARK)",
      author: "Eli Ben-Sasson, Iddo Bentov, Yinon Horesh, Michael Riabzev",
      year: 2018,
      publisher: "IACR ePrint 2018/046",
      url: "https://eprint.iacr.org/2018/046",
      tier: "primaria",
      note: "El artículo que introdujo los STARK.",
    },
    {
      title: "Noir documentation",
      author: "Aztec",
      year: 2026,
      publisher: "noir-lang.org",
      url: "https://noir-lang.org/docs",
      tier: "industria",
      note: "El lenguaje de circuitos usado en las prácticas.",
    },
    {
      title: "Circom",
      author: "iden3",
      year: 2025,
      publisher: "GitHub",
      url: "https://github.com/iden3/circom",
      tier: "industria",
      note: "El compilador de circuitos más usado y su documentación.",
    },
    {
      title: "0xPARC Learning Resources",
      author: "0xPARC",
      year: 2025,
      publisher: "learn.0xparc.org",
      url: "https://learn.0xparc.org",
      tier: "industria",
      note: "Cursos y materiales de criptografía aplicada para desarrolladores.",
    },
    {
      title: "Blockchain Privacy and Regulatory Compliance: Towards a Practical Equilibrium (Privacy Pools)",
      author: "Vitalik Buterin, Jacob Illum, Matthias Nadler, Fabian Schär, Ameen Soleimani",
      year: 2023,
      publisher: "SSRN",
      url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4563364",
      tier: "académica",
      note: "Una propuesta para combinar privacidad y cumplimiento con pruebas ZK.",
    },
    {
      title: "Reglamento (UE) 2024/1624 (AMLR)",
      author: "Parlamento Europeo y Consejo",
      year: 2024,
      publisher: "Diario Oficial de la Unión Europea",
      url: "https://eur-lex.europa.eu/eli/reg/2024/1624/oj",
      tier: "normativa",
      note: "El reglamento antiblanqueo que limita las cuentas anónimas en criptoactivos.",
    },
    {
      title: "Van Loon v. Department of the Treasury",
      author: "U.S. Court of Appeals for the Fifth Circuit",
      year: 2024,
      publisher: "ca5.uscourts.gov",
      url: "https://www.ca5.uscourts.gov/opinions/pub/23/23-50669-CV0.pdf",
      tier: "normativa",
      note: "La sentencia sobre las sanciones a los contratos de Tornado Cash.",
    },
  ],
};
