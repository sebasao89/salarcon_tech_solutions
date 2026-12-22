# AGENTS.md

Guía operativa para agentes y colaboradores que trabajan en Salarcon Tech Solutions.

## Contexto del proyecto

- Astro 5 con TypeScript y salida `static`; las rutas que necesitan servidor declaran `export const prerender = false`.
- Adaptador `@astrojs/cloudflare` para Cloudflare Pages/Workers.
- Tailwind CSS 4 integrado mediante `@tailwindcss/vite`.
- La interfaz principal vive en `src/pages/index.astro` y compone componentes Astro reutilizables.
- El formulario de contacto usa `src/pages/api/contact.ts` y la API HTTP de Resend.

La arquitectura y el flujo de datos están documentados en [`DESIGN.md`](./DESIGN.md). El estado temporal del trabajo se mantiene en [`MEMORY.md`](./MEMORY.md).

## Herramientas y comandos

Usa exclusivamente `pnpm` (11.x o superior). No uses `npm`, `npx` ni `yarn`, y no generes `package-lock.json` o `yarn.lock`.

```text
pnpm install       # instalar dependencias
pnpm dev           # desarrollo local en http://localhost:4321
pnpm build         # compilación de producción
pnpm preview       # vista previa del build
pnpm astro check   # requiere @astrojs/check y typescript instalados
```

La configuración de scripts nativos permitidos está en `pnpm-workspace.yaml`; no añadas un bloque `pnpm` a `package.json`.

## Convenciones de implementación

- Mantén TypeScript estricto y separa el frontmatter del marcado en cada archivo `.astro`.
- Prefiere componentes pequeños, HTML semántico y controles accesibles.
- Tailwind se configura en `src/styles/global.css`; no añadas `tailwind.config.js`.
- Reutiliza la paleta y las familias `.work-sans` y `.geist-mono` definidas en `global.css`.
- Para animaciones de scroll usa `[data-reveal]` con `animate-in`, `anim-up`, `anim-down`, `anim-zoom` y delays existentes.
- Respeta `prefers-reduced-motion: reduce` y conserva el fallback cuando `IntersectionObserver` no está disponible.

## API de contacto y Cloudflare

- Toda ruta bajo `src/pages/api/` debe declarar `export const prerender = false`.
- Cloudflare Workers no ofrece sockets TCP directos; no introduzcas SMTP o `nodemailer` en el flujo de producción.
- El endpoint acepta JSON y FormData, valida nombre, correo, teléfono, servicio y mensaje, y elimina HTML y caracteres de control.
- Variables usadas por la implementación actual:
  - `RESEND_API_KEY` (secreta y obligatoria salvo modo de prueba).
  - `RESEND_FROM` (remitente verificado; por defecto `onboarding@resend.dev`).
  - `CONTACT_TO` (uno o varios destinos separados por comas).
  - `EMAIL_DRY_RUN=true` para validar sin enviar correo.
- Nunca expongas estas variables en el cliente ni en logs. No registres el contenido completo del mensaje en producción.

## Archivos protegidos

No modifiques ni versionices `.env`, `.env.*`, `.wrangler/`, `.astro/`, `dist/`, `.pnpm-store/`, `node_modules/` ni claves `*.pem`, `*.key`, `*.crt`.

## Verificación y cambios

Antes de cerrar una tarea que cambie código o dependencias:

1. Ejecuta `pnpm build`.
2. Ejecuta `pnpm astro check` cuando `@astrojs/check` y `typescript` estén instalados; si faltan, documenta la limitación.
3. Si agregas dependencias, usa `pnpm add` y revisa `pnpm-lock.yaml`.
4. Usa mensajes Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`).
5. Actualiza [`MEMORY.md`](./MEMORY.md) sólo con cambios, avances o pendientes vigentes; elimina información ya superada para mantenerlo breve.
