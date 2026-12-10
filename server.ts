import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  fetchPapaCambridgePapers,
  fetchPapaCambridgeSessions,
  fetchUpstreamPdfWithFallback,
  isAllowedPdfProxyUrl,
} from './src/utils/papacambridge';
import {
  handleMockPdfApiRequest,
  type MockPdfStorageAdapter,
} from './src/utils/mockPdfServer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createLocalMockPdfStorage(baseDir: string): MockPdfStorageAdapter {
  const resolveConfined = (key: string): string => {
    const resolved = path.resolve(baseDir, key);
    if (!resolved.startsWith(baseDir + path.sep)) {
      throw new Error('Disallowed mock storage path');
    }
    return resolved;
  };

  return {
    async readJson<T>(key: string): Promise<T | null> {
      try {
        const raw = await fs.readFile(resolveConfined(key), 'utf8');
        return JSON.parse(raw) as T;
      } catch {
        return null;
      }
    },
    async writeJson(key: string, value: unknown): Promise<void> {
      const target = resolveConfined(key);
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, JSON.stringify(value, null, 2), 'utf8');
    },
    async readPdf(key: string) {
      try {
        const buf = await fs.readFile(resolveConfined(key));
        return { body: new Uint8Array(buf), size: buf.byteLength };
      } catch {
        return null;
      }
    },
    async writePdf(key: string, bytes: Uint8Array): Promise<void> {
      const target = resolveConfined(key);
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, bytes);
    },
    async deleteObject(key: string): Promise<void> {
      try {
        await fs.unlink(resolveConfined(key));
      } catch {
        // ignore missing file
      }
    },
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  const isProd = process.env.NODE_ENV === 'production';
  const mockStoreDir = path.resolve(__dirname, '.mock-pdfs-store');
  const localMockStorage = createLocalMockPdfStorage(mockStoreDir);

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.all(
    '/api/mock-pdfs/*',
    express.raw({ type: () => true, limit: '26mb' }),
    async (req, res) => {
      try {
        const fullUrl = `${req.protocol}://${req.get('host') || 'localhost:3000'}${req.originalUrl}`;
        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) {
          if (typeof v === 'string') headers.set(k, v);
          else if (Array.isArray(v)) headers.set(k, v.join(', '));
        }
        const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
        const rawBody =
          hasBody && Buffer.isBuffer(req.body)
            ? new Uint8Array(req.body)
            : undefined;

        const webReq = new Request(fullUrl, {
          method: req.method,
          headers,
          body: rawBody,
        });

        const apiRes = await handleMockPdfApiRequest({
          request: webReq,
          storage: localMockStorage,
          envAdminPin: process.env.MOCK_ADMIN_PIN,
          envSessionSecret: process.env.MOCK_SESSION_SECRET,
        });

        if (!apiRes) {
          res.status(404).json({ error: 'Not found' });
          return;
        }

        res.status(apiRes.status);
        apiRes.headers.forEach((value, key) => {
          res.setHeader(key, value);
        });
        const buf = Buffer.from(await apiRes.arrayBuffer());
        res.send(buf);
      } catch {
        res.status(500).json({ error: 'Mock PDF server error' });
      }
    }
  );

  app.get('/api/papacambridge/sessions', async (req, res) => {
    const rawSubject = typeof req.query.subject === 'string' ? req.query.subject : '0580';
    if (rawSubject !== '0580' && rawSubject !== '0606') {
      res.status(400).json({ error: 'Invalid subject parameter' });
      return;
    }
    const result = await fetchPapaCambridgeSessions(rawSubject);
    res.json({ subject: rawSubject, ...result });
  });

  app.get('/api/papacambridge/papers', async (req, res) => {
    const rawSubject = typeof req.query.subject === 'string' ? req.query.subject : '0580';
    if (rawSubject !== '0580' && rawSubject !== '0606') {
      res.status(400).json({ error: 'Invalid subject parameter' });
      return;
    }
    const session = typeof req.query.session === 'string' ? req.query.session : '2024-may-june';
    if (!/^[a-z0-9-]+$/i.test(session)) {
      res.status(400).json({ error: 'Invalid session parameter' });
      return;
    }
    const result = await fetchPapaCambridgePapers(session, rawSubject);
    res.json({ subject: rawSubject, ...result });
  });

  const pdfProxyCache = new Map<
    string,
    { bytes: Buffer; filename: string; expiresAt: number }
  >();
  let pdfProxyCacheBytes = 0;
  const PDF_PROXY_CACHE_MAX_BYTES = 50 * 1024 * 1024;
  const PDF_PROXY_CACHE_TTL_MS = 1000 * 60 * 30;

  app.get('/api/papacambridge/pdf', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedPdfProxyUrl(rawUrl);
    if (!parsed) {
      res.status(403).json({ error: 'Invalid or disallowed PDF archive URL' });
      return;
    }

    const cacheKey = parsed.toString();
    const cached = pdfProxyCache.get(cacheKey);
    if (cached && Date.now() < cached.expiresAt) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="${cached.filename}"`);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(cached.bytes);
      return;
    }
    if (cached) {
      pdfProxyCacheBytes -= cached.bytes.byteLength;
      pdfProxyCache.delete(cacheKey);
    }

    try {
      const upstream = await fetchUpstreamPdfWithFallback(parsed);

      if (!upstream.ok) {
        res.status(upstream.status).json({ error: `Upstream returned ${upstream.status}` });
        return;
      }

      const contentType = upstream.headers.get('content-type') || 'application/pdf';
      const arrayBuf = await upstream.arrayBuffer();
      const bytes = Buffer.from(arrayBuf);
      const head = bytes.subarray(0, 1024).toString('latin1');

      if (!head.includes('%PDF-')) {
        res.status(404).json({
          error: `Upstream returned ${contentType} instead of a PDF (this file may not exist in the archive).`,
        });
        return;
      }

      const filename = path.basename(parsed.pathname);
      if (bytes.byteLength <= 15 * 1024 * 1024) {
        while (
          pdfProxyCacheBytes + bytes.byteLength > PDF_PROXY_CACHE_MAX_BYTES &&
          pdfProxyCache.size > 0
        ) {
          const oldestKey = pdfProxyCache.keys().next().value;
          if (!oldestKey) break;
          const oldest = pdfProxyCache.get(oldestKey);
          if (oldest) pdfProxyCacheBytes -= oldest.bytes.byteLength;
          pdfProxyCache.delete(oldestKey);
        }
        pdfProxyCache.set(cacheKey, {
          bytes,
          filename,
          expiresAt: Date.now() + PDF_PROXY_CACHE_TTL_MS,
        });
        pdfProxyCacheBytes += bytes.byteLength;
      }

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(bytes);
    } catch {
      res.status(502).json({ error: 'Failed to retrieve PDF from upstream archive' });
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        setHeaders(res, filePath) {
          const base = path.basename(filePath);
          if (base === 'index.html' || base === 'sw.js') {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            res.setHeader('Pragma', 'no-cache');
          } else if (
            filePath.includes(`${path.sep}assets${path.sep}`) ||
            filePath.includes(`${path.sep}pdfjs${path.sep}`)
          ) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      if (
        req.path.startsWith('/assets/') ||
        req.path.startsWith('/pdfjs/') ||
        /\.(?:js|mjs|css|map|wasm)$/i.test(req.path)
      ) {
        res.status(404).setHeader('Cache-Control', 'no-store').type('text/plain').send('Asset not found');
        return;
      }
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cambridge 0580 Assistant listening on http://localhost:${PORT}`);
    // Pre-warm live PapaCambridge cache non-blockingly
    void fetchPapaCambridgeSessions();
    void fetchPapaCambridgePapers('2024-may-june');
  });
}

startServer();
