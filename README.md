# Salarcon Tech Solutions – Frontend (Astro 7 + TailwindCSS 4)

Proyecto frontend construido con Astro 7 y TailwindCSS 4, con fuentes personalizadas, paleta de colores extendida y animaciones sutiles de entrada y revelado por scroll. Todo el diseño es responsive, mobile-first y accesible.

**Stack**
- Astro `^7.x`
- TailwindCSS `^4.x`
- Vite (por Astro)
- Gestor de paquetes: **pnpm** `^11.x`

**Características clave**
- Fuentes personalizadas: `Work Sans` (primaria) y `Geist Mono` (secundaria) integradas en `src/styles/global.css`.
- Paleta extendida con `green-500`, `salmon-500`, `blue-500`, `dark-500`, `white-500`.
- Animaciones utilitarias: `animate-in`, `anim-up`, `anim-down`, `anim-zoom`, delays `delay-75..600`.
- Sistema de reveal-on-scroll con `IntersectionObserver`: usa `[data-reveal]` + utilidades de animación.
- Accesibilidad: respeta `prefers-reduced-motion` (sin animaciones si el usuario lo prefiere). 
- SEO básico: `lang="es"`, `<title>` por props del layout y `<meta name="description">`.

## Estructura del proyecto

```text
/
├── public/
│   ├── favicon.svg
│   ├── fonts/
│   │   ├── GeistMono-Regular.ttf
│   │   └── WorkSans-Regular.ttf
│   └── logo/
│       ├── icon_Favicon.png
│       ├── img-home.png
│       ├── logo-h-transp.png
│       └── logo-h-transp2.png
├── src/
│   ├── components/
│   │   ├── navbar.astro
│   │   ├── hero.astro
│   │   ├── services.astro
│   │   ├── portfolio.astro
│   │   ├── contact.astro
│   │   ├── back-to-top.astro
│   │   └── copyright.astro
│   ├── layouts/
│   │   └── main.layout.astro
│   ├── pages/
│   │   ├── api/contact.ts
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── package.json
└── astro.config.mjs
```

## Estilos y fuentes

- TailwindCSS 4 se importa en `global.css` con `@import "tailwindcss"` y la paleta se define con `@theme`.
- Fuentes:
  - `.work-sans` aplica `Work Sans`.
  - `.geist-mono` aplica `Geist Mono`.
- Usa la paleta extendida en clases utilitarias (ej. `text-salmon-500`, `bg-dark-500`).

## Animaciones

- Entrada sutil en carga inicial:
  - `animate-in` + uno de: `anim-up`, `anim-down`, `anim-zoom`.
  - Delays para cascada: `delay-75`, `delay-150`, `delay-225`, `delay-300`, `delay-375`, `delay-450`, `delay-600`.
- Reveal-on-scroll:
  - Añade el atributo `data-reveal` al elemento que quieras revelar.
  - Las animaciones con `animate-in` quedan pausadas por defecto en `[data-reveal]` y se activan al añadir `.revealed`.
  - El script global en `main.layout.astro` observa `[data-reveal]` y añade `.revealed` al entrar en viewport.

Ejemplo:

```astro
<div data-reveal class="animate-in anim-up delay-225">
  <!-- Contenido a revelar -->
</div>
```

Accesibilidad:
- `@media (prefers-reduced-motion: reduce)` desactiva transformaciones y animaciones.
- Fallback si `IntersectionObserver` no está disponible: los elementos se muestran (
  se añade `.revealed`).

## Componentes principales

- `Navbar`: navegación superior con animaciones sutiles.
- `Hero`: cabecera con título, descripción, CTA e imagen con decoraciones.
- `Services`: bloque de servicios con entradas suaves y escalonadas.
- `Portfolio`: historia/evolución con tarjetas y efectos sutiles.
- `Contact`: formulario y tarjetas de contacto con cascada de revelado.
- `Copyright`: footer siempre visible (animación de entrada sutil en carga).

## Scripts de desarrollo

- Instalar dependencias: `pnpm install`
- Desarrollo: `pnpm dev` (abre `http://localhost:4321`)
- Build: `pnpm build`
- Preview del build: `pnpm preview`
- Diagnóstico de tipos: `pnpm astro check`

## Buenas prácticas

- Semántico y accesible: usa etiquetas correctas (`section`, `header`, `footer`).
- Mobile-first: empieza estilos desde `sm` hacia arriba.
- Evita valores hex manuales; usa la paleta extendida.
- Reutiliza las utilidades de animación y delays para mantener consistencia.

## Personalización rápida

- Cambia delays (`delay-150`, `delay-225`, etc.) para ajustar el ritmo.
- Sustituye `anim-up/anim-down/anim-zoom` según el carácter del bloque.
- Para elementos que deben estar siempre visibles, evita `data-reveal` y usa sólo `animate-in`.

## Entorno

- Copia `.env.example` a `.env` y rellena los valores requeridos.
- `.env` está ignorado por Git para evitar subir credenciales.
- En local se leen desde `.env`. `.dev.vars` no funciona con la configuración actual: el adaptador solo carga de ahí los secretos declarados en un `cloudflare.config.ts`, que este proyecto no tiene.
- El endpoint de contacto usa Resend mediante HTTP:
  - `RESEND_API_KEY`: clave secreta de Resend.
  - `RESEND_FROM`: remitente verificado (por defecto `onboarding@resend.dev`).
  - `CONTACT_TO`: uno o varios buzones separados por comas.
  - `EMAIL_DRY_RUN=true`: valida el formulario sin enviar correo.

## Build y Deploy

- Desarrollo: `pnpm dev`
- Build: `pnpm build`
- Preview: `pnpm preview`
- Adaptador: `@astrojs/cloudflare` para funciones/SSR (requerido por `src/pages/api/contact.ts`).

### Envío de correo (Resend)
- `src/pages/api/contact.ts` valida y sanitiza JSON o FormData antes de llamar a la API HTTP de Resend.
- El modo `EMAIL_DRY_RUN=true` permite probar validaciones sin consumir el proveedor.
- Resend es compatible con Cloudflare Workers porque no requiere sockets SMTP.

### Cloudflare Workers
- `@astrojs/cloudflare` 15 despliega en Workers y ya no admite Cloudflare Pages. Si el proyecto sigue en Pages, hay que migrarlo: [guía de despliegue de Astro](https://docs.astro.build/en/guides/deploy/cloudflare/).
- Build command: `pnpm build`
- Salida: `.cloudflare/output/` (ya no se genera `dist/`)
- Node: `22.23.4` o superior
- Variables del Worker: `RESEND_API_KEY` (como secreto), `RESEND_FROM`, `CONTACT_TO` y `EMAIL_DRY_RUN=false`.
- Pendiente: este despliegue aún no se ha probado. Comprueba también que el Worker recibe las variables.

Nota: Cloudflare Workers no soporta conexiones SMTP directas. No uses `nodemailer` en el flujo de producción.

## Seguridad

- `.gitignore` bloquea `.env`, `.wrangler/`, `.cloudflare/` y archivos de claves (`*.pem`, `*.key`, `*.crt`).
- El endpoint de contacto incluye validación/sanitización de inputs y limita logs sensibles.
- No exponer credenciales en logs, commits o en el cliente.
- Recomendada protección anti‑spam con Cloudflare Turnstile en el formulario.
- Mantener las claves de Resend sólo en variables de entorno y rotarlas cuando sea necesario.
