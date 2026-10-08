/** Escalera de niveles del SSBA Passport y cómo se ganan puntos. */
export const levels = [
  { name: "Member", min: 0 },
  { name: "Builder", min: 100 },
  { name: "Researcher", min: 400 },
  { name: "Ambassador", min: 800 },
  { name: "Fellow", min: 1500 },
] as const;

export const pointActions = [
  { action: "Completar un módulo de Academy", points: "+10" },
  { action: "Asistir a un evento", points: "+25" },
  { action: "Terminar un proyecto en Labs", points: "+50" },
  { action: "Publicar en Research", points: "+100" },
  { action: "Liderar un chapter", points: "+200" },
] as const;
