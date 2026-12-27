import type { ConfigOf, StepConfig, StepKind } from '../worlds/types'
import { join } from './ConnectDots'
import { count } from './Count'
import { experiment } from './Experiment'
import { spines } from './Needles'
import { path } from './PathMap'
import { quiz } from './Quiz'
import { song } from './Song'
import { story } from './Story'
import { tap } from './Tap'
import type { StepDefinition } from './types'
import { word } from './Word'

// Cada definición tiene su propio tipo de estado; el motor lo trata como opaco.
/* eslint-disable @typescript-eslint/no-explicit-any */
const registry: { [K in StepKind]: StepDefinition<ConfigOf<K>, any> } = {
  song,
  story,
  count,
  join,
  path,
  spines,
  tap,
  quiz,
  experiment,
  word,
}

export const definitionFor = (config: StepConfig) =>
  registry[config.kind] as unknown as StepDefinition<StepConfig, unknown>
