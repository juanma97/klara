import { useCallback, useEffect, useRef, useState } from 'react'
import type { BeatKind } from '../../api/_lib/limit'
import {
  freshSnapshot,
  loadSnapshot,
  project,
  requestStatus,
  saveSnapshot,
  type Snapshot,
} from '../limit/client'
import { useVisible } from './useVisible'

const BEAT_MS = 10_000

/**
 * Límite de juego. El servidor es la fuente de verdad; entre respuestas (o sin conexión)
 * se sigue contando en local con las mismas reglas.
 */
export function usePlayLimit(playing: boolean) {
  const [snapshot, setSnapshot] = useState<Snapshot>(
    () => loadSnapshot() ?? freshSnapshot(Date.now()),
  )
  const [ready, setReady] = useState(false)
  const current = useRef(snapshot)
  const counting = useRef(false)
  const sent = useRef(0)
  const applied = useRef(0)
  const visible = useVisible()

  const update = useCallback((next: Snapshot) => {
    current.current = next
    setSnapshot(next)
    saveSnapshot(next)
  }, [])

  const sync = useCallback(
    async (beat?: BeatKind) => {
      const order = ++sent.current
      const status = await requestStatus(beat)
      // Las respuestas que llegan tarde no pisan a las más nuevas.
      if (status && order > applied.current) {
        applied.current = order
        update({ status, savedAt: Date.now() })
      }
      setReady(true)
    },
    [update],
  )

  // Cada vez que se abre o se vuelve a la app se pide el estado al servidor.
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => void sync(), 0)
    return () => clearTimeout(timer)
  }, [visible, sync])

  useEffect(() => {
    const timer = setInterval(() => {
      const before = current.current.status
      const next = project(current.current, Date.now(), counting.current)
      update(next)
      if (before.unlockAt !== null && next.status.unlockAt === null) void sync()
    }, 1000)
    return () => clearInterval(timer)
  }, [sync, update])

  useEffect(() => {
    if (!playing) return
    update(project(current.current, Date.now(), false))
    counting.current = true
    void sync('start')
    const timer = setInterval(() => void sync('play'), BEAT_MS)
    return () => {
      clearInterval(timer)
      update(project(current.current, Date.now(), true))
      counting.current = false
      void sync('exit')
    }
  }, [playing, sync, update])

  const { status } = snapshot
  const locked = status.locked || status.usedSeconds >= status.limitSeconds

  // Al agotarse en local, se avisa al servidor sin esperar al siguiente latido.
  useEffect(() => {
    if (locked && counting.current) void sync('play')
  }, [locked, sync])

  return {
    ready,
    locked,
    remainingSeconds: Math.max(0, status.limitSeconds - status.usedSeconds),
    limitSeconds: status.limitSeconds,
    unlockInSeconds:
      status.unlockAt === null
        ? 0
        : Math.max(0, Math.ceil((status.unlockAt - status.serverNow) / 1000)),
  }
}
