/** Subtemas desarrollados de Regulation: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const regulationDeep: Record<string, Subtopic[]> = {
  "MiCA en perspectiva": [
    s("Qué es MiCA y por qué importa", [
      "El Reglamento (UE) 2023/1114, MiCA (Markets in Crypto-Assets), es el primer marco integral del mundo para los criptoactivos que no son instrumentos financieros. Como es un reglamento, se aplica directamente en los 27 Estados miembros sin necesidad de trasposición.",
      "Sustituye un mosaico de normas nacionales por reglas comunes y da a los proveedores autorizados un pasaporte para operar en toda la Unión. Es también un modelo que otras jurisdicciones estudian.",
    ]),
    s("Estructura del reglamento", [
      "MiCA se organiza en títulos: el II regula la oferta pública de criptoactivos distintos de las stablecoins; el III, los tokens referenciados a activos (ART); el IV, los tokens de dinero electrónico (EMT); el V, los proveedores de servicios de criptoactivos (CASP); y el VI, el abuso de mercado.",
      "Las normas técnicas de desarrollo (de nivel 2) y las directrices de la ESMA y la EBA (de nivel 3) concretan muchos detalles. Un análisis serio cita siempre el artículo y la norma de desarrollo aplicables.",
    ]),
    s("El calendario de aplicación", [
      "MiCA entró en vigor en junio de 2023. Los títulos sobre stablecoins se aplican desde el 30 de junio de 2024 y el resto, incluido el régimen de los CASP, desde el 30 de diciembre de 2024.",
      "Los Estados podían conceder un periodo transitorio de hasta 18 meses a los proveedores que ya operaban. Todos terminaron, a más tardar, el 1 de julio de 2026: desde entonces solo puede operar quien tiene la autorización concedida, y la ESMA pidió a los proveedores sin licencia un cierre ordenado.",
    ]),
    s("Los servicios regulados", [
      "MiCA enumera los servicios que exigen autorización: custodia y administración, gestión de una plataforma de negociación, canje de criptoactivos por fondos o por otros criptoactivos, ejecución y recepción de órdenes, colocación, asesoramiento, gestión de carteras y servicios de transferencia.",
      "Cada CASP se autoriza para servicios concretos, y debe cumplir requisitos de capital mínimo, gobierno corporativo, protección de los clientes y gestión de conflictos de interés.",
    ]),
    s("El pasaporte europeo", [
      "Un CASP autorizado en un Estado miembro puede prestar servicios en toda la UE notificándolo a través de su autoridad de origen. Es la gran ventaja del reglamento frente al régimen anterior, en el que cada país exigía su propio registro.",
      "Ha provocado competencia entre supervisores por atraer proveedores, y la ESMA ha revisado la actuación de algunas autoridades para asegurar criterios homogéneos.",
    ]),
    s("Quién queda fuera", [
      "MiCA no se aplica a los criptoactivos que ya son instrumentos financieros (que siguen MiFID II), a los depósitos, a los NFTs únicos ni a los servicios prestados de forma «plenamente descentralizada», sin un intermediario.",
      "Bitcoin no tiene emisor, así que no hay nadie obligado a publicar un white paper por él, pero los servicios que se prestan sobre Bitcoin sí están regulados.",
    ]),
    s("Las autoridades competentes en España", [
      "En España, la CNMV es la autoridad competente para los CASP y para la mayoría de las obligaciones de MiCA. El Banco de España supervisa a los emisores de tokens referenciados a activos y de dinero electrónico.",
      "La ESMA y la EBA coordinan a escala europea y supervisan directamente a los emisores de stablecoins significativas.",
    ]),
  ],

  "AML / KYC": [
    s("Por qué se aplica la normativa antiblanqueo", [
      "Los criptoactivos permiten mover valor rápido y a escala global, lo que los hace atractivos para el blanqueo de capitales, la financiación del terrorismo y la evasión de sanciones. Por eso los proveedores que dan entrada y salida al sistema son sujetos obligados de la normativa antiblanqueo.",
      "La regulación no actúa sobre el protocolo, que no tiene operador, sino sobre los intermediarios: exchanges, custodios y plataformas.",
    ]),
    s("Conocer al cliente (KYC)", [
      "Un proveedor debe identificar a sus clientes y verificar su identidad, conocer el propósito de la relación, saber quién es el titular real cuando el cliente es una sociedad y aplicar medidas reforzadas a los clientes de mayor riesgo, como las personas con responsabilidad pública.",
      "En la práctica implica documentos de identidad, verificación biométrica, comprobación de listas de sanciones y, para importes altos, preguntas sobre el origen de los fondos.",
    ]),
    s("Vigilancia de las operaciones", [
      "Además de identificar, el proveedor debe vigilar las operaciones de sus clientes para detectar patrones sospechosos: movimientos incoherentes con su perfil, fraccionamiento de importes o fondos procedentes de direcciones de riesgo.",
      "Las operaciones sospechosas se comunican a la unidad de inteligencia financiera; en España, el SEPBLAC. El cliente no debe saber que se ha hecho la comunicación.",
    ]),
    s("El análisis de la cadena", [
      "Como las transacciones son públicas, empresas como Chainalysis, Elliptic o TRM Labs analizan la cadena para agrupar direcciones, identificar las de exchanges, mercados ilícitos o hackeos, y puntuar el riesgo de cada fondo que llega a un proveedor.",
      "Es una herramienta potente que hace que Bitcoin sea mucho menos anónimo de lo que se cree. También plantea debates sobre privacidad y sobre la fiabilidad de las atribuciones.",
    ]),
    s("La Travel Rule", [
      "La Travel Rule obliga a que los datos del ordenante y del beneficiario viajen con cada transferencia entre proveedores, igual que en las transferencias bancarias. En la UE la aplica el Reglamento (UE) 2023/1113 desde el 30 de diciembre de 2024, sin umbral mínimo entre proveedores.",
      "Para las transferencias con wallets no alojadas (autocustodiadas), el proveedor debe recoger los datos y, a partir de 1.000 euros, verificar que la wallet pertenece a su cliente.",
    ]),
    s("El nuevo paquete antiblanqueo de la UE", [
      "En 2024, la UE aprobó un paquete que incluye un reglamento antiblanqueo directamente aplicable (Reglamento (UE) 2024/1624), una nueva directiva y la creación de la AMLA, la Autoridad europea de lucha contra el blanqueo, con sede en Fráncfort.",
      "El reglamento prohíbe a los proveedores de criptoactivos gestionar cuentas anónimas y criptoactivos que mejoran el anonimato desde julio de 2027. La AMLA supervisará directamente a algunas de las entidades de mayor riesgo.",
    ]),
    s("Mezcladores y sanciones", [
      "Los mezcladores rompen el vínculo entre las direcciones de origen y destino de los fondos. Algunos se han usado masivamente para blanquear fondos robados, como Tornado Cash, sancionado por el Tesoro estadounidense en 2022.",
      "En 2024, un tribunal de apelación concluyó que sus contratos inmutables no podían sancionarse, y en 2025 se levantaron las sanciones, aunque sus desarrolladores fueron procesados. El caso enfrenta la privacidad financiera con la prevención del delito.",
    ]),
    s("Privacidad legítima frente a opacidad", [
      "No todo deseo de privacidad es sospechoso: un trabajador no quiere que su empleador vea sus ahorros, ni una empresa que sus competidores vean sus pagos. La normativa busca prevenir el delito sin convertir toda transacción en pública.",
      "Las pruebas de conocimiento cero permiten demostrar el cumplimiento sin revelar los datos. Es una de las vías con las que se intenta conciliar ambos objetivos.",
    ]),
  ],

  "Clasificación de tokens": [
    s("Por qué la clasificación lo decide todo", [
      "Antes de aplicar cualquier norma hay que saber qué es jurídicamente un token. Si es un instrumento financiero, se aplica MiFID II y la normativa de valores; si es un ART o un EMT, los títulos III o IV de MiCA; si es otro criptoactivo, el título II; y si es un NFT único, en principio, ninguno.",
      "Una clasificación equivocada puede significar operar sin la licencia necesaria o con un folleto incorrecto.",
    ]),
    s("Tokens de dinero electrónico (EMT)", [
      "Un EMT pretende mantener un valor estable referenciado a una única moneda oficial, como el euro o el dólar. Solo pueden emitirlo entidades de crédito o de dinero electrónico, debe canjearse a la par en cualquier momento y no puede pagar intereses al titular.",
      "Las stablecoins como USDC o EURC, en la UE, son EMT.",
    ]),
    s("Tokens referenciados a activos (ART)", [
      "Un ART pretende mantener un valor estable referenciado a otro valor o derecho, o a una combinación: una cesta de monedas, materias primas o criptoactivos. Su emisor necesita autorización específica, reservas y un white paper aprobado.",
      "Los ART y los EMT considerados significativos por su tamaño quedan bajo supervisión directa de la EBA, con requisitos adicionales.",
    ]),
    s("Otros criptoactivos", [
      "Todo criptoactivo que no es un ART, un EMT ni un instrumento financiero cae en la categoría residual del título II: tokens de utilidad, tokens de gobernanza y la mayoría de las criptomonedas.",
      "Quien los ofrece al público o solicita su admisión a negociación debe publicar un white paper conforme a MiCA y notificarlo, pero no necesita autorización previa.",
    ]),
    s("Instrumentos financieros", [
      "Si un token da derechos similares a los de una acción, un bono o un derivado (dividendos, intereses, voto en una sociedad, participación en beneficios), es un instrumento financiero y se rige por MiFID II, el reglamento de folletos y el resto de la normativa de valores.",
      "La ESMA publicó en 2024 directrices para decidir cuándo un criptoactivo es un instrumento financiero, que son la referencia para cualquier análisis en la UE.",
    ]),
    s("El test de la sustancia económica", [
      "La clasificación se hace mirando la sustancia económica y los derechos que otorga el token, no su nombre. Llamar «token de utilidad» a algo que promete beneficios a sus titulares no lo saca de la normativa de valores.",
      "También importa cómo se comercializa: si se presenta como una inversión con expectativa de rentabilidad por el esfuerzo de otros, las autoridades lo tendrán en cuenta.",
    ]),
    s("El test de Howey en Estados Unidos", [
      "En EE. UU., la SEC ha aplicado el test de Howey, de una sentencia del Tribunal Supremo de 1946: hay un contrato de inversión si se invierte dinero en una empresa común con la expectativa de obtener beneficios del esfuerzo de otros.",
      "Durante años, la SEC consideró valores a muchos tokens y sancionó a sus emisores y a los exchanges. Desde 2025 ha cambiado de enfoque y se debate una ley de estructura de mercado que clarifique la frontera entre la SEC y la CFTC.",
    ]),
    s("Casos frontera", [
      "Los casos más difíciles son los tokens de gobernanza que dan derecho a parte de las comisiones del protocolo, los tokens de staking líquido, las stablecoins con rendimiento o los NFTs fraccionados.",
      "La clasificación puede cambiar si cambian los derechos del token o su uso, así que debe revisarse cuando el proyecto evoluciona.",
    ]),
  ],

  "Fiscalidad en España: IRPF, modelo 721 y DAC8": [
    s("Ganancias y pérdidas patrimoniales", [
      "Para un residente en España, vender un criptoactivo por euros, cambiarlo por otro o pagar con él genera una ganancia o pérdida patrimonial: la diferencia entre el valor de transmisión y el valor de adquisición, incluidos los gastos.",
      "Se integra en la base del ahorro del IRPF, que tributa por tramos progresivos, del 19 % al 30 % para las ganancias más altas. Las pérdidas pueden compensarse con ganancias de la misma base, con los límites que fija la ley.",
    ]),
    s("La permuta entre criptoactivos", [
      "Cambiar un criptoactivo por otro sin pasar por euros es una permuta y tributa igual que una venta. El valor de transmisión es el valor de mercado de lo que se recibe en ese momento.",
      "Es una de las confusiones más frecuentes y caras: muchos usuarios creen que solo tributan al pasar a euros.",
    ]),
    s("El método FIFO", [
      "Cuando se han comprado unidades iguales en momentos distintos, se considera que las primeras compradas son las primeras vendidas (FIFO). El método se aplica por tipo de criptoactivo.",
      "La Dirección General de Tributos ha precisado que se aplica de forma global, aunque las unidades estén en plataformas distintas. Llevar un registro de todas las compras es imprescindible.",
    ]),
    s("Staking, préstamos y airdrops", [
      "Las recompensas del staking y los intereses del préstamo de criptoactivos suelen calificarse como rendimientos del capital mobiliario. Los airdrops pueden ser ganancias patrimoniales no derivadas de transmisiones. Los criterios se han ido fijando con consultas vinculantes de la DGT.",
      "Para casos poco habituales, conviene buscar la consulta vinculante más reciente sobre el supuesto concreto antes de declarar.",
    ]),
    s("El modelo 721", [
      "El modelo 721 es una declaración informativa sobre criptoactivos situados en el extranjero: obliga a quien, a 31 de diciembre, tenga más de 50.000 euros en criptoactivos custodiados por entidades extranjeras.",
      "No implica pagar impuestos, pero no presentarlo o hacerlo mal puede conllevar sanciones. Los criptoactivos en autocustodia no se declaran en este modelo.",
    ]),
    s("Patrimonio y solidaridad", [
      "Los criptoactivos forman parte del patrimonio a efectos del Impuesto sobre el Patrimonio y del Impuesto Temporal de Solidaridad de las Grandes Fortunas, cuando se superan sus umbrales. Se valoran a 31 de diciembre.",
      "Las comunidades autónomas tienen distintas bonificaciones en el Impuesto sobre el Patrimonio, lo que hace que la carga varíe mucho según la residencia.",
    ]),
    s("Modelos 172 y 173", [
      "Los modelos 172 y 173 son declaraciones informativas que presentan los proveedores de servicios de criptoactivos residentes en España, no los usuarios: el 172 sobre los saldos de sus clientes y el 173 sobre sus operaciones.",
      "Con ellos, la Agencia Tributaria conoce las posiciones y movimientos de los clientes de los proveedores españoles.",
    ]),
    s("DAC8 y el intercambio europeo", [
      "La Directiva (UE) 2023/2226, conocida como DAC8, se aplica desde el 1 de enero de 2026. Obliga a los proveedores de servicios de criptoactivos que operan en la UE a identificar la residencia fiscal de sus clientes y comunicar sus operaciones a su administración tributaria, que las intercambia con la del país de residencia.",
      "Los primeros intercambios entre Estados están previstos para 2027. La Agencia Tributaria prevé un nuevo modelo 175 para recoger esta información, cuya regulación sigue en curso.",
    ]),
    s("El marco CARF de la OCDE", [
      "El Crypto-Asset Reporting Framework de la OCDE extiende el mismo intercambio de información a escala mundial. Unos cincuenta países harán su primer intercambio en 2027, otros en 2028, y Estados Unidos se ha comprometido a hacerlo en 2029.",
      "En la práctica, cada vez quedan menos plataformas de las que la administración tributaria no reciba datos.",
    ]),
  ],

  "Panorama global: GENIUS Act, Reino Unido, Singapur": [
    s("Estados Unidos: de la aplicación caso a caso a la ley", [
      "Durante años, EE. UU. reguló los criptoactivos sobre todo mediante acciones de la SEC y la CFTC contra emisores y plataformas, sin una ley específica. Desde 2025 el enfoque ha cambiado: el Congreso ha aprobado legislación y los supervisores han retirado muchos procedimientos.",
      "El resultado es un marco en construcción, con una ley de stablecoins ya aprobada y otra de estructura de mercado en tramitación.",
    ]),
    s("La GENIUS Act", [
      "La GENIUS Act, firmada en julio de 2025, crea un régimen federal para las stablecoins de pago. Exige respaldo 1:1 con activos líquidos como efectivo y letras del Tesoro, reembolso a la par, auditorías periódicas, obligaciones antiblanqueo y la prohibición de pagar intereses al titular.",
      "Sus normas de desarrollo se propusieron en la primavera de 2026 (OCC, Tesoro y FDIC). Conviene comprobar en el Federal Register el estado de las normas finales.",
    ]),
    s("La ley de estructura de mercado", [
      "La Cámara de Representantes aprobó en julio de 2025 una ley de estructura de mercado (CLARITY Act) que reparte la supervisión entre la SEC y la CFTC según el grado de descentralización de cada red. Su tramitación en el Senado seguía abierta.",
      "Para un proyecto europeo con usuarios en EE. UU., es la norma que más puede cambiar su estrategia en los próximos años.",
    ]),
    s("Reino Unido", [
      "Reino Unido prepara un régimen completo que incorpora las actividades con criptoactivos al perímetro de los servicios financieros, bajo la supervisión de la FCA, con normas sobre exchanges, custodia, stablecoins y abuso de mercado.",
      "Mientras tanto, los proveedores deben registrarse en la FCA a efectos antiblanqueo y cumplir normas estrictas sobre la publicidad de criptoactivos al público.",
    ]),
    s("Singapur y Hong Kong", [
      "Singapur, a través de la MAS, regula los servicios de criptoactivos con la Ley de Servicios de Pago y, desde junio de 2025, exige licencia incluso a las empresas que solo dan servicio a clientes extranjeros desde su territorio, lo que provocó la salida de varias.",
      "Hong Kong ha creado un régimen de licencias para plataformas y aprobó en 2025 una ley específica para los emisores de stablecoins. Ambos compiten por ser el centro de referencia en Asia.",
    ]),
    s("Las stablecoins extranjeras en Europa", [
      "Una stablecoin emitida fuera de la UE solo puede ofrecerse en ella si su emisor cumple MiCA. Por eso varios exchanges europeos retiraron stablecoins de emisores no autorizados a partir de 2024.",
      "El BCE ha advertido de que el uso masivo de stablecoins en dólares en Europa podría debilitar la soberanía monetaria del euro, uno de los argumentos a favor del euro digital y de las stablecoins en euros.",
    ]),
    s("Coordinación internacional", [
      "El Consejo de Estabilidad Financiera (FSB) publica recomendaciones sobre criptoactivos y stablecoins, el GAFI fija los estándares antiblanqueo, incluida la Travel Rule, y el Comité de Basilea el tratamiento de capital de los bancos.",
      "La mayoría de los países incorporan estas recomendaciones a su legislación. Seguir sus informes es la forma más rápida de anticipar hacia dónde irán las leyes nacionales.",
    ]),
  ],

  "Compliance en la práctica": [
    s("La función de cumplimiento", [
      "En un CASP, el equipo de cumplimiento vela por que la empresa cumpla MiCA, la normativa antiblanqueo, la protección de datos y la de consumidores. Revisa los procedimientos, forma a los empleados, vigila las operaciones y es el interlocutor con los supervisores.",
      "MiCA exige que la función sea independiente, que tenga recursos suficientes y que informe directamente al órgano de administración.",
    ]),
    s("El white paper", [
      "Quien ofrece al público un criptoactivo o solicita su admisión a negociación debe publicar un white paper con información sobre el emisor, el proyecto, los derechos y obligaciones del token, la tecnología, los riesgos y el impacto ambiental del mecanismo de consenso.",
      "Debe ser claro, no engañoso y estar en un formato electrónico legible por máquinas. El emisor responde de su contenido frente a los inversores.",
    ]),
    s("Requisitos de capital y gobierno", [
      "Un CASP debe mantener un capital mínimo según los servicios que presta, entre 50.000 y 150.000 euros, o una parte de sus gastos fijos si es mayor. Sus directivos deben ser idóneos y sus accionistas significativos, adecuados.",
      "Debe tener además políticas de continuidad de negocio, gestión de riesgos, tratamiento de reclamaciones y prevención de conflictos de interés.",
    ]),
    s("Protección del inversor y publicidad", [
      "Los proveedores deben actuar de forma honesta, imparcial y profesional, informar con claridad de los riesgos y de los costes y evaluar la idoneidad del cliente cuando prestan asesoramiento o gestión de carteras.",
      "La publicidad debe ser imparcial y no engañosa. En España, la CNMV aprobó en 2022 normas específicas sobre la publicidad de criptoactivos, con advertencias obligatorias sobre su riesgo.",
    ]),
    s("Abuso de mercado", [
      "El título VI de MiCA prohíbe el uso de información privilegiada, su comunicación ilícita y la manipulación de mercado en criptoactivos admitidos a negociación. Los proveedores deben tener sistemas para detectar y comunicar operaciones sospechosas.",
      "Es un reto nuevo en un mercado sin empresas cotizadas tradicionales: los insiders pueden ser desarrolladores, equipos de un exchange que van a listar un token o creadores de mercado.",
    ]),
    s("Wash trading y volúmenes inflados", [
      "El wash trading consiste en comprar y vender un activo consigo mismo para inflar el volumen y atraer a otros inversores. Ha sido frecuente en exchanges poco regulados y en mercados de NFTs.",
      "Es una forma de manipulación de mercado prohibida por MiCA. Para un analista, es un motivo para desconfiar de los volúmenes publicados por plataformas sin supervisión.",
    ]),
    s("DORA y la resiliencia operativa", [
      "El Reglamento DORA, aplicable desde enero de 2025, exige a las entidades financieras, incluidos los CASP, gestionar el riesgo tecnológico: inventario de sistemas, pruebas de resiliencia, notificación de incidentes graves y control de los proveedores tecnológicos críticos.",
      "Para un proveedor de criptoactivos, implica tratar los custodios, los nodos y las infraestructuras blockchain que usa como proveedores tecnológicos sujetos a esas obligaciones.",
    ]),
    s("Protección de datos", [
      "El RGPD se aplica a los datos personales que tratan los proveedores, incluidos los del KYC. El Comité Europeo de Protección de Datos publicó en 2025 directrices sobre el tratamiento de datos personales en blockchain.",
      "La recomendación general es no guardar datos personales en la cadena y hacer una evaluación de impacto antes de usarla para cualquier tratamiento.",
    ]),
  ],
};
