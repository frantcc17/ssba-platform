/** Subtemas desarrollados del itinerario Business: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackBusinessDeep: Record<string, Subtopic[]> = {
  Blockchain: [
    s("Qué aporta una blockchain a una empresa", [
      "Una blockchain aporta un registro compartido que ninguna de las partes controla en solitario, que no se puede alterar sin que se note y que puede ejecutar reglas automáticamente. Su valor aparece cuando varias organizaciones que no confían plenamente entre sí necesitan una misma fuente de verdad.",
      "Para un directivo, la pregunta útil no es «¿podemos usar blockchain?», sino «¿qué coste de coordinación o de confianza eliminaría?».",
    ]),
    s("¿Necesitas una blockchain?", [
      "El artículo de Karl Wüst y Arthur Gervais «Do you need a blockchain?» (2018) propone un árbol de decisión: ¿hay que guardar estado?, ¿hay varias partes que escriben?, ¿existe un tercero de confianza que pueda llevar el registro?, ¿se conocen y confían las partes?",
      "Si hay un tercero de confianza disponible, una base de datos convencional suele ser mejor. La blockchain tiene sentido cuando ese tercero no existe, es caro o es precisamente el problema.",
    ]),
    s("Casos donde sí aporta valor", [
      "Los casos con más tracción son los pagos internacionales con stablecoins, la tokenización de activos financieros, la trazabilidad en cadenas de suministro con muchos participantes, las credenciales verificables y los programas de fidelización interoperables.",
      "Comparten un rasgo: varias partes independientes, un activo o dato que debe circular entre ellas y un coste actual alto de conciliación o de intermediación.",
    ]),
    s("Señales de que un proyecto no la necesita", [
      "Hay que desconfiar cuando una sola empresa escribe todos los datos, cuando los datos son privados y nadie más debe verlos, cuando el problema es la calidad de los datos de entrada y no su integridad, o cuando nadie sabe explicar qué intermediario se elimina.",
      "Muchos pilotos empresariales de 2016-2019 fracasaron por estos motivos: blockchain buscando un problema.",
    ]),
    s("El problema del oráculo en la empresa", [
      "Una blockchain garantiza que nadie altera los datos después de registrarlos, no que los datos sean verdaderos. Si un proveedor registra que un lote es ecológico sin serlo, la cadena guardará fielmente un dato falso.",
      "Por eso los proyectos de trazabilidad necesitan, además, sensores, auditorías o certificadores que garanticen la calidad de la información que entra.",
    ]),
    s("El coste total de propiedad", [
      "Al coste de desarrollo se suman los de operación de nodos o de uso de una red pública (comisiones), integración con los sistemas existentes, seguridad y custodia de claves, cumplimiento normativo y formación del personal.",
      "Un caso de negocio honesto compara ese coste total con el de la alternativa sin blockchain, no solo con el coste del proceso actual.",
    ]),
    s("Lecciones de los consorcios empresariales", [
      "Varios consorcios con grandes empresas, como TradeLens (Maersk e IBM, cerrado en 2022) o we.trade, cerraron pese a contar con buena tecnología. El problema fue de gobernanza y de incentivos: los competidores no querían unirse a una red controlada por un rival.",
      "La lección es que en los proyectos multiempresa la neutralidad y el reparto del valor importan más que la tecnología.",
    ]),
  ],

  "Modelos de negocio": [
    s("Fuentes de ingresos en cripto", [
      "Los negocios del sector ganan dinero con comisiones de intercambio, intereses de préstamos, servicios de custodia, emisión de stablecoins (por el rendimiento de las reservas), infraestructura (nodos, datos, oráculos), software para empresas y servicios profesionales.",
      "Los negocios más rentables del sector son, a menudo, los más parecidos a los tradicionales: exchanges y emisores de stablecoins.",
    ]),
    s("Protocolo frente a aplicación", [
      "Un protocolo es el conjunto de reglas y contratos abiertos que cualquiera puede usar; una aplicación es el producto que ofrece al usuario una interfaz sobre él. Uniswap es a la vez un protocolo y una aplicación web, y otras interfaces usan su protocolo.",
      "Joel Monegro planteó en 2016 que en cripto el valor se acumularía en los protocolos («fat protocols»). Con los años, las aplicaciones con relación directa con el usuario han demostrado capturar mucho valor.",
    ]),
    s("Cómo captura valor un token", [
      "Un token captura valor cuando la actividad del protocolo se traduce en algo para sus titulares: comisiones, recompras, quema financiada con ingresos o derechos de uso. Un protocolo muy usado puede tener un token que no captura nada.",
      "Para analizarlo, hay que separar los ingresos totales (lo que pagan los usuarios) de los que llegan a los titulares del token.",
    ]),
    s("Efectos de red y su defensa", [
      "El código abierto se puede copiar, pero los efectos de red no: la liquidez atrae a más operadores, que atraen más liquidez; los desarrolladores van donde están los usuarios. Esa es la principal ventaja competitiva en cripto.",
      "Las bifurcaciones de protocolos exitosos rara vez han desplazado al original, salvo cuando ofrecían incentivos muy fuertes para mover la liquidez.",
    ]),
    s("Valoración de protocolos", [
      "Los analistas valoran los protocolos con métricas adaptadas: múltiplos sobre ingresos o comisiones, flujos que llegan a los titulares, crecimiento de usuarios activos, cuota de mercado y valor depositado.",
      "Plataformas como Token Terminal publican estas métricas de forma comparable. Al usarlas, hay que tener en cuenta la dilución futura por desbloqueos y emisiones.",
    ]),
    s("Modelos híbridos", [
      "Muchas empresas combinan un protocolo abierto con servicios cerrados: una interfaz premium, servicios institucionales, cumplimiento normativo o soporte. Otras construyen sobre protocolos públicos un producto regulado, como una app que ofrece DeFi a través de una entidad autorizada.",
      "El modelo híbrido es, para muchas empresas europeas, la vía para usar la tecnología abierta dentro del marco de MiCA.",
    ]),
    s("La industria cripto en España", [
      "España tiene exchanges y proveedores con licencia MiCA, entidades bancarias que ofrecen compraventa y custodia de criptoactivos, plataformas de tokenización, un ecosistema de startups y eventos y comunidades activas, además del consorcio Alastria.",
      "La CNMV es la puerta de entrada regulatoria. Conocer quién opera ya en el mercado español es el punto de partida de cualquier estrategia local.",
    ]),
  ],

  Tokenización: [
    s("Construir el caso de negocio de un activo tokenizado", [
      "El caso de negocio de una tokenización compara el proceso actual de emisión, distribución, liquidación y servicio del activo con el tokenizado: cuántos intermediarios sobran, cuánto tiempo se ahorra, qué nuevos inversores se alcanzan y qué cuesta la infraestructura.",
      "Los ahorros más grandes suelen estar en la liquidación y en la gestión posterior (pagos de cupones, juntas, registros), no en la emisión.",
    ]),
    s("Distribución y mercado secundario", [
      "Tokenizar un activo no crea compradores. Sin un canal de distribución (bancos, plataformas, exchanges autorizados) y sin un mercado secundario con liquidez, el token es tan ilíquido como el activo original.",
      "Por eso los casos de éxito los protagonizan grandes gestoras y bancos con redes de distribución, y por eso el régimen piloto DLT busca facilitar la negociación.",
    ]),
    s("El activo tokenizado como colateral", [
      "Un activo tokenizado de alta calidad, como un fondo monetario, puede usarse como garantía en operaciones de préstamo o de derivados, transfiriéndose en minutos y a cualquier hora.",
      "Es una de las propuestas de valor más atractivas para la banca y los mercados mayoristas: movilizar colateral más rápido reduce las necesidades de liquidez.",
    ]),
    s("Inversores minoristas y protección", [
      "Fraccionar un activo permite invertir pequeñas cantidades, pero la normativa de protección del inversor sigue aplicándose: folletos, evaluación de idoneidad, límites para productos complejos.",
      "Un proyecto que quiera llegar al minorista debe diseñarse desde el principio con esas obligaciones, no añadirlas al final.",
    ]),
    s("Elegir proveedor tecnológico", [
      "Las plataformas de tokenización ofrecen emisión, registro de titulares, cumplimiento (KYC y restricciones de transferencia) y conexión con custodios y mercados. Al elegir, importa la red que usan, su modelo regulatorio, su historial, la portabilidad de los datos y la dependencia que crean.",
      "Para una entidad financiera, el proveedor es un tercero tecnológico crítico en el sentido de DORA.",
    ]),
    s("Roadmap de adopción por fases", [
      "Un plan realista empieza con un piloto acotado (un activo, pocos inversores, un socio tecnológico), mide resultados concretos, y solo después amplía a más activos, canales y redes.",
      "Cada fase debe tener criterios claros para continuar o detenerse.",
    ]),
  ],

  Estrategia: [
    s("Red pública, permisionada o de consorcio", [
      "Una red pública ofrece apertura, interoperabilidad y neutralidad, a cambio de transparencia de los datos y dependencia de una infraestructura que nadie controla. Una permisionada o de consorcio ofrece control y privacidad, a cambio de menos interoperabilidad y de una gobernanza que hay que construir.",
      "La tendencia reciente de las grandes instituciones es usar redes públicas con capas de privacidad o redes permisionadas conectadas a las públicas.",
    ]),
    s("La regulación como límite y como ventaja", [
      "La regulación decide qué se puede ofrecer, a quién y con qué licencia. Ignorarla obliga a rehacer el producto; anticiparla permite diseñarlo bien desde el principio.",
      "Una licencia MiCA es también una barrera de entrada: los competidores sin licencia no pueden ofrecer el mismo servicio en la UE desde julio de 2026.",
    ]),
    s("Custodia institucional", [
      "Para una empresa que opera con criptoactivos, la custodia es una decisión estratégica: propia, con un custodio regulado o mixta. Afecta al riesgo, al coste, a la contabilidad y a la confianza de los clientes.",
      "Los auditores y los reguladores esperan controles documentados sobre las claves, independientemente de la opción elegida.",
    ]),
    s("Contabilidad y fiscalidad", [
      "En las normas internacionales (NIIF), los criptoactivos suelen tratarse como intangibles, sin reflejar las subidas de valor; en EE. UU., desde 2025, pueden valorarse a valor razonable. En España, las empresas deben seguir los criterios del ICAC y tributar en el Impuesto sobre Sociedades.",
      "Estas diferencias pueden cambiar mucho los resultados contables de una empresa con criptoactivos en su balance.",
    ]),
    s("Go-to-market", [
      "Lanzar un producto con blockchain exige elegir un segmento concreto con un problema claro, un canal de distribución y una propuesta de valor que el cliente entienda sin conocer la tecnología.",
      "Los productos de más éxito suelen ocultar la complejidad: el usuario ve un pago más barato o un fondo más accesible, no una wallet.",
    ]),
    s("Gestión del cambio y talento", [
      "Los proyectos fracasan a menudo por la organización, no por la tecnología: equipos que no entienden el cambio, procesos que no se rediseñan, falta de perfiles que combinen negocio, tecnología y regulación.",
      "Formar a los equipos internos y contratar perfiles híbridos es parte de la estrategia, no un detalle de ejecución.",
    ]),
  ],

  "Stablecoins y pagos para empresas": [
    s("Por qué las empresas usan stablecoins", [
      "Las stablecoins permiten liquidar pagos internacionales en minutos, a cualquier hora y con comisiones bajas, sin cadenas de bancos corresponsales. Para empresas con proveedores, clientes o trabajadores en otros países, el ahorro de tiempo y de costes puede ser grande.",
      "En mercados con monedas inestables o controles de capital, son además una forma de mantener tesorería en dólares.",
    ]),
    s("La entrada de los grandes de pagos", [
      "Visa empezó en 2023 a liquidar algunas operaciones en USDC. Stripe completó en 2025 la compra de Bridge, una empresa de infraestructura de stablecoins, para ofrecer cobros y pagos en ellas a sus clientes. PayPal emite su propia stablecoin.",
      "Su entrada indica que las stablecoins han pasado de ser un producto cripto a una infraestructura de pagos.",
    ]),
    s("Cobros internacionales", [
      "Un exportador puede cobrar a un cliente extranjero en una stablecoin a través de un proveedor de pagos que convierte a euros en el destino. El dinero llega en minutos en lugar de días.",
      "Las claves son elegir un proveedor regulado para la conversión, documentar el tipo de cambio de cada operación y cumplir las obligaciones de prevención del blanqueo.",
    ]),
    s("Tesorería en stablecoins", [
      "Una empresa puede mantener parte de su tesorería en stablecoins para operar en mercados cripto o pagar a proveedores internacionales. El riesgo principal es el del emisor: una stablecoin vale lo que valen sus reservas y la capacidad de canjearla.",
      "Las políticas de tesorería deben fijar qué stablecoins se aceptan, con qué límites y con qué custodio.",
    ]),
    s("MiCA y las stablecoins en euros", [
      "En la UE, solo pueden ofrecerse stablecoins de emisores autorizados bajo MiCA. Eso ha impulsado las stablecoins en euros emitidas por entidades europeas, que evitan a las empresas el riesgo de tipo de cambio de cobrar en dólares.",
      "Su tamaño es todavía pequeño frente a las de dólar, pero crecen a medida que bancos y entidades de dinero electrónico lanzan las suyas.",
    ]),
    s("Depósitos tokenizados para empresas", [
      "Varios bancos ofrecen a sus clientes corporativos redes de depósitos tokenizados: pagos entre filiales a cualquier hora, liquidaciones programadas o pagos condicionados. Son dinero bancario con garantía de depósitos.",
      "Su límite es que suelen funcionar solo entre clientes del mismo banco, a la espera de soluciones interbancarias.",
    ]),
    s("Contabilidad y conciliación", [
      "Cada cobro en la cadena debe vincularse a una factura. Los proveedores de pagos con stablecoins ofrecen herramientas de conciliación que asocian cada transacción a su referencia.",
      "La empresa debe registrar el valor en euros de cada operación y, si mantiene stablecoins en dólares, las diferencias de cambio. La fiscalidad sigue las reglas generales de su Impuesto sobre Sociedades.",
    ]),
  ],

  "Proyecto final": [
    s("La página para el comité", [
      "La pieza central del proyecto es una página para el comité de dirección: problema, propuesta, inversión, beneficio esperado, riesgos y decisión que se pide. Si no cabe en una página, el caso todavía no está claro.",
      "El resto del material (presentación y modelo económico) sirve para responder a las preguntas que la página provoque.",
    ]),
    s("Cuantificar el problema", [
      "Un buen caso empieza por medir cuánto cuesta hoy el problema: horas de conciliación, comisiones de intermediarios, días de liquidación, errores o fraudes. Sin esa cifra, el beneficio de la solución es imposible de estimar.",
      "Las entrevistas con quienes sufren el problema son la mejor fuente de esos datos.",
    ]),
    s("Comparar alternativas", [
      "El caso debe comparar al menos tres alternativas, incluida una sin blockchain, en coste, plazo, riesgo y regulación. Un comité confía más en un análisis que reconoce cuándo la blockchain no es la mejor opción.",
      "La alternativa de no hacer nada también debe estar en la comparación.",
    ]),
    s("El modelo económico", [
      "Un modelo a tres años con inversión, costes recurrentes, ahorros e ingresos, y un análisis de sensibilidad de los supuestos principales. Los supuestos deben estar explícitos y justificados.",
      "Es mejor un modelo sencillo y transparente que uno complejo que nadie puede revisar.",
    ]),
    s("Pilotos e hitos de decisión", [
      "La recomendación más persuasiva suele ser un piloto acotado, con métricas de éxito y una fecha en la que se decide si continuar, ampliar o abandonar.",
      "Reduce el riesgo para el comité y convierte una decisión grande en varias pequeñas.",
    ]),
  ],
};
