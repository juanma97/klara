// @vitest-environment node
/**
 * Comprueba que los scripts Lua se comportan igual que la versión en memoria.
 * Necesita un Redis: REDIS_TEST_URL=redis://localhost:6379 npm test
 */
import { createClient } from 'redis'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { BeatKind } from '../api/_lib/limit'
import { memoryStore, redisStore, type Keys } from '../api/_lib/store'

const url = process.env.REDIS_TEST_URL

describe.skipIf(!url)('Redis', () => {
  const client = createClient({ url })
  const redis = redisStore({
    eval: (script, keys, args) => client.eval(script, { keys, arguments: args }),
  })
  const run = `test:${Date.now()}`
  const keys = (device: number): Keys => ({
    counters: [`${run}:device:${device}`, `${run}:ip`],
    last: `${run}:last:${device}`,
  })

  beforeAll(async () => {
    await client.connect()
  })
  afterAll(async () => {
    const created = await client.keys(`${run}:*`)
    if (created.length) await client.del(created)
    await client.close()
  })

  it('da los mismos resultados que la memoria', async () => {
    const memory = memoryStore()
    const kinds: BeatKind[] = ['start', 'play', 'play', 'play', 'exit']
    const gaps = [0, 900, 10_000, 14_999, 40_000]
    let now = Date.now()
    let seed = 7
    const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n
    for (let i = 0; i < 400; i++) {
      now += i === 300 ? 25 * 60 * 60 * 1000 : gaps[random(gaps.length)]
      const who = keys(random(2))
      const kind = kinds[random(kinds.length)]
      expect(await redis.beat(who, kind, now)).toEqual(await memory.beat(who, kind, now))
      expect(await redis.read(who, now)).toEqual(await memory.read(who, now))
    }
  })

  it('crea los contadores con caducidad de 24 h que no se renueva', async () => {
    const who: Keys = { counters: [`${run}:d`, `${run}:i`], last: `${run}:l` }
    const now = Date.now()
    await redis.beat(who, 'start', now)
    const first = await client.pTTL(`${run}:d`)
    await new Promise((resolve) => setTimeout(resolve, 50))
    await redis.beat(who, 'play', now + 10_000)
    const second = await client.pTTL(`${run}:d`)
    expect(first).toBeGreaterThan(86_000_000)
    expect(second).toBeLessThan(first)
  })
})
