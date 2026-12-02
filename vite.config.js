import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // The site is published at https://akash1671998.github.io/Akash-Portfolio/,
  // so every asset URL needs that prefix. Change this if the repo is renamed.
  // (For a user site named Akash1671998.github.io, set this back to '/'.)
  base: '/Akash-Portfolio/',
});
