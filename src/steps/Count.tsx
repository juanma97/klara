import { NIGHT, STAR } from '../art/palette'
import { Ground, StarShape, TinyStars } from '../art/shapes'
import { ui, type TextKey } from '../content/hr'
import type { ConfigOf } from '../worlds/types'
import { Hit } from './Hit'
import { Scene } from './Scene'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  lit: number[]
}

const NUMBERS: TextKey[] = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8', 'n9', 'n10']

function View({ config, state, act }: StepViewProps<ConfigOf<'count'>, State>) {
  return (
    <Scene>
      <TinyStars />
      {config.stars.map(([x, y], i) => {
        const order = state.lit.indexOf(i)
        const lit = order >= 0
        return (
          <Hit key={i} label={ui.star} onActivate={() => act(String(i))}>
            <circle cx={x} cy={y} r="42" fill="#fff" opacity={lit ? 0.12 : 0} />
            <StarShape x={x} y={y} r={29} fill={lit ? STAR : '#8f94c4'} />
            {lit && (
              <text
                x={x}
                y={y + 9}
                textAnchor="middle"
                fontSize="25"
                fontWeight="700"
                fill="#2b2a3d"
              >
                {order + 1}
              </text>
            )}
          </Hit>
        )
      })}
      <Ground fill={NIGHT} />
    </Scene>
  )
}

export const count: StepDefinition<ConfigOf<'count'>, State> = {
  init: () => ({ lit: [] }),
  say: ({ lit }, { stars }) => {
    if (lit.length === 0) return ['count']
    const number = NUMBERS[lit.length - 1]
    return lit.length === stars.length ? [number, 'count_ok'] : [number]
  },
  act: ({ lit }, _, action) => {
    const star = Number(action)
    return lit.includes(star) ? null : { state: { lit: [...lit, star] }, voice: 'say' }
  },
  won: ({ lit }, { stars }) => lit.length === stars.length,
  clips: () => ['count', 'count_ok', ...NUMBERS],
  View,
}
