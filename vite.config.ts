import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    // ikasbot/ (npm run entregar -- --preparar, solo del profesorado) puede tener otra copia de los tests: fuera
    exclude: [...configDefaults.exclude, 'ikasbot/**'],
    setupFiles: './tests/setup.ts',
    // Los tests de tipos (bonus de TypeScript) solo se ejecutan con `npm run test:tipos`
    typecheck: {
      include: ['tests/**/*.test-d.ts'],
      tsconfig: './tsconfig.test.json',
      // tsc revisa todo el proyecto: sin esto, los tipos de otras tareas aún sin hacer
      // saldrían como errores sueltos al entregar una tarea
      ignoreSourceErrors: true,
      exclude: [...configDefaults.typecheck.exclude, 'ikasbot/**'],
    },
  },
});
