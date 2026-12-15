import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Runs api/contact.js locally during `npm run dev` (on Vercel it runs as a serverless function).
const devApi = (env) => ({
  name: 'dev-api',
  configureServer(server) {
    Object.assign(process.env, env);
    server.middlewares.use('/api/contact', async (req, res) => {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
      res.status = (c) => { res.statusCode = c; return res; };
      res.json = (o) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
      const { default: handler } = await server.ssrLoadModule('/api/contact.js');
      try { await handler(req, res); } catch (e) { console.error(e); res.status(500).json({ error: 'Server error' }); }
    });
  },
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), devApi(loadEnv(mode, process.cwd(), ''))],
}));
