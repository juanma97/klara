import type { ComponentType } from 'react'
import type { AudioSnapshot } from '../audio/player'
import type { ClipKey } from '../content/hr'

export interface StepViewProps<C, S> {
  config: C
  state: S
  /** Toque o soltar un objeto en su sitio. */
  act: (action: string) => void
  audio: AudioSnapshot
}

export interface Outcome<S> {
  state: S
  /** 'say' repite la frase del nuevo estado; 'keep' no dice nada; o una lista concreta. */
  voice: 'say' | 'keep' | ClipKey[]
  effect?: ClipKey
  /** Pantalla nueva: vuelve a esperar antes de activar «Dalje». */
  freshScreen?: boolean
}

export interface StepDefinition<C, S> {
  /** Dato externo (p. ej. qué dibujo toca), leído al entrar en el paso. */
  seed?: () => number
  /** `fromEnd`: se llega desde atrás, así que empieza por su última pantalla. */
  init: (config: C, seed: number, fromEnd?: boolean) => S
  say: (state: S, config: C) => ClipKey[]
  act?: (state: S, config: C, action: string) => Outcome<S> | null
  /** «Dalje» dentro del paso; null significa pasar al siguiente paso. */
  next?: (state: S, config: C) => Outcome<S> | null
  /** Acierto o final: suena «Bravo, Klara!» antes de la frase de cierre. */
  won?: (state: S, config: C) => boolean
  /** Volver dentro del paso; null significa ir al paso anterior. */
  back?: (state: S, config: C) => Outcome<S> | null
  /** Fragmento de cuento en pantalla: «Dalje» espera a que termine de contarse. */
  fragment?: (state: S) => number
  caption?: (state: S, config: C, audio: AudioSnapshot) => string | null
  clips: (config: C) => ClipKey[]
  View: ComponentType<StepViewProps<C, S>>
}
