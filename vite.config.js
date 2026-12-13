import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.BOOKSTORE_BASE_PATH || '/',
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && /\buse client\b/.test(warning.message)) return;
        warn(warning);
      },
      input: {
        bookstore: resolve(import.meta.dirname, 'index.html'),
        materialTodo: resolve(import.meta.dirname, 'material-todo.html'),
        testingTodo: resolve(import.meta.dirname, 'testing-todo.html'),
      },
    },
  },
  test: { environment: 'jsdom' },
});
