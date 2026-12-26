import { useState } from 'react'
import { GuideHand } from '../components/GuideHand'
import { isNear, useDrag } from '../hooks/useDrag'
import type { ConfigOf } from '../worlds/types'
import { Draggable } from './Draggable'
import { Scene } from './Scene'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  done: string[]
}

function View({ config, state, act }: StepViewProps<ConfigOf<'experiment'>, State>) {
  const { items, target, order, Scene: Backdrop } = config.experiment
  const [tried, setTried] = useState(false)
  const { dragged, start, svgHandlers } = useDrag({
    onDrop: (id, point) => {
      if (isNear(point, target, target.radius)) act(id)
    },
    onTap: (id) => {
      setTried(true)
      act(id)
    },
  })
  // En orden fijo solo se ofrece el objeto que toca.
  const waiting = items.filter((item, i) =>
    order === 'fixed' ? i === state.done.length : !state.done.includes(item.id),
  )
  const first = waiting[0]
  return (
    <Scene className={styles.pad} {...svgHandlers}>
      <Backdrop done={state.done} />
      {waiting.map((item) => (
        <Draggable
          key={item.id}
          label={item.label}
          home={item}
          at={dragged?.id === item.id ? dragged : null}
          onStart={(event) => {
            setTried(true)
            start(item.id, event)
          }}
          onPlace={() => act(item.id)}
        >
          <item.Art />
        </Draggable>
      ))}
      {first && !tried && state.done.length === 0 && (
        <GuideHand from={first} to={{ x: target.x, y: target.y - 20 }} />
      )}
    </Scene>
  )
}

export const experiment: StepDefinition<ConfigOf<'experiment'>, State> = {
  init: () => ({ done: [] }),
  say: ({ done }, { experiment: e }) => {
    if (e.order === 'fixed') return [e.lines[done.length]]
    const latest = done.at(-1)
    if (!latest) return [e.first]
    return done.length === e.items.length ? [e.results[latest], e.last] : [e.results[latest]]
  },
  act: ({ done }, { experiment: e }, action) => {
    const allowed =
      e.order === 'fixed'
        ? e.items[done.length]?.id === action
        : !done.includes(action) && e.items.some((item) => item.id === action)
    return allowed ? { state: { done: [...done, action] }, voice: 'say' } : null
  },
  won: ({ done }, { experiment: e }) => done.length === e.items.length,
  clips: ({ experiment: e }) =>
    e.order === 'fixed' ? e.lines : [e.first, e.last, ...Object.values(e.results)],
  View,
}
