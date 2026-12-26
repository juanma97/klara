import { GRASS } from '../art/palette'
import { SpineBunch } from '../art/places'
import { At, Ground } from '../art/shapes'
import { Hedgehog } from '../characters/Hedgehog'
import { GuideHand } from '../components/GuideHand'
import { ui, type ClipKey } from '../content/hr'
import type { ConfigOf } from '../worlds/types'
import { Hit } from './Hit'
import { Scene } from './Scene'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  placed: number[]
}

const home = (i: number) => ({ x: 45 + i * 78, y: 318 })

function View({ config, state, act }: StepViewProps<ConfigOf<'spines'>, State>) {
  return (
    <Scene>
      <Ground fill={GRASS} />
      <At x={35} y={25} s={1.65}>
        <Hedgehog spines={state.placed.flatMap((i) => [2 * i, 2 * i + 1])} />
      </At>
      {[...Array(config.groups).keys()].map((i) => {
        const placed = state.placed.includes(i)
        // Al tocarlo, el mechón vuela hasta el lomo y desaparece.
        const { x, y } = placed ? { x: 185, y: 110 } : home(i)
        const bunch = (
          <>
            <circle r="39" fill="#fff" opacity=".28" />
            <SpineBunch />
          </>
        )
        return (
          <g
            key={i}
            className={placed ? styles.flown : styles.fly}
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            {placed ? (
              bunch
            ) : (
              <Hit label={ui.spine(i + 1)} onActivate={() => act(String(i))}>
                {bunch}
              </Hit>
            )}
          </g>
        )
      })}
      {state.placed.length === 0 && (
        <GuideHand from={{ x: home(0).x, y: home(0).y + 25 }} to={home(0)} />
      )}
    </Scene>
  )
}

const BELLS: ClipKey[] = ['d1', 'd2', 'd3', 'd4']

export const spines: StepDefinition<ConfigOf<'spines'>, State> = {
  init: () => ({ placed: [] }),
  say: ({ placed }, { groups }) => [placed.length === groups ? 'spines_ok' : 'spines'],
  act: ({ placed }, { groups }, action) => {
    const bunch = Number(action)
    if (placed.includes(bunch)) return null
    const state = { placed: [...placed, bunch] }
    return state.placed.length === groups
      ? { state, voice: 'say' }
      : { state, voice: 'keep', effect: BELLS[(state.placed.length - 1) % BELLS.length] }
  },
  won: ({ placed }, { groups }) => placed.length === groups,
  clips: () => ['spines', 'spines_ok', ...BELLS],
  View,
}
