import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHUNK_RECOVERY_COOLDOWN_MS,
  buildCacheBustedUrl,
  isDynamicChunkLoadError,
  shouldAttemptChunkReload,
  stripReloadQueryParam,
} from './chunkRecovery';
import { handleWorkerRequest } from '../worker';

function makeMockStorage() {
  const map = new Map<string, string>();
  return {
    getItem(key: string) {
      return map.has(key) ? (map.get(key) ?? null) : null;
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

test('isDynamicChunkLoadError matches browser dynamic import & preload errors and ignores unrelated errors', () => {
  assert.equal(
    isDynamicChunkLoadError(
      new TypeError(
        'Failed to fetch dynamically imported module: https://igcse.rifkisnote.my.id/assets/NotesView-BhpLJFgU.js'
      )
    ),
    true
  );
  assert.equal(
    isDynamicChunkLoadError(new Error('Importing a module script failed.')),
    true
  );
  assert.equal(
    isDynamicChunkLoadError(
      new Error('error loading dynamically imported module: /assets/Foo.js')
    ),
    true
  );
  assert.equal(
    isDynamicChunkLoadError({ name: 'ChunkLoadError', message: 'Loading chunk 4 failed.' }),
    true
  );
  assert.equal(
    isDynamicChunkLoadError(new Error('Unable to preload CSS for /assets/style.css')),
    true
  );
  assert.equal(
    isDynamicChunkLoadError(new TypeError('Cannot read properties of undefined')),
    false
  );
  assert.equal(isDynamicChunkLoadError(null), false);
});

test('shouldAttemptChunkReload enforces 15s cooldown yet recovers cleanly after cooldown expires', () => {
  const storage = makeMockStorage();
  const t0 = 1_700_000_000_000;

  assert.equal(
    shouldAttemptChunkReload(t0, storage, 'https://igcse.rifkisnote.my.id/notes/0580/1/1.1'),
    true
  );
  // Immediately inside cooldown -> blocked to prevent infinite loop
  assert.equal(
    shouldAttemptChunkReload(
      t0 + 2_000,
      storage,
      'https://igcse.rifkisnote.my.id/notes/0580/1/1.1'
    ),
    false
  );
  // After 15s -> allowed again for future deployments in long-lived tabs
  assert.equal(
    shouldAttemptChunkReload(
      t0 + CHUNK_RECOVERY_COOLDOWN_MS + 100,
      storage,
      'https://igcse.rifkisnote.my.id/notes/0580/1/1.1'
    ),
    true
  );
});

test('buildCacheBustedUrl and stripReloadQueryParam preserve routes, queries, and hashes', () => {
  const busted = buildCacheBustedUrl(
    'https://igcse.rifkisnote.my.id/notes/0580/3/3.7?topic=3.7#worked-example',
    123456
  );
  assert.equal(
    busted,
    'https://igcse.rifkisnote.my.id/notes/0580/3/3.7?topic=3.7&__reload=123456#worked-example'
  );
  assert.equal(
    stripReloadQueryParam(busted),
    '/notes/0580/3/3.7?topic=3.7#worked-example'
  );
  assert.equal(
    stripReloadQueryParam('https://igcse.rifkisnote.my.id/notes/0580/3/3.7?topic=3.7'),
    null
  );
});

test('handleWorkerRequest returns 404 when missing /assets/*.js falls back to text/html and enforces no-store on HTML routes', async () => {
  const dummyCtx = {
    waitUntil: () => undefined,
  };

  // 1. Stale hashed JS chunk whose ASSETS binding would otherwise serve SPA index.html
  const staleRes = await handleWorkerRequest(
    new Request('https://igcse.rifkisnote.my.id/assets/NotesView-BhpLJFgU.js'),
    {
      ASSETS: {
        fetch: async () =>
          new Response('<!doctype html><html></html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          }),
      },
    },
    dummyCtx
  );
  assert.equal(staleRes.status, 404);
  assert.match(staleRes.headers.get('Content-Type') || '', /text\/plain/);
  assert.equal(staleRes.headers.get('CDN-Cache-Control'), 'no-store');

  // 2. Valid current JS chunk stays 200 untouched
  const validJsRes = await handleWorkerRequest(
    new Request('https://igcse.rifkisnote.my.id/assets/NotesView-VALID123.js'),
    {
      ASSETS: {
        fetch: async () =>
          new Response('export const NotesView = () => null;', {
            status: 200,
            headers: {
              'Content-Type': 'application/javascript; charset=utf-8',
              'Cache-Control': 'public, max-age=31536000, immutable',
            },
          }),
      },
    },
    dummyCtx
  );
  assert.equal(validJsRes.status, 200);
  assert.match(validJsRes.headers.get('Content-Type') || '', /application\/javascript/);

  // 3. HTML SPA route always gets strict no-store headers for both browser and Cloudflare CDN
  const htmlRouteRes = await handleWorkerRequest(
    new Request('https://igcse.rifkisnote.my.id/notes/0580/3/3.7'),
    {
      ASSETS: {
        fetch: async () =>
          new Response('<!doctype html><html></html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          }),
      },
    },
    dummyCtx
  );
  assert.equal(htmlRouteRes.status, 200);
  assert.equal(
    htmlRouteRes.headers.get('Cache-Control'),
    'no-cache, no-store, must-revalidate'
  );
  assert.equal(htmlRouteRes.headers.get('CDN-Cache-Control'), 'no-store');
  assert.equal(htmlRouteRes.headers.get('Pragma'), 'no-cache');
  assert.equal(htmlRouteRes.headers.get('Expires'), '0');
});
