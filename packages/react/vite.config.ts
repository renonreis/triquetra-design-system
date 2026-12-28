import { basename, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import pkg from './package.json' with { type: 'json' };

const externals = [...Object.keys(pkg.dependencies), 'react', 'react-dom', 'react/jsx-runtime'];

// Library build. CSS is built separately by the Tailwind CLI (see `build:css`).
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es'],
      // No folders: an app with its own Tailwind looks for our classes in `dist/*.js` (README).
      fileName: (_format, name) => `${basename(name)}.js`,
    },
    rolldownOptions: {
      external: (id) => externals.some((dep) => id === dep || id.startsWith(`${dep}/`)),
      output: {
        // One file per module, so an app gets only the components it uses. From a single file, a
        // bundler takes them all: it cannot tell that a call such as `tv()` is safe to leave out.
        preserveModules: true,
        // Every component relies on React context or hooks (Ark UI), so its file is a client module.
        // The directive lets React Server Components frameworks (Next.js App Router) import it from
        // server files. The entry only exports the others: with the directive there too, a page of
        // Next.js would get every component.
        banner: ({ isEntry }) => (isEntry ? '' : "'use client';"),
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
