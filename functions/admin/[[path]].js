// The temporary homepage login only opens a link to the separately authenticated dashboard.
const demoCredentialHash = '8da193366e1554c08b2870c50f737b9587c3372b656151c4a96028af26f51334';

async function accepted(authorization) {
  const [scheme, credential] = (authorization ?? '').split(' ');
  if (scheme.toLowerCase() !== 'basic' || !credential || credential.length > 256) return false;
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(atob(credential)));
    const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    return hex === demoCredentialHash;
  } catch {
    return false;
  }
}

export async function onRequest({ request, next }) {
  const headers = { 'Cache-Control': 'no-store' };
  if (!await accepted(request.headers.get('Authorization'))) {
    return new Response('Admin login required.', {
      status: 401,
      headers: { ...headers, 'WWW-Authenticate': 'Basic realm="JW Admin", charset="UTF-8"' },
    });
  }

  const asset = await next();
  const response = new Response(asset.body, asset);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
