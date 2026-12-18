import type { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

async function proxy(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const [resource, action] = path;
  const { method } = request;
  const allowed = (
    path.length === 1 && (
      (resource === 'me' && method === 'GET') ||
      (resource === 'students' && ['GET', 'POST'].includes(method))
    )
  ) || (
    path.length === 2 && (
      (resource === 'auth' && method === 'POST' && ['student', 'google', 'logout'].includes(action)) ||
      (resource === 'students' && ['PATCH', 'DELETE'].includes(method) && action.includes('@')) ||
      (resource === 'mind-game' && method === 'POST' && ['start', 'answer', 'next', 'end'].includes(action))
    )
  ) || (
    path.length === 3 && resource === 'mind-game' && action === 'leaderboard' &&
    method === 'GET' && ['en', 'fr'].includes(path[2])
  );

  if (!allowed) return Response.json({ detail: 'Endpoint not found.' }, { status: 404 });
  // An anonymous session check does not need to wait for the backend to start.
  if (resource === 'me' && !request.cookies.get('academy_session')?.value) {
    return Response.json({ detail: 'Please sign in' }, {
      status: 401,
      headers: { 'cache-control': 'no-store' },
    });
  }
  if (method !== 'GET') {
    const host = request.headers.get('host');
    const protocol = request.headers.get('x-forwarded-proto') === 'https' ? 'https:' : request.nextUrl.protocol;
    if (!host || request.headers.get('origin') !== protocol + '//' + host) {
      return Response.json({ detail: 'Invalid request origin.' }, { status: 403 });
    }
  }

  const base = process.env.BACKEND_URL;
  const secret = process.env.PROXY_SECRET;
  if (!base || !secret) return Response.json({ detail: 'Service not configured.' }, { status: 503 });

  try {
    const upstream = await fetch(base.replace(/\/$/, '') + '/' + path.map(encodeURIComponent).join('/'), {
      method,
      headers: {
        'content-type': 'application/json',
        cookie: request.headers.get('cookie') || '',
        'x-proxy-secret': secret,
      },
      body: method === 'GET' ? undefined : await request.text(),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(55000),
    });
    const headers = new Headers({ 'content-type': 'application/json', 'cache-control': 'no-store' });
    const cookie = upstream.headers.get('set-cookie');
    if (cookie) headers.set('set-cookie', cookie);
    return new Response(await upstream.text(), { status: upstream.status, headers });
  } catch {
    return Response.json({ detail: 'Service temporarily unavailable. Please retry.' }, { status: 503 });
  }
}

export { proxy as GET, proxy as POST, proxy as PATCH, proxy as DELETE };
