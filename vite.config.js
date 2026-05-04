import { defineConfig } from 'vite';
import viteFileInclude from 'vite-file-include';

export default defineConfig({
  base: '/DiagramasFlujo/',
  plugins: [
    viteFileInclude()
  ]
});
