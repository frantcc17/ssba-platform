/** Subtemas desarrollados de Cryptography: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const cryptographyDeep: Record<string, Subtopic[]> = {
  "Funciones hash": [
    s("Qué es una función hash criptográfica", [
      "Una función hash toma una entrada de cualquier tamaño y devuelve una salida de tamaño fijo, llamada resumen o huella. SHA-256 devuelve siempre 256 bits (64 caracteres hexadecimales), tanto si la entrada es una letra como un disco duro entero.",
      "Que sea «criptográfica» significa que, además de rápida y determinista (la misma entrada da siempre la misma salida), cumple propiedades de seguridad que hacen inviable manipularla: no se puede invertir, ni encontrar dos entradas con el mismo resultado. Esas propiedades se detallan en los subtemas siguientes.",
      "En blockchain, las funciones hash identifican transacciones y bloques, encadenan el historial, forman las direcciones y son el puzle de la minería. Son, con diferencia, la primitiva criptográfica más usada.",
    ]),
    s("Resistencia a la preimagen", [
      "Dada una huella h, debe ser inviable encontrar cualquier entrada x tal que hash(x) = h. Con 256 bits de salida, la mejor estrategia conocida es probar entradas al azar, y haría falta del orden de 2^256 intentos: un número que ningún ordenador concebible puede alcanzar.",
      "Esta propiedad es la que permite publicar el hash de un dato sin revelarlo, por ejemplo, para demostrar más tarde que conocías un documento en una fecha. Cuidado: si el dato es predecible (una fecha de nacimiento, un DNI), basta con probar los candidatos posibles. La resistencia a la preimagen protege datos con suficiente aleatoriedad, no datos adivinables.",
    ]),
    s("Resistencia a la segunda preimagen", [
      "Dada una entrada x concreta, debe ser inviable encontrar otra x' distinta con el mismo hash. Es la propiedad que impide sustituir un documento firmado por otro que tenga la misma huella.",
      "Si fallara, un atacante podría preparar una transacción con el mismo identificador que una legítima pero con otro destinatario. Por eso esta propiedad es la base de la integridad de cualquier registro encadenado por hashes.",
    ]),
    s("Resistencia a colisiones y la paradoja del cumpleaños", [
      "Una colisión son dos entradas cualesquiera con el mismo hash. Por la paradoja del cumpleaños, encontrar una es mucho más fácil que encontrar una preimagen: basta con unos 2^(n/2) intentos para una función de n bits. En un grupo de solo 23 personas, la probabilidad de que dos compartan cumpleaños ya supera el 50 %.",
      "Para SHA-256, eso significa 2^128 intentos, todavía inalcanzables. Para funciones con salidas más cortas, como las de 128 bits, la protección frente a colisiones es solo de 64 bits, al alcance de grandes recursos. Es la razón por la que los estándares modernos usan salidas de al menos 256 bits.",
    ]),
    s("El efecto avalancha", [
      "Cambiar un solo bit de la entrada cambia, en promedio, la mitad de los bits de la salida, de forma impredecible. Las huellas de «SSBA» y «ssba» no se parecen en nada.",
      "Esta propiedad impide aproximarse a una solución por tanteo: no existen huellas «cercanas» que indiquen que vas por buen camino. Por eso la minería es pura fuerza bruta: no hay forma de saber qué nonce está más cerca de dar un hash válido.",
    ]),
    s("SHA-256 por dentro", [
      "SHA-256, estandarizada por el NIST en la familia SHA-2, procesa la entrada en bloques de 512 bits. Cada bloque pasa por 64 rondas de operaciones de bits (rotaciones, sumas modulares y funciones lógicas) que mezclan un estado interno de 256 bits. El resultado de un bloque es el punto de partida del siguiente, siguiendo la construcción de Merkle-Damgård.",
      "Bitcoin aplica SHA-256 dos veces (SHA-256d) a las cabeceras de bloque y a las transacciones. El doble hash protege frente a un tipo de ataque, la extensión de longitud, que afecta a las construcciones de Merkle-Damgård.",
    ]),
    s("Keccak-256 y SHA-3", [
      "Ethereum usa Keccak-256, el algoritmo que ganó en 2012 el concurso del NIST para el estándar SHA-3. Su diseño interno, una construcción de esponja, es muy distinto del de SHA-2 y no sufre el ataque de extensión de longitud.",
      "Al publicar el estándar SHA-3 en 2015, el NIST cambió el relleno (padding) del algoritmo. Ethereum ya usaba la versión original, así que Keccak-256 y SHA3-256 dan resultados distintos para la misma entrada. Confundirlos es un error frecuente al programar herramientas para Ethereum.",
    ]),
    s("RIPEMD-160 y HASH160", [
      "Las direcciones clásicas de Bitcoin aplican primero SHA-256 y después RIPEMD-160 a la clave pública. Esta combinación, llamada HASH160, produce 160 bits y acorta la dirección.",
      "Además de ahorrar espacio, añade una capa de protección: mientras no se gaste desde una dirección, la clave pública no se revela, solo su hash. Esto será relevante al estudiar la amenaza cuántica.",
    ]),
    s("Funciones rotas: MD5 y SHA-1", [
      "En 2004, Xiaoyun Wang y su equipo publicaron colisiones prácticas para MD5. En 2017, Google y el CWI de Ámsterdam presentaron SHAttered, la primera colisión pública de SHA-1: dos PDF distintos con la misma huella.",
      "Ambas funciones siguen apareciendo en sistemas antiguos, pero no deben usarse para firmas ni para integridad. La historia muestra que las funciones hash se debilitan con el tiempo, y por eso los sistemas serios planifican cómo cambiarlas.",
    ]),
    s("Hashes para contraseñas", [
      "Para guardar contraseñas no se usa SHA-256 directamente: es demasiado rápido, y un atacante con una tarjeta gráfica podría probar miles de millones de contraseñas por segundo. Se usan funciones lentas a propósito, como Argon2, scrypt o bcrypt, con una sal aleatoria por usuario.",
      "Las wallets que cifran la semilla con una contraseña, o la frase de paso de BIP-39, aplican el mismo principio: BIP-39 usa PBKDF2 con 2.048 iteraciones para convertir las palabras en la semilla.",
    ]),
  ],

  "Clave pública, ECDSA y Schnorr": [
    s("Criptografía simétrica y asimétrica", [
      "En la criptografía simétrica, las dos partes comparten la misma clave para cifrar y descifrar, como AES. Es rápida, pero obliga a intercambiar la clave de forma segura antes de empezar.",
      "En la asimétrica, cada participante tiene un par de claves: una privada que solo conoce él y una pública que puede conocer cualquiera. Lo que firma la privada lo verifica la pública, y lo que cifra la pública solo lo descifra la privada. Las blockchains usan sobre todo la firma: demostrar quién autoriza una transacción.",
    ]),
    s("Diffie-Hellman y RSA", [
      "En 1976, Whitfield Diffie y Martin Hellman publicaron «New Directions in Cryptography», que mostraba cómo dos personas podían acordar una clave secreta comunicándose por un canal público. Fue el nacimiento de la criptografía de clave pública. En 1977, Rivest, Shamir y Adleman presentaron RSA, el primer sistema práctico de firma y cifrado asimétricos, basado en la dificultad de factorizar números grandes.",
      "Las blockchains no usan RSA porque sus claves y firmas son mucho mayores que las de curvas elípticas a igual seguridad: una clave RSA de 3.072 bits equivale aproximadamente a una de curva elíptica de 256.",
    ]),
    s("Curvas elípticas: la intuición", [
      "Una curva elíptica es el conjunto de puntos que cumplen una ecuación del tipo y² = x³ + ax + b, aquí sobre un cuerpo finito. Sobre esos puntos se define una suma: dados dos puntos, se obtiene un tercero. Sumar un punto consigo mismo k veces se llama multiplicación escalar.",
      "Calcular k·G a partir de k y G es rápido, gracias a técnicas de duplicar y sumar. Recuperar k a partir de k·G es el problema del logaritmo discreto en curvas elípticas, para el que no se conoce ningún algoritmo eficiente con ordenadores clásicos. Esa asimetría es la que convierte k en una clave privada y k·G en una clave pública.",
    ]),
    s("La curva secp256k1", [
      "Bitcoin y Ethereum usan secp256k1, definida en el estándar SEC 2 con la ecuación y² = x³ + 7 sobre un cuerpo primo de 256 bits. Satoshi la eligió frente a la más habitual en la industria, P-256 del NIST, quizá por la desconfianza hacia constantes cuyo origen no estaba plenamente explicado.",
      "La elección tiene una consecuencia práctica actual: los móviles y las passkeys firman con P-256, no con secp256k1, así que las wallets basadas en passkeys necesitan verificar P-256 en sus contratos.",
    ]),
    s("Cómo firma ECDSA", [
      "Para firmar un mensaje, ECDSA elige un número secreto aleatorio k (el nonce), calcula el punto k·G y toma su coordenada x como r. Después calcula s combinando el hash del mensaje, la clave privada, r y k. La firma es el par (r, s).",
      "El verificador, con la clave pública, el mensaje y la firma, rehace unas operaciones de curva y comprueba que obtiene el mismo r. No necesita conocer ni la clave privada ni k. En Ethereum, las firmas incluyen además un valor v que permite recuperar la clave pública a partir de la firma (ecrecover), lo que ahorra transmitirla.",
    ]),
    s("El peligro de reutilizar el nonce", [
      "Si se firman dos mensajes distintos con la misma clave y el mismo nonce k, las dos ecuaciones de firma permiten despejar primero k y después la clave privada con álgebra sencilla. Basta con dos firmas.",
      "Este fallo ha tenido víctimas reales: en 2010 permitió extraer la clave de firma de la PlayStation 3, y en 2013 vació wallets de Bitcoin en Android por un generador aleatorio defectuoso. Incluso un nonce parcialmente predecible puede filtrar la clave con suficientes firmas.",
    ]),
    s("Nonces deterministas (RFC 6979)", [
      "Para no depender de un generador aleatorio, el RFC 6979 define cómo derivar el nonce de la propia clave privada y del mensaje mediante una función hash con clave. El nonce es distinto para cada mensaje e impredecible para un atacante, pero siempre el mismo para el mismo mensaje.",
      "Es hoy la práctica estándar en las wallets y librerías serias. BIP-340 incorpora un mecanismo equivalente para las firmas Schnorr, con la opción de mezclar aleatoriedad adicional.",
    ]),
    s("Firmas Schnorr (BIP-340)", [
      "Claus-Peter Schnorr propuso su esquema de firma en 1989, pero su patente retrasó su adopción hasta que expiró en 2008. Bitcoin lo incorporó con Taproot en noviembre de 2021, especificado en BIP-340.",
      "Frente a ECDSA, Schnorr tiene una prueba de seguridad más sencilla, firmas de tamaño fijo de 64 bytes y, sobre todo, linealidad: las claves y las firmas se pueden sumar. Eso permite verificar muchas firmas a la vez más deprisa (verificación por lotes) y agregar las firmas de varios participantes en una sola.",
    ]),
    s("Agregación de claves con MuSig2", [
      "MuSig2, especificado en BIP-327, permite que varias personas combinen sus claves públicas en una sola clave agregada y produzcan juntas una firma Schnorr válida para ella, en solo dos rondas de comunicación.",
      "En la cadena, una multifirma de cinco participantes es indistinguible de un pago individual: ocupa lo mismo, paga lo mismo y no revela cuántos firmantes había. Es una mejora de privacidad y de coste para tesorerías, canales de Lightning y custodia colaborativa.",
    ]),
    s("Implementación segura y canales laterales", [
      "Un algoritmo seguro puede implementarse de forma insegura. Si el tiempo de cálculo o el consumo eléctrico de una firma dependen de los bits de la clave, un atacante que los mida puede reconstruirla: son ataques de canal lateral.",
      "Bitcoin Core usa libsecp256k1, una librería optimizada y revisada durante años, que ejecuta las operaciones en tiempo constante. La regla profesional es usar librerías auditadas y no escribir nunca primitivas criptográficas propias.",
    ]),
  ],

  "Árboles de Merkle": [
    s("Cómo se construye un árbol de Merkle", [
      "Se calcula el hash de cada dato (las hojas). Después se concatenan los hashes por parejas y se calcula el hash de cada pareja. Se repite el proceso con los resultados hasta que queda un único hash: la raíz de Merkle.",
      "La raíz depende de todos los datos y de su orden. Cambiar un solo dato cambia su hoja, la de su pareja y todos los nodos hasta la raíz. Por eso 32 bytes bastan para comprometerse con miles de transacciones.",
    ]),
    s("La prueba de inclusión", [
      "Para demostrar que un dato está en el árbol, no hace falta enviar todos los datos: basta con los hashes hermanos del camino desde su hoja hasta la raíz. El verificador recalcula la raíz con ellos y la compara con la que conoce.",
      "La prueba crece con el logaritmo del número de datos: 4.000 transacciones necesitan 12 hashes; un millón, 20. Es una de las ideas más rentables de la informática: verificación de coste logarítmico para conjuntos enormes.",
    ]),
    s("El caso del número impar de hojas", [
      "Si un nivel tiene un número impar de nodos, Bitcoin duplica el último para formar la pareja. Esta decisión dio lugar a una vulnerabilidad (CVE-2012-2459): un bloque con transacciones duplicadas podía tener la misma raíz que uno válido, y un atacante podía hacer que un nodo marcara como inválido un bloque legítimo.",
      "Se corrigió en el software de validación, no en el formato. Es un buen ejemplo de que los detalles de construcción importan tanto como la idea general.",
    ]),
    s("Verificación ligera (SPV)", [
      "Un cliente SPV guarda solo las cabeceras de los bloques, 80 bytes cada una, unos 4 MB por cada 50.000 bloques. Cuando recibe un pago, pide al nodo la prueba de Merkle de la transacción y comprueba que su raíz coincide con la de una cabecera con suficientes confirmaciones.",
      "Así un móvil verifica pagos sin descargar cientos de gigabytes. Su limitación es que confía en que la cadena con más trabajo cumple las reglas, sin comprobarlas por sí mismo.",
    ]),
    s("El árbol de estado de Ethereum", [
      "Ethereum no solo resume transacciones: resume todo su estado (saldos, código y almacenamiento de cada cuenta) en un árbol Merkle-Patricia, una combinación de árbol de Merkle y árbol de prefijos que permite buscar y actualizar por clave.",
      "Cada bloque incluye la raíz de estado tras ejecutar sus transacciones. Con ella, se puede demostrar el saldo de una cuenta en un bloque concreto con una prueba de Merkle, algo que usan los puentes, los oráculos y los clientes ligeros. Ethereum estudia sustituir este árbol por estructuras con pruebas más pequeñas.",
    ]),
    s("Pruebas de reservas", [
      "Tras la quiebra de FTX, varios exchanges publicaron árboles de Merkle con los saldos de sus clientes. Cada cliente puede comprobar que su saldo está incluido y que la raíz corresponde a un total publicado.",
      "Combinadas con la demostración de las direcciones que controla el exchange, ofrecen una auditoría parcial verificable por cualquiera. Su límite es que muestran activos en un momento concreto, no pasivos ocultos ni lo que ocurre al día siguiente.",
    ]),
    s("Árboles de Merkle en contratos", [
      "Los contratos usan árboles de Merkle para gestionar listas grandes sin guardarlas en la cadena. En un airdrop, el contrato guarda solo la raíz; cada beneficiario presenta su prueba de Merkle para reclamar su parte.",
      "Así, una lista de cien mil direcciones cuesta lo mismo que una de diez: 32 bytes de almacenamiento. Las listas blancas de NFTs y muchos sistemas de votación usan el mismo patrón.",
    ]),
  ],

  "Multifirma y firmas umbral": [
    s("Multifirma en Bitcoin", [
      "Bitcoin permite exigir m firmas de n claves con el opcode OP_CHECKMULTISIG, normalmente dentro de una salida P2WSH. El script revela todas las claves públicas al gastar, así que cualquiera ve que se trataba de una multifirma y cuántos participantes tenía.",
      "Con Taproot hay alternativas más privadas: agregar las claves con MuSig2 o esconder las condiciones de la multifirma en una rama del árbol que solo se revela si se usa.",
    ]),
    s("Multifirma en Ethereum: Safe", [
      "Ethereum no tiene multifirma nativa; se implementa con un contrato. Safe (antes Gnosis Safe) es el estándar de facto: custodia buena parte de las tesorerías de protocolos, DAOs y empresas del sector.",
      "Como es un contrato, admite funciones adicionales: módulos, límites de gasto, cambio de firmantes o umbrales. A cambio, es código que puede tener fallos y una interfaz que hay que proteger, como mostró el robo a Bybit en 2025.",
    ]),
    s("El reparto de secretos de Shamir", [
      "Adi Shamir propuso en 1979 dividir un secreto en n partes de forma que bastan m para reconstruirlo y m − 1 no revelan nada. Se basa en que un polinomio de grado m − 1 queda determinado por m puntos.",
      "Se usa para copias de seguridad de semillas (por ejemplo, con SLIP-39). Su limitación es que, al reconstruir, el secreto completo vuelve a existir en un solo dispositivo durante un momento, y ese es el punto vulnerable.",
    ]),
    s("Firmas umbral y MPC", [
      "Con la computación multipartita (MPC), varios participantes generan una clave sin que ninguno llegue a tenerla entera y firman juntos sin reconstruirla nunca. El resultado es una firma normal, indistinguible de la de una sola clave.",
      "Los custodios institucionales las usan porque funcionan en cualquier blockchain, incluso las que no admiten multifirma, y permiten políticas complejas de aprobación. Su inconveniente es la complejidad del protocolo, que ha tenido vulnerabilidades en algunas implementaciones, y la dependencia del software del proveedor.",
    ]),
    s("FROST", [
      "FROST es un protocolo de firma umbral para Schnorr que permite firmar a cualquier subconjunto de m participantes de un total de n, sin reconstruir la clave y con pocas rondas de comunicación.",
      "Combina las ventajas de Shamir (umbral flexible) y de MuSig2 (firma Schnorr única en la cadena). Se considera la evolución natural de la custodia multifirma en Bitcoin tras Taproot.",
    ]),
    s("Elegir entre multifirma y MPC", [
      "La multifirma es transparente y está auditada por años de uso, pero es visible en la cadena y depende de que la red la admita. El MPC es flexible y discreto, pero menos transparente y más dependiente de un proveedor.",
      "Para una persona o una pequeña organización, una multifirma 2 de 3 con dispositivos de distintos fabricantes suele ser la opción más robusta. Para un custodio que opera en decenas de cadenas, el MPC suele ser más práctico.",
    ]),
    s("Gobernanza de los firmantes", [
      "La seguridad de un esquema de varias firmas depende de quiénes firman y de cómo verifican. Si todos los firmantes trabajan en la misma oficina, usan el mismo portátil o confían en la misma interfaz, el umbral protege menos de lo que parece.",
      "Las buenas prácticas incluyen firmantes independientes, dispositivos distintos, verificación de cada transacción con una herramienta diferente de la interfaz habitual y procedimientos escritos para cambiar de firmantes.",
    ]),
  ],

  "Amenaza cuántica y criptografía poscuántica": [
    s("Por qué un ordenador cuántico es distinto", [
      "Un ordenador cuántico usa cúbits, que pueden estar en superposición de estados, y algoritmos que aprovechan la interferencia para resolver ciertos problemas mucho más deprisa que un ordenador clásico. No es más rápido para todo: solo para problemas con una estructura matemática concreta.",
      "Por desgracia, la factorización y el logaritmo discreto, en los que se basa casi toda la criptografía de clave pública actual, tienen exactamente esa estructura. Los ordenadores cuánticos actuales tienen demasiados errores para atacar claves reales; la pregunta es cuándo dejarán de tenerlos.",
    ]),
    s("El algoritmo de Shor", [
      "Peter Shor publicó en 1994 un algoritmo cuántico que factoriza números y resuelve el logaritmo discreto en tiempo polinómico. Con un ordenador cuántico suficientemente grande y con corrección de errores, rompería RSA, ECDSA y Schnorr: se podría calcular la clave privada a partir de la pública.",
      "Las estimaciones de cuántos cúbits lógicos harían falta para romper una clave de 256 bits de curva elíptica han bajado con los años, pero siguen muy por encima de lo que existe. Nadie sabe con certeza cuándo se alcanzarán.",
    ]),
    s("El algoritmo de Grover", [
      "Lov Grover publicó en 1996 un algoritmo que acelera la búsqueda por fuerza bruta de forma cuadrática: encontrar una preimagen de un hash de n bits pasaría de 2^n a unos 2^(n/2) pasos.",
      "Para SHA-256, eso deja 128 bits de seguridad, que siguen siendo suficientes. Por eso las funciones hash, y la minería de Bitcoin, no son el punto débil frente a los ordenadores cuánticos.",
    ]),
    s("Qué bitcoins están expuestos", [
      "El riesgo depende de si la clave pública es visible en la cadena. Las salidas antiguas de tipo P2PK, usadas en los primeros años, muestran la clave pública directamente. Las direcciones reutilizadas la revelan al gastar por primera vez. Y las salidas Taproot incluyen en la propia salida una clave pública (ajustada), así que también quedan expuestas.",
      "Las direcciones de tipo hash (que empiezan por 1, 3 o bc1q) nunca usadas solo muestran un hash de la clave, y estarían protegidas hasta que se gasten. Hay además un riesgo en el momento del gasto: entre que la transacción se difunde y se confirma, la clave pública es visible y un atacante cuántico muy rápido podría intentar adelantarse.",
    ]),
    s("Los estándares poscuánticos del NIST", [
      "Tras un concurso iniciado en 2016, el NIST publicó en agosto de 2024 sus primeros estándares poscuánticos: ML-KEM (FIPS 203), para intercambio de claves, basado en retículos; ML-DSA (FIPS 204), para firmas, también basado en retículos; y SLH-DSA (FIPS 205), para firmas, basado solo en funciones hash.",
      "Su seguridad descansa en problemas matemáticos para los que no se conocen algoritmos cuánticos eficientes. Son el punto de partida de la migración de navegadores, sistemas operativos y redes bancarias.",
    ]),
    s("El problema del tamaño", [
      "Las firmas poscuánticas son mucho más grandes. Una firma Schnorr ocupa 64 bytes; una ML-DSA en su nivel básico, unos 2.400 bytes; una SLH-DSA, de 8 a 50 KB según la variante. En una blockchain, donde cada byte cuesta y se guarda para siempre, eso multiplica el espacio y las comisiones.",
      "Por eso la migración de Bitcoin y Ethereum no es solo elegir un algoritmo: implica rediseñar formatos de transacción, comisiones y quizá descuentos para los datos de las firmas.",
    ]),
    s("Propuestas en Bitcoin y Ethereum", [
      "En Bitcoin se han presentado propuestas como BIP-360, que añadiría un nuevo tipo de salida resistente a ataques cuánticos, y se discute qué hacer con las monedas cuya clave pública ya está expuesta. Ninguna se ha activado.",
      "En Ethereum, la abstracción de cuentas facilita el cambio: una smart account puede actualizar su esquema de firma sin cambiar de dirección. La hoja de ruta de Ethereum incluye la resistencia cuántica como objetivo a largo plazo, y algunos investigadores han propuesto planes de emergencia por si la amenaza llegara antes de lo previsto.",
    ]),
    s("Hojas de ruta de la migración", [
      "El BIS publicó en 2025 una hoja de ruta para preparar al sistema financiero: inventariar dónde se usa criptografía vulnerable, priorizar los sistemas con datos de larga vida y planificar la transición. La Unión Europea ha propuesto una hoja de ruta coordinada para que los Estados empiecen la transición en 2026 y protejan los usos de alto riesgo hacia 2030.",
      "Para el cifrado, el riesgo ya existe: un atacante puede almacenar hoy comunicaciones cifradas y descifrarlas cuando tenga un ordenador cuántico («almacenar ahora, descifrar después»). Para las firmas, el riesgo aparece solo cuando se puede falsificar una firma, pero cambiar los sistemas lleva años, y por eso se empieza ya.",
    ]),
  ],
};
