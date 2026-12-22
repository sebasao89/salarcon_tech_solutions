# Memoria de proyecto

Última actualización: 2026-10-09

## Estado actual

- Landing Astro 5 + Tailwind CSS 4 funcionando con adaptador Cloudflare.
- `pnpm build` validado correctamente.
- El contacto usa Resend por HTTP y admite `EMAIL_DRY_RUN`.
- Documentación sincronizada en `AGENTS.md`, `DESIGN.md` y `README.md`.
- Skills locales auxiliares eliminadas; `skills-lock.json` quedó sin entradas.

## Pendientes

- Añadir `@astrojs/check` y `typescript` como dependencias de desarrollo para habilitar `pnpm astro check`.
- Evaluar la eliminación de `nodemailer` si no existe código consumidor.
- Considerar Turnstile o rate limiting para el formulario público.

## Regla de mantenimiento

Mantener este archivo corto. Registrar sólo cambios confirmados, avances y pendientes activos; quitar entradas cuando se resuelvan o queden documentadas de forma permanente en `DESIGN.md` o `README.md`.
