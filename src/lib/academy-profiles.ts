/**
 * Perfiles de estudiante para orientar la elección de itinerario en la Academy
 * («Soy de…»). Cada perfil lista, en orden de recomendación, los itinerarios
 * que mejor encajan con esa formación.
 */
export const studentProfiles = [
  {
    key: "ingenieria",
    label: "Ingeniería o Informática",
    tracks: ["developer", "security", "zero-knowledge", "bitcoin", "token-engineering"],
  },
  {
    key: "ade",
    label: "ADE o Economía",
    tracks: ["business", "defi", "institutional", "token-engineering"],
  },
  {
    key: "derecho",
    label: "Derecho",
    tracks: ["legal", "institutional", "business", "bitcoin"],
  },
] as const;

export type StudentProfileKey = (typeof studentProfiles)[number]["key"];
