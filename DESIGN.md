# Diseño técnico

## Alcance

Salarcon Tech Solutions es una landing de una sola página para presentar servicios tecnológicos y recibir solicitudes de contacto. El frontend se renderiza con Astro y Tailwind CSS; el único flujo dinámico es el envío del formulario.

## Estructura

```text
src/
├── pages/index.astro          # composición de la página
├── pages/api/contact.ts       # endpoint POST SSR
├── layouts/main.layout.astro  # HTML base, SEO, JSON-LD y reveal-on-scroll
├── components/                # navbar, hero, servicios, portfolio, contacto y footer
└── styles/global.css           # Tailwind, tokens, fuentes y animaciones
public/                         # logos, favicon, fuentes y robots.txt
```

`astro.config.mjs` conecta Tailwind Vite, sitemap y el adaptador Cloudflare. `tsconfig.json` extiende la configuración estricta de Astro y añade los tipos de Cloudflare Workers.

## Renderizado y despliegue

La salida general es estática (`output: "static"`). Astro 7 genera `/index.html`, los assets del cliente y el Worker en `.cloudflare/output/` durante `pnpm build`. `src/pages/api/contact.ts` es una excepción SSR mediante `prerender = false` y se ejecuta en Cloudflare Workers.

El adaptador usa `imageService: 'compile'`: las imágenes se optimizan al compilar y no hace falta el binding `IMAGES`. También declara un KV `SESSION` por defecto, aunque el sitio no usa sesiones.

Cloudflare usa el runtime V8/workerd. Por eso el envío de correo se realiza con `fetch` hacia Resend y no con conexiones SMTP directas.

## Flujo del formulario

```text
Formulario del navegador
  └─ POST /api/contact (JSON)
       ├─ sanitización y validación
       ├─ EMAIL_DRY_RUN=true → { ok: true, dryRun: true }
       └─ Resend API HTTP → respuesta de éxito o error del proveedor
```

El endpoint también acepta FormData para compatibilidad. Rechaza campos requeridos ausentes, correos inválidos, nombres o mensajes fuera de límites, servicios desconocidos y teléfonos demasiado largos. `CONTACT_TO` puede contener varios destinatarios separados por comas.

## Presentación y accesibilidad

- `main.layout.astro` define idioma español, metadatos SEO, canonical, Open Graph, Twitter y JSON-LD de organización.
- `global.css` declara la paleta del proyecto, `Work Sans`, `Geist Mono` y las animaciones de entrada.
- Los elementos con `[data-reveal]` se activan con `IntersectionObserver`; con movimiento reducido o sin soporte del navegador se muestran inmediatamente.
- Los componentes usan secciones semánticas y diseño mobile-first.

## Configuración de entorno

La configuración real del endpoint es:

```text
RESEND_API_KEY=
RESEND_FROM=onboarding@resend.dev
CONTACT_TO=
EMAIL_DRY_RUN=false
```

El endpoint lee cada variable desde `env` de `cloudflare:workers` y, si no existe, desde `import.meta.env`. En local se leen desde `.env`. `.dev.vars` no funciona con la configuración actual: el adaptador solo carga de ahí los secretos declarados en un `cloudflare.config.ts`, que este proyecto no tiene. `.env` y `.dev.vars` están excluidos de Git. Nunca pongas secretos en Astro props, scripts del cliente o respuestas públicas.

## Decisiones y límites actuales

- No hay base de datos ni persistencia de formularios.
- No hay autenticación ni panel administrativo.
- La protección anti-spam (por ejemplo Turnstile o rate limiting) aún no está integrada.
- El despliegue en Cloudflare Workers con el adaptador 15 aún no está probado.
