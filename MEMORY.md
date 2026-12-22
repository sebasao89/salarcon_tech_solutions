# Memoria de proyecto

Última actualización: 2026-12-21

## Estado actual

- Landing Astro 7 + Tailwind CSS 4.3 con `@astrojs/cloudflare` 15; el build se genera en `.cloudflare/output/`.
- `pnpm build` y `pnpm astro check` validados correctamente (TypeScript 6; `astro check` aún no admite la 7).
- El contacto usa Resend por HTTP y admite `EMAIL_DRY_RUN`; las variables se leen desde `cloudflare:workers`.
- Única skill local: `.agents/skills/modern-web-guidance`, copiada a mano (sin entrada en `skills-lock.json`).

## Pendientes

- Migrar el despliegue a Cloudflare Workers: el adaptador 15 no admite Pages ni genera `dist/`. Confirmar que el Worker recibe las variables.
- Probar un envío real del formulario tras la migración.
- Considerar Turnstile o rate limiting para el formulario público.

## Regla de mantenimiento

Mantener este archivo corto. Registrar sólo cambios confirmados, avances y pendientes activos; quitar entradas cuando se resuelvan o queden documentadas de forma permanente en `DESIGN.md` o `README.md`.
