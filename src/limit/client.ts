import type { BeatKind, LimitStatus } from '../../api/_lib/limit'

export interface Snapshot {
  status: LimitStatus
  /** Reloj del dispositivo cuando se calculó `status`; solo sirve para medir lo transcurrido. */
  savedAt: number
}

const STORAGE_KEY = 'klara.limit'
const DAY_MS = 24 * 60 * 60 * 1000
const MAX_STEP_MS = 15_000

export const freshSnapshot = (now: number): Snapshot => ({
  status: { usedSeconds: 0, limitSeconds: 600, unlockAt: null, serverNow: now, locked: false },
  savedAt: now,
})

/** Avanza la última respuesta hasta `now` con las mismas reglas que el servidor. */
export function project({ status, savedAt }: Snapshot, now: number, playing: boolean): Snapshot {
  const elapsed = Math.max(0, now - savedAt)
  const serverNow = status.serverNow + elapsed
  let { usedSeconds, unlockAt, locked } = status
  if (unlockAt !== null && serverNow >= unlockAt) {
    usedSeconds = 0
    unlockAt = null
    locked = false
  } else if (playing) {
    usedSeconds = Math.min(status.limitSeconds, usedSeconds + Math.min(elapsed, MAX_STEP_MS) / 1000)
    unlockAt ??= status.serverNow + DAY_MS
    locked ||= usedSeconds >= status.limitSeconds
  }
  return { savedAt: now, status: { ...status, usedSeconds, unlockAt, locked, serverNow } }
}

function isStatus(value: unknown): value is LimitStatus {
  const s = value as Partial<LimitStatus> | null
  return (
    typeof s?.usedSeconds === 'number' &&
    typeof s.limitSeconds === 'number' &&
    typeof s.serverNow === 'number' &&
    typeof s.locked === 'boolean' &&
    (s.unlockAt === null || typeof s.unlockAt === 'number')
  )
}

export function loadSnapshot(): Snapshot | null {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Snapshot | null
    return stored && isStatus(stored.status) && typeof stored.savedAt === 'number' ? stored : null
  } catch {
    return null
  }
}

export function saveSnapshot(snapshot: Snapshot) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // Sin almacenamiento la app sigue: manda el servidor.
  }
}

/** Devuelve null si no hay conexión o la respuesta no vale. */
export async function requestStatus(beat?: BeatKind): Promise<LimitStatus | null> {
  try {
    const response = await fetch(beat ? '/api/heartbeat' : '/api/status', {
      method: beat ? 'POST' : 'GET',
      headers: beat ? { 'Content-Type': 'application/json' } : undefined,
      body: beat ? JSON.stringify({ type: beat }) : undefined,
      cache: 'no-store',
      keepalive: beat === 'exit',
      signal: AbortSignal.timeout(4000),
    })
    if (!response.ok) return null
    const body: unknown = await response.json()
    return isStatus(body) ? body : null
  } catch {
    return null
  }
}
