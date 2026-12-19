import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Development only: serves the Vercel functions in /api from the Vite dev server so the
 * forms and payment flow can be exercised locally with `npm run dev`.
 * In production Vercel runs these files natively.
 */
function apiDevServer(): Plugin {
  return {
    name: 'ijf-api-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();
        const url = new URL(req.url, 'http://localhost');
        const rel = url.pathname.replace(/^\/api\//, '').replace(/\/$/, '');
        const file = path.resolve(__dirname, 'api', `${rel}.ts`);
        if (rel.startsWith('_') || !existsSync(file)) {
          res.statusCode = 404;
          res.setHeader('content-type', 'application/json');
          return res.end(JSON.stringify({ error: 'Not found' }));
        }
        try {
          const { build } = await import('esbuild');
          const outfile = path.resolve(__dirname, 'node_modules/.ijf-api', `${rel}.mjs`);
          await build({ entryPoints: [file], outfile, bundle: true, platform: 'node', format: 'esm', logLevel: 'silent' });
          const mod = await import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
          const handler = mod[req.method || 'GET'];
          if (typeof handler !== 'function') {
            res.statusCode = 405;
            return res.end(JSON.stringify({ error: 'Method not allowed' }));
          }
          const chunks: Buffer[] = [];
          for await (const c of req) chunks.push(c as Buffer);
          const headers = new Headers();
          Object.entries(req.headers).forEach(([k, v]) => typeof v === 'string' && headers.set(k, v));
          const request = new Request(url.href, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method || '') ? undefined : Buffer.concat(chunks) });
          const response: Response = await handler(request);
          res.statusCode = response.status;
          response.headers.forEach((v, k) => res.setHeader(k, v));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (e) {
          console.error('[api-dev]', e);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Local API error' }));
        }
      });
    },
  };
}

/** Preloads the two primary variable fonts (latin subset) to avoid late font swaps. */
function preloadFonts(): Plugin {
  return {
    name: 'ijf-preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) => /(outfit|dm-sans)-latin-wght-normal-[\w-]+\.woff2$/.test(f));
        return files.map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' }, injectTo: 'head' as const }));
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  // expose non-VITE_ variables (server secrets) to the local API bridge only
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    plugins: [react(), apiDevServer(), preloadFonts()],
    resolve: { alias: { '@': path.resolve(__dirname, './src') } },
    server: { port: 5173, host: true },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
          },
        },
      },
    },
  };
});
