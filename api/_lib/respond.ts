import { identify } from './identity.js'
import { combine, type Counter } from './limit.js'
import { ConfigError, getStore, type Keys, type Store } from './store.js'

export function json(body: unknown, status = 200, cookie?: string | null): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  if (cookie) headers.set('Set-Cookie', cookie)
  return new Response(JSON.stringify(body), { status, headers })
}

export async function withLimit(
  request: Request,
  run: (store: Store, keys: Keys, now: number) => Promise<(Counter | null)[]>,
): Promise<Response> {
  try {
    const { keys, setCookie } = identify(request)
    const now = Date.now()
    const counters = await run(getStore(), keys, now)
    return json(combine(counters, now), 200, setCookie)
  } catch (error) {
    if (error instanceof ConfigError) return json({ error: error.message }, 500)
    // Sin detalles de la petición: la IP nunca se escribe en los logs.
    console.error('limit:', error instanceof Error ? error.message : 'error desconocido')
    return json({ error: 'No se pudo consultar el tiempo de juego.' }, 503)
  }
}
