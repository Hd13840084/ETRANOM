/* v1099 same-origin Supabase route: Eron's phone reached Cloudflare and
   sent CORS preflights to Supabase, but the actual login/signup POSTs
   never arrived. Browser calls now stay on etranom.pages.dev/sb/* and
   Cloudflare forwards only Auth/REST for this exact project. This is
   deliberately not an open proxy: fixed upstream host, fixed service
   prefixes, fixed methods, allowlisted headers, no-store responses. */
const UPSTREAM = 'https://oqqhtctqzffglorurdhg.supabase.co';
const METHODS = new Set(['GET', 'HEAD', 'POST', 'PATCH', 'PUT', 'DELETE']);
const REQUEST_HEADERS = [
  'accept', 'accept-profile', 'apikey', 'authorization', 'content-profile',
  'content-type', 'prefer', 'range', 'range-unit', 'x-client-info',
  'x-supabase-api-version',
];
const RESPONSE_HEADERS = [
  'accept-ranges', 'content-range', 'content-type', 'location',
  'preference-applied', 'range', 'retry-after', 'www-authenticate',
  'x-total-count',
];

function jsonError(status, message) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-etranom-proxy': '1',
    },
  });
}

export async function onRequest(context) {
  const request = context.request;
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'access-control-allow-methods': 'GET, HEAD, POST, PATCH, PUT, DELETE, OPTIONS',
        'access-control-allow-headers': REQUEST_HEADERS.join(', '),
        'access-control-max-age': '86400',
        'cache-control': 'no-store',
        'x-etranom-proxy': '1',
      },
    });
  }
  if (!METHODS.has(request.method)) return jsonError(405, 'method not allowed');

  const rawParts = context.params && context.params.path;
  const parts = Array.isArray(rawParts) ? rawParts : String(rawParts || '').split('/');
  if (parts.length < 3 || !['auth', 'rest'].includes(parts[0]) || parts[1] !== 'v1') {
    return jsonError(404, 'not found');
  }
  for (const part of parts) {
    let decoded;
    try { decoded = decodeURIComponent(part); } catch { return jsonError(400, 'bad path'); }
    if (!decoded || decoded === '.' || decoded === '..' || /[\\/\0]/.test(decoded)) {
      return jsonError(400, 'bad path');
    }
  }

  const incoming = new URL(request.url);
  const upstream = new URL('/' + parts.map(encodeURIComponent).join('/') + incoming.search, UPSTREAM);
  if (upstream.origin !== UPSTREAM) return jsonError(400, 'bad upstream');

  const headers = new Headers();
  for (const name of REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }

  let response;
  try {
    response = await fetch(upstream, {
      method: request.method,
      headers,
      body: request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body,
      redirect: 'manual',
    });
  } catch {
    return jsonError(502, 'upstream unavailable');
  }

  const outHeaders = new Headers();
  for (const name of RESPONSE_HEADERS) {
    const value = response.headers.get(name);
    if (value !== null) outHeaders.set(name, value);
  }
  outHeaders.set('cache-control', 'no-store');
  outHeaders.set('x-etranom-proxy', '1');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: outHeaders,
  });
}
