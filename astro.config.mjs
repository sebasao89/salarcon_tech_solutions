// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://salarcontech.co',
  // Imágenes optimizadas en build (sharp); no requiere binding IMAGES en runtime.
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
