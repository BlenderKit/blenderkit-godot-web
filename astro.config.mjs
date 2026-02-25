import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: 'https://blenderkit.github.io',
  base: '/blenderkit-godot-web',
  vite: {
    plugins: [tailwindcss()],
  },
});
