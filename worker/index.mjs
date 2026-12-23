const API_PREFIX = '/api/';
import { tryDirectApi } from './direct-api.mjs';

function isApiRequest(pathname) {
  return pathname === '/api' || pathname.startsWith(API_PREFIX);
}

function buildApiUrl(request, originApi) {
  const requestUrl = new URL(request.url);
  const origin = new URL(originApi);
  origin.pathname = requestUrl.pathname;
  origin.search = requestUrl.search;
  return origin;
}

export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url);

    if (isApiRequest(requestUrl.pathname)) {
      try {
        const directResponse = await tryDirectApi(request, env);
        if (directResponse) return directResponse;
      } catch (error) {
        return new Response(JSON.stringify({ message: error?.message || 'Error en la API serverless.' }), {
          status: 500,
          headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-cfbc-api': 'direct' },
        });
      }
      return new Response(JSON.stringify({ message: 'Ruta API no implementada en el Worker.' }), {
        status: 404,
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-cfbc-api': 'direct' },
      });
    }

    const response = await env.ASSETS.fetch(request);
    // El shell contiene el nombre hashado del bundle; nunca debe quedar una
    // versión anterior del portal en una pestaña nueva después de un deploy.
    if (request.method === 'GET' && requestUrl.pathname === '/') {
      const headers = new Headers(response.headers);
      headers.set('cache-control', 'no-store, no-cache, must-revalidate');
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }
    return response;
  },
};
