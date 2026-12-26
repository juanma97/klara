import type { IncomingMessage } from 'node:http'
import { createServer, type Plugin, type PreviewServer, type ViteDevServer } from 'vite'

/** Sirve /api en `npm run dev` y `npm run preview`, sin necesidad de la CLI de Vercel. */
export function devApi(): Plugin {
  const routes: Record<string, { method: 'GET' | 'POST'; file: string }> = {
    '/api/status': { method: 'GET', file: '/api/status.ts' },
    '/api/heartbeat': { method: 'POST', file: '/api/heartbeat.ts' },
  }

  async function toRequest(req: IncomingMessage): Promise<Request> {
    const chunks: Buffer[] = []
    for await (const chunk of req) chunks.push(chunk as Buffer)
    const headers = new Headers()
    for (const [name, value] of Object.entries(req.headers)) {
      if (typeof value === 'string') headers.set(name, value)
    }
    const body = req.method === 'POST' ? Buffer.concat(chunks).toString() : undefined
    return new Request(`http://${req.headers.host ?? 'localhost'}${req.url}`, {
      method: req.method,
      headers,
      body,
    })
  }

  let loader: Promise<ViteDevServer> | undefined
  const load = async (server: ViteDevServer | PreviewServer, file: string) => {
    if ('ssrLoadModule' in server) return server.ssrLoadModule(file)
    loader ??= createServer({
      configFile: false,
      appType: 'custom',
      server: { middlewareMode: true, ws: false },
    })
    return (await loader).ssrLoadModule(file)
  }

  /** Solo con E2E=1 en local: permite a las pruebas adelantar el reloj del servidor. */
  function testClock(server: ViteDevServer | PreviewServer) {
    const realNow = Date.now.bind(Date)
    let offset = 0
    Date.now = () => realNow() + offset
    server.middlewares.use('/__test/advance', (req, res) => {
      offset += Number(new URL(req.url ?? '', 'http://localhost').searchParams.get('ms'))
      res.end('ok')
    })
  }

  function serve(server: ViteDevServer | PreviewServer) {
    if (process.env.E2E) testClock(server)
    server.middlewares.use((req, res, next) => {
      const route = routes[(req.url ?? '').split('?')[0]]
      if (!route || req.method !== route.method) return next()
      void (async () => {
        const mod = (await load(server, route.file)) as Record<
          string,
          (request: Request) => Promise<Response>
        >
        const response = await mod[route.method](await toRequest(req))
        res.statusCode = response.status
        response.headers.forEach((value, name) => res.setHeader(name, value))
        res.end(await response.text())
      })().catch(next)
    })
  }

  return { name: 'klara-dev-api', configureServer: serve, configurePreviewServer: serve }
}
