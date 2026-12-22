# Memoria de proyecto

Última actualización: 2026-12-21

## Estado actual

- Landing Astro 7 + Tailwind CSS 4.3 con `@astrojs/cloudflare` 15; el build se genera en `.cloudflare/output/`.
- `pnpm build` y `pnpm astro check` validados correctamente (TypeScript 6; `astro check` aún no admite la 7).
- El contacto usa Resend por HTTP y admite `EMAIL_DRY_RUN`; las variables se leen desde `cloudflare:workers`.
- Única skill local: `.agents/skills/modern-web-guidance`, copiada a mano (sin entrada en `skills-lock.json`).

## Pendientes

- Revisar el despliegue en Cloudflare: el adaptador 15 apunta a Workers y ya no genera `dist/`.
- Probar un envío real del formulario tras la migración.
- Actualizar `AGENTS.md`, `DESIGN.md` y `README.md`: aún describen Astro 5, `locals.runtime.env` y `nodemailer`.
- Considerar Turnstile o rate limiting para el formulario público.

## Regla de mantenimiento

Mantener este archivo corto. Registrar sólo cambios confirmados, avances y pendientes activos; quitar entradas cuando se resuelvan o queden documentadas de forma permanente en `DESIGN.md` o `README.md`.
