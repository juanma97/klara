import { useCallback, useEffect, useReducer, useRef } from 'react'
import { currentStep, initialSession, sessionReducer, type SessionAction } from '../app/session'
import type { AudioPlayer } from '../audio/player'
import { definitionFor } from '../steps/registry'
import type { World } from '../worlds/types'

const AUTO_ADVANCE_MS = 1100

const seedFor = (world: World, stepIndex: number) => {
  const config = world.steps[stepIndex]
  return config ? (definitionFor(config).seed?.() ?? 0) : 0
}

/** Conecta la sesión con el sonido: cada cambio se oye dentro del mismo toque. */
export function useStory(player: AudioPlayer) {
  const [session, dispatch] = useReducer(sessionReducer, initialSession)
  const latest = useRef(session)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const send = useCallback(
    function send(action: SessionAction) {
      const before = latest.current
      const after = sessionReducer(before, action)
      if (after === before) return
      latest.current = after
      dispatch(action)
      clearTimeout(timer.current)

      if (!after.world) return player.stop()
      const { clips, effect } = after.cue
      if (effect) player.effect(effect)
      if (!clips.length || document.hidden) return

      const { config, definition } = currentStep(after)
      const advances =
        after.phase === 'step' && (definition.autoAdvance?.(after.step, config) ?? false)
      player.play(clips, () => {
        if (!advances) return
        timer.current = setTimeout(() => {
          if (latest.current.cue.id === after.cue.id) send({ type: 'next', seed: 0 })
        }, AUTO_ADVANCE_MS)
      })
    },
    [player],
  )

  useEffect(() => {
    const onHide = () => {
      if (!document.hidden) return
      clearTimeout(timer.current)
      player.stop()
    }
    document.addEventListener('visibilitychange', onHide)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      clearTimeout(timer.current)
      player.stop()
    }
  }, [player])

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

  return { session, send, open, next }
}
