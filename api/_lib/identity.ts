import { createHmac, randomUUID } from 'node:crypto'
import { ConfigError, type Keys } from './store.js'

export const COOKIE = 'klara_device'
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

const deployed = (env: NodeJS.ProcessEnv) =>
  env.VERCEL_ENV === 'production' || env.VERCEL_ENV === 'preview'

export function secret(env: NodeJS.ProcessEnv = process.env): string {
  if (env.LIMIT_SECRET) return env.LIMIT_SECRET
  if (deployed(env)) throw new ConfigError('Falta la variable LIMIT_SECRET.')
  return 'solo-para-desarrollo'
}

/** Cabeceras que fija Vercel; el cliente no puede falsearlas en un despliegue directo. */
export function clientIp(headers: Headers): string {
  const value =
    headers.get('x-vercel-forwarded-for') ??
    headers.get('x-real-ip') ??
    headers.get('x-forwarded-for')
  return value?.split(',')[0].trim() || '127.0.0.1'
}

/** IPv4 entera; en IPv6, el prefijo /64. */
export function normalizeIp(ip: string): string {
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip)
  if (mapped) return mapped[1]
  if (!ip.includes(':')) return ip
  const [head, tail] = ip.split('%')[0].split('::')
  const groups = head ? head.split(':') : []
  if (tail !== undefined) {
    const rest = tail ? tail.split(':') : []
    while (groups.length + rest.length < 8) groups.push('0')
    groups.push(...rest)
  }
  return (
    groups
      .slice(0, 4)
      .map((g) => parseInt(g || '0', 16).toString(16))
      .join(':') + '::/64'
  )
}

export const hmac = (value: string, key: string) =>
  createHmac('sha256', key).update(value).digest('hex')

export function readDevice(headers: Headers): string | null {
  const match = new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`).exec(headers.get('cookie') ?? '')
  return match && UUID.test(match[1]) ? match[1] : null
}

export interface Identity {
  keys: Keys
  /** Cabecera Set-Cookie si el dispositivo aún no tenía identificador. */
  setCookie: string | null
}

export function identify(request: Request, env: NodeJS.ProcessEnv = process.env): Identity {
  const key = secret(env)
  const ip = normalizeIp(clientIp(request.headers))
  const existing = readDevice(request.headers)
  // Sin cookie (o con las cookies bloqueadas) se identifica el dispositivo por IP y navegador,
  // para que el tiempo se siga descontando.
  const device = hmac(existing ?? `anon:${ip}:${request.headers.get('user-agent') ?? ''}`, key)

  let setCookie: string | null = null
  if (!existing) {
    const secure = deployed(env) || new URL(request.url).protocol === 'https:'
    setCookie = `${COOKIE}=${randomUUID()}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${
      secure ? '; Secure' : ''
    }`
  }

  return {
    keys: {
      counters: [`klara:device:${device}`, `klara:ip:${hmac(ip, key)}`],
      last: `klara:last:${device}`,
    },
    setCookie,
  }
}
