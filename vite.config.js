import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const pages = ['index.html', 'labs/index.html', 'learning/index.html', 'teacher-support/index.html', 'gallery/index.html', 'about/index.html', 'contact/index.html'];
const partials = Object.fromEntries(['head', 'header', 'footer'].map((name) => [name, resolve(root, `src/partials/${name}.html`)]));

export default defineConfig({
  base: '/',
  plugins: [{
    name: 'shared-page-layout',
    configureServer(server) {
      server.watcher.add(Object.values(partials));
      server.watcher.on('change', (file) => {
        if (Object.values(partials).includes(resolve(file))) server.ws.send({ type: 'full-reload' });
      });
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        const page = relative(root, context.filename).replaceAll('\\', '/');
        const currentPath = `/${page.replace(/index\.html$/, '')}`;
        return html
          .replace(/<!-- site:(head|header|footer) -->/g, (_, name) => readFileSync(partials[name], 'utf8'))
          .replace(/ data-nav="([^"]+)"/g, (_, path) => path === currentPath ? ' aria-current="page"' : '');
      },
    },
  }],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [page.replace('/index.html', '').replace('.html', ''), resolve(root, page)])),
    },
  },
});
