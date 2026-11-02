/** Subtemas desarrollados de Más allá de Ethereum: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const ecosystemsDeep: Record<string, Subtopic[]> = {
  Solana: [
    s("La apuesta por la capa base", [
      "Solana, cuya red principal arrancó en marzo de 2020, apuesta por escalar una sola cadena en lugar de repartir el trabajo entre capas 2. Su objetivo es que todas las aplicaciones compartan el mismo estado y la misma liquidez, sin puentes.",
      "Para conseguirlo, exige a sus validadores hardware potente y mucho ancho de banda, y optimiza cada parte del sistema: el orden de las transacciones, su propagación y su ejecución.",
    ]),
    s("Proof of History", [
      "Proof of History es un reloj criptográfico: un validador aplica SHA-256 una y otra vez sobre su propia salida, y la secuencia resultante demuestra que ha pasado tiempo entre dos eventos, porque nadie puede calcularla más deprisa. Las transacciones se insertan en esa secuencia, quedando ordenadas.",
      "No es un mecanismo de consenso por sí solo: ordena los eventos para que los validadores puedan votar más deprisa sin tener que ponerse de acuerdo primero sobre la hora.",
    ]),
    s("Tower BFT y la finalidad", [
      "El consenso de Solana, Tower BFT, es una variante de los protocolos BFT que usa Proof of History como reloj. Los validadores votan sobre los bloques y cada voto los compromete durante un tiempo que crece con cada voto sucesivo, lo que hace cada vez más caro cambiar de rama.",
      "La comunidad de validadores aprobó en 2025 Alpenglow, un rediseño del consenso que busca reducir la finalidad a fracciones de segundo. Conviene comprobar su estado de despliegue en la documentación oficial.",
    ]),
    s("Ejecución en paralelo (Sealevel)", [
      "Cada transacción de Solana declara de antemano qué cuentas va a leer y cuáles va a escribir. Con esa información, el sistema ejecuta a la vez todas las transacciones que no comparten cuentas escritas, aprovechando todos los núcleos del procesador.",
      "La EVM, en cambio, ejecuta las transacciones una detrás de otra porque no sabe de antemano qué tocarán. Las propuestas de Ethereum para ejecutar en paralelo, como las listas de acceso a nivel de bloque, toman esta idea.",
    ]),
    s("El modelo de cuentas", [
      "En Solana, los programas (contratos) no guardan su estado: el estado vive en cuentas de datos que el programa posee. Un token, por ejemplo, se gestiona con un programa común (SPL Token), y cada titular tiene una cuenta por cada token que posee.",
      "El modelo facilita la ejecución en paralelo, pero obliga a pasar explícitamente todas las cuentas implicadas en cada instrucción. Para un desarrollador de Ethereum es el mayor cambio de mentalidad.",
    ]),
    s("Programas en Rust y el ecosistema", [
      "Los programas de Solana se escriben sobre todo en Rust, a menudo con el marco Anchor, que simplifica la validación de cuentas y la serialización. Existe también una versión de la EVM sobre Solana para reutilizar contratos de Ethereum.",
      "El ecosistema ha crecido con fuerza en pagos, DEX de alto rendimiento, tokens de comunidad y aplicaciones de consumo, y varias gestoras han emitido fondos tokenizados en Solana.",
    ]),
    s("Comisiones y mercados locales", [
      "Solana tiene una comisión base muy baja por firma y comisiones de prioridad que se pagan por unidad de cómputo. Los mercados de comisiones son locales: la congestión en un programa popular encarece sobre todo las transacciones que tocan esas cuentas, no todas.",
      "Es una diferencia de diseño respecto al mercado global de gas de Ethereum, donde cualquier congestión afecta a todos.",
    ]),
    s("Paradas y diversidad de clientes", [
      "Solana sufrió varias paradas en sus primeros años: la más larga, de unas 17 horas, en septiembre de 2021, y la última grande, de unas cinco horas, en febrero de 2024. En cada caso, los validadores coordinaron un reinicio.",
      "Durante años casi todos los validadores ejecutaban el mismo cliente. Firedancer, un cliente independiente desarrollado por Jump Crypto, reduce el riesgo de que un fallo de software detenga toda la red.",
    ]),
  ],

  "Appchains: Cosmos y Polkadot": [
    s("La idea de las appchains", [
      "Una appchain es una blockchain dedicada a una sola aplicación o caso de uso. Controla sus propias reglas, sus comisiones, su rendimiento y su gobernanza, sin competir con otras aplicaciones por el espacio de bloque.",
      "La contrapartida es que tiene que asegurarse sola o con ayuda de otra red, y que sus usuarios y su liquidez quedan separados del resto del ecosistema salvo que existan buenos puentes.",
    ]),
    s("Cosmos SDK y CometBFT", [
      "El Cosmos SDK es un marco para construir blockchains a partir de módulos: cuentas, staking, gobernanza o intercambio. CometBFT (antes Tendermint) es el motor de consenso de tipo BFT que la mayoría de esas cadenas usa, con finalidad en pocos segundos.",
      "Con estas piezas, un equipo puede lanzar su propia cadena sin escribir un consenso desde cero. Celestia, dYdX y muchas otras redes se construyen así.",
    ]),
    s("IBC: la comunicación entre cadenas", [
      "El protocolo IBC permite a las cadenas de Cosmos intercambiar tokens y mensajes verificando cada una las cabeceras de la otra con clientes ligeros. Está en funcionamiento desde 2021 y conecta a decenas de cadenas.",
      "Es uno de los modelos de interoperabilidad más seguros, porque no depende de firmantes intermedios.",
    ]),
    s("El caso dYdX", [
      "dYdX, uno de los mayores exchanges descentralizados de derivados, operaba sobre Ethereum y una L2. En 2023 migró a su propia cadena construida con el Cosmos SDK, con un libro de órdenes gestionado por los validadores.",
      "Su razonamiento fue que un exchange de alto rendimiento necesita controlar su capa de ejecución y su modelo de comisiones. Es el ejemplo de referencia de una appchain.",
    ]),
    s("Seguridad propia y compartida en Cosmos", [
      "En Cosmos, cada cadena se asegura con su propio staking. Una cadena pequeña, con un token de poco valor, es más fácil de atacar que una grande.",
      "Para mitigarlo, Cosmos ha introducido mecanismos de seguridad compartida en los que los validadores del Cosmos Hub aseguran también otras cadenas. Es una idea cercana al restaking de Ethereum.",
    ]),
    s("Polkadot: seguridad compartida", [
      "Polkadot, propuesto por Gavin Wood, cofundador de Ethereum, en su whitepaper de 2016, parte de la idea de muchas cadenas especializadas, pero con una cadena central (relay chain) que valida a todas. Una cadena nueva hereda la seguridad del conjunto sin reunir sus propios validadores.",
      "Durante años, las cadenas conseguían su hueco en subastas en las que había que bloquear DOT. Polkadot ha evolucionado hacia un modelo en el que se compra tiempo de cómputo (coretime) de forma flexible.",
    ]),
    s("Avalanche y sus L1", [
      "Avalanche permite crear cadenas propias (antes llamadas subnets) que se comunican con su red principal. Cada una puede tener sus reglas, su máquina virtual e incluso requisitos de identidad para sus validadores.",
      "Varios proyectos institucionales han elegido este modelo para tener redes semiprivadas, con validadores conocidos, conectadas a una red pública.",
    ]),
    s("Appchains frente a rollups", [
      "Un rollup hereda la seguridad de Ethereum pero depende de sus reglas y de su ritmo de cambio; una appchain de Cosmos es soberana pero se asegura sola. Los marcos de rollups personalizables, como OP Stack o Arbitrum Orbit, permiten lanzar «rollups de aplicación» que combinan ambos mundos.",
      "La elección depende de cuánto control necesita la aplicación y de cuánta seguridad puede aportar por sí misma.",
    ]),
  ],

  "Capas sobre Bitcoin": [
    s("Por qué se construye encima de Bitcoin", [
      "Bitcoin cambia muy despacio a propósito, y su lenguaje de script es deliberadamente limitado. Quien quiere pagos instantáneos, activos o contratos más complejos con la seguridad de Bitcoin tiene que construir capas encima.",
      "La pregunta que distingue unas capas de otras es dónde están los bitcoins: si siguen bajo el control de sus dueños o pasan a un custodio o a una federación.",
    ]),
    s("Lightning Network", [
      "Lightning es la capa más madura: una red de canales de pago que permite enviar bitcoins en segundos por comisiones mínimas, liquidando en la cadena solo la apertura y el cierre de cada canal. Los fondos siguen bajo el control de sus dueños.",
      "Es adecuada para pagos, no para aplicaciones generales. Su principal reto es la gestión de liquidez de los canales, que muchas wallets resuelven por el usuario.",
    ]),
    s("Liquid y las sidechains federadas", [
      "Liquid, lanzada por Blockstream en 2018, es una sidechain cuyos bitcoins custodia una federación de decenas de entidades conocidas del sector. Ofrece bloques de un minuto, transacciones confidenciales que ocultan los importes y emisión de activos.",
      "Su seguridad es la de la federación: si una mayoría de sus miembros se coordinara, podría quedarse con los bitcoins depositados.",
    ]),
    s("BitVM", [
      "BitVM, presentado por Robin Linus en 2023, permite verificar en Bitcoin cálculos arbitrarios con un esquema optimista: alguien afirma un resultado y, si es falso, cualquier participante puede demostrarlo en la cadena y castigarlo.",
      "No cambia las reglas de Bitcoin: se construye con las herramientas que ya existen. Es la base de varios intentos de crear rollups y puentes con menos confianza sobre Bitcoin, todavía en desarrollo.",
    ]),
    s("Staking de bitcoins", [
      "Algunos protocolos permiten bloquear bitcoins en la propia cadena de Bitcoin, con scripts y timelocks, para que sirvan de garantía a redes de prueba de participación. Si el validador asociado comete una falta, parte de los bitcoins puede perderse.",
      "Es una forma de aprovechar el valor de Bitcoin para asegurar otras redes sin sacarlo de su cadena, con riesgos que dependen del diseño de cada protocolo.",
    ]),
    s("Bitcoin envuelto en otras cadenas", [
      "La forma más extendida de usar bitcoins en DeFi es envolverlos: un custodio guarda los bitcoins y emite un token equivalente en otra cadena, como WBTC en Ethereum. El token vale lo que la confianza en ese custodio.",
      "En 2024, los cambios en la custodia de WBTC generaron dudas en el mercado y aceleraron la aparición de alternativas. Al usar bitcoin en otra cadena, la primera pregunta es siempre quién lo custodia.",
    ]),
    s("Ordinals, BRC-20 y Runes", [
      "Desde 2023 se pueden inscribir datos, imágenes e incluso tokens en transacciones de Bitcoin mediante convenciones interpretadas por indexadores externos: Ordinals para los datos, BRC-20 y Runes para los tokens.",
      "No son contratos inteligentes: las reglas las aplican programas fuera de la cadena. Han generado actividad y comisiones, y un intenso debate sobre el uso del espacio de bloque.",
    ]),
    s("Propuestas de covenants", [
      "Un covenant es una restricción sobre cómo se puede gastar una salida en el futuro: por ejemplo, que solo pueda enviarse a cierta dirección o tras cierto plazo. Propuestas como OP_CHECKTEMPLATEVERIFY u OP_CAT los harían posibles.",
      "Permitirían bóvedas de seguridad, canales más eficientes y puentes con menos confianza. Ninguna se ha activado, y su debate refleja la prudencia con la que Bitcoin acepta cambios.",
    ]),
  ],

  "Redes permisionadas: Hyperledger, Alastria y EBSI": [
    s("Qué es una red permisionada", [
      "En una red permisionada solo participan nodos autorizados por un operador o un consorcio. Se sabe quién valida, el consenso puede ser rápido porque no hay que defenderse de identidades falsas y los datos pueden restringirse a ciertos participantes.",
      "A cambio, la red pierde la apertura: nadie puede unirse sin permiso, y el consorcio puede cambiar las reglas o excluir a un participante.",
    ]),
    s("Hyperledger Fabric", [
      "Hyperledger Fabric, nacido en la Linux Foundation con un fuerte impulso de IBM, es la red permisionada más extendida en entornos empresariales. Organiza la red en canales privados entre subconjuntos de participantes y separa la ejecución, el orden y la validación de las transacciones.",
      "Las transacciones se ejecutan primero por los nodos que las respaldan, se ordenan después por un servicio de orden y finalmente se validan. Este diseño, descrito en el artículo académico de EuroSys de 2018, permite rendimientos altos y políticas de aprobación flexibles.",
    ]),
    s("Hyperledger Besu y las redes EVM permisionadas", [
      "Hyperledger Besu es un cliente de Ethereum que puede funcionar en la red pública o en redes privadas con validadores conocidos. Permite a los consorcios usar contratos y herramientas de Ethereum con control de acceso.",
      "Es una vía habitual para pilotos bancarios y redes de consorcio, y facilita una eventual conexión con redes públicas.",
    ]),
    s("Alastria", [
      "Alastria es el consorcio blockchain español de referencia. Reúne desde 2017 a empresas, universidades y administraciones, opera redes en las que sus socios ejecutan nodos y ha trabajado en identidad digital autosoberana.",
      "Es un buen ejemplo de infraestructura compartida en la que ningún socio controla el registro por sí solo, con una gobernanza formal de consorcio.",
    ]),
    s("EBSI", [
      "La European Blockchain Services Infrastructure es una red operada por los Estados miembros y la Comisión Europea para servicios públicos transfronterizos. Su caso de uso más visible es la verificación de credenciales, como títulos académicos.",
      "Se integra con la identidad digital europea y con los estándares de credenciales verificables. Para un estudiante, significa que un título podría verificarse en otro país sin trámites.",
    ]),
    s("Credenciales verificables", [
      "Una credencial verificable es un documento firmado digitalmente por un emisor, como una universidad, que el titular guarda y presenta a quien quiera. El verificador comprueba la firma sin preguntar al emisor.",
      "La blockchain sirve como registro de las claves de los emisores y de las revocaciones, no para guardar los datos personales. Es el modelo en el que se basan iniciativas como la certificación de títulos de Smart Degrees.",
    ]),
    s("Canton y Corda", [
      "Canton, de Digital Asset, y Corda, de R3, son redes pensadas para el sector financiero, en las que cada parte solo ve las operaciones que le afectan. Grandes bancos y operadores de mercado las usan para pilotos y servicios de activos tokenizados.",
      "Su modelo de privacidad por operación es muy distinto del de una blockchain pública, donde todo es visible para todos.",
    ]),
    s("Cuándo no hace falta una blockchain", [
      "Si hay una entidad en la que todos confían para llevar el registro, una base de datos con auditoría es más barata, más rápida y más fácil de gestionar. La blockchain aporta valor cuando varias partes que no confían plenamente entre sí necesitan un registro común que nadie pueda alterar solo.",
      "El artículo de Wüst y Gervais «Do you need a blockchain?» (2018) propone un árbol de decisión útil para hacerse esta pregunta antes de empezar.",
    ]),
  ],

  "Cómo evaluar una cadena": [
    s("El modelo de seguridad", [
      "La primera pregunta es qué haría falta para revertir una transacción o detener la red. En prueba de trabajo, se mide en potencia de cálculo; en prueba de participación, en el valor del staking y en cuántas entidades lo controlan.",
      "Conviene mirar el número de validadores independientes, la concentración de la potencia o del staking y si existe algún actor con poder de veto, como una fundación o un consejo.",
    ]),
    s("El coeficiente de Nakamoto", [
      "Propuesto en 2017 por Balaji Srinivasan y Leland Lee, mide el número mínimo de entidades que tendrían que coludir para controlar un subsistema crítico, como un tercio del staking. Cuanto más alto, más descentralizada.",
      "Es imperfecto, porque una misma entidad puede esconderse tras varios validadores, pero obliga a mirar la concentración real en lugar del número de nodos.",
    ]),
    s("Verificabilidad", [
      "¿Qué hardware hace falta para ejecutar un nodo completo y cuántas personas independientes lo hacen? Una red que solo pueden verificar centros de datos depende, en la práctica, de que esos operadores sean honestos.",
      "La diversidad de clientes es parte de esta pregunta: una red con un solo cliente de software puede detenerse por un único fallo.",
    ]),
    s("Historial de incidentes", [
      "Las paradas, las reorganizaciones profundas y los hackeos de sus puentes dicen mucho de una red. Importa tanto cuántos ha habido como cómo se resolvieron: con transparencia y cambios técnicos, o con decisiones opacas de unos pocos.",
      "Los post-mortems públicos son una fuente valiosa para esta evaluación.",
    ]),
    s("Finalidad y comisiones", [
      "Para una aplicación, importa cuánto hay que esperar para considerar un pago irreversible y cuánto cuesta una operación típica, también en momentos de congestión. Una red con comisiones bajas pero muy variables puede ser peor para un negocio que una algo más cara pero estable.",
      "Conviene medir estos datos con exploradores y paneles independientes, no con las cifras de marketing.",
    ]),
    s("Actividad real", [
      "Las transacciones por segundo incluyen votos de validadores y bots; el número de direcciones no es el número de personas; el valor depositado (TVL) puede contar dos veces el mismo capital reutilizado o estar inflado por incentivos temporales.",
      "Métricas más útiles son los usuarios activos con actividad económica, las comisiones pagadas, el volumen de stablecoins y la retención de usuarios a lo largo del tiempo.",
    ]),
    s("Desarrolladores y ecosistema", [
      "El informe anual de Electric Capital mide los desarrolladores activos por ecosistema a partir de los repositorios públicos. Es una de las mejores métricas adelantadas de qué ecosistemas crecen.",
      "A ello se suma la calidad de las herramientas, la documentación, la disponibilidad de wallets, custodios regulados, oráculos y puentes, que deciden lo fácil que es construir y operar.",
    ]),
    s("Gobernanza", [
      "¿Quién decide las actualizaciones? ¿Existe una fundación o una empresa con poder de facto? ¿Puede alguien detener la red o congelar fondos? ¿Cuánto del token controlan los fundadores y los primeros inversores, y cuándo se desbloquea?",
      "En muchas redes jóvenes, la fundación coordina casi todo. No es necesariamente malo, pero es un punto de dependencia que hay que identificar.",
    ]),
    s("Encaje regulatorio", [
      "Para un proyecto en la UE, importa cómo se clasifica el token de la red bajo MiCA, si existe un white paper, si los proveedores autorizados lo admiten y si la red ha sufrido problemas que afecten a la resiliencia operativa exigida por DORA.",
      "Una red técnicamente brillante puede ser inviable para una entidad regulada si no encaja en estos requisitos.",
    ]),
  ],
};
