# SSBA Platform

Plataforma de la Spanish Student Blockchain Association: sitio público + dashboard privado.
Stack: **Next.js (App Router) · React · TypeScript · Tailwind CSS v4**.

## Arranque

```bash
npm install
cp .env.example .env.local   # rellena las variables cuando existan
npm run dev                  # http://localhost:3000
```

## Arquitectura de carpetas

El App Router usa *route groups* — carpetas entre paréntesis que agrupan rutas
**sin** aparecer en la URL. Sirven para dar un layout distinto a cada zona:

- `(marketing)` → sitio público, con cabecera + footer. La Home vive aquí.
- `(auth)` → login y alta (`/signup` = "Become a member").
- `(dashboard)` → área privada tras login, con sidebar. Aquí vive el Passport.

```
src/
├── app/
│   ├── (marketing)/          # SITIO PÚBLICO  (layout con header/footer)
│   │   ├── page.tsx          #   Home (/)
│   │   ├── academy/          #   /academy + fundamentals, tracks, certifications
│   │   ├── build/            #   /build + labs, hackathons, demo-day
│   │   ├── research/         #   /research + divisions, reports
│   │   ├── chapters/         #   /chapters + start, [slug] (página por chapter)
│   │   ├── talent/           #   /talent + students, companies
│   │   └── about/            #   /about + governance, partners, blog, contact
│   ├── (auth)/               # LOGIN / ALTA   (layout centrado)
│   │   ├── login/
│   │   └── signup/           #   "Become a member"
│   ├── (dashboard)/          # ÁREA PRIVADA   (layout con sidebar)
│   │   └── dashboard/        #   /dashboard (Passport) + courses, certificates,
│   │                         #   projects, research, opportunities, events
│   ├── api/health/           # endpoint de ejemplo
│   ├── layout.tsx            # layout raíz (html/body, fuentes, metadata)
│   ├── globals.css           # Tailwind v4 + design tokens (navy/blue/amber/cyan)
│   └── not-found.tsx
├── components/
│   ├── ui/                   # primitivos: Button, Card, Badge
│   ├── layout/               # SiteHeader, SiteFooter, DashboardSidebar
│   ├── marketing/            # bloques de la Home: Hero, Metrics, Paths…
│   └── passport/             # PassportCard y afines
├── config/
│   ├── site.ts               # nombre, descripción, URLs
│   └── navigation.ts         # menú público, menú dashboard, los 3 caminos
├── lib/                      # utils, constantes
├── hooks/                    # use-passport (placeholder)
├── types/                    # tipos: NavItem, Passport, Chapter, Report…
├── styles/  · content/       # reservados (tokens extra, MDX de blog/reports)
└── public/{images,logos}/
```

## Convenciones

- Alias de import: `@/*` → `src/*` (p. ej. `import { Button } from "@/components/ui"`).
- Un archivo es Server Component por defecto; añade `"use client"` arriba solo si
  usa estado, efectos o hooks del navegador (como `DashboardSidebar` o el Passport).
- La navegación se edita en un único sitio: `src/config/navigation.ts`.
- Los colores de marca son *design tokens* en `globals.css` → clases `bg-navy`,
  `text-blue`, `bg-amber`, `text-cyan-600`, etc.

## Pendiente (siguientes pasos)

1. Autenticación real en `(auth)` + proteger `(dashboard)` con middleware.
2. Backend del Passport (sustituir el placeholder `hooks/use-passport.ts`).
3. Completar los bloques de la Home (Qué es / Chapters / Partners / Noticias / CTA).
4. Contenido MDX para blog y reports en `src/content/`.

## Autenticación (Auth.js v5)

El dashboard está protegido. Piezas:

- `src/auth.config.ts` — config edge-safe (la usa el middleware). Contiene el
  callback `authorized` que decide el acceso a `/dashboard`.
- `src/auth.ts` — config completa con el provider de **Credentials** y sesión **JWT**.
  Exporta `auth`, `signIn`, `signOut`, `handlers`.
- `src/middleware.ts` — protege `/dashboard/:path*` y redirige a `/login`.
- `src/app/api/auth/[...nextauth]/route.ts` — endpoints de Auth.js.
- `(auth)/login` y `(auth)/signup` — formularios conectados a `signIn`.

Antes de arrancar, genera el secreto:

```bash
npx auth secret   # escribe AUTH_SECRET en .env.local
```

**Demo:** el provider actual acepta cualquier email válido con contraseña de 6+
caracteres. Está marcado con un TODO en `src/auth.ts`: sustitúyelo por la
verificación real contra tu base de datos (buscar usuario + comparar hash).
Para añadir Google/GitHub, basta con incluir el provider en `src/auth.ts`.
