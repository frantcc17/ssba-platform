/**
 * Dossier de patrocinio. La página /dossier es la versión imprimible (A4) y
 * de ella sale el PDF que se descarga desde Partners y Para empresas.
 *
 * Para regenerar el PDF tras cambiar textos, partners o cifras:
 *   npm run dossier:pdf                 (desde la web publicada)
 *   npm run dossier:pdf -- http://localhost:3000/dossier   (desde local)
 * y sube el archivo que se crea en public/docs/.
 */

/** Ruta pública del PDF (en public/docs/). */
export const DOSSIER_PDF = "/docs/ssba-dossier-patrocinio.pdf";

/** Curso al que corresponde el dossier (portada). */
export const DOSSIER_EDITION = "Curso 2026/27";

/** Formas de colaborar con SSBA (mismos formatos que en Para empresas y Construye). */
export const collaborationFormats = [
  {
    title: "Retos de Labs y hackathons",
    text: "Patrocinad un reto con vuestro stack o caso de uso. Los equipos construyen sobre él y conocéis a quienes mejor lo resuelven.",
  },
  {
    title: "Demo Day: mentores y jurado",
    text: "Acompañad a los equipos durante la cohorte y elegid a los finalistas. La forma más directa de ver talento en acción.",
  },
  {
    title: "Talento: prácticas y empleo",
    text: "Publicad prácticas y ofertas para nuestros miembros y accedéis a perfiles con proyectos y research verificables.",
  },
  {
    title: "Research",
    text: "Colaborad con una división de investigación: preguntas abiertas, datos o revisión de informes con vuestro equipo.",
  },
  {
    title: "Charlas en universidades",
    text: "Llevad a vuestros expertos a los chapters de SSBA en universidades de toda España.",
  },
  {
    title: "Eventos y delegaciones",
    text: "Presencia de marca en nuestros eventos y en las delegaciones que llevamos a las grandes citas del sector.",
  },
];

/** Qué gana un partner (resumen de la propuesta de valor). */
export const partnerBenefits = [
  "Acceso temprano a talento blockchain formado y con proyectos demostrables.",
  "Presencia en universidades de toda España a través de los chapters.",
  "Visibilidad ante una comunidad universitaria interdisciplinar.",
  "Contacto directo con finalistas de hackathons y equipos de Labs.",
  "Colaboración en investigación aplicada con estudiantes.",
  "Formato a medida: cada colaboración se diseña con el partner.",
];
