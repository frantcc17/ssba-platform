/** Subtemas desarrollados del itinerario Legal: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackLegalDeep: Record<string, Subtopic[]> = {
  MiCA: [
    s("Título II: otros criptoactivos", [
      "El título II regula la oferta al público y la admisión a negociación de los criptoactivos que no son tokens referenciados ni de dinero electrónico. El oferente debe redactar un white paper con el contenido de los anexos del reglamento, notificarlo a su autoridad competente y publicarlo.",
      "No necesita autorización previa, pero responde del contenido del white paper frente a los adquirentes. Los criptoactivos ofrecidos gratuitamente o a muy pocas personas pueden quedar exentos.",
    ]),
    s("Título III: tokens referenciados a activos", [
      "El emisor de un ART necesita autorización, salvo que sea una entidad de crédito, y debe publicar un white paper aprobado, mantener una reserva de activos segregada y líquida, garantizar el derecho de reembolso y cumplir requisitos de gobierno y de capital.",
      "Los ART significativos, por su número de titulares, su valor o su uso en pagos, pasan a supervisión de la EBA, con requisitos reforzados. Su uso como medio de pago en una moneda distinta del euro tiene límites.",
    ]),
    s("Título IV: tokens de dinero electrónico", [
      "Solo pueden emitir EMT las entidades de crédito y las entidades de dinero electrónico autorizadas. El token debe emitirse a la par, canjearse a la par en cualquier momento y sin comisión salvo excepciones, y no puede devengar intereses para el titular.",
      "Una parte de los fondos recibidos debe depositarse en entidades de crédito y el resto invertirse en activos seguros. Los EMT significativos están también sometidos a la supervisión de la EBA.",
    ]),
    s("Título V: los proveedores de servicios (CASP)", [
      "El título V regula la autorización de los CASP: requisitos de capital mínimo, gobierno corporativo, idoneidad de los directivos, protección de los activos de los clientes, tratamiento de reclamaciones, conflictos de interés y externalización.",
      "Fija además obligaciones específicas por servicio: custodia, plataformas de negociación, canje, ejecución de órdenes, colocación, asesoramiento, gestión de carteras y transferencias.",
    ]),
    s("Idoneidad de los directivos y de los accionistas", [
      "Los miembros del órgano de administración deben tener la honorabilidad, los conocimientos y la experiencia adecuados y dedicar tiempo suficiente. Los accionistas con participaciones significativas deben ser idóneos.",
      "La autoridad evalúa estos requisitos al autorizar y cada vez que cambian. Un cambio de control sin comunicar es una infracción grave.",
    ]),
    s("Externalización", [
      "Un CASP puede externalizar funciones operativas, como la custodia técnica o el análisis de la cadena, pero sigue siendo plenamente responsable ante sus clientes y su supervisor. Debe tener un contrato escrito, controlar al proveedor y poder recuperar la función.",
      "DORA añade obligaciones específicas para los proveedores tecnológicos, incluidos un registro de contratos y planes de salida.",
    ]),
    s("La supervisión: autoridades nacionales, ESMA y EBA", [
      "Las autoridades nacionales, en España la CNMV y el Banco de España, autorizan y supervisan a los CASP y a la mayoría de los emisores. La ESMA y la EBA elaboran las normas técnicas, las directrices y las preguntas y respuestas, y supervisan directamente a los emisores de ART y EMT significativos.",
      "La ESMA también revisa la convergencia de las autoridades nacionales para evitar que una sea más permisiva que las demás.",
    ]),
    s("Encaje con MiFID II, el régimen piloto y DORA", [
      "MiCA convive con otras normas. Si un token es un instrumento financiero, se aplica MiFID II; si una infraestructura negocia valores en DLT, el régimen piloto; y todas las entidades financieras, incluidos los CASP, están sujetas a DORA en materia de resiliencia operativa.",
      "Un buen análisis jurídico empieza por decidir qué normas se aplican y en qué orden.",
    ]),
  ],

  AML: [
    s("El paquete antiblanqueo de la UE", [
      "En 2024, la UE aprobó un nuevo paquete: el Reglamento (UE) 2024/1624 (AMLR), directamente aplicable desde julio de 2027 en su mayor parte; la sexta directiva antiblanqueo; y el reglamento que crea la AMLA.",
      "Sustituye un sistema basado en directivas, con diferencias entre países, por normas comunes aplicables en toda la Unión, incluidos los proveedores de criptoactivos.",
    ]),
    s("La AMLA", [
      "La Autoridad europea de lucha contra el blanqueo de capitales (AMLA), con sede en Fráncfort, coordina a los supervisores nacionales y, a partir de 2028, supervisará directamente a un número limitado de entidades financieras de alto riesgo y presencia en varios Estados, que pueden incluir proveedores de criptoactivos.",
      "Su creación responde a los fallos de supervisión de casos bancarios de blanqueo en varios países europeos.",
    ]),
    s("Cuentas anónimas y criptoactivos de privacidad", [
      "El AMLR prohíbe a las entidades obligadas, incluidos los CASP, gestionar cuentas anónimas y cuentas de criptoactivos que permitan el anonimato o que mejoran el anonimato, a partir de julio de 2027.",
      "No prohíbe a los particulares usar criptoactivos de privacidad ni la autocustodia, pero limita su acceso a través de proveedores regulados.",
    ]),
    s("El enfoque basado en riesgo", [
      "La normativa no exige las mismas medidas para todos los clientes, sino medidas proporcionales al riesgo: diligencia simplificada para clientes de bajo riesgo, normal para la mayoría y reforzada para los de alto riesgo, como las personas con responsabilidad pública o las operaciones con países de riesgo.",
      "Cada proveedor debe documentar su evaluación de riesgos y justificar las medidas que aplica.",
    ]),
    s("La Travel Rule en la UE", [
      "El Reglamento (UE) 2023/1113 exige, desde el 30 de diciembre de 2024, que las transferencias de criptoactivos entre proveedores vayan acompañadas de los datos del ordenante y del beneficiario, sin umbral mínimo. Si faltan datos, el proveedor receptor debe decidir si rechaza o suspende la transferencia.",
      "Para las transferencias con wallets no alojadas, el proveedor recoge los datos de la contraparte y, a partir de 1.000 euros, verifica que la wallet pertenece a su cliente.",
    ]),
    s("Comunicación de operaciones sospechosas", [
      "Cuando un proveedor sospecha que una operación puede estar relacionada con el blanqueo o la financiación del terrorismo, debe comunicarlo a la unidad de inteligencia financiera, en España el SEPBLAC, sin avisar al cliente.",
      "El análisis de la cadena es una herramienta clave para detectar estas operaciones: fondos procedentes de mercados ilícitos, de hackeos o de direcciones sancionadas.",
    ]),
    s("Sanciones internacionales", [
      "Los proveedores deben comprobar que sus clientes y las direcciones con las que operan no están en las listas de sanciones de la UE, la ONU o, por su alcance extraterritorial, de la OFAC estadounidense, que incluye direcciones de criptoactivos.",
      "Las sanciones a Rusia desde 2022 incluyen restricciones específicas a los servicios de criptoactivos para residentes rusos.",
    ]),
  ],

  "Clasificación de tokens": [
    s("Las directrices de la ESMA", [
      "En diciembre de 2024, la ESMA publicó directrices sobre la calificación de los criptoactivos como instrumentos financieros. Establecen que la clasificación depende de la sustancia económica y de los derechos del token, no de su nombre ni de la tecnología.",
      "Son la referencia obligada para cualquier análisis en la UE, junto con las preguntas y respuestas que la ESMA va actualizando.",
    ]),
    s("Una metodología de clasificación", [
      "Un método práctico sigue un orden: primero, ¿es un instrumento financiero según MiFID II (da derechos similares a acciones, bonos o derivados)? Si no, ¿es un EMT (referenciado a una sola divisa oficial)? Si no, ¿es un ART (referenciado a otro valor o combinación)? Si no, ¿es un NFT único excluido? Si no, es un «otro criptoactivo».",
      "Cada paso se documenta con los hechos y las normas que lo justifican, y se identifican los puntos dudosos.",
    ]),
    s("Instrumentos financieros tokenizados", [
      "Una acción o un bono emitidos como token siguen siendo instrumentos financieros: les aplican MiFID II, el reglamento de folletos, el de abuso de mercado y, si se negocian en DLT, el régimen piloto.",
      "La tokenización no cambia su naturaleza jurídica, y ofrecerlos como si fueran criptoactivos de MiCA sería un error grave.",
    ]),
    s("Derivados sobre criptoactivos", [
      "Los futuros, opciones y perpetuos sobre criptoactivos son instrumentos financieros derivados aunque el subyacente sea un criptoactivo. Su comercialización a minoristas tiene límites de apalancamiento y obligaciones de información.",
      "Por eso un CASP autorizado bajo MiCA no puede ofrecer derivados sin la autorización correspondiente de MiFID II.",
    ]),
    s("Tokens de gobernanza y de ingresos", [
      "Los tokens que solo dan derecho de voto sobre un protocolo suelen clasificarse como «otros criptoactivos». Si además dan derecho a una parte de los ingresos o a recompras con los beneficios, el análisis se acerca a un instrumento financiero.",
      "Es uno de los casos frontera más frecuentes y en el que más conviene argumentar con cuidado.",
    ]),
    s("DeFi plenamente descentralizado", [
      "MiCA no se aplica a los servicios prestados de forma plenamente descentralizada, sin intermediario. Pero el reglamento no define qué es «plenamente descentralizado», y las autoridades interpretan el concepto de forma restrictiva.",
      "Si existe una entidad que controla la interfaz, los contratos o la tesorería, es probable que se la considere prestadora del servicio.",
    ]),
    s("Las consecuencias de clasificar mal", [
      "Clasificar un instrumento financiero como otro criptoactivo puede suponer ofrecer valores sin folleto y sin autorización, con sanciones administrativas, responsabilidad civil frente a los inversores y, en casos graves, consecuencias penales.",
      "Por eso los proveedores serios piden memos de clasificación antes de admitir un token y los actualizan cuando el proyecto cambia.",
    ]),
  ],

  "Cumplimiento normativo": [
    s("La estructura de la función de cumplimiento", [
      "Un CASP necesita una función de cumplimiento independiente, con un responsable que informe al consejo, y una función antiblanqueo con un representante ante el SEPBLAC. Según su tamaño, también gestión de riesgos y auditoría interna.",
      "Las tres líneas de defensa (negocio, cumplimiento y riesgos, auditoría interna) son el modelo habitual del sector financiero.",
    ]),
    s("La solicitud de licencia ante la CNMV", [
      "La solicitud de autorización como CASP incluye el programa de actividades, la estructura de gobierno, la idoneidad de directivos y accionistas, los requisitos de capital, las políticas de custodia, de conflictos de interés y de reclamaciones, el plan de continuidad, la descripción de los sistemas y las medidas antiblanqueo.",
      "MiCA fija plazos para que la autoridad evalúe la solicitud una vez completa. En la práctica, preparar la documentación lleva varios meses.",
    ]),
    s("La relación con el supervisor", [
      "Una buena relación con el supervisor se basa en la transparencia: comunicar a tiempo los cambios relevantes, los incidentes y las dudas interpretativas, y responder con rigor a los requerimientos.",
      "Las consultas previas sobre aspectos dudosos evitan problemas posteriores y son habituales en un sector con un marco tan reciente.",
    ]),
    s("El sandbox financiero", [
      "España creó en 2020 un espacio controlado de pruebas (sandbox) en el que proyectos innovadores pueden probar sus servicios con clientes reales bajo supervisión y con un protocolo acordado.",
      "Varios proyectos de tokenización y de criptoactivos lo han usado. No sustituye a la licencia, pero permite validar un modelo antes de solicitarla.",
    ]),
    s("Obligaciones continuas", [
      "Tras la autorización, el CASP debe mantener los requisitos de capital, informar periódicamente al supervisor, actualizar sus políticas, formar a su personal, vigilar las operaciones de sus clientes y notificar los incidentes graves de seguridad según DORA.",
      "El incumplimiento puede acarrear multas, la retirada de la autorización y la publicación de la sanción.",
    ]),
    s("Tecnología regulatoria", [
      "El cumplimiento en cripto se apoya en tecnología: verificación de identidad automatizada, análisis de la cadena, soluciones de Travel Rule interoperables entre proveedores, monitorización de operaciones y herramientas de reporte al supervisor.",
      "Elegir y supervisar a estos proveedores es parte de la función de cumplimiento.",
    ]),
  ],

  "Fiscalidad y protección de datos": [
    s("DAC8: qué deben comunicar los proveedores", [
      "La Directiva (UE) 2023/2226 obliga desde el 1 de enero de 2026 a los proveedores de servicios de criptoactivos a identificar a sus clientes, determinar su residencia fiscal y comunicar anualmente sus operaciones: intercambios, transferencias y pagos.",
      "La administración que recibe los datos los intercambia con la del país de residencia del cliente. Los primeros intercambios están previstos para 2027.",
    ]),
    s("Los modelos españoles", [
      "En España, los proveedores residentes ya presentan los modelos informativos 172 (saldos) y 173 (operaciones), y los contribuyentes el 721 para los criptoactivos en el extranjero por encima de 50.000 euros. La trasposición de DAC8 prevé un nuevo modelo 175.",
      "Para un asesor, el reto es conciliar lo que declara el cliente con lo que la administración recibe de los proveedores.",
    ]),
    s("El marco CARF de la OCDE", [
      "El Crypto-Asset Reporting Framework extiende el intercambio de información fuera de la UE: unos cincuenta países harán su primer intercambio en 2027 y Estados Unidos se ha comprometido para 2029.",
      "Para un proveedor global, DAC8 y CARF exigen un sistema común de identificación de clientes y de residencia fiscal.",
    ]),
    s("El conflicto entre el RGPD y la inmutabilidad", [
      "El RGPD reconoce el derecho de supresión y el de rectificación y exige un responsable identificable del tratamiento. Una blockchain pública no permite borrar ni corregir y no tiene un responsable único.",
      "El Comité Europeo de Protección de Datos publicó en 2025 directrices que recomiendan no guardar datos personales en la cadena, ni siquiera cifrados o como hash cuando sea evitable, y hacer una evaluación de impacto antes de usarla.",
    ]),
    s("Responsable y encargado del tratamiento", [
      "En una red permisionada, el consorcio o sus miembros suelen ser responsables del tratamiento. En una red pública, lo será quien decide registrar datos personales en ella para sus fines, como una empresa que anota identificadores de clientes.",
      "Los nodos que solo validan transacciones no suelen considerarse responsables, aunque la cuestión no está del todo cerrada.",
    ]),
    s("Soluciones técnicas: separar datos y pruebas", [
      "La solución habitual es guardar los datos personales fuera de la cadena, en un sistema que permita borrarlos, y registrar en la cadena solo una prueba (por ejemplo, un compromiso con sal) que deja de ser útil cuando se borra el dato original.",
      "Las credenciales verificables y las pruebas de conocimiento cero permiten además demostrar hechos sobre una persona sin publicar sus datos.",
    ]),
    s("Sanciones y responsabilidad", [
      "El incumplimiento de las obligaciones de DAC8 conlleva las sanciones que fije cada Estado; el del RGPD, multas de hasta el 4 % de la facturación mundial o 20 millones de euros. Ambos riesgos deben figurar en el mapa de cumplimiento de cualquier CASP.",
      "La coordinación entre el delegado de protección de datos y el equipo técnico desde el diseño es la mejor prevención.",
    ]),
  ],

  "Proyecto final": [
    s("Estructura del memo", [
      "Un memo jurídico profesional tiene encabezado, resumen de conclusiones, hechos, cuestiones jurídicas, análisis, conclusiones y salvedades. Las conclusiones van al principio: el cliente quiere la respuesta antes que el razonamiento.",
      "Cada afirmación jurídica se apoya en una cita exacta: artículo, norma y versión vigente.",
    ]),
    s("Los hechos relevantes", [
      "La clasificación depende de los hechos: qué derechos da el token, quién lo emite, cómo se distribuye, cómo se comercializa, qué expectativas genera y qué control mantiene el equipo. Un memo que no los fija con precisión no puede concluir nada fiable.",
      "Conviene pedir al cliente la documentación (white paper, contratos, materiales de marketing) y no basarse solo en su descripción.",
    ]),
    s("El análisis y las alternativas", [
      "El análisis aplica la metodología de clasificación paso a paso y explica por qué el token no encaja en las categorías descartadas. Es tan importante justificar lo que no es como lo que es.",
      "Las directrices de la ESMA y los criterios publicados por la CNMV son las fuentes de referencia.",
    ]),
    s("La hoja de ruta de la licencia", [
      "La hoja de ruta enumera los documentos de la solicitud, los responsables de cada uno, el calendario (de seis a nueve meses es realista) y las obligaciones posteriores a la autorización: capital, informes, auditorías y actualizaciones.",
      "Debe incluir los riesgos del calendario, como la contratación de perfiles clave o la selección de proveedores.",
    ]),
    s("Las salvedades", [
      "Un memo honesto indica qué supuestos ha dado por buenos, qué cuestiones no están resueltas por la normativa o los supervisores y qué podría cambiar la conclusión.",
      "Protege al cliente y al autor, y es una práctica habitual en los despachos.",
    ]),
  ],
};
