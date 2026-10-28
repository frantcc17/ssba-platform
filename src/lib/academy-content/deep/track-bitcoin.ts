/** Subtemas desarrollados del itinerario Bitcoin: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackBitcoinDeep: Record<string, Subtopic[]> = {
  "Transacciones y Script": [
    s("La estructura de una transacción", [
      "Una transacción de Bitcoin tiene una versión, una lista de entradas, una lista de salidas, un campo de bloqueo temporal (nLockTime) y, desde SegWit, los datos de testigo. Cada entrada apunta a una salida anterior por el identificador de su transacción y su posición, e incluye un número de secuencia.",
      "El identificador de la transacción (txid) es el hash doble de sus datos sin el testigo. Por eso, desde SegWit, cambiar las firmas no cambia el txid.",
    ]),
    s("El script de bloqueo y el de desbloqueo", [
      "Cada salida tiene un script de bloqueo (scriptPubKey) que fija la condición de gasto. Cada entrada aporta los datos que la cumplen: en las salidas antiguas, en el scriptSig; en las SegWit y Taproot, en el testigo.",
      "Para validar, el nodo ejecuta los datos aportados y el script de bloqueo en una pila. Si al final queda un valor verdadero y no se ha producido ningún error, la entrada es válida.",
    ]),
    s("Los tipos de salida estándar", [
      "Los principales son P2PKH (pago a un hash de clave pública, direcciones que empiezan por 1), P2SH (pago a un hash de script, por 3), P2WPKH y P2WSH (SegWit nativo, bc1q) y P2TR (Taproot, bc1p). Cada uno define cómo se expresa la condición y cuánto ocupa el gasto.",
      "Los nodos solo retransmiten por defecto transacciones de tipos estándar, aunque el consenso admita más.",
    ]),
    s("Multifirma en Script", [
      "OP_CHECKMULTISIG comprueba m firmas de entre n claves públicas. Se suele envolver en P2SH o P2WSH para que el remitente solo vea un hash y el coste de revelar el script lo pague quien gasta.",
      "Con Taproot existe OP_CHECKSIGADD, una forma más eficiente de expresar multifirmas en la ruta de script, además de la agregación de claves con MuSig2 en la ruta de clave.",
    ]),
    s("Timelocks absolutos: nLockTime y CLTV", [
      "nLockTime impide que una transacción se incluya en un bloque antes de una altura o una fecha. OP_CHECKLOCKTIMEVERIFY (BIP-65) lleva esa restricción al script de una salida: no se puede gastar antes de esa altura o fecha.",
      "Se usan para planes de herencia, pagos programados o rutas de recuperación que solo se activan pasado un plazo.",
    ]),
    s("Timelocks relativos: CSV", [
      "OP_CHECKSEQUENCEVERIFY (BIP-112) exige que haya pasado un número de bloques desde que se confirmó la salida que se gasta. Se apoya en el número de secuencia de las entradas (BIP-68).",
      "Son la base de Lightning: dan a una parte el tiempo necesario para reaccionar si la otra intenta cerrar un canal con un estado antiguo.",
    ]),
    s("Hashlocks", [
      "Un hashlock exige revelar un dato cuyo hash coincide con uno fijado: «se puede gastar presentando x tal que SHA-256(x) = h». Combinado con un timelock forma un HTLC, el contrato que permite los pagos de Lightning y los intercambios atómicos entre cadenas.",
      "Su elegancia está en que el secreto, una vez revelado para cobrar, permite a la otra parte cobrar a su vez.",
    ]),
    s("Tipos de firma (sighash)", [
      "Cada firma lleva un indicador que dice qué partes de la transacción compromete. SIGHASH_ALL, el habitual, compromete todas las entradas y salidas. Otras variantes comprometen solo una salida o permiten que otros añadan entradas.",
      "Estas variantes hacen posibles construcciones como transacciones que otros completan o pagos colaborativos.",
    ]),
  ],

  "SegWit y Taproot": [
    s("El problema de la maleabilidad", [
      "Antes de SegWit, el identificador de una transacción incluía las firmas. Como una firma ECDSA se puede alterar ligeramente sin invalidarla, un tercero podía cambiar el txid de una transacción antes de que se confirmara.",
      "Eso hacía inseguras las transacciones que dependen de otras aún no confirmadas, exactamente lo que necesitan los canales de pago.",
    ]),
    s("Testigo segregado (BIP-141)", [
      "SegWit, activado en agosto de 2017, saca las firmas y otros datos de desbloqueo a una estructura separada, el testigo, que no forma parte del txid. Así desaparece la maleabilidad por terceros.",
      "Se diseñó como soft fork: los nodos antiguos ven las salidas SegWit como «cualquiera puede gastar», pero como los mineros aplican las nuevas reglas, nadie puede gastarlas sin la firma.",
    ]),
    s("Peso y bytes virtuales", [
      "SegWit sustituyó el límite de 1 MB por un límite de 4 millones de unidades de peso. Cada byte del testigo cuenta 1 unidad y cada byte del resto, 4. El tamaño virtual (vB) es el peso dividido entre 4.",
      "Las transacciones con muchos datos de testigo, como las multifirmas SegWit, pagan menos comisión. Es también el descuento que aprovechan las inscripciones de Ordinals.",
    ]),
    s("Direcciones bech32 y bech32m", [
      "SegWit introdujo las direcciones bech32 (bc1q...), con un código de detección de errores mejor que el anterior y solo letras minúsculas. Taproot usa bech32m (bc1p...), una variante que corrige un fallo del formato original con ciertos errores de transcripción.",
      "Una wallet antigua que no implemente bech32m puede no saber enviar a direcciones Taproot.",
    ]),
    s("Taproot: la ruta de clave", [
      "Una salida Taproot (BIP-341) está bloqueada por una única clave pública. Esa clave puede ser la de una persona o la agregación de varias con MuSig2. Si los participantes están de acuerdo, gastan con una sola firma Schnorr de 64 bytes.",
      "En la cadena, ese gasto es indistinguible de un pago individual, lo que mejora la privacidad y abarata los acuerdos de varias partes.",
    ]),
    s("Taproot: la ruta de script y MAST", [
      "La clave de una salida Taproot puede incorporar, mediante un ajuste (tweak), la raíz de un árbol de Merkle de scripts alternativos: por ejemplo, «2 de 3 firmas» o «una clave de recuperación tras un año». Si no se puede usar la ruta de clave, se gasta revelando solo la rama usada y su prueba de Merkle.",
      "Las ramas no usadas nunca se revelan. Es la idea de MAST (Merklized Abstract Syntax Trees).",
    ]),
    s("Tapscript (BIP-342)", [
      "Los scripts de las ramas Taproot usan una versión actualizada de Script, Tapscript, con firmas Schnorr, OP_CHECKSIGADD para multifirmas y un mecanismo (OP_SUCCESS) para añadir nuevos opcodes en el futuro mediante soft forks.",
      "Es la vía por la que podrían llegar propuestas como los covenants.",
    ]),
    s("La guerra de los bloques y la activación", [
      "SegWit llegó tras años de disputa sobre cómo escalar Bitcoin. Una parte de los mineros bloqueó su activación hasta que la presión de los usuarios (UASF, BIP-148) y un acuerdo forzaron el cambio en 2017, y los partidarios de bloques mayores crearon Bitcoin Cash.",
      "Taproot se activó en noviembre de 2021 con Speedy Trial, un mecanismo de señalización de los mineros en un periodo corto, casi sin oposición. El contraste muestra cuánto pesa el consenso social en cada cambio.",
    ]),
  ],

  "Nodo propio y política de mempool": [
    s("Qué verifica un nodo completo", [
      "Un nodo completo descarga cada bloque desde el génesis y comprueba todas las reglas: firmas, ausencia de doble gasto, límites de tamaño, emisión correcta y prueba de trabajo. Mantiene el conjunto de UTXO actual.",
      "Al conectar tu wallet a tu nodo, sabes que un pago recibido cumple todas las reglas sin confiar en ningún servidor.",
    ]),
    s("Requisitos y modos", [
      "Bitcoin Core necesita unos cientos de GB de disco para la cadena completa, o unos pocos GB en modo podado, que borra los bloques antiguos tras validarlos. La sincronización inicial lleva desde horas hasta días según el hardware.",
      "Distribuciones como Umbrel o Start9 facilitan montar un nodo en un miniordenador, con aplicaciones adicionales como un servidor Electrum o un nodo de Lightning.",
    ]),
    s("Privacidad con un nodo propio", [
      "Una wallet que consulta un servidor ajeno le revela qué direcciones te interesan, y el servidor puede vincularlas a tu IP. Con tu propio nodo, esas consultas no salen de tu casa.",
      "Ejecutarlo a través de Tor oculta además tu IP a los demás nodos de la red.",
    ]),
    s("La mempool y su política", [
      "Cada nodo tiene su propia mempool, con las transacciones no confirmadas que acepta. Su política fija la comisión mínima, el tamaño máximo de la mempool, las reglas de sustitución, los límites de cadenas de transacciones dependientes y los datos arbitrarios permitidos.",
      "Cuando la mempool se llena, el nodo expulsa las transacciones que pagan menos por byte.",
    ]),
    s("Replace-by-fee", [
      "RBF permite sustituir una transacción no confirmada por otra que gasta las mismas entradas y paga más. Durante años solo se aceptaba si la original lo señalizaba; desde Bitcoin Core 28 (2024), se acepta por defecto para cualquier transacción (full RBF).",
      "Es útil para acelerar pagos atascados y confirma que una transacción sin confirmar no es definitiva.",
    ]),
    s("OP_RETURN y Bitcoin Core 30", [
      "OP_RETURN permite incrustar datos en una salida no gastable. Bitcoin Core limitaba por defecto su tamaño en la retransmisión a 83 bytes. La versión 30, publicada en octubre de 2025, amplió mucho ese límite, con el argumento de que los datos se incrustaban igualmente por vías más perjudiciales.",
      "Parte de la comunidad lo consideró un estímulo al spam y migró a Bitcoin Knots, que mantiene filtros más estrictos. La cuota de nodos Knots creció notablemente tras el anuncio.",
    ]),
    s("Consenso frente a política, otra vez", [
      "La política de mempool es local: decide qué retransmite cada nodo, no qué bloques son válidos. Un minero puede incluir en un bloque transacciones que la mayoría de nodos no retransmite, y el bloque será válido si cumple el consenso.",
      "Por eso los filtros de mempool reducen la propagación de ciertas transacciones, pero no pueden impedir que se confirmen si un minero las acepta directamente.",
    ]),
    s("Implementaciones alternativas", [
      "Bitcoin Core es la implementación de referencia, pero existen otras: Bitcoin Knots (una variante de Core con políticas distintas), btcd (en Go) o libbitcoin. Todas deben aplicar exactamente las mismas reglas de consenso.",
      "La diversidad de implementaciones reduce la dependencia de un solo equipo, pero también el riesgo de que una diferencia sutil en las reglas parta la red.",
    ]),
  ],

  "Lightning Network": [
    s("Abrir un canal", [
      "Un canal se abre con una transacción en la cadena que bloquea fondos en una salida 2 de 2 entre dos participantes. Antes de publicarla, ambos firman una transacción de compromiso que devuelve a cada uno su parte, para que nadie quede atrapado si el otro desaparece.",
      "Desde ese momento, pueden pagarse sin tocar la cadena, actualizando el reparto con nuevas transacciones de compromiso.",
    ]),
    s("Actualizar el estado y la penalización", [
      "Cada pago crea un nuevo par de transacciones de compromiso con el reparto actualizado y revoca el anterior: cada parte entrega a la otra un secreto que le permitiría quedarse todos los fondos si publicara un estado viejo.",
      "Si alguien intenta cerrar con un estado antiguo, la otra parte tiene un plazo (fijado con un timelock relativo) para publicar una transacción de castigo y quedarse todo el canal.",
    ]),
    s("Cerrar un canal", [
      "En un cierre cooperativo, ambas partes firman una transacción que reparte los fondos según el último estado; es rápido y barato. En un cierre unilateral, una parte publica su último compromiso y debe esperar el timelock para recuperar sus fondos.",
      "Los cierres unilaterales son más caros y lentos, sobre todo si las comisiones de la cadena están altas.",
    ]),
    s("Enrutamiento con HTLC", [
      "Para pagar a alguien sin canal directo, el pago atraviesa varios nodos. El destinatario genera un secreto y entrega su hash al pagador; cada salto establece un HTLC que solo paga si se revela el secreto antes de un plazo.",
      "Cuando el destinatario cobra revelando el secreto, cada nodo intermedio puede cobrar a su vez. Nadie puede quedarse el pago a mitad de camino.",
    ]),
    s("Enrutamiento cebolla y privacidad", [
      "Los pagos se enrutan con cifrado en capas, como en Tor: cada nodo intermedio solo sabe de quién recibe y a quién reenvía, no el origen ni el destino final.",
      "Las rutas ciegas (blinded paths) permiten además que el destinatario oculte su posición en la red.",
    ]),
    s("Liquidez entrante y saliente", [
      "La capacidad de un canal se reparte entre los dos lados. Para enviar, necesitas fondos en tu lado; para recibir, que la otra parte tenga fondos en el suyo. Un canal recién abierto por ti solo tiene liquidez de salida.",
      "Comercios y nodos de enrutamiento gestionan la liquidez abriendo canales con nodos bien conectados, comprando liquidez entrante o reequilibrando canales.",
    ]),
    s("Watchtowers y seguridad", [
      "Si tu nodo está desconectado cuando la otra parte publica un estado antiguo, podrías no reaccionar a tiempo. Un watchtower vigila la cadena en tu nombre y publica la transacción de castigo si hace falta.",
      "Las wallets móviles suelen confiar parte de esta vigilancia a su proveedor, un compromiso entre comodidad y autocustodia plena.",
    ]),
    s("Wallets de Lightning", [
      "Hay wallets con nodo propio en el dispositivo, wallets que gestionan los canales por el usuario con un proveedor (como Phoenix) y wallets custodiadas, donde el proveedor tiene los fondos.",
      "Las custodiadas son las más fáciles de usar y las menos seguras; las de nodo propio, las más soberanas y exigentes.",
    ]),
  ],

  "Custodia avanzada": [
    s("Políticas de gasto", [
      "Una política de gasto describe quién puede mover los fondos y en qué condiciones: «2 de estas 3 claves», «o bien esta clave de recuperación tras 52.560 bloques (unos 12 meses)». Es el diseño de la custodia expresado de forma precisa.",
      "Pensar primero en la política y después en la herramienta evita configuraciones que nadie sabe recuperar.",
    ]),
    s("Miniscript", [
      "Miniscript, desarrollado por Pieter Wuille, Andrew Poelstra y Sanket Kanjalkar, es un lenguaje estructurado para escribir políticas de gasto que se compilan a Script. Permite analizar automáticamente qué firmas hacen falta, cuánto cuesta gastar y si la política tiene agujeros.",
      "Bitcoin Core y wallets como Liana o Sparrow lo admiten, lo que pone políticas complejas al alcance de usuarios no expertos en Script.",
    ]),
    s("Descriptores de salida", [
      "Un descriptor describe de forma completa y portable qué scripts genera una wallet: el tipo de salida, las claves públicas extendidas con sus rutas de derivación y la política. Por ejemplo, wsh(sortedmulti(2,xpub1,xpub2,xpub3)).",
      "Con el descriptor y las claves privadas necesarias, cualquier software compatible reconstruye la wallet. Es el dato que hay que guardar junto a las semillas en cualquier configuración avanzada.",
    ]),
    s("Multifirma con dispositivos diversos", [
      "Una buena multifirma combina dispositivos de fabricantes distintos, guardados en lugares distintos, para que un fallo de firmware o de cadena de suministro no afecte a todas las claves a la vez.",
      "Cada dispositivo debe verificar en su pantalla la dirección y el importe, y el coordinador debe comprobar que la dirección de cambio pertenece a la misma wallet.",
    ]),
    s("Rutas de recuperación con timelock", [
      "Una ruta de recuperación permite gastar con menos firmas, o con una clave de respaldo, si los fondos no se han movido durante un plazo. Protege frente a la pérdida de claves y facilita la herencia.",
      "Requiere un hábito: mover los fondos periódicamente (o refrescar el timelock) para que la ruta no se active por accidente.",
    ]),
    s("Bóvedas", [
      "Una bóveda obliga a que los fondos pasen por un paso intermedio con un retraso antes de llegar a su destino. Si alguien roba las claves e inicia un retiro, el propietario tiene ese tiempo para desviar los fondos a un lugar seguro con una clave de emergencia.",
      "Hoy se construyen con transacciones prefirmadas, con limitaciones; propuestas de covenants como OP_CHECKTEMPLATEVERIFY las harían mucho más sencillas.",
    ]),
    s("Planes de herencia en Bitcoin", [
      "Un plan de herencia combina la política técnica (por ejemplo, una clave del heredero que solo vale tras un año sin movimientos) con instrucciones claras y la documentación legal.",
      "Los herederos necesitarán saber que existen los fondos, dónde están las claves y el descriptor, qué software usar y a quién acudir. Probar el plan con una cantidad pequeña es la mejor garantía.",
    ]),
  ],

  "Proyecto final": [
    s("Signet frente a testnet y regtest", [
      "Signet es una red de pruebas en la que los bloques los firma una autoridad, lo que la hace estable y predecible. Testnet es abierta y a veces caótica, con reorganizaciones y bloques erráticos. Regtest es una red local en la que tú generas los bloques.",
      "Para el proyecto, signet ofrece el equilibrio entre realismo y estabilidad; regtest es útil para probar los timelocks sin esperar.",
    ]),
    s("El nodo", [
      "El primer entregable es un nodo de Bitcoin Core sincronizado en signet, con su configuración documentada: qué opciones se han activado, cómo se accede a él y cómo se conecta la wallet.",
      "Hay que demostrar que la wallet usa ese nodo y no servidores públicos.",
    ]),
    s("La política de custodia", [
      "El segundo entregable es una wallet con una política de multifirma y una ruta de recuperación, configurada con miniscript, con el descriptor exportado y explicado y con pruebas de gasto por ambas rutas.",
      "Para probar la ruta de recuperación sin esperar meses, puede usarse un timelock corto en signet o regtest.",
    ]),
    s("El nodo de Lightning", [
      "El tercer entregable es un nodo de Lightning conectado al nodo de Bitcoin, con al menos un canal abierto y pagos de ida y vuelta, y una explicación de cómo se ha conseguido la liquidez entrante.",
      "Documentar un cierre de canal, cooperativo o unilateral, completa la demostración.",
    ]),
    s("El análisis de riesgos", [
      "El proyecto termina con un análisis de riesgos honesto: qué pasaría si se pierde cada dispositivo, si el nodo se desconecta, si una contraparte del canal actúa mal o si el propietario desaparece.",
      "Es la parte que convierte un montaje técnico en un diseño de custodia que se podría llevar a la red principal.",
    ]),
  ],
};
