import { At } from '../art/shapes'
import { Hedgehog } from '../characters/Hedgehog'
import { GuideHand } from '../components/GuideHand'
import type { TextKey } from '../content/hr'
import type { ConfigOf } from '../worlds/types'
import { Hit } from './Hit'
import { Scene } from './Scene'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  at: number
}

const PLACE_LINES: TextKey[] = ['path', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6']

function View({ config, state, act }: StepViewProps<ConfigOf<'path'>, State>) {
  const { trail, places, Companion } = config
  const { at } = state
  const here = places[at]
  const next = places[at + 1]
  // Mira hacia donde camina.
  const turned = at > 0 && here.x < places[at - 1].x
  // La fila que sigue al erizo: cada uno en una parada anterior.
  const followers = [
    Companion,
    ...places.slice(0, at + 1).flatMap(({ Friend }) => (Friend ? [Friend] : [])),
  ]
  return (
    <Scene height={390}>
      <path d="M-600-300H1000V900H-600Z" fill="#7d9a68" />
      <path d={trail} fill="none" stroke="#e6d3ab" strokeWidth="30" strokeLinecap="round" />
      {places.map(({ x, y, label, Art, Friend }, i) => {
        const art = (
          <>
            {i === at + 1 && (
              <circle cx={x} cy={y} r="48" fill="#fbf1e2" opacity=".75" className="breathe" />
            )}
            <At x={x} y={y - 8}>
              <Art />
            </At>
            {Friend && i > at && (
              <At x={x + 22} y={y + 20} s={0.55}>
                <Friend />
              </At>
            )}
          </>
        )
        return i === at + 1 ? (
          <Hit key={label} label={label} onActivate={() => act(String(i))}>
            <circle cx={x} cy={y} r="52" fill="transparent" />
            {art}
          </Hit>
        ) : (
          <g key={label}>{art}</g>
        )
      })}
      {followers.map((Follower, i) => {
        const spot = places[at - 1 - i]
        if (!spot) return null
        return (
          <g
            key={i}
            className={styles.hog}
            style={{ transform: `translate(${spot.x}px, ${spot.y + 22}px)` }}
          >
            <At x={0} y={0} s={0.55}>
              <Follower />
            </At>
          </g>
        )
      })}
      <g className={styles.hog} style={{ transform: `translate(${here.x}px, ${here.y}px)` }}>
        <g transform={turned ? 'scale(-1 1)' : undefined}>
          <At x={-41} y={-24} s={0.44}>
            <Hedgehog />
          </At>
        </g>
      </g>
      {next && at === 0 && <GuideHand from={{ x: next.x, y: next.y + 30 }} to={next} />}
    </Scene>
  )
}

export const path: StepDefinition<ConfigOf<'path'>, State> = {
  init: () => ({ at: 0 }),
  say: ({ at }) => [PLACE_LINES[at]],
  // Un solo camino: solo se puede ir a la parada siguiente.
  act: ({ at }, { places }, action) =>
    Number(action) === at + 1 && at + 1 < places.length
      ? { state: { at: at + 1 }, voice: 'say' }
      : null,
  won: ({ at }, { places }) => at === places.length - 1,
  clips: () => PLACE_LINES,
  View,
}
