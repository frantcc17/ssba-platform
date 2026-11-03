/** Datos de gobernanza de SSBA. */

/** Un puesto de gobernanza; `name`, `photo` y `linkedin` cuando ya se ha anunciado. */
export type Seat = {
  role: string;
  scope: string;
  name?: string;
  /** Ruta en /public. */
  photo?: string;
  linkedin?: string;
};

/**
 * Equipo fundador: las 4 personas que fundaron la asociación.
 * Los puestos sin nombre se muestran como «Por anunciar».
 */
export const foundingTeam: Seat[] = [
  {
    role: "Equipo fundador",
    scope: "Nacional",
    name: "Bersaitz Alegre",
    photo: "/team/bersaitz-alegre.jpg",
    linkedin: "https://www.linkedin.com/in/bersaitz-alegre-099561146/",
  },
  {
    role: "Equipo fundador",
    scope: "Nacional",
    name: "Miquel Estopà Olivé",
    photo: "/team/miquel-estopa-olive.jpg",
    linkedin: "https://www.linkedin.com/in/miquel-estop%C3%A0-oliv%C3%A9/",
  },
  {
    role: "Equipo fundador",
    scope: "Nacional",
    name: "Marcos Sáenz",
    photo: "/team/marcos-saenz.jpg",
    linkedin: "https://www.linkedin.com/in/marcos-s%C3%A1enz/",
  },
  {
    role: "Equipo fundador",
    scope: "Nacional",
    name: "Álvaro Jimeno Barquero",
    photo: "/team/alvaro-jimeno-barquero.jpg",
    linkedin: "https://www.linkedin.com/in/%C3%A1lvaro-jimeno-barquero-608794263/",
  },
];

/** Junta 2026/2027: presidencia, dos vicepresidencias y los leads de Madrid y Málaga. */
export const board20262027: Seat[] = [
  {
    role: "Presidente",
    scope: "Nacional",
    name: "Francisco Dylan Sánchez",
    photo: "/team/francisco-dylan-sanchez.jpg",
    linkedin: "https://www.linkedin.com/in/francisco-dylan-s%C3%A1nchez-a-939060343/",
  },
  {
    role: "Vicepresidente",
    scope: "Nacional",
    name: "David Esteban Casado",
    photo: "/team/david-esteban-casado.jpg",
    linkedin: "https://www.linkedin.com/in/davidestebancasado/",
  },
  {
    role: "Vicepresidente",
    scope: "Nacional",
    name: "Samuel Morán Rodríguez",
    photo: "/team/samuel-moran-rodriguez.jpg",
    linkedin: "https://www.linkedin.com/in/samuelmoranrodriguez/",
  },
  {
    role: "Lead",
    scope: "Madrid",
    name: "Jorge Pastor",
    photo: "/team/jorge-pastor.jpg",
    linkedin: "https://www.linkedin.com/in/jorge-pastor-4a29352a8/",
  },
  // Sin nombre todavía: se muestra como «Por anunciar».
  { role: "Lead", scope: "Málaga" },
];
