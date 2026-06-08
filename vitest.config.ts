/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,js,mjs}', 'astro.config.mjs'],
      reporter: ['text', 'text-summary', 'json-summary'],
    },
  },
});
