import { At } from '../art/shapes'
import { Hedgehog } from '../characters/Hedgehog'
import type { TextKey } from '../content/hr'
import type { ConfigOf } from '../worlds/types'
import { Hit } from './Hit'
import { areLinked } from './map'
import { Scene } from './Scene'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  at: number
  moved: boolean
}

const PLACE_LINES: TextKey[] = ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9']

function View({ config, state, act }: StepViewProps<ConfigOf<'path'>, State>) {
  const { places, links, goal } = config
  const here = places[state.at]
  return (
    <Scene height={390}>
      <path d="M-600-300H1000V900H-600Z" fill="#7d9a68" />
      {links.map(([a, b]) => (
        <path
          key={`${a}-${b}`}
          d={`M${places[a].x} ${places[a].y}L${places[b].x} ${places[b].y}`}
          stroke="#e6d3ab"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="1 20"
        />
      ))}
      {places.map(({ x, y, label, Art }, i) => {
        const lit = state.at !== goal && areLinked(links, i, state.at)
        return (
          <Hit key={label} label={label} onActivate={() => act(String(i))}>
            <circle
              cx={x}
              cy={y}
              r="46"
              fill="#fbf1e2"
              opacity={lit ? 0.5 : 0.12}
              className={lit ? 'breathe' : undefined}
            />
            <At x={x} y={y} s={0.95}>
              <Art />
            </At>
          </Hit>
        )
      })}
      <g className={styles.hog} style={{ transform: `translate(${here.x}px, ${here.y}px)` }}>
        <At x={-32} y={-14} s={0.36}>
          <Hedgehog />
        </At>
      </g>
    </Scene>
  )
}

export const path: StepDefinition<ConfigOf<'path'>, State> = {
  init: () => ({ at: 0, moved: false }),
  say: ({ at, moved }) => [moved ? PLACE_LINES[at] : 'path'],
  act: ({ at }, { links, goal }, action) => {
    const to = Number(action)
    if (at === goal || !areLinked(links, to, at)) return null
    return { state: { at: to, moved: true }, voice: 'say' }
  },
  won: ({ at }, { goal }) => at === goal,
  clips: () => ['path', ...PLACE_LINES],
  View,
}
