/** Textos legales (borrador). Sustituir por la versión revisada por asesoría jurídica. */
import { contactEmailLabel } from "@/config/site";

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
    updated: "octubre 2026",
    intro:
      "Condiciones generales de uso del sitio web de la Spanish Students Blockchain Association (SSBA).",
    sections: [
      {
        heading: "Titularidad",
        body: `Este sitio es titularidad de la Spanish Students Blockchain Association (SSBA), asociación sin ánimo de lucro. Puedes contactar en ${contactEmailLabel} para cualquier cuestión relativa a este aviso.`,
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
    updated: "octubre 2026",
    intro:
      "Cómo tratamos tus datos personales conforme al RGPD (Reglamento (UE) 2016/679) y la LOPDGDD.",
    sections: [
      {
        heading: "Responsable",
        body: `Spanish Students Blockchain Association (SSBA). Contacto para cualquier cuestión de privacidad: ${contactEmailLabel}.`,
      },
      {
        heading: "Datos que tratamos",
        body: "Al registrarte: nombre, email, universidad y contraseña (guardada solo como hash cifrado). Si completas tu perfil: nickname, foto, biografía, carrera, año de graduación, ciudad, enlaces (GitHub, LinkedIn, portfolio), intereses y tu disponibilidad como alumni. Uso de la plataforma: progreso formativo, resultados de las autoevaluaciones, comentarios, grupos de trabajo, propuestas de charla e interés en eventos. Si nos escribes por los formularios de chapters o empresas: los datos que incluyas. Por seguridad, el proveedor de alojamiento registra técnicamente la dirección IP de cada petición.",
      },
      {
        heading: "Finalidad y base jurídica",
        body: "Gestionar tu cuenta, tu membresía y tu SSBA Passport, y enviarte los emails necesarios para ello, como la confirmación de tu email o la recuperación de tu contraseña (ejecución de la relación de membresía, art. 6.1.b RGPD). Publicar tu perfil en el directorio de miembros y en la página pública Talento → Estudiantes, visible para cualquier persona y para las empresas, solo si lo activas en tu perfil (consentimiento, art. 6.1.a); puedes retirarlo en cualquier momento desde el mismo sitio y deja de mostrarse de inmediato. Atender las solicitudes de los formularios (tu solicitud y nuestro interés legítimo en responderte). Proteger la plataforma frente a abusos (interés legítimo, art. 6.1.f). No cedemos tus datos a terceros con fines comerciales.",
      },
      {
        heading: "Encargados del tratamiento",
        body: "Para prestar el servicio usamos proveedores que tratan datos por cuenta de SSBA y bajo contrato: Vercel Inc. (alojamiento de la web y analítica de visitas agregada y sin cookies), Neon Inc. (base de datos) y Resend (envío de emails de la plataforma). Solo acceden a los datos necesarios para su función.",
      },
      {
        heading: "Transferencias internacionales",
        body: "Estos proveedores son empresas con sede en Estados Unidos y pueden tratar los datos fuera del Espacio Económico Europeo. Las transferencias se realizan con las garantías del capítulo V del RGPD: el Marco de Privacidad de Datos UE-EE. UU. cuando el proveedor está adherido y, en todo caso, las cláusulas contractuales tipo aprobadas por la Comisión Europea.",
      },
      {
        heading: "Conservación",
        body: "Conservamos tus datos mientras mantengas tu cuenta. Si la eliminas, los borramos salvo los que debamos conservar por obligación legal. Las solicitudes de los formularios se conservan el tiempo necesario para atenderlas.",
      },
      {
        heading: "Tus derechos",
        body: `Puedes ejercer acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar tu consentimiento en cualquier momento, escribiendo a ${contactEmailLabel}. Si no estás conforme con la respuesta, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`,
      },
    ],
  },
  {
    slug: "cookies",
    title: "Política de cookies",
    updated: "octubre 2026",
    intro: "Uso de cookies y tecnologías similares en este sitio.",
    sections: [
      {
        heading: "Qué son",
        body: "Pequeños archivos que se descargan en tu dispositivo al navegar y permiten recordar información sobre tu visita.",
      },
      {
        heading: "Cookies técnicas (sin consentimiento)",
        body: "Las necesarias para iniciar sesión y mantener tu sesión activa en el área de miembros. Sin ellas el área de miembros no funciona.",
      },
      {
        heading: "Publicaciones de LinkedIn (con tu consentimiento)",
        body: "En la portada y en Blog & Noticias mostramos las últimas publicaciones de la página de SSBA en LinkedIn, a través de un servicio de widgets (Elfsight o SociableKIT) que las recoge de LinkedIn. Tanto LinkedIn (LinkedIn Ireland Unlimited Company) como el proveedor del widget pueden instalar sus propias cookies al cargarlas, por eso no se cargan hasta que pulsas «Mostrar publicaciones de LinkedIn». Tu elección se guarda en tu navegador y puedes retirarla desde la misma sección.",
      },
      {
        heading: "Blockchain en directo (sin cookies)",
        body: "La portada muestra el último bloque de Bitcoin y de Ethereum. Para ello tu navegador consulta directamente servicios públicos (mempool.space y un nodo público de Ethereum), que reciben tu dirección IP como en cualquier petición web. No instalan cookies ni sabemos quién los consulta.",
      },
      {
        heading: "Analítica",
        body: "Medimos las visitas con Vercel Web Analytics, que no usa cookies ni identifica a las personas: solo recoge datos agregados (páginas vistas, país, tipo de dispositivo y la web de procedencia).",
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
