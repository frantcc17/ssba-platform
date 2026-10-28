/**
 * Un caso real por módulo, analizado desde las cinco perspectivas de SSBA
 * (económica, legal, ingeniería, cypherpunk, banca y finanzas). Los hechos
 * proceden de los informes y post-mortems públicos de cada incidente.
 */
import type { CaseStudy } from "../academy";

export const caseStudies: Record<string, CaseStudy> = {
  "money-bitcoin": {
    title: "El fallo que creó 184.000 millones de bitcoins (2010)",
    content: [
      "El 15 de agosto de 2010, el bloque 74.638 de Bitcoin incluyó una transacción que creaba más de 184.000 millones de bitcoins: un error de desbordamiento numérico en el código permitía que la suma de dos salidas enormes «diera la vuelta» y pareciera válida. En pocas horas los desarrolladores publicaron una versión corregida, los nodos la instalaron y la cadena con el bloque erróneo quedó abandonada en favor de otra que respetaba el límite de emisión.",
      "Desde la ingeniería, es el ejemplo perfecto de por qué los nodos validan cada regla: el fallo estaba en la validación, no en la criptografía, y se corrigió con un cambio de reglas que los nodos adoptaron voluntariamente. Desde la economía, muestra que el límite de 21 millones no es una promesa abstracta sino una regla que la red defendió activamente cuando estuvo en peligro.",
      "Desde la perspectiva cypherpunk, el caso tiene una lectura incómoda: en 2010 un pequeño grupo de desarrolladores, Satoshi incluido, pudo coordinar la corrección casi en solitario. Hoy esa coordinación sería mucho más lenta y pública, y eso es a la vez una garantía de descentralización y un límite a la capacidad de reacción.",
      "Desde la banca y el derecho, el incidente se cita como prueba de que un sistema sin operador central también necesita gobernanza: alguien tiene que escribir la corrección y alguien tiene que decidir adoptarla. La diferencia con un banco es que aquí nadie podía imponerla.",
    ],
  },
  blockchain: {
    title: "Los ataques del 51 % a Ethereum Classic (2020)",
    content: [
      "En agosto de 2020, Ethereum Classic, la cadena que siguió con el historial original tras el hackeo de The DAO, sufrió varios ataques del 51 %. Un atacante alquiló potencia de cómputo suficiente para minar en secreto una cadena alternativa más larga y publicarla después, reorganizando miles de bloques y revirtiendo pagos que los exchanges ya habían dado por buenos.",
      "Desde la ingeniería, el caso ilustra que la seguridad de la prueba de trabajo depende del coste relativo de atacar: una cadena pequeña que comparte algoritmo con otra mucho mayor puede ser atacada con potencia alquilada. Desde la economía, el ataque fue rentable porque el coste de alquilar esa potencia durante unas horas era inferior a lo que se podía robar mediante doble gasto.",
      "Desde la banca y los exchanges, la respuesta fue práctica: elevar drásticamente el número de confirmaciones exigidas para los depósitos de ETC. La finalidad probabilística deja de ser teoría cuando decides cuándo abonar un ingreso.",
      "Desde las perspectivas legal y cypherpunk, el caso plantea quién responde: no hay operador al que reclamar, y las víctimas fueron sobre todo exchanges que asumieron las pérdidas. Lo que queda es la lección de diseño: la descentralización no protege por sí sola si el recurso que asegura la red es escaso o se puede alquilar.",
    ],
  },
  ethereum: {
    title: "The Merge: cambiar el motor con el avión en vuelo (2022)",
    content: [
      "El 15 de septiembre de 2022, Ethereum dejó la prueba de trabajo y pasó a prueba de participación sin detener la red. La cadena de ejecución que los usuarios conocían se fusionó con la Beacon Chain, que llevaba funcionando en paralelo desde diciembre de 2020. La Ethereum Foundation estima que el consumo energético de la red cayó en torno a un 99,95 %.",
      "Desde la ingeniería, fue una de las migraciones más complejas de la historia de los sistemas distribuidos: años de redes de prueba, ensayos sobre copias de la red y una coordinación entre varios equipos de clientes independientes. Desde la economía, cambió la emisión de ETH, que se redujo drásticamente al dejar de pagar a los mineros, y convirtió el staking en una fuente de rendimiento.",
      "Desde la banca y el derecho, el staking abrió preguntas nuevas: si el rendimiento del staking convierte al ETH en algo parecido a un valor, y cómo tratar contablemente un activo que produce ingresos. La aprobación de los ETF de ETH al contado en 2024 se hizo, de hecho, sin staking.",
      "Desde la perspectiva cypherpunk, el debate sigue abierto: los críticos señalan que la prueba de participación concentra poder en quien tiene más capital y en unos pocos proveedores de staking; los defensores responden que la minería también estaba concentrada en grandes pools, y que ahora atacar la red exige destruir el propio depósito.",
    ],
  },
  "smart-contracts": {
    title: "The DAO: el código como contrato, puesto a prueba (2016)",
    content: [
      "The DAO fue un fondo de inversión gestionado por un contrato en Ethereum que recaudó alrededor de 150 millones de dólares en ETH en 2016. En junio, un atacante explotó un fallo de reentrancy: la función de retirada enviaba fondos antes de actualizar el saldo, así que pudo llamarla repetidamente y drenar cerca de un tercio del fondo.",
      "Desde la ingeniería, es el caso fundacional de la seguridad de contratos: el patrón checks-effects-interactions y los guardas contra reentrancy nacen de aquí. Desde la perspectiva legal, el atacante defendió que había usado el contrato tal y como estaba escrito; la pregunta de si «el código es la ley» sigue sin una respuesta jurídica cerrada.",
      "La comunidad de Ethereum decidió en julio de 2016 hacer un hard fork que devolvía los fondos. Una parte minoritaria rechazó la intervención por principio y continuó la cadena original, hoy Ethereum Classic. Desde la perspectiva cypherpunk, fue la gran fractura: inmutabilidad frente a justicia percibida.",
      "Desde la economía y la banca, The DAO llevó a la SEC estadounidense a publicar en 2017 su informe sobre el caso, en el que concluyó que los tokens de The DAO eran valores. Es una de las primeras piezas del debate regulatorio sobre los tokens.",
    ],
  },
  defi: {
    title: "El colapso de Terra-LUNA (mayo de 2022)",
    content: [
      "TerraUSD (UST) era una stablecoin algorítmica: mantenía su paridad con el dólar mediante un mecanismo que permitía canjear siempre 1 UST por 1 $ en LUNA, el token gemelo, emitiendo LUNA nueva si hacía falta. El protocolo Anchor pagaba en torno a un 20 % anual por depositar UST, lo que atrajo miles de millones.",
      "En mayo de 2022, grandes retiradas rompieron la paridad. Cada canje emitía más LUNA, cuyo precio se hundía, lo que debilitaba aún más la confianza en UST: una espiral de muerte. En pocos días se evaporaron decenas de miles de millones de dólares de valor de mercado.",
      "Desde la economía, es un caso de manual de reflexividad y de rendimiento insostenible: el 20 % no salía de una actividad productiva, sino de subsidios. Desde la ingeniería, el mecanismo funcionó exactamente como estaba programado; el fallo era el diseño económico.",
      "Desde el derecho y la banca, Terra aceleró la regulación de stablecoins: MiCA exige reservas a los emisores de tokens referenciados, y la GENIUS Act estadounidense de 2025 exige respaldo 1:1 en activos líquidos. Su fundador, Do Kwon, fue extraditado a Estados Unidos a finales de 2024 para ser juzgado por fraude.",
    ],
  },
  tokenization: {
    title: "BUIDL: BlackRock lleva un fondo monetario a Ethereum (2024)",
    content: [
      "En marzo de 2024, BlackRock, la mayor gestora de activos del mundo, lanzó BUIDL, un fondo que invierte en efectivo, letras del Tesoro de EE. UU. y repos, emitido como token en Ethereum a través de Securitize. Las participaciones solo pueden pasar entre inversores verificados y el fondo reparte su rendimiento diariamente en forma de nuevos tokens.",
      "Desde la banca y las finanzas, el valor está en la operativa: suscripciones y reembolsos casi inmediatos, transferencias entre inversores a cualquier hora y la posibilidad de usar las participaciones como colateral en otros protocolos. Desde la economía, muestra que el primer caso de uso masivo de la tokenización no es lo exótico, sino la deuda pública de toda la vida.",
      "Desde el derecho, BUIDL no cambia la naturaleza jurídica del fondo: sigue siendo un valor regulado, con un emisor identificable y restricciones de transferencia. La tecnología cambia el registro, no las obligaciones.",
      "Desde la perspectiva cypherpunk, el caso es ambivalente: una blockchain pública se usa para un producto con lista blanca de inversores. Es la adopción institucional que muchos esperaban, pero con los intermediarios de siempre.",
    ],
  },
  regulation: {
    title: "FTX: por qué MiCA obliga a separar el dinero de los clientes (2022)",
    content: [
      "En noviembre de 2022 quebró FTX, uno de los mayores exchanges del mundo. Se descubrió que los depósitos de los clientes se habían usado para financiar a Alameda Research, una empresa de trading del mismo fundador, Sam Bankman-Fried, que fue condenado por fraude en noviembre de 2023 y sentenciado en marzo de 2024 a 25 años de prisión.",
      "Desde el derecho, FTX es el caso que más ha influido en las normas de custodia: MiCA exige a los proveedores que custodian criptoactivos segregarlos de su propio patrimonio, llevar un registro de las posiciones de cada cliente y no usarlos por cuenta propia. Desde la banca, el paralelismo es directo: es la regla de separación de activos que rige desde hace décadas para los depositarios de valores.",
      "Desde la economía, el colapso mostró que un exchange centralizado concentra un riesgo de contraparte que el usuario no ve. Desde la ingeniería, aparecieron las «pruebas de reservas»: publicar los saldos que custodia un exchange para que cualquiera pueda verificar que existen.",
      "Desde la perspectiva cypherpunk, FTX es el argumento definitivo a favor de la autocustodia: «not your keys, not your coins». Quien tenía sus bitcoins en su propia wallet no perdió nada.",
    ],
  },
  building: {
    title: "El contrato de Parity que alguien «mató» por accidente (2017)",
    content: [
      "En noviembre de 2017, un usuario interactuó con la librería que compartían cientos de wallets multifirma de Parity. El contrato no estaba inicializado, así que pudo convertirse en su propietario y, después, ejecutar su función de autodestrucción. Como las wallets dependían de esa librería, quedaron congeladas para siempre más de 500.000 ETH.",
      "Desde la ingeniería, el caso reúne tres lecciones de despliegue: inicializar siempre los contratos en el mismo paso en que se despliegan, no dejar funciones peligrosas accesibles y entender las dependencias entre contratos. Los patrones actuales de proxies y librerías de OpenZeppelin incorporan esas protecciones.",
      "Desde la economía y el derecho, los fondos no fueron robados, sino inutilizados, y no hubo forma de recuperarlos: la propuesta de modificar Ethereum para liberarlos se rechazó. Nadie respondió legalmente de la pérdida.",
      "Desde la perspectiva cypherpunk y la banca, Parity es el recordatorio de que la inmutabilidad corta en los dos sentidos: protege de que alguien cambie las reglas, pero también impide arreglar un error. Por eso los tests, las auditorías y las redes de prueba no son opcionales.",
    ],
  },
};
