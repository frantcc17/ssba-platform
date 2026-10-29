/** Subtemas desarrollados de los proyectos finales de Institutional Finance y Zero-Knowledge. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const trackInstitutionalProjectDeep: Record<string, Subtopic[]> = {
  "Proyecto final": [
    s("Definir el servicio y el cliente", [
      "El informe parte de una propuesta concreta: qué servicios (compraventa, custodia, o ambos), qué activos (bitcoin y ether, o más), para qué clientes (banca privada, minoristas, empresas) y con qué canal (la app del banco, gestores, una plataforma separada).",
      "Cada decisión cambia el marco regulatorio, los riesgos y la inversión necesaria, así que debe justificarse con el perfil de clientes y la estrategia de la entidad.",
    ]),
    s("El marco regulatorio", [
      "El análisis debe cubrir la vía de MiCA para las entidades de crédito (notificación a la autoridad competente), las obligaciones de custodia del artículo 75, la normativa antiblanqueo y la Travel Rule, el tratamiento de capital del estándar de Basilea y su incorporación en la UE, y las obligaciones de DORA sobre proveedores tecnológicos.",
      "Cada obligación se cita con su norma y su artículo, y se traduce a requisitos operativos concretos.",
    ]),
    s("El modelo operativo", [
      "La decisión central es custodia propia o subcustodia con un proveedor especializado. La primera exige invertir en tecnología, personal y procedimientos, pero da control total; la segunda acelera el lanzamiento a cambio de dependencia de un tercero.",
      "El informe compara al menos dos proveedores o modelos con sus costes, sus certificaciones, su historial y su encaje con DORA.",
    ]),
    s("La matriz de riesgos", [
      "Para cada riesgo (operativo, tecnológico, de blanqueo, legal, de reputación, de mercado para el cliente, de concentración en un proveedor) se estima la probabilidad y el impacto, se describen los controles y se calcula el riesgo residual.",
      "El comité decide si ese riesgo residual encaja con el apetito de riesgo de la entidad. Un informe que no lo cuantifica no permite decidir.",
    ]),
    s("Impacto financiero y recomendación", [
      "El informe estima la inversión inicial, los costes recurrentes, los ingresos esperados por comisiones y el impacto en capital (normalmente pequeño en custodia segregada, porque no entra en el balance).",
      "La recomendación debe ser clara y condicionada: aprobar, aprobar un piloto acotado o no aprobar, con los indicadores que se vigilarán y las condiciones para revisar la decisión.",
    ]),
  ],
};

export const trackZkProjectDeep: Record<string, Subtopic[]> = {
  "Proyecto final": [
    s("Elegir la afirmación", [
      "El proyecto empieza por definir con precisión qué se demuestra: «pertenezco a esta lista sin revelar quién soy», «conozco un número cuyo hash es este», «mi edad es mayor de 18 según este documento firmado» o «conozco la solución de este sudoku».",
      "Hay que separar las entradas públicas (lo que el verificador conoce) de las privadas (lo que se oculta) y explicar qué aprende el verificador.",
    ]),
    s("Escribir y probar el circuito", [
      "El circuito se escribe en Noir o Circom con todas las restricciones necesarias y se acompaña de tests: casos que deben aceptarse y, sobre todo, casos que deben rechazarse, como pruebas con datos falsos o fuera de rango.",
      "Los tests negativos son la mejor defensa contra las restricciones insuficientes, el fallo más peligroso de un circuito.",
    ]),
    s("Proteger frente a la reutilización", [
      "Una prueba válida puede copiarse y presentarse otra vez. Para evitarlo, se incluyen entre las entradas públicas datos que la vinculan a su uso: la dirección que la presenta, un identificador de la aplicación o un nullifier, un valor derivado del secreto que el contrato registra para impedir usarlo dos veces.",
      "Es el mismo mecanismo que usan Semaphore o Tornado Cash para impedir dobles votos y dobles retiradas.",
    ]),
    s("El verificador en la cadena", [
      "Las herramientas de Noir y Circom generan un contrato verificador en Solidity. Se despliega en Sepolia junto a un contrato de aplicación que llama al verificador y, si la prueba es válida, ejecuta la acción: registrar un voto, dar acceso o liberar un pago.",
      "Conviene medir el gas de la verificación y explicar por qué se eligió ese sistema de prueba.",
    ]),
    s("Documentar el análisis de seguridad", [
      "El documento final explica la afirmación, el diseño del circuito, qué se revela y qué no, qué podría intentar un probador malicioso y por qué las restricciones lo impiden, y los supuestos del sistema de prueba (por ejemplo, la configuración de confianza).",
      "Es la parte que demuestra que se entiende la criptografía, no solo que se ha seguido un tutorial.",
    ]),
  ],
};
