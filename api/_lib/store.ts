import { Redis } from '@upstash/redis'
import {
  activeCounter,
  addTime,
  beatDelta,
  LIMIT_MS,
  MAX_BEAT_MS,
  WINDOW_MS,
  type BeatKind,
  type Counter,
} from './limit.js'

export interface Keys {
  /** Contador del dispositivo y contador de la IP. */
  counters: [string, string]
  /** Último latido de este dispositivo. */
  last: string
}

export interface Store {
  read(keys: Keys, now: number): Promise<(Counter | null)[]>
  beat(keys: Keys, kind: BeatKind, now: number): Promise<(Counter | null)[]>
}

export function memoryStore(): Store & { dump(): [string, unknown][] } {
  const counters = new Map<string, Counter>()
  const lasts = new Map<string, number>()

  return {
    async read(keys, now) {
      return keys.counters.map((key) => activeCounter(counters.get(key) ?? null, now))
    },
    async beat(keys, kind, now) {
      const delta = beatDelta(kind, lasts.get(keys.last) ?? null, now)
      if (kind === 'exit') lasts.delete(keys.last)
      else lasts.set(keys.last, now)
      return keys.counters.map((key) => {
        const next = addTime(counters.get(key) ?? null, kind, delta, now)
        if (next) counters.set(key, next)
        return next
      })
    },
    dump: () => [...counters, ...lasts],
  }
}

// KEYS: último latido, contador de dispositivo, contador de IP. ARGV: tipo, ahora (ms).
export const BEAT_SCRIPT = `
local kind, now = ARGV[1], tonumber(ARGV[2])
local last = tonumber(redis.call('GET', KEYS[1]))
local delta = 0
if kind ~= 'start' and last then
  delta = math.min(math.max(now - last, 0), ${MAX_BEAT_MS})
end
if kind == 'exit' then
  redis.call('DEL', KEYS[1])
else
  redis.call('SET', KEYS[1], ARGV[2], 'PX', ${WINDOW_MS})
end
local out = {}
for i = 2, 3 do
  local start = tonumber(redis.call('HGET', KEYS[i], 'start'))
  if start and now >= start + ${WINDOW_MS} then
    redis.call('DEL', KEYS[i])
    start = nil
  end
  if not start and (kind ~= 'exit' or delta > 0) then
    redis.call('HSET', KEYS[i], 'start', ARGV[2], 'used', 0)
    redis.call('PEXPIRE', KEYS[i], ${WINDOW_MS})
    start = now
  end
  if start then
    local used = math.min(tonumber(redis.call('HGET', KEYS[i], 'used')) + delta, ${LIMIT_MS})
    redis.call('HSET', KEYS[i], 'used', used)
    out[#out + 1] = { start, used }
  else
    out[#out + 1] = { 0, -1 }
  end
end
return out
`

export const READ_SCRIPT = `
local out = {}
for i = 1, 2 do
  local values = redis.call('HMGET', KEYS[i], 'start', 'used')
  if values[1] then
    out[#out + 1] = { tonumber(values[1]), tonumber(values[2]) }
  else
    out[#out + 1] = { 0, -1 }
  end
end
return out
`

type Reply = [number, number][]

const toCounters = (reply: Reply): (Counter | null)[] =>
  reply.map(([start, usedMs]) => (Number(usedMs) < 0 ? null : { start: +start, usedMs: +usedMs }))

export interface Evaluator {
  eval(script: string, keys: string[], args: string[]): Promise<unknown>
}

export function redisStore(redis: Evaluator): Store {
  return {
    async read(keys, now) {
      const reply = (await redis.eval(READ_SCRIPT, keys.counters, [])) as Reply
      return toCounters(reply).map((c) => activeCounter(c, now))
    },
    async beat(keys, kind, now) {
      const reply = await redis.eval(
        BEAT_SCRIPT,
        [keys.last, ...keys.counters],
        [kind, String(now)],
      )
      return toCounters(reply as Reply)
    },
  }
}

export class ConfigError extends Error {}

let cached: Store | undefined

export function getStore(env: NodeJS.ProcessEnv = process.env): Store {
  if (cached) return cached
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL
  const token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN
  if (url && token) {
    cached = redisStore(new Redis({ url, token }) as Evaluator)
  } else if (env.VERCEL_ENV === 'production' || env.VERCEL_ENV === 'preview') {
    throw new ConfigError('Falta Redis: define KV_REST_API_URL y KV_REST_API_TOKEN.')
  } else {
    cached = memoryStore()
  }
  return cached
}
