import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Emits sw.js from pwa/sw.js with the list of files to keep offline. The
 * version is a hash of everything it caches, so any change ships a new cache.
 */
function serviceWorker(): Plugin {
  return {
    name: 'odograph-service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const source = readFileSync('pwa/sw.js', 'utf8');
      const publicFiles = readdirSync('public');
      const hash = createHash('sha256').update(source);
      for (const name of publicFiles) hash.update(name).update(readFileSync(`public/${name}`));
      for (const [name, file] of Object.entries(bundle)) {
        hash.update(name).update(file.type === 'chunk' ? file.code : file.source);
      }

      const built = Object.keys(bundle).filter((name) => name !== 'index.html');
      const files = ['./', ...built, ...publicFiles];
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: source
          .replace('__FILES__', JSON.stringify(files))
          .replace('__VERSION__', JSON.stringify(hash.digest('hex').slice(0, 12))),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), serviceWorker()],
  // Relative asset paths, so the build works under a subpath such as
  // GitHub Pages' /Odograph/ as well as at a domain root.
  base: './',
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});
