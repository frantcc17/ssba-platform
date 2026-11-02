/**
 * Plantilla didáctica de las etapas de los itinerarios del currículo base,
 * indexada por slug del itinerario y título exacto de la etapa.
 */
import type { Didactics } from "./didactics";

export const stageDidactics: Record<string, Record<string, Didactics>> = {
  developer: {
    Solidity: {
      question: "¿Por qué dos contratos que hacen lo mismo pueden costar al usuario el doble de gas?",
      practice: [
        "Crea con forge init un proyecto y escribe un contrato de bóveda con depósito, retirada y un propietario.",
        "Usa errores personalizados (error NotOwner()) en lugar de require con texto y compara el gas con forge test --gas-report.",
        "Ejecuta forge inspect <Contrato> storage-layout y anota en qué slot queda cada variable.",
      ],
      mistakes: [
        "«tx.origin sirve para comprobar el propietario.» Permite ataques de phishing y, desde EIP-7702, ni siquiera garantiza que el llamante sea una persona: usa msg.sender.",
        "«Un evento cambia el estado.» Los eventos solo quedan en los logs; ningún contrato puede leerlos.",
      ],
    },
    Foundry: {
      question: "¿Cómo encuentras el fallo que no se te ha ocurrido probar?",
      practice: [
        "Escribe un test de fuzzing para la función de retirada de tu bóveda (testFuzz_Withdraw(uint256 amount)).",
        "Escribe un invariante: la suma de saldos de los usuarios nunca supera el ETH del contrato.",
        "Haz un test de fork contra la red principal (forge test --fork-url) que interactúe con un contrato real, por ejemplo un pool de Uniswap.",
      ],
      mistakes: [
        "«Cobertura del 100 % significa sin errores.» Mide líneas ejecutadas, no propiedades comprobadas.",
        "«Los tests de fork son deterministas.» Fija siempre el bloque (--fork-block-number) o cambiarán con la red.",
      ],
    },
    DeFi: {
      question: "Tu contrato hace un swap en Uniswap. ¿Qué tres cosas pueden salir mal?",
      practice: [
        "En un test de fork, haz un swap a través del router de Uniswap fijando un mínimo de salida (amountOutMinimum).",
        "Lee un precio de un feed de Chainlink y comprueba su antigüedad (updatedAt) antes de usarlo.",
        "Simula un flash loan que mueva el precio del pool y comprueba que tu contrato no se deja engañar.",
      ],
      mistakes: [
        "«amountOutMinimum = 0 está bien para probar.» En producción equivale a aceptar cualquier precio, incluido el de un ataque sándwich.",
        "«El precio del pool es el precio de mercado.» Puede manipularse dentro de una transacción.",
      ],
    },
    Seguridad: {
      question: "Tienes 48 horas para revisar un contrato de 500 líneas. ¿Por dónde empiezas?",
      practice: [
        "Ejecuta Slither sobre tu proyecto y clasifica cada aviso como real o falso positivo.",
        "Resuelve los tres primeros niveles de Damn Vulnerable DeFi y anota la vulnerabilidad de cada uno.",
        "Escribe un informe de una página de un hallazgo con su severidad, impacto, prueba de concepto y corrección.",
      ],
      mistakes: [
        "«Las herramientas automáticas encuentran todo.» Encuentran patrones; los fallos de lógica de negocio exigen entender el protocolo.",
        "«Un hallazgo sin prueba de concepto es suficiente.» Sin PoC, el equipo puede descartarlo.",
      ],
    },
  },
  defi: {
    AMMs: {
      question: "¿Por qué los proveedores de liquidez pueden perder dinero aunque cobren comisiones?",
      practice: [
        "Calcula la pérdida impermanente de una posición ETH/USDC si el ETH sube un 50 % (fórmula: 2√r / (1 + r) − 1).",
        "Compara en info.uniswap.org la liquidez de un pool v2 y uno v3 del mismo par.",
        "Busca en Curve un pool de stablecoins y explica por qué su curva es más plana que la de Uniswap.",
      ],
      mistakes: [
        "«La pérdida impermanente desaparece si esperas.» Solo si el precio vuelve al de entrada.",
        "«La liquidez concentrada siempre rinde más.» Rinde más mientras el precio está en tu rango; fuera de él no cobras comisiones.",
      ],
    },
    Préstamos: {
      question: "¿Por qué el tipo de interés de Aave puede saltar del 5 % al 50 % en minutos?",
      practice: [
        "En la documentación de Aave, localiza los parámetros de la curva de tipos (utilización óptima y pendientes) de un activo.",
        "Calcula el tipo de préstamo a una utilización del 80 % y del 95 %.",
        "En un panel de liquidaciones (por ejemplo, en Dune) busca la última gran liquidación y su causa.",
      ],
      mistakes: [
        "«Prestar en DeFi no tiene riesgo si el colateral vale más.» Si la liquidación no se ejecuta a tiempo, el protocolo puede acumular deuda incobrable.",
        "«El tipo de depósito es fijo.» Depende de la utilización en cada momento.",
      ],
    },
    Stablecoins: {
      question: "¿Qué tendría que pasar para que una stablecoin respaldada por reservas perdiera su paridad?",
      practice: [
        "Revisa qué pasó con USDC en marzo de 2023, cuando parte de sus reservas estaban en Silicon Valley Bank.",
        "Abre la interfaz de Sky (antes MakerDAO) y localiza el ratio de colateralización mínimo de una bóveda de ETH.",
        "Compara en DefiLlama el respaldo de tres stablecoins de diseños distintos.",
      ],
      mistakes: [
        "«Una stablecoin con reservas no puede perder la paridad.» Puede, temporalmente, si el mercado duda de que las reservas estén disponibles.",
        "«Sobrecolateralizar elimina el riesgo.» Lo reduce, pero una caída brusca del colateral puede superar el margen.",
      ],
    },
    Riesgos: {
      question: "Antes de depositar 10.000 € en un protocolo, ¿qué diez preguntas te harías?",
      practice: [
        "Elige un protocolo y localiza sus auditorías, su programa de bug bounty y quién puede actualizar sus contratos.",
        "Revisa en L2BEAT o DefiLlama en qué cadena y con qué puente opera.",
        "Puntúa de 1 a 5 su riesgo de contrato, de oráculo, de liquidez y de gobernanza, con una fuente para cada nota.",
      ],
      mistakes: [
        "«Auditado significa seguro.» Muchos de los mayores hackeos fueron a protocolos auditados.",
        "«El riesgo de gobernanza es teórico.» Hay ataques reales que compraron votos para aprobar propuestas maliciosas.",
      ],
    },
  },
  "token-engineering": {
    "Diseño de mecanismos": {
      question: "¿Cómo diseñas unas reglas para que a cada participante le convenga hacer lo que tú quieres?",
      practice: [
        "Describe un airdrop que premie a usuarios reales y escribe tres formas en que un atacante Sybil intentaría aprovecharlo.",
        "Propón una defensa para cada una (prueba de humanidad, actividad mínima, coste de participación).",
        "Explica con un ejemplo qué es un equilibrio de Nash en ese diseño.",
      ],
      mistakes: [
        "«La gente usará el sistema como está pensado.» Hay que diseñar para el participante que optimiza su beneficio, no para el ideal.",
        "«Más incentivos, más uso.» Los incentivos atraen a quien solo busca el incentivo y se va cuando se acaba.",
      ],
    },
    Tokenomics: {
      question: "Si el 40 % de los tokens se desbloquea en seis meses, ¿qué le pasará al precio?",
      practice: [
        "Consulta en tokenomist.ai (o un panel similar) el calendario de desbloqueos de un token conocido.",
        "Calcula qué porcentaje de la oferta circulante entrará en el mercado en los próximos 12 meses.",
        "Identifica las fuentes (emisión) y los sumideros (quema, staking, comisiones) de su economía.",
      ],
      mistakes: [
        "«Oferta máxima baja significa escaso.» Importa la oferta circulante y su ritmo de crecimiento.",
        "«Quemar tokens crea valor por sí solo.» Solo si la quema procede de ingresos reales del protocolo.",
      ],
    },
    Simulación: {
      question: "¿Cómo pruebas una economía de token antes de que haya dinero real en juego?",
      practice: [
        "Instala cadCAD o radCAD y ejecuta su ejemplo básico.",
        "Modela una economía con tres agentes (usuarios, especuladores, protocolo) y una regla de emisión.",
        "Haz un barrido de dos parámetros y representa cómo cambia el resultado.",
      ],
      mistakes: [
        "«El modelo predice el precio.» Un modelo explora escenarios y sensibilidades; no es una predicción.",
        "«Con un escenario basta.» El valor está en ver cuándo y por qué falla el diseño.",
      ],
    },
    Gobernanza: {
      question: "Si un fondo tiene el 20 % de los votos de una DAO, ¿quién decide realmente?",
      practice: [
        "En tally.xyz o snapshot.org, revisa las últimas propuestas de una DAO grande y su participación.",
        "Calcula cuántas carteras sumaron más de la mitad de los votos en una propuesta.",
        "Compara el resultado con el que habría dado un voto cuadrático.",
      ],
      mistakes: [
        "«Un token, un voto es democrático.» Es plutocrático: decide quien más tokens tiene.",
        "«La gobernanza on-chain elimina la confianza.» La traslada a quien concentra los votos y a quien redacta las propuestas.",
      ],
    },
  },
  business: {
    Blockchain: {
      question: "Tu director te pide «meter blockchain» en un proyecto. ¿Cómo sabes si tiene sentido?",
      practice: [
        "Aplica el diagrama de decisión de Wüst y Gervais (2018) a tres procesos de una empresa que conozcas.",
        "Para cada uno, anota si hay varias partes que escriben, si confían entre sí y si existe un tercero de confianza.",
        "Concluye en qué caso aporta valor y en cuál bastaría una base de datos.",
      ],
      mistakes: [
        "«Blockchain hace los datos verdaderos.» Registra lo que se le introduce, sea verdadero o falso.",
        "«Toda blockchain es pública.» Hay redes permisionadas para consorcios.",
      ],
    },
    "Modelos de negocio": {
      question: "¿Cómo gana dinero un protocolo si su código es abierto y cualquiera puede copiarlo?",
      practice: [
        "En tokenterminal.com, compara los ingresos de dos protocolos de la misma categoría.",
        "Identifica quién paga (usuarios, otros protocolos) y quién cobra (titulares del token, tesorería, proveedores de liquidez).",
        "Explica por qué uno de ellos captura más valor que el otro.",
      ],
      mistakes: [
        "«El token es el modelo de negocio.» El token puede capturar valor o no; el negocio son las comisiones que alguien paga.",
        "«Lo que es código abierto no se puede defender.» La liquidez, la marca y los efectos de red son difíciles de copiar.",
      ],
    },
    Tokenización: {
      question: "¿Qué producto financiero nuevo podría lanzar un banco gracias a la tokenización?",
      practice: [
        "Elige un activo (un fondo, una factura, un inmueble) y describe cómo sería su versión tokenizada.",
        "Enumera qué intermediarios sobrarían y cuáles seguirían siendo necesarios.",
        "Estima en qué se ahorraría tiempo o dinero frente al proceso actual.",
      ],
      mistakes: [
        "«Tokenizar abre el activo a todo el mundo.» La regulación de valores sigue limitando quién puede invertir.",
        "«El ahorro es la tecnología.» El ahorro viene de rediseñar el proceso, no de usar una blockchain.",
      ],
    },
    Estrategia: {
      question: "¿Red pública, permisionada o ninguna? ¿Cómo se toma esa decisión en un comité?",
      practice: [
        "Elige un caso de uso y compara red pública y permisionada en coste, privacidad, interoperabilidad y regulación.",
        "Identifica qué licencia o autorización necesitaría el proyecto en España.",
        "Resume la recomendación en un párrafo para un comité de dirección.",
      ],
      mistakes: [
        "«Ir primero es siempre una ventaja.» En sectores regulados, ir demasiado pronto puede obligar a rehacer todo.",
        "«La regulación es un obstáculo.» Bien gestionada, es una barrera de entrada para la competencia.",
      ],
    },
  },
  legal: {
    MiCA: {
      question: "¿Qué título de MiCA se aplica a cada actor de una cadena de valor cripto?",
      practice: [
        "Descarga el Reglamento (UE) 2023/1114 en EUR-Lex y localiza los títulos II a VI.",
        "Asigna a cada título un actor: emisor de un token de utilidad, emisor de un EMT, exchange, custodio.",
        "Busca en la web de la ESMA una de las normas técnicas de nivel 2 y resume qué desarrolla.",
      ],
      mistakes: [
        "«MiCA regula los NFT.» Los excluye salvo que, por sus características, sean en realidad fungibles.",
        "«MiCA sustituye a MiFID II.» Si un token es un instrumento financiero, se aplica MiFID II, no MiCA.",
      ],
    },
    AML: {
      question: "Un cliente quiere retirar 50.000 € en cripto a una wallet sin identificar. ¿Qué debe hacer el exchange?",
      practice: [
        "Lee en EUR-Lex el Reglamento (UE) 2023/1113 (transferencias de fondos y criptoactivos) y localiza las obligaciones para transferencias a wallets no alojadas.",
        "Busca qué es la AMLA y desde cuándo supervisa directamente a entidades.",
        "Diseña un flujo de verificación para una retirada a una wallet propia del cliente.",
      ],
      mistakes: [
        "«La Travel Rule tiene un umbral mínimo en la UE.» En la UE se aplica desde el primer euro entre proveedores.",
        "«Las wallets no alojadas están prohibidas.» Están permitidas, con medidas reforzadas a partir de 1.000 €.",
      ],
    },
    "Clasificación de tokens": {
      question: "¿Cómo demuestras ante la CNMV que tu token no es un valor?",
      practice: [
        "Lee las directrices de la ESMA sobre la calificación de criptoactivos como instrumentos financieros.",
        "Aplica el test a un token de gobernanza real, paso a paso.",
        "Redacta la conclusión como lo haría un despacho, en media página.",
      ],
      mistakes: [
        "«Si el white paper dice que es un token de utilidad, lo es.» Cuenta la sustancia económica, no la etiqueta.",
        "«La clasificación es definitiva.» Puede cambiar si cambian los derechos o el uso del token.",
      ],
    },
    "Cumplimiento normativo": {
      question: "¿Cuánto tarda y qué cuesta obtener una licencia CASP en España?",
      practice: [
        "Revisa en la web de la CNMV la información para solicitar la autorización como proveedor de servicios de criptoactivos.",
        "Elabora la lista de documentos que exige la solicitud.",
        "Ordena esos documentos en un plan de 6 meses con responsables.",
      ],
      mistakes: [
        "«La licencia se obtiene una vez y ya.» Hay obligaciones continuas de información, capital y gobierno corporativo.",
        "«Cualquier país de la UE da el mismo servicio.» Los plazos y criterios de los supervisores difieren, aunque el pasaporte sea común.",
      ],
    },
  },
};
