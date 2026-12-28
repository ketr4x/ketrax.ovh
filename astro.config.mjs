import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ketrax.ovh',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
