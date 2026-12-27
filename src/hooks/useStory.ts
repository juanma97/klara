import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import {
  currentStep,
  initialSession,
  sessionReducer,
  type Session,
  type SessionAction,
} from '../app/session'
import type { AudioPlayer } from '../audio/player'
import { definitionFor } from '../steps/registry'
import type { World } from '../worlds/types'

const seedFor = (world: World, stepIndex: number) => {
  const config = world.steps[stepIndex]
  return config ? (definitionFor(config).seed?.() ?? 0) : 0
}

/** Identifica el fragmento de cuento en pantalla; null si no es un cuento. */
function fragmentOf(session: Session) {
  if (!session.world || session.phase !== 'step') return null
  const { definition } = currentStep(session)
  return definition.fragment ? `${session.screen}:${definition.fragment(session.step)}` : null
}

/** Conecta la sesión con el sonido: cada cambio se oye dentro del mismo toque. */
export function useStory(player: AudioPlayer) {
  const [session, dispatch] = useReducer(sessionReducer, initialSession)
  const latest = useRef(session)
  /** Último fragmento que se ha contado entero. */
  const [heard, setHeard] = useState<string | null>(null)

  const send = useCallback(
    function send(action: SessionAction) {
      const before = latest.current
      const after = sessionReducer(before, action)
      if (after === before) return
      latest.current = after
      dispatch(action)
      const fragment = fragmentOf(after)
      if (fragment !== fragmentOf(before)) setHeard(null)

      if (!after.world) return player.stop()
      const { clips, effect } = after.cue
      if (effect) player.effect(effect)
      if (!clips.length || document.hidden) return
      player.play(clips, () => {
        if (fragment) setHeard(fragment)
      })
    },
    [player],
  )

  const waiting = fragmentOf(session) !== null && fragmentOf(session) !== heard
  const unheard = useRef(waiting)
  useEffect(() => {
    unheard.current = waiting
  }, [waiting])

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) player.stop()
      // Si se interrumpió el cuento, se vuelve a contar: si no, «Dalje» no se activaría.
      else if (unheard.current) send({ type: 'listen' })
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      player.stop()
    }
  }, [player, send])

  const open = useCallback(
    (world: World) => {
      player.unlock()
      player.preload([
        ...world.steps.flatMap((step) => definitionFor(step).clips(step)),
        world.praise,
        world.farewell,
        'bye',
      ])
      send({ type: 'open', world, seed: seedFor(world, 0) })
    },
    [player, send],
  )

  const next = useCallback(() => {
    const now = latest.current
    if (!now.world) return
    // La semilla solo se pide si de verdad se va a entrar en el paso siguiente.
    let seed = 0
    if (now.phase === 'step') {
      const { config, definition } = currentStep(now)
      if (!definition.next?.(now.step, config)) seed = seedFor(now.world, now.stepIndex + 1)
    }
    send({ type: 'next', seed })
  }, [send])

  const back = useCallback(() => {
    const now = latest.current
    if (!now.world) return
    let seed = 0
    const inside =
      now.phase === 'step' && currentStep(now).definition.back?.(now.step, currentStep(now).config)
    if (!inside) {
      const target = now.phase === 'end' ? now.world.steps.length - 1 : now.stepIndex - 1
      if (target >= 0) seed = seedFor(now.world, target)
    }
    send({ type: 'back', seed })
  }, [send])

  return { session, send, open, next, back, waiting }
}
