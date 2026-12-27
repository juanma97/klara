import { At } from '../art/shapes'
import { GuideHand } from '../components/GuideHand'
import type { ClipKey } from '../content/hr'
import type { ConfigOf } from '../worlds/types'
import { Hit } from './Hit'
import { Scene } from './Scene'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  tapped: number[]
}

function View({ config, state, act }: StepViewProps<ConfigOf<'tap'>, State>) {
  const { spots, Backdrop, Item, After, to, label } = config
  return (
    <Scene>
      <Backdrop />
      {spots.map((spot, i) => {
        const done = state.tapped.includes(i)
        const flown = done && to
        const { x, y } = flown ? to : spot
        const halo = !done && <circle r="40" fill="#fff" opacity=".22" />
        return (
          <g
            key={i}
            className={flown ? styles.flown : styles.fly}
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            {done ? (
              <At x={0} y={0}>
                {!flown && After ? <After /> : <Item />}
              </At>
            ) : (
              <Hit label={`${label} ${i + 1}`} onActivate={() => act(String(i))}>
                {halo}
                <Item />
              </Hit>
            )}
          </g>
        )
      })}
      {state.tapped.length === 0 && (
        <GuideHand from={{ x: spots[0].x, y: spots[0].y + 30 }} to={spots[0]} />
      )}
    </Scene>
  )
}

const BELLS: ClipKey[] = ['d1', 'd2', 'd3', 'd4', 'd5']

export const tap: StepDefinition<ConfigOf<'tap'>, State> = {
  init: () => ({ tapped: [] }),
  say: ({ tapped }, { spots, intro, done }) => [tapped.length === spots.length ? done : intro],
  act: ({ tapped }, { spots }, action) => {
    const item = Number(action)
    if (tapped.includes(item)) return null
    const state = { tapped: [...tapped, item] }
    return state.tapped.length === spots.length
      ? { state, voice: 'say' }
      : { state, voice: 'keep', effect: BELLS[(state.tapped.length - 1) % BELLS.length] }
  },
  won: ({ tapped }, { spots }) => tapped.length === spots.length,
  clips: ({ intro, done }) => [intro, done, ...BELLS],
  View,
}
