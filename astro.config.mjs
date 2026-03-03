// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  // site: "https://athubkl.kemenhub.go.id",
  // base: "/undangan-ramadhan",
  adapter: node({
    mode: 'standalone'
  }),
  server: {
    host: '0.0.0.0',
    // port: 3000,
  },
  vite: {
    plugins: [vanillaExtractPlugin(), tailwindcss()]
  }
});
