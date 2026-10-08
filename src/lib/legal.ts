/** Textos legales (borrador). Sustituir por la versión revisada por asesoría jurídica. */

export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const legalDocs: LegalDoc[] = [
  {
    slug: "aviso-legal",
    title: "Aviso legal",
    updated: "2026",
    intro:
      "Condiciones generales de uso del sitio web de la Spanish Students Blockchain Association (SSBA).",
    sections: [
      {
        heading: "Titularidad",
        body: "Este sitio es titularidad de la Spanish Students Blockchain Association (SSBA), asociación sin ánimo de lucro. Puedes contactar en hola@ssba.es para cualquier cuestión relativa a este aviso.",
      },
      {
        heading: "Objeto",
        body: "El sitio ofrece información sobre la asociación, su programa formativo, sus eventos y su comunidad. El contenido educativo se publica con fines divulgativos y no constituye asesoramiento financiero, jurídico ni de inversión.",
      },
      {
        heading: "Propiedad intelectual",
        body: "Los materiales propios de SSBA se publican bajo licencia abierta salvo indicación en contrario. Los textos, imágenes y datos de terceros se citan en la bibliografía de cada módulo y pertenecen a sus autores.",
      },
      {
        heading: "Responsabilidad",
        body: "SSBA no se responsabiliza del uso que se haga de la información del sitio ni de los contenidos de sitios externos enlazados. El sector de los criptoactivos conlleva riesgos; infórmate antes de operar.",
      },
    ],
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    updated: "2026",
    intro:
      "Cómo tratamos tus datos personales conforme al RGPD (Reglamento (UE) 2016/679) y la LOPDGDD.",
    sections: [
      {
        heading: "Responsable",
        body: "Spanish Students Blockchain Association (SSBA). Contacto: privacidad@ssba.es.",
      },
      {
        heading: "Datos que tratamos",
        body: "Datos identificativos y académicos que facilitas al registrarte (nombre, correo, universidad) y datos de uso de la plataforma necesarios para tu SSBA Passport y tu progreso formativo.",
      },
      {
        heading: "Finalidad y base jurídica",
        body: "Gestionar tu cuenta y membresía (ejecución de la relación), enviarte comunicaciones de la asociación (consentimiento) y cumplir obligaciones legales. No cedemos tus datos a terceros con fines comerciales.",
      },
      {
        heading: "Tus derechos",
        body: "Puedes ejercer acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a privacidad@ssba.es, y reclamar ante la Agencia Española de Protección de Datos (aepd.es).",
      },
    ],
  },
  {
    slug: "cookies",
    title: "Política de cookies",
    updated: "2026",
    intro: "Uso de cookies y tecnologías similares en este sitio.",
    sections: [
      {
        heading: "Qué son",
        body: "Pequeños archivos que se descargan en tu dispositivo al navegar y permiten recordar información sobre tu visita.",
      },
      {
        heading: "Cookies que usamos",
        body: "Técnicas necesarias para iniciar sesión y mantener tu sesión activa. Si en el futuro añadimos analítica o medición, se cargará solo tras tu consentimiento y se detallará aquí.",
      },
      {
        heading: "Gestión",
        body: "Puedes bloquear o eliminar las cookies desde la configuración de tu navegador. Deshabilitar las técnicas puede impedir el acceso al área de miembros.",
      },
    ],
  },
];

export const getLegalDoc = (slug: string) =>
  legalDocs.find((d) => d.slug === slug);
