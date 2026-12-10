import {
  handleApiRequest,
  type WorkerApiEnv,
  type WorkerExecutionContext,
} from './utils/workerApi';

interface AssetsFetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface WorkerEnv extends WorkerApiEnv {
  ASSETS: AssetsFetcher;
}

const STATIC_ASSET_EXT_RE =
  /\.(?:js|mjs|css|map|wasm|png|jpe?g|svg|webp|ico|woff2?|ttf|eot|json|webmanifest|pdf)$/i;

function isStaticAssetPath(pathname: string): boolean {
  return (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/pdfjs/') ||
    pathname.startsWith('/src/assets/') ||
    STATIC_ASSET_EXT_RE.test(pathname)
  );
}

export async function handleWorkerRequest(
  request: Request,
  env: WorkerEnv,
  ctx: WorkerExecutionContext
): Promise<Response> {
  const apiResponse = await handleApiRequest(request, fetch, env, ctx);
  if (apiResponse) {
    return apiResponse;
  }

  const url = new URL(request.url);
  const assetResponse = await env.ASSETS.fetch(request);
  const contentType = (assetResponse.headers.get('content-type') || '').toLowerCase();

  // Never allow SPA fallback to serve index.html when a missing hashed JS/CSS asset is requested!
  if (
    isStaticAssetPath(url.pathname) &&
    contentType.includes('text/html') &&
    url.pathname !== '/index.html'
  ) {
    return new Response('Static asset not found for this deployment.', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'CDN-Cache-Control': 'no-store',
      },
    });
  }

  // Force no-store on all HTML documents and sw.js so browsers and CDN edge always see the latest chunk manifest
  if (
    contentType.includes('text/html') ||
    url.pathname === '/' ||
    url.pathname === '/index.html' ||
    url.pathname === '/sw.js'
  ) {
    const headers = new Headers(assetResponse.headers);
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    headers.set('CDN-Cache-Control', 'no-store');
    headers.set('Pragma', 'no-cache');
    headers.set('Expires', '0');
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  }

  return assetResponse;
}

export default {
  async fetch(
    request: Request,
    env: WorkerEnv,
    ctx: WorkerExecutionContext
  ): Promise<Response> {
    return handleWorkerRequest(request, env, ctx);
  },
};
