/** Estado de la navegación: qué mundo, qué paso y qué toca decir. Reducer puro. */
import type { ClipKey, TextKey } from '../content/hr'
import { definitionFor } from '../steps/registry'
import type { Outcome } from '../steps/types'
import type { World } from '../worlds/types'

export interface Session {
  world: World | null
  stepIndex: number
  step: unknown
  phase: 'step' | 'end' | 'timeUp'
  /** Cambia con cada pantalla nueva: reinicia la vista y la espera de «Dalje». */
  screen: number
  /** Frase mostrada y si va precedida de «Bravo, Klara!». */
  line: TextKey
  praised: boolean
  /** Lo que hay que reproducir; `id` cambia cada vez que hay algo nuevo. */
  cue: { id: number; clips: ClipKey[]; effect?: ClipKey }
}

export type SessionAction =
  | { type: 'open'; world: World; seed: number }
  | { type: 'act'; action: string }
  | { type: 'next'; seed: number }
  | { type: 'back'; seed: number }
  | { type: 'listen' }
  | { type: 'timeUp' }
  | { type: 'home' }

export const initialSession: Session = {
  world: null,
  stepIndex: 0,
  step: null,
  phase: 'step',
  screen: 0,
  line: 'hi',
  praised: false,
  cue: { id: 0, clips: [] },
}

export const currentStep = (session: Session) => {
  const config = session.world!.steps[session.stepIndex]
  return { config, definition: definitionFor(config) }
}

/** Prepara la frase del estado actual, con el «Bravo» justo antes del cierre. */
function speak(session: Session): Session {
  const world = session.world!
  let clips: ClipKey[]
  let line: TextKey
  let praised = false
  if (session.phase === 'step') {
    const { config, definition } = currentStep(session)
    clips = [...definition.say(session.step, config)]
    line = clips.at(-1) as TextKey
    praised = definition.won?.(session.step, config) ?? false
    if (praised) clips.splice(-1, 0, world.praise)
  } else {
    line = session.phase === 'timeUp' ? 'bye' : world.farewell
    clips = [line]
  }
  return { ...session, line, praised, cue: { id: session.cue.id + 1, clips } }
}

function apply(session: Session, outcome: Outcome<unknown>): Session {
  const next = {
    ...session,
    step: outcome.state,
    screen: session.screen + (outcome.freshScreen ? 1 : 0),
  }
  if (outcome.voice === 'say') return speak(next)
  const clips = outcome.voice === 'keep' ? [] : outcome.voice
  return { ...next, cue: { id: session.cue.id + 1, clips, effect: outcome.effect } }
}

function enterStep(session: Session, stepIndex: number, seed: number, fromEnd = false): Session {
  const config = session.world!.steps[stepIndex]
  const step = definitionFor(config).init(config, seed, fromEnd)
  return speak({ ...session, stepIndex, step, phase: 'step', screen: session.screen + 1 })
}

export function canGoBack(session: Session) {
  if (!session.world || session.phase === 'timeUp') return false
  if (session.phase === 'end' || session.stepIndex > 0) return true
  const { config, definition } = currentStep(session)
  return Boolean(definition.back?.(session.step, config))
}

export function sessionReducer(session: Session, action: SessionAction): Session {
  if (action.type === 'open') {
    return enterStep({ ...session, world: action.world }, 0, action.seed)
  }
  if (!session.world) return session
  const home = {
    ...initialSession,
    screen: session.screen,
    cue: { id: session.cue.id + 1, clips: [] },
  }

  switch (action.type) {
    case 'home':
      return home
    case 'listen':
      return speak(session)
    case 'timeUp':
      return session.phase === 'timeUp'
        ? session
        : speak({ ...session, phase: 'timeUp', screen: session.screen + 1 })
    case 'act': {
      if (session.phase !== 'step') return session
      const { config, definition } = currentStep(session)
      const outcome = definition.act?.(session.step, config, action.action)
      return outcome ? apply(session, outcome) : session
    }
    case 'back': {
      if (!canGoBack(session)) return session
      if (session.phase === 'end') {
        return enterStep(session, session.world.steps.length - 1, action.seed, true)
      }
      const { config, definition } = currentStep(session)
      const outcome = definition.back?.(session.step, config)
      if (outcome) return apply(session, outcome)
      return enterStep(session, session.stepIndex - 1, action.seed, true)
    }
    case 'next': {
      if (session.phase !== 'step') return home
      const { config, definition } = currentStep(session)
      const outcome = definition.next?.(session.step, config)
      if (outcome) return apply(session, outcome)
      if (session.stepIndex < session.world.steps.length - 1) {
        return enterStep(session, session.stepIndex + 1, action.seed)
      }
      return speak({ ...session, phase: 'end', screen: session.screen + 1 })
    }
  }
}
