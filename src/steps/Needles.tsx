import { useState } from 'react'
import { GRASS } from '../art/palette'
import { SpineBunch } from '../art/places'
import { At, Ground } from '../art/shapes'
import { Hedgehog } from '../characters/Hedgehog'
import { GuideHand } from '../components/GuideHand'
import { ui, type ClipKey } from '../content/hr'
import { isNear, useDrag } from '../hooks/useDrag'
import type { ConfigOf } from '../worlds/types'
import { Draggable } from './Draggable'
import { Scene } from './Scene'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  placed: number[]
}

const home = (i: number) => ({ x: 45 + i * 78, y: 318 })

function View({ config, state, act }: StepViewProps<ConfigOf<'spines'>, State>) {
  const [tried, setTried] = useState(false)
  const { dragged, start, svgHandlers } = useDrag({
    onDrop: (id, point) => {
      if (isNear(point, config.target, config.target.radius)) act(id)
    },
  })
  const waiting = [...Array(config.groups).keys()].filter((i) => !state.placed.includes(i))
  return (
    <Scene {...svgHandlers}>
      <Ground fill={GRASS} />
      <At x={35} y={25} s={1.65}>
        <Hedgehog spines={state.placed.flatMap((i) => [2 * i, 2 * i + 1])} />
      </At>
      {waiting.map((i) => (
        <Draggable
          key={i}
          label={ui.spine(i + 1)}
          home={home(i)}
          at={dragged?.id === String(i) ? dragged : null}
          onStart={(event) => {
            setTried(true)
            start(String(i), event)
          }}
          onPlace={() => act(String(i))}
        >
          <SpineBunch />
        </Draggable>
      ))}
      {!tried && state.placed.length === 0 && <GuideHand from={home(0)} to={{ x: 95, y: 120 }} />}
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
