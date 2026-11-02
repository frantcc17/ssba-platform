/** Subtemas desarrollados del itinerario Seguridad: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackSecurityDeep: Record<string, Subtopic[]> = {
  "Modelo de amenazas y metodología": [
    s("Fijar el alcance", [
      "Una auditoría empieza acordando qué se revisa: qué contratos, en qué versión exacta (un commit concreto), qué dependencias y qué queda fuera. Todo lo que no está en el alcance no se garantiza, aunque el auditor lo vea.",
      "Revisar un objetivo móvil es una de las causas más frecuentes de fallos que se escapan: el código auditado y el desplegado deben coincidir.",
    ]),
    s("Entender el protocolo", [
      "Antes de buscar fallos hay que entender qué debe hacer el protocolo: su documentación, su especificación, los flujos principales y las propiedades que el equipo considera críticas. Las conversaciones con los desarrolladores suelen revelar los supuestos implícitos.",
      "Muchos hallazgos graves no son patrones conocidos, sino situaciones en las que el código hace algo distinto de lo que el protocolo necesita.",
    ]),
    s("El modelo de amenazas", [
      "El modelo de amenazas enumera los activos (fondos, permisos, datos), los actores (usuarios, administradores, liquidadores, atacantes externos, protocolos integrados), sus capacidades y lo que cada uno no debería poder hacer.",
      "De ahí salen las hipótesis de ataque: «¿puede un usuario retirar más de lo que depositó?», «¿puede el administrador robar fondos?», «¿qué pasa si el oráculo se retrasa?».",
    ]),
    s("Revisión en varias pasadas", [
      "Los auditores suelen hacer varias pasadas: una lectura rápida para entender la arquitectura y el flujo de fondos, una revisión detallada función por función, el uso de herramientas automáticas y la escritura de pruebas de concepto para cada hipótesis.",
      "Llevar un cuaderno de preguntas abiertas y cerrarlas una a una evita dejar dudas sin resolver.",
    ]),
    s("Pruebas de concepto", [
      "Cada hallazgo relevante se demuestra con una prueba de concepto, normalmente un test de Foundry que reproduce el ataque. Sin ella, el equipo puede dudar de que el fallo sea explotable y descartarlo.",
      "La prueba de concepto también sirve después para comprobar que la corrección funciona.",
    ]),
    s("Clasificar la severidad", [
      "La severidad combina el impacto (pérdida de fondos, bloqueo permanente, mal funcionamiento) y la probabilidad (quién puede explotarlo, con qué coste, en qué condiciones). Las categorías habituales son crítica, alta, media, baja e informativa.",
      "Cada plataforma de concursos publica sus criterios. Las severidades infladas restan credibilidad al auditor.",
    ]),
    s("El informe y la revisión de correcciones", [
      "El informe describe el alcance, la metodología y cada hallazgo con su severidad, descripción, impacto, prueba de concepto y recomendación. Después, el equipo corrige y el auditor revisa que las correcciones resuelven el problema sin introducir otros.",
      "El informe final indica qué se corrigió y qué se aceptó como riesgo conocido.",
    ]),
  ],

  "Familias de vulnerabilidades": [
    s("Control de acceso", [
      "Las funciones críticas sin protección, los inicializadores que cualquiera puede llamar o los roles mal asignados están detrás de algunas de las mayores pérdidas. El auditor hace la lista de funciones que cambian estado y pregunta, para cada una, quién debería poder llamarla.",
      "Los casos de Parity (2017) o de contratos con inicializadores abiertos tras un despliegue con proxy son ejemplos clásicos.",
    ]),
    s("Reentrancy", [
      "Un contrato que llama a otro antes de actualizar su estado permite que el otro reentre con el estado antiguo. Existen variantes en la misma función, entre funciones que comparten estado, entre contratos y de solo lectura.",
      "La defensa es checks-effects-interactions, los cerrojos nonReentrant y revisar con cuidado todos los puntos donde se cede el control: llamadas externas, transferencias de ETH y callbacks de tokens como los de ERC-721 o ERC-777.",
    ]),
    s("Validación de entradas", [
      "Las funciones que aceptan direcciones, cantidades, índices o datos arbitrarios sin validarlos permiten comportamientos inesperados: transferir a la dirección cero, operar con cantidades cero, pasar un contrato falso como si fuera un token legítimo.",
      "Una regla útil es desconfiar de todo lo que viene del llamante y de todo contrato externo que no esté en una lista controlada.",
    ]),
    s("Redondeo y precisión", [
      "Las divisiones enteras redondean hacia abajo. Si un atacante puede repetir muchas operaciones pequeñas, o manipular el denominador, puede extraer valor poco a poco o, como en el ataque de inflación de las bóvedas ERC-4626, quedarse los depósitos de otros.",
      "La regla es redondear siempre a favor del protocolo y comprobar los casos con valores muy pequeños y muy grandes.",
    ]),
    s("Manipulación de oráculos y precios", [
      "Un protocolo que lee el precio instantáneo de un pool, o que calcula valores a partir de su propio saldo, puede ser engañado con un préstamo flash o una donación en la misma transacción.",
      "Las defensas son oráculos resistentes a la manipulación, contabilidad interna en lugar de saldos y límites a la variación de los precios.",
    ]),
    s("Proxies e inicialización", [
      "Los contratos actualizables añaden riesgos propios: colisiones de almacenamiento entre versiones, implementaciones sin inicializar que un atacante puede tomar, funciones de actualización desprotegidas o versiones UUPS desplegadas sin la función de actualización.",
      "Las herramientas de OpenZeppelin para actualizaciones comprueban muchos de estos problemas, pero no todos.",
    ]),
    s("Firmas y repetición", [
      "Una firma fuera de la cadena que no incluye un nonce, un plazo, la dirección del contrato y el identificador de la cadena puede reutilizarse. También hay que rechazar las firmas maleables y comprobar que ecrecover no devuelve la dirección cero.",
      "EIP-712 y la librería ECDSA de OpenZeppelin resuelven la mayoría de estos problemas si se usan correctamente.",
    ]),
    s("Denegación de servicio", [
      "Un atacante puede bloquear un contrato si este recorre listas que crecen sin límite, si depende de que un tercero acepte un pago o si una condición puede forzarse a fallar siempre.",
      "Los patrones pull de pagos y los límites a las estructuras recorridas en una transacción evitan la mayoría de estos casos.",
    ]),
    s("Lógica de negocio", [
      "Los fallos más difíciles de detectar no encajan en ningún patrón: el código hace exactamente lo que dice, pero lo que dice no es lo que el protocolo necesita. Una fórmula de recompensas que se puede reclamar dos veces, un estado intermedio que permite saltarse una comprobación.",
      "Solo se encuentran entendiendo a fondo el protocolo y escribiendo invariantes que expresen sus propiedades.",
    ]),
  ],

  Herramientas: [
    s("Análisis estático", [
      "Las herramientas de análisis estático examinan el código sin ejecutarlo. Slither, de Trail of Bits, es la de referencia: detecta decenas de patrones en segundos y genera gráficos de herencia, de llamadas y de dependencias de variables que ayudan a entender un proyecto grande.",
      "Aderyn, de Cyfrin, y otras herramientas complementan su cobertura. Ninguna entiende la intención del protocolo, y todas producen falsos positivos que hay que revisar.",
    ]),
    s("Fuzzing sin estado", [
      "El fuzzing sin estado llama a una función con muchas entradas aleatorias y comprueba una propiedad tras cada llamada. Es útil para funciones matemáticas y de validación: conversiones, cálculos de participaciones o comprobaciones de límites.",
      "Foundry lo incluye de serie: cualquier test con parámetros se convierte en un test de fuzzing.",
    ]),
    s("Fuzzing con estado e invariantes", [
      "El fuzzing con estado ejecuta secuencias de llamadas a distintas funciones, como lo harían usuarios y atacantes, y comprueba invariantes tras cada paso. Es la técnica con mejor relación entre esfuerzo y hallazgos para un auditor.",
      "Foundry, Echidna y Medusa permiten escribir estos tests. Los handlers acotan las llamadas a las que tienen sentido, y las variables fantasma llevan la contabilidad necesaria para comprobar las propiedades.",
    ]),
    s("Ejecución simbólica", [
      "En lugar de valores concretos, la ejecución simbólica trata las entradas como variables y explora todos los caminos del código, resolviendo con un solver qué entradas llevan a cada uno.",
      "Halmos aplica esta técnica a los tests de Foundry, y Mythril a los contratos de la EVM. Encuentra casos que el fuzzing aleatorio tardaría mucho en dar, aunque se atasca con código muy complejo.",
    ]),
    s("Verificación formal", [
      "La verificación formal demuestra matemáticamente que una propiedad se cumple para todas las entradas y estados posibles. Certora, el SMTChecker de Solidity o los verificadores basados en K se usan en los componentes más críticos de los grandes protocolos.",
      "Su coste está en escribir la especificación correcta: una propiedad mal especificada da una demostración inútil.",
    ]),
    s("Herramientas de revisión manual", [
      "Para la revisión manual, los auditores usan extensiones del editor que resaltan las llamadas externas y los cambios de estado, herramientas de visualización de la herencia y del flujo de llamadas, y cuadernos de notas por función.",
      "Las herramientas de diferencias entre versiones son esenciales al revisar las correcciones.",
    ]),
    s("Integración en el desarrollo", [
      "Los equipos maduros ejecutan análisis estático y fuzzing en cada cambio del repositorio, mantienen una batería de invariantes que crece con el protocolo y exigen revisión de seguridad antes de cada despliegue.",
      "La seguridad no es un evento al final del desarrollo, sino un proceso continuo.",
    ]),
  ],

  "Vulnerabilidades DeFi": [
    s("Préstamos flash como financiación del ataque", [
      "Un préstamo flash permite disponer, durante una sola transacción, de cantidades enormes sin colateral. No es una vulnerabilidad: es la financiación que permite explotar fallos que antes exigían mucho capital.",
      "Cualquier lógica que dependa de saldos o precios en un instante debe ser robusta frente a un actor con capital ilimitado durante una transacción.",
    ]),
    s("Manipulación de precios en una transacción", [
      "El patrón clásico es: pedir un préstamo flash, mover el precio de un pool poco líquido, usar ese precio falso en otro protocolo para pedir prestado de más o liquidar a otros, restaurar el pool y devolver el préstamo.",
      "Mango Markets (2022) y numerosos protocolos de préstamo pequeños han sufrido variantes de este ataque.",
    ]),
    s("Ataques de donación y de inflación", [
      "Transferir tokens directamente a un contrato, sin pasar por sus funciones, puede alterar sus cálculos si usa su propio saldo para fijar precios o participaciones. El ataque de inflación de las bóvedas es el caso más conocido.",
      "La contabilidad interna (llevar un registro propio de los depósitos) y las participaciones virtuales lo evitan.",
    ]),
    s("Riesgos de composabilidad", [
      "Un protocolo hereda los riesgos de todo lo que integra: tokens con comportamientos especiales, oráculos, pools, puentes y otros protocolos. Un cambio en cualquiera de ellos puede romper supuestos que eran válidos al auditar.",
      "El caso Euler (2023), con unos 197 millones de dólares robados por un fallo en una función de donación que no comprobaba la salud de la posición, muestra cómo una pieza secundaria puede vaciar un protocolo auditado.",
    ]),
    s("Puentes", [
      "Los puentes custodian grandes cantidades con modelos de validación a menudo débiles. Ronin (2022) cayó por pocas claves concentradas; Wormhole (2022), por un fallo en la verificación de firmas; Nomad (2022), por una inicialización errónea que daba por válido cualquier mensaje.",
      "Auditar un puente es, sobre todo, auditar cómo se verifica cada mensaje entre cadenas.",
    ]),
    s("Gobernanza", [
      "Si los votos se pueden obtener con préstamos flash o comprar en grandes cantidades, un atacante puede aprobar una propuesta maliciosa. Beanstalk perdió así unos 180 millones de dólares en 2022.",
      "Las defensas son contar los votos con una instantánea anterior a la propuesta, exigir quórums y retrasos, y dar a un consejo de seguridad poder de veto sobre propuestas maliciosas.",
    ]),
    s("MEV y orden de las transacciones", [
      "Las funciones que pueden explotarse adelantándose a otra transacción (front-running) o rodeándola (sándwich) son vulnerables al MEV. Ejemplos: inicializaciones que cualquiera puede ejecutar primero, subastas sin protección o intercambios sin mínimo de salida.",
      "Los esquemas de commit-reveal, los mínimos de salida y los plazos reducen este riesgo.",
    ]),
  ],

  "Seguridad operativa y respuesta a incidentes": [
    s("Gestión de claves de administración", [
      "Las claves con poder sobre un protocolo (actualizar, pausar, cambiar parámetros, mover la tesorería) deben estar en multifirmas con dispositivos hardware, firmantes independientes y procedimientos escritos.",
      "Cada transacción de administración debe verificarse con una herramienta distinta de la interfaz habitual, y los timelocks dan a los usuarios tiempo para reaccionar a cambios.",
    ]),
    s("El caso Bybit", [
      "En febrero de 2025, el exchange Bybit perdió unos 1.500 millones de dólares de una multifirma Safe. Los atacantes comprometieron el equipo de un desarrollador de Safe{Wallet} e inyectaron código en la interfaz: los firmantes veían una transferencia rutinaria y firmaron un cambio de la lógica de la wallet.",
      "El FBI lo atribuyó a Corea del Norte. Es el ejemplo de referencia de que la seguridad operativa es tan importante como la del código.",
    ]),
    s("Seguridad del frontend y de la infraestructura", [
      "Los ataques a proveedores de DNS, a librerías de JavaScript o a servicios de despliegue han servido páginas falsas desde dominios legítimos, que pedían firmas maliciosas. En 2023, el ataque a la librería Ledger Connect Kit afectó a muchas aplicaciones a la vez.",
      "Los protocolos se protegen con bloqueos en el registro del dominio, revisión de dependencias, integridad de los scripts y versiones de la web verificables.",
    ]),
    s("Monitorización", [
      "Servicios como Forta, Hypernative o paneles propios vigilan los contratos en tiempo real: grandes retiradas, cambios de propietario, llamadas a funciones sensibles o patrones de ataque conocidos. Algunos pueden pausar el protocolo automáticamente.",
      "Detectar un ataque en el primer bloque en lugar de en el décimo puede salvar la mayor parte de los fondos.",
    ]),
    s("El plan de respuesta", [
      "Un plan de respuesta escrito define quién decide pausar, cómo se reúne el equipo, a quién se contacta (auditores, SEAL 911, exchanges, emisores de stablecoins que pueden congelar fondos), cómo se comunica a los usuarios y cómo se documenta todo.",
      "Se ensaya periódicamente, como un simulacro de incendio. En un incidente real no hay tiempo para improvisar.",
    ]),
    s("SEAL 911 y el puerto seguro", [
      "SEAL 911, de la Security Alliance, es un grupo de investigadores de seguridad que ayuda a los protocolos atacados en las primeras horas. Su marco de puerto seguro (Safe Harbor) permite que investigadores autorizados rescaten fondos de un protocolo vulnerable antes que el atacante, con reglas sobre la devolución y la recompensa.",
      "Los protocolos pueden adoptar el marco por adelantado para que esos rescates estén cubiertos.",
    ]),
    s("Post-mortem y comunicación", [
      "Tras un incidente, un buen post-mortem público explica qué pasó, por qué, cómo se respondió, qué se ha corregido y qué se hará con las pérdidas. La transparencia protege la confianza de los usuarios y ayuda a todo el sector a aprender.",
      "La comunicación durante el incidente debe ser rápida, clara y honesta: el silencio genera pánico y rumores.",
    ]),
    s("Ingeniería social", [
      "Los grupos más sofisticados atacan a las personas: ofertas de empleo falsas, pruebas técnicas con malware, perfiles profesionales inventados o supuestos inversores. Muchos de los mayores robos de 2022-2025 empezaron así.",
      "La formación del equipo, los dispositivos separados para las tareas críticas y los procedimientos que no dependen de una sola persona son controles de seguridad de primer nivel.",
    ]),
  ],

  "Proyecto final": [
    s("Preparar la auditoría", [
      "El proyecto empieza como una auditoría real: leer la documentación del repositorio, fijar el alcance, entender los flujos de fondos y escribir el modelo de amenazas. Sin esta fase, la revisión será superficial.",
      "Un buen primer día de trabajo termina con una lista de hipótesis de ataque priorizadas.",
    ]),
    s("Revisión y herramientas", [
      "La revisión combina la lectura manual función por función, Slither para los patrones conocidos y tests de invariantes para las propiedades críticas. Cada hipótesis se confirma o se descarta con un test.",
      "Conviene dedicar más tiempo a las funciones que mueven fondos y a las que cambian permisos.",
    ]),
    s("Documentar los hallazgos", [
      "Cada hallazgo se documenta con un título claro, la severidad justificada, la descripción del problema, el impacto, la prueba de concepto en Foundry y una recomendación concreta de corrección.",
      "Un hallazgo bien escrito se entiende sin leer el resto del informe.",
    ]),
    s("Formato del informe", [
      "El informe tiene un resumen ejecutivo, el alcance y la versión revisada, la metodología, una tabla resumen de hallazgos y el detalle de cada uno. Los informes públicos de Trail of Bits, OpenZeppelin, Spearbit o Cyfrin son buenas plantillas.",
      "Al final se incluyen las limitaciones de la revisión: qué no se ha podido comprobar.",
    ]),
    s("De la práctica a los concursos", [
      "Tras el proyecto, el siguiente paso es participar en un concurso de Code4rena, Sherlock o Cantina y comparar tus hallazgos con los del informe final. Es la forma más rápida de mejorar.",
      "La ética profesional (no explotar fallos, respetar la confidencialidad, divulgar de forma responsable) es parte del oficio desde el primer día.",
    ]),
  ],
};
