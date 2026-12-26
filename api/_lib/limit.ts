/** Lógica pura del límite de tiempo. El script Lua de store.ts aplica estas mismas reglas. */
export const LIMIT_SECONDS = 600
export const LIMIT_MS = LIMIT_SECONDS * 1000
export const WINDOW_MS = 24 * 60 * 60 * 1000
export const MAX_BEAT_MS = 15_000

export type BeatKind = 'start' | 'play' | 'exit'

export interface Counter {
  /** Inicio de la ventana de 24 h (ms). */
  start: number
  usedMs: number
}

export interface LimitStatus {
  usedSeconds: number
  limitSeconds: number
  unlockAt: number | null
  serverNow: number
  locked: boolean
}

export function isBeatKind(value: unknown): value is BeatKind {
  return value === 'start' || value === 'play' || value === 'exit'
}

export function activeCounter(counter: Counter | null, now: number): Counter | null {
  return counter && now < counter.start + WINDOW_MS ? counter : null
}

/** Milisegundos que se cobran por un latido. */
export function beatDelta(kind: BeatKind, last: number | null, now: number): number {
  if (kind === 'start' || last === null) return 0
  return Math.min(Math.max(now - last, 0), MAX_BEAT_MS)
}

/** La ventana se abre con el primer latido; sumar tiempo nunca cambia `start`. */
export function addTime(
  counter: Counter | null,
  kind: BeatKind,
  delta: number,
  now: number,
): Counter | null {
  const active = activeCounter(counter, now)
  if (!active && kind === 'exit' && delta === 0) return null
  const base = active ?? { start: now, usedMs: 0 }
  return { start: base.start, usedMs: Math.min(base.usedMs + delta, LIMIT_MS) }
}

export function combine(counters: (Counter | null)[], now: number): LimitStatus {
  const active = counters.flatMap((c) => activeCounter(c, now) ?? [])
  const exhausted = active.filter((c) => c.usedMs >= LIMIT_MS)
  const most = active.reduce<Counter | null>((a, c) => (!a || c.usedMs > a.usedMs ? c : a), null)
  const unlockAt = exhausted.length
    ? Math.max(...exhausted.map((c) => c.start + WINDOW_MS))
    : most
      ? most.start + WINDOW_MS
      : null
  return {
    usedSeconds: Math.floor((most?.usedMs ?? 0) / 1000),
    limitSeconds: LIMIT_SECONDS,
    unlockAt,
    serverNow: now,
    locked: exhausted.length > 0,
  }
}
