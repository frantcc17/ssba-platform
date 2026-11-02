/** Subtemas desarrollados del itinerario Token Engineering: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackTokenEngineeringDeep: Record<string, Subtopic[]> = {
  "Diseño de mecanismos": [
    s("Qué es el diseño de mecanismos", [
      "El diseño de mecanismos es la «teoría de juegos al revés»: en lugar de predecir qué harán los jugadores con unas reglas dadas, se diseñan las reglas para que, actuando cada uno en su propio interés, el resultado sea el deseado.",
      "Leonid Hurwicz, Eric Maskin y Roger Myerson recibieron el Nobel de Economía en 2007 por fundar esta disciplina. En cripto es la base de cualquier protocolo: el consenso, las subastas de liquidaciones o la distribución de un token son mecanismos.",
    ]),
    s("Compatibilidad de incentivos", [
      "Un mecanismo es compatible con los incentivos cuando a cada participante le conviene comportarse como el diseñador espera, por ejemplo, decir la verdad sobre lo que valora un bien. Si mentir o hacer trampa compensa, alguien lo hará.",
      "En Bitcoin, minar honestamente es más rentable que atacar; en un protocolo de préstamo, liquidar posiciones en riesgo es rentable para el liquidador. Cuando un mecanismo falla, casi siempre es porque un incentivo no estaba bien alineado.",
    ]),
    s("Equilibrio de Nash y puntos focales", [
      "Un equilibrio de Nash es una situación en la que ningún participante gana cambiando su estrategia si los demás mantienen la suya. Un mecanismo bien diseñado tiene como equilibrio el comportamiento deseado.",
      "Cuando hay varios equilibrios, los participantes tienden a coordinarse en el más evidente, el punto focal de Thomas Schelling. En cripto, el consenso social sobre cuál es la cadena «legítima» tras una bifurcación es un ejemplo de punto focal.",
    ]),
    s("Subastas y revelación de información", [
      "Las subastas son mecanismos para asignar un bien a quien más lo valora. En una subasta de segundo precio (Vickrey), el ganador paga la segunda puja más alta, y a cada participante le conviene pujar exactamente lo que valora el bien.",
      "En blockchain se usan subastas para las liquidaciones, para el espacio de bloque (MEV-Boost) o para vender tokens. Su diseño decide quién captura el valor y si los participantes revelan o esconden información.",
    ]),
    s("Resistencia Sybil", [
      "Cualquier mecanismo que reparta algo por persona (un airdrop, un voto, una subvención) es vulnerable a que alguien cree muchas identidades. Las defensas van desde exigir un coste por participar hasta la prueba de humanidad, la reputación o el análisis de patrones en la cadena.",
      "Ninguna defensa es perfecta: endurecerlas excluye a usuarios legítimos. El diseño busca que el coste de crear identidades falsas supere el beneficio.",
    ]),
    s("Colusión y sobornos", [
      "Un mecanismo puede resistir a participantes individuales y fallar si varios se coordinan. En gobernanza, por ejemplo, los votos pueden comprarse, de forma abierta o a través de mercados de sobornos.",
      "Las Curve wars mostraron un mercado de votos a gran escala. El voto secreto, los periodos de bloqueo y los mecanismos que encarecen comprar influencia son respuestas parciales.",
    ]),
    s("Reputación e identidad", [
      "La reputación permite premiar el comportamiento continuado: quien ha contribuido durante años vale más que una cuenta nueva. Credenciales en la cadena, historiales de contribución o tokens no transferibles (soulbound) intentan capturarla.",
      "Su riesgo es la exclusión y la privacidad: una reputación pública revela mucho de una persona. Las pruebas de conocimiento cero permiten demostrar reputación sin revelarlo todo.",
    ]),
  ],

  Tokenomics: [
    s("Para qué sirve el token", [
      "La primera pregunta de cualquier economía de token es qué función cumple: pagar por el uso de la red, asegurarla con staking, gobernar el protocolo, dar derecho a ingresos o acceder a un servicio. Un token sin función clara depende solo de la especulación.",
      "Las funciones deben responder a necesidades del protocolo. Añadir funciones artificiales para justificar el token suele crear fricciones para los usuarios.",
    ]),
    s("Modelos de oferta", [
      "La oferta puede ser fija (21 millones de bitcoins), inflacionaria con un ritmo predefinido (las recompensas de staking de muchas redes) o elástica, ajustada según la demanda o la actividad (la quema de comisiones de Ethereum).",
      "Lo relevante no es la oferta máxima, sino la oferta circulante y su crecimiento: un token con oferta máxima baja puede diluirse mucho si la mayor parte está bloqueada y se libera en pocos años.",
    ]),
    s("Distribución: equipo, inversores y comunidad", [
      "La distribución inicial reparte los tokens entre el equipo, los inversores, la tesorería del protocolo y la comunidad (airdrops, incentivos, ventas públicas). Una distribución muy concentrada da poder a pocos y crea presión vendedora cuando se desbloquea.",
      "Los inversores analizan qué porcentaje tiene cada grupo, a qué precio lo obtuvo y cuándo podrá venderlo.",
    ]),
    s("Vesting y desbloqueos", [
      "El vesting retrasa el acceso a los tokens del equipo y de los inversores: un periodo inicial sin desbloqueo (cliff) y después una liberación gradual. Alinea los incentivos a largo plazo y evita ventas masivas tempranas.",
      "Los calendarios de desbloqueo son públicos y los paneles como Tokenomist los siguen. Los grandes desbloqueos suelen anticiparse en el precio.",
    ]),
    s("Fuentes y sumideros", [
      "Una economía de token tiene fuentes, que crean tokens o los ponen en circulación (emisión, desbloqueos, recompensas), y sumideros, que los retiran (quema, staking, bloqueo, pago de comisiones).",
      "Un diagrama de fuentes y sumideros es la herramienta básica para entender si la presión es inflacionaria o deflacionaria y cuánto depende de la actividad real.",
    ]),
    s("Captura de valor", [
      "Un token captura valor cuando la actividad del protocolo se traduce en algo para sus titulares: comisiones repartidas, recompras, quema financiada con ingresos o derechos de uso escasos. Un protocolo puede ser muy usado y su token no capturar nada.",
      "Joel Monegro planteó en 2016 la tesis de los «fat protocols»: en cripto, el valor se acumularía en la capa de protocolo más que en las aplicaciones. La experiencia posterior ha matizado mucho esa idea.",
    ]),
    s("Recompras frente a dividendos", [
      "Un protocolo con ingresos puede repartirlos directamente a los titulares que hacen staking o usarlos para recomprar tokens en el mercado y quemarlos o guardarlos en la tesorería.",
      "Ambos modelos tienen implicaciones regulatorias: repartir ingresos acerca el token a un valor. Por eso muchos protocolos han preferido mecanismos indirectos, aunque la tendencia desde 2025 es más directa.",
    ]),
    s("El modelo ve y las Curve wars", [
      "En el modelo vote-escrow de Curve, quien bloquea CRV hasta cuatro años recibe veCRV, que da poder de voto sobre la distribución de las emisiones y una parte de las comisiones. Cuanto más tiempo se bloquea, más poder se obtiene.",
      "Los protocolos que necesitaban liquidez empezaron a competir por ese voto, a acumular CRV y a pagar sobornos a los votantes: las Curve wars. El modelo alineó a los titulares a largo plazo y creó intermediarios como Convex.",
    ]),
  ],

  Simulación: [
    s("Por qué simular una economía", [
      "Una economía de token es un sistema complejo: muchos agentes con objetivos distintos, retroalimentaciones y efectos no lineales. Las intuiciones fallan, y los errores se descubren con dinero real en juego.",
      "La simulación permite probar el diseño antes del lanzamiento: ver cómo responde a distintos comportamientos, a caídas del mercado o a cambios de parámetros.",
    ]),
    s("Diagramas de flujo de stocks", [
      "El punto de partida es un diagrama de stocks (cantidades acumuladas, como tokens en circulación o en staking) y flujos (lo que entra y sale de cada stock por unidad de tiempo, como la emisión o las ventas).",
      "Dibujar el diagrama obliga a hacer explícitos los supuestos y suele revelar fallos de diseño antes de escribir una línea de código.",
    ]),
    s("Modelos basados en agentes", [
      "En un modelo basado en agentes, cada participante (usuarios, especuladores, proveedores de liquidez, el propio protocolo) tiene reglas de comportamiento. La simulación los hace interactuar paso a paso y observa el resultado agregado.",
      "Permite capturar comportamientos heterogéneos y efectos emergentes que un modelo de ecuaciones agregadas no ve.",
    ]),
    s("La estructura de un modelo en cadCAD", [
      "cadCAD, desarrollado por BlockScience, organiza un modelo en estado (las variables del sistema), bloques de actualización parcial (qué políticas se aplican en cada paso y cómo cambian el estado) y parámetros del sistema.",
      "radCAD es una reimplementación más rápida con la misma lógica. Ambos permiten ejecutar muchas simulaciones con distintos parámetros y analizar los resultados en Python.",
    ]),
    s("Monte Carlo y aleatoriedad", [
      "Como el comportamiento de los agentes y el mercado tienen componentes aleatorios, una sola simulación no basta. El método de Monte Carlo ejecuta cientos de simulaciones con distintas semillas aleatorias y estudia la distribución de los resultados.",
      "Interesa no solo el caso medio, sino las colas: con qué probabilidad el sistema entra en una espiral o la tesorería se agota.",
    ]),
    s("Barridos de parámetros y sensibilidad", [
      "Un barrido de parámetros ejecuta el modelo con distintos valores de uno o varios parámetros, como la tasa de emisión o el periodo de bloqueo. El análisis de sensibilidad identifica a cuáles es más sensible el resultado.",
      "Los parámetros críticos son los que hay que fijar con más cuidado y vigilar después del lanzamiento.",
    ]),
    s("Calibrar con datos reales", [
      "Un modelo con supuestos inventados da resultados inventados. Siempre que se pueda, los comportamientos se calibran con datos de protocolos comparables: ritmo de ventas tras los airdrops, sensibilidad de los depósitos al rendimiento o volatilidad del mercado.",
      "Después del lanzamiento, comparar las predicciones con la realidad permite mejorar el modelo.",
    ]),
    s("Validar y comunicar resultados", [
      "Un modelo debe validarse: comprobar que reproduce situaciones conocidas y que sus resultados cambian como se espera al variar los parámetros. Y debe comunicarse con honestidad: qué supuestos hace, qué no captura y qué incertidumbre tienen sus conclusiones.",
      "Un buen informe de simulación muestra pocos gráficos bien elegidos y conclusiones accionables, no una predicción de precio.",
    ]),
  ],

  Gobernanza: [
    s("Qué se gobierna", [
      "La gobernanza decide los parámetros del protocolo (comisiones, colaterales, emisiones), las actualizaciones de los contratos, el uso de la tesorería y, a veces, la incorporación de nuevos mercados o cadenas.",
      "Cuanto más se puede cambiar por votación, más poder tiene quien controla los votos y más superficie de ataque tiene el protocolo.",
    ]),
    s("Un token, un voto", [
      "La forma más común de gobernanza es el voto ponderado por tokens: cada token, un voto. Es sencilla y resistente a los ataques Sybil, pero es plutocrática: deciden quienes más tokens tienen, a menudo fondos y fundadores.",
      "La baja participación agrava el problema: en muchas DAOs vota menos del 10 % de la oferta, así que unos pocos titulares pueden decidir.",
    ]),
    s("Delegación", [
      "La delegación permite a los titulares ceder su poder de voto a delegados que siguen los temas y votan en su nombre, como en una democracia representativa. Aumenta la participación efectiva y la calidad de las decisiones.",
      "Su riesgo es la concentración en unos pocos delegados y la apatía de quienes delegan y se olvidan.",
    ]),
    s("Gobernanza on-chain frente a off-chain", [
      "En la gobernanza on-chain, el resultado de la votación se ejecuta automáticamente en el contrato. En la off-chain, se vota en plataformas como Snapshot sin coste de gas, y un equipo o una multifirma ejecuta lo aprobado.",
      "La primera es más vinculante y más vulnerable a ataques; la segunda, más flexible pero dependiente de quien ejecuta.",
    ]),
    s("Voto cuadrático y financiación cuadrática", [
      "En el voto cuadrático, emitir n votos cuesta n² créditos: cada voto adicional cuesta más, lo que da peso a la intensidad de la preferencia de muchas personas frente al capital de pocas. Buterin, Hitzig y Weyl lo aplicaron a la financiación de bienes públicos en 2019.",
      "Gitcoin Grants usa la financiación cuadrática para repartir subvenciones: cuenta más el número de donantes que la cantidad donada. Su punto débil es la resistencia Sybil.",
    ]),
    s("Gobernanza optimista y futarquía", [
      "En la gobernanza optimista, las propuestas de un grupo autorizado se aprueban automáticamente salvo que los titulares las veten en un plazo. Reduce la carga de votar todo, manteniendo el control último en la comunidad.",
      "La futarquía, propuesta por Robin Hanson, decide según mercados de predicción: se adopta la política que el mercado espera que aumente una métrica acordada. Se ha experimentado en algunos protocolos, con resultados todavía limitados.",
    ]),
    s("Ataques de gobernanza", [
      "Si los tokens de voto se pueden pedir prestados o comprar en grandes cantidades, un atacante puede reunir votos suficientes para aprobar una propuesta que vacíe la tesorería. Beanstalk perdió así unos 180 millones de dólares en 2022, con votos obtenidos mediante un préstamo flash.",
      "Las defensas son las instantáneas de votos anteriores a la propuesta, los quórums, los timelocks y los consejos de seguridad con poder de veto.",
    ]),
    s("Minimizar la gobernanza", [
      "Vitalik Buterin y otros defienden minimizar la gobernanza on-chain: cuantas menos cosas se puedan cambiar por votación, menos puntos de captura hay. Los protocolos más robustos suelen ser inmutables o tener muy pocos parámetros ajustables.",
      "La contrapartida es la rigidez: un protocolo sin gobernanza no puede adaptarse a cambios del mercado o corregir errores.",
    ]),
  ],

  "Casos de éxito y fracaso": [
    s("OlympusDAO y el (3,3)", [
      "OlympusDAO lanzó en 2021 OHM, un token respaldado en parte por una tesorería de activos que ofrecía rendimientos de staking de cuatro cifras financiados con nueva emisión. El meme (3,3) representaba un equilibrio en el que a todos les convenía hacer staking y no vender.",
      "Funcionó mientras entraba capital nuevo. Cuando dejó de entrar, el precio cayó más de un 95 % desde su máximo. La lección: un rendimiento financiado con emisión es una transferencia de los que llegan tarde a los que llegaron antes.",
    ]),
    s("Terra-LUNA", [
      "TerraUSD mantenía su paridad mediante canjes con LUNA, y el protocolo Anchor pagaba alrededor de un 20 % anual por depositarla, un rendimiento subsidiado. En mayo de 2022, retiradas masivas rompieron la paridad y desencadenaron una espiral: cada canje emitía más LUNA, cuyo precio se hundía.",
      "Desaparecieron decenas de miles de millones de dólares de valor de mercado. Es el ejemplo de referencia de reflexividad: el valor del colateral dependía de la confianza en el propio sistema.",
    ]),
    s("Las Curve wars", [
      "El modelo vote-escrow de Curve llevó a los protocolos a competir por el voto que dirige las emisiones de CRV. Convex, creado en 2021, acumuló gran parte del veCRV ofreciendo a los usuarios liquidez y rendimiento a cambio, y surgieron mercados de sobornos como Votium.",
      "El mecanismo tuvo éxito en alinear a los titulares a largo plazo y en atraer liquidez, pero mostró cómo un sistema de votación puede convertirse en un mercado de votos.",
    ]),
    s("La financiación retroactiva de Optimism", [
      "Optimism destina parte de su tesorería a financiar retroactivamente bienes públicos: premia a los proyectos por el impacto que ya han tenido, no por lo que prometen. Las rondas se celebran desde 2021 con un grupo de votantes elegidos.",
      "Las rondas han servido de laboratorio sobre cómo medir el impacto, cómo evitar los concursos de popularidad y cómo diseñar el electorado. Optimism publica sus lecciones tras cada ronda.",
    ]),
    s("Axie Infinity y la economía de un juego", [
      "Axie Infinity creció en 2021 con un modelo de «jugar para ganar»: los jugadores ganaban un token, SLP, que podían vender. La emisión de SLP crecía con los jugadores, mientras que los sumideros eran insuficientes.",
      "Cuando el crecimiento de nuevos jugadores se frenó, el precio de SLP se hundió y con él los ingresos de los jugadores. Es un caso de manual de desequilibrio entre fuentes y sumideros.",
    ]),
    s("Patrones comunes de fracaso", [
      "Los fracasos suelen compartir rasgos: rendimientos que no salen de ingresos reales, dependencia del crecimiento continuo de usuarios, reflexividad entre el precio del token y la salud del sistema, concentración de la oferta y gobernanza capturable.",
      "Los éxitos, en cambio, tienden a tener tokens con una función clara, emisión moderada, ingresos reales y mecanismos que se han probado bajo estrés.",
    ]),
  ],

  "Proyecto final": [
    s("Definir el protocolo", [
      "El proyecto parte de un protocolo real o ficticio con un problema claro: un mercado de préstamo, una red de infraestructura física, un juego o una DAO. Hay que describir sus usuarios, cómo genera valor y qué necesita para funcionar.",
      "Sin un protocolo bien definido, la economía del token no tiene a qué responder.",
    ]),
    s("Justificar cada parámetro", [
      "Cada decisión del diseño (oferta, emisión, distribución, vesting, función del token, gobernanza) debe justificarse con un objetivo del protocolo y, cuando sea posible, con datos de protocolos comparables.",
      "Un parámetro sin justificación es un supuesto oculto que el evaluador tendrá que poner en duda.",
    ]),
    s("Construir la simulación", [
      "La simulación debe incluir al menos tres tipos de agentes con comportamientos documentados, métricas de éxito claras y un escenario base calibrado con datos. Se implementa en cadCAD o radCAD y se publica en un repositorio reproducible.",
      "La calidad se mide por la claridad del modelo, no por su complejidad.",
    ]),
    s("Escenarios de estrés", [
      "El diseño se somete al menos a cuatro escenarios: una caída del 70 % del mercado, un desbloqueo de un 20 % de la oferta, la salida de los diez mayores titulares y el fin de los incentivos. Si el sistema sobrevive a todos, el argumento es sólido.",
      "Si no, la simulación indica qué cambiar: ese aprendizaje es el valor del proyecto.",
    ]),
    s("Presentar los resultados", [
      "El documento final presenta el diseño, la simulación, los resultados y las recomendaciones en un máximo de seis páginas, con pocos gráficos bien elegidos.",
      "Termina con las condiciones bajo las que recomendarías cambiar un parámetro después del lanzamiento y los indicadores que habría que vigilar.",
    ]),
  ],
};
