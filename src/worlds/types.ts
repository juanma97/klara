import type { ComponentType } from 'react'
import type { SceneProps } from '../art/experiments'
import type { Point } from '../hooks/useDrag'
import type { ClipKey, TextKey } from '../content/hr'

export interface Placement extends Point {
  scale: number
}

export interface StoryScene {
  text: TextKey
  who: Placement
  Background: ComponentType
}

export interface Drawing {
  text: TextKey
  points: [number, number][]
  fill: string
  Detail: ComponentType
}

export interface Place extends Point {
  Art: ComponentType
  label: string
}

export interface QuizQuestion {
  text: TextKey
  answer: number
  options: { label: string; Picture: ComponentType }[]
}

export interface ExperimentItem extends Point {
  id: string
  label: string
  Art: ComponentType
}

export type Experiment = {
  target: Point & { radius: number }
  items: ExperimentItem[]
  Scene: ComponentType<SceneProps>
} & (
  | { order: 'fixed'; lines: TextKey[] }
  | { order: 'free'; first: TextKey; results: Record<string, TextKey>; last: TextKey }
)

export type StepConfig =
  | { kind: 'song'; lyrics: readonly string[]; lineSeconds: number; stars: [number, number][] }
  | { kind: 'story'; Character: ComponentType; scenes: StoryScene[] }
  | { kind: 'count'; stars: [number, number][] }
  | { kind: 'join'; drawings: Drawing[] }
  | { kind: 'path'; places: Place[]; links: [number, number][]; goal: number }
  | { kind: 'spines'; groups: number; target: Point & { radius: number } }
  | { kind: 'quiz'; questions: QuizQuestion[] }
  | { kind: 'experiment'; experiment: Experiment }
  | {
      kind: 'word'
      words: readonly string[]
      clips: [ClipKey, ClipKey, ClipKey]
      Picture: ComponentType
    }

export type StepKind = StepConfig['kind']
export type ConfigOf<K extends StepKind> = Extract<StepConfig, { kind: K }>

export interface World {
  id: string
  name: string
  description: string
  praise: TextKey
  farewell: TextKey
  background: string
  /** Color de la colina en la portada. */
  hill: string
  Cover: ComponentType
  /** Dibujo de la pantalla final del mundo. */
  Ending: ComponentType
  steps: StepConfig[]
}
