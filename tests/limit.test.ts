// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'

const T0 = new Date('2026-05-01T10:00:00Z').getTime()
const DAY = 24 * 60 * 60 * 1000

type Api = {
  status: (ip?: string, cookie?: string) => Promise<Reply>
  beat: (type: string, ip?: string, cookie?: string) => Promise<Reply>
}
interface Reply {
  usedSeconds: number
  limitSeconds: number
  unlockAt: number | null
  serverNow: number
  locked: boolean
}

const device = (n: number) => `klara_device=00000000-0000-4000-8000-00000000000${n}`

function request(path: string, ip: string, cookie: string, body?: unknown) {
  return new Request(`https://klara.test${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'x-vercel-forwarded-for': ip, cookie },
    body: body ? JSON.stringify(body) : undefined,
  })
}

let api: Api

beforeEach(async () => {
  vi.resetModules()
  vi.useFakeTimers()
  vi.setSystemTime(T0)
  const { GET } = await import('../api/status')
  const { POST } = await import('../api/heartbeat')
  api = {
    status: async (ip = '203.0.113.7', cookie = device(1)) =>
      (await GET(request('/api/status', ip, cookie))).json() as Promise<Reply>,
    beat: async (type, ip = '203.0.113.7', cookie = device(1)) =>
      (await POST(request('/api/heartbeat', ip, cookie, { type }))).json() as Promise<Reply>,
  }
})

/** Juega `seconds` con latidos cada 10 s. */
async function play(seconds: number, ip?: string, cookie?: string) {
  await api.beat('start', ip, cookie)
  let reply!: Reply
  for (let left = seconds; left > 0; left -= 10) {
    vi.advanceTimersByTime(Math.min(10, left) * 1000)
    reply = await api.beat('play', ip, cookie)
  }
  await api.beat('exit', ip, cookie)
  return reply
}

describe('límite de 10 minutos cada 24 horas', () => {
  it('pedir el estado no abre la ventana', async () => {
    expect(await api.status()).toEqual({
      usedSeconds: 0,
      limitSeconds: 600,
      unlockAt: null,
      serverNow: T0,
      locked: false,
    })
  })

  it('se bloquea a los 600 s y se desbloquea a las 24 h del primer juego', async () => {
    expect((await play(590)).locked).toBe(false)
    const reply = await play(10)
    expect(reply).toMatchObject({ usedSeconds: 600, locked: true, unlockAt: T0 + DAY })
    vi.setSystemTime(T0 + DAY - 1)
    expect((await api.status()).locked).toBe(true)
    vi.setSystemTime(T0 + DAY)
    expect(await api.status()).toMatchObject({ usedSeconds: 0, locked: false, unlockAt: null })
  })

  it('sumar tiempo no alarga la ventana', async () => {
    await play(10)
    vi.advanceTimersByTime(5 * 60 * 60 * 1000)
    expect((await play(10)).unlockAt).toBe(T0 + DAY)
  })

  it('bloquea si se agota la IP, aunque el dispositivo sea nuevo', async () => {
    await play(600)
    expect((await api.status('203.0.113.7', device(2))).locked).toBe(true)
  })

  it('bloquea si se agota el dispositivo, aunque cambie la IP', async () => {
    await play(600)
    expect((await api.status('198.51.100.20', device(1))).locked).toBe(true)
  })

  it('dos dispositivos en la misma IP consumen juntos el tiempo de la IP', async () => {
    await api.beat('start', undefined, device(1))
    await api.beat('start', undefined, device(2))
    for (let i = 0; i < 30; i++) {
      vi.advanceTimersByTime(10_000)
      await api.beat('play', undefined, device(1))
      await api.beat('play', undefined, device(2))
    }
    expect((await api.status(undefined, device(3))).locked).toBe(true)
  })

  it('no descuenta dos veces el mismo tramo de un dispositivo', async () => {
    await api.beat('start')
    vi.advanceTimersByTime(10_000)
    await api.beat('play')
    expect((await api.beat('play')).usedSeconds).toBe(10)
  })

  it('un latido suma 15 s como máximo y el de inicio no suma', async () => {
    await api.beat('start')
    vi.advanceTimersByTime(60_000)
    expect((await api.beat('play')).usedSeconds).toBe(15)
    vi.advanceTimersByTime(60_000)
    expect((await api.beat('start')).usedSeconds).toBe(15)
  })

  it('tras una salida el siguiente latido no arrastra tiempo', async () => {
    await play(10)
    vi.advanceTimersByTime(8000)
    expect((await api.beat('play')).usedSeconds).toBe(10)
  })

  it('sin cookie el tiempo se sigue descontando', async () => {
    await play(30, '203.0.113.9', '')
    expect((await api.status('203.0.113.9', '')).usedSeconds).toBe(30)
  })

  it('rechaza un tipo de latido desconocido', async () => {
    const { POST } = await import('../api/heartbeat')
    const response = await POST(request('/api/heartbeat', '203.0.113.7', '', { type: 'reset' }))
    expect(response.status).toBe(400)
  })

  it('crea la cookie segura y no deja cachear la respuesta', async () => {
    const { GET } = await import('../api/status')
    const response = await GET(request('/api/status', '203.0.113.7', ''))
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(response.headers.get('set-cookie')).toMatch(/HttpOnly; SameSite=Lax; Secure/)
  })

  it('en producción sin secreto responde con un error claro', async () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    const { GET } = await import('../api/status')
    const response = await GET(request('/api/status', '203.0.113.7', ''))
    expect(response.status).toBe(500)
    expect(await response.json()).toEqual({ error: 'Falta la variable LIMIT_SECRET.' })
    vi.stubEnv('LIMIT_SECRET', 'x')
    const second = await GET(request('/api/status', '203.0.113.7', ''))
    expect(await second.json()).toMatchObject({ error: expect.stringContaining('Falta Redis') })
    vi.unstubAllEnvs()
  })
})

describe('privacidad de la IP', () => {
  it('la misma IP da el mismo HMAC y en claro no se guarda', async () => {
    const { identify, normalizeIp } = await import('../api/_lib/identity')
    const { memoryStore } = await import('../api/_lib/store')
    const make = () => identify(request('/api/status', '203.0.113.7', device(1))).keys
    expect(make().counters[1]).toBe(make().counters[1])

    const store = memoryStore()
    await store.beat(make(), 'start', T0)
    expect(JSON.stringify(store.dump())).not.toContain('203.0.113.7')

    expect(normalizeIp('2001:db8:abcd:12:1:2:3:4')).toBe('2001:db8:abcd:12::/64')
    expect(normalizeIp('2001:0db8:abcd:0012::9')).toBe('2001:db8:abcd:12::/64')
    expect(normalizeIp('2001:db8::1')).toBe('2001:db8:0:0::/64')
    expect(normalizeIp('::ffff:203.0.113.7')).toBe('203.0.113.7')
  })
})
