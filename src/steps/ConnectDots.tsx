import { useRef, useState, type PointerEvent } from 'react'
import { STAR } from '../art/palette'
import { StarShape, TinyStars } from '../art/shapes'
import { GuideHand } from '../components/GuideHand'
import { ui, type ClipKey } from '../content/hr'
import { isNear, toSvgPoint, type Point } from '../hooks/useDrag'
import type { ConfigOf, Drawing } from '../worlds/types'
import { Hit } from './Hit'
import { Scene } from './Scene'
import styles from './steps.module.css'
import type { StepDefinition, StepViewProps } from './types'

export const DRAWING_STORAGE_KEY = 'klara.drawing'
const BELLS: ClipKey[] = ['d0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7']

/** Cada vez que se juega sale el siguiente dibujo. */
function takeDrawing(): number {
  try {
    const next = Number(localStorage.getItem(DRAWING_STORAGE_KEY)) || 0
    localStorage.setItem(DRAWING_STORAGE_KEY, String(next + 1))
    return next
  } catch {
    return 0
  }
}

interface State {
  drawing: number
  /** Puntos unidos; al llegar a `points.length + 1` la figura está cerrada. */
  joined: number
}

const isClosed = (state: State, drawing: Drawing) => state.joined > drawing.points.length
const nextPoint = (state: State, drawing: Drawing) => state.joined % drawing.points.length

function View({ config, state, act }: StepViewProps<ConfigOf<'join'>, State>) {
  const drawing = config.drawings[state.drawing]
  const { points, Detail } = drawing
  const closed = isClosed(state, drawing)
  const target = nextPoint(state, drawing)
  const pen = useRef<number | null>(null)
  const [rubber, setRubber] = useState<Point | null>(null)
  const line = points.slice(0, state.joined).concat(closed ? [points[0]] : [])
  const last = points[(state.joined - 1 + points.length) % points.length]

  const move = (event: PointerEvent<SVGSVGElement>) => {
    if (pen.current !== event.pointerId || closed) return
    const point = toSvgPoint(event.currentTarget, event.clientX, event.clientY)
    setRubber(point)
    const [x, y] = points[target]
    if (isNear(point, { x, y }, 34)) act(String(target))
  }
  const lift = (event: PointerEvent) => {
    if (pen.current !== event.pointerId) return
    pen.current = null
    setRubber(null)
  }

  return (
    <Scene
      className={styles.pad}
      onPointerDown={(event) => (pen.current ??= event.pointerId)}
      onPointerMove={move}
      onPointerUp={lift}
      onPointerCancel={lift}
    >
      <TinyStars />
      {closed && (
        <g className="fade" data-testid="drawing">
          <polygon points={points.join(' ')} fill={drawing.fill} />
          <Detail />
        </g>
      )}
      <polyline
        points={line.join(' ')}
        fill="none"
        stroke={STAR}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {rubber && !closed && state.joined > 0 && (
        <line
          x1={last[0]}
          y1={last[1]}
          x2={rubber.x}
          y2={rubber.y}
          stroke={STAR}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="2 12"
        />
      )}
      {points.map(([x, y], i) => {
        const next = !closed && i === target
        return (
          <Hit key={`${x}-${y}`} label={ui.starNumber(i + 1)} onActivate={() => act(String(i))}>
            <circle
              cx={x}
              cy={y}
              r="32"
              fill="#fff"
              opacity={next ? 0.3 : 0}
              className={next ? 'breathe' : undefined}
            />
            <StarShape x={x} y={y} r={17} fill={i < state.joined ? STAR : '#c3c5e4'} />
            {!closed && (
              <text
                x={x + (x < 200 ? -30 : 30)}
                y={y + 8}
                textAnchor="middle"
                fontSize="22"
                fontWeight="700"
                fill="#fff"
              >
                {i + 1}
              </text>
            )}
          </Hit>
        )
      })}
      {state.joined === 1 && (
        <GuideHand
          from={{ x: points[0][0], y: points[0][1] }}
          to={{ x: points[1][0], y: points[1][1] }}
        />
      )}
    </Scene>
  )
}

export const join: StepDefinition<ConfigOf<'join'>, State> = {
  seed: takeDrawing,
  init: ({ drawings }, seed) => ({ drawing: seed % drawings.length, joined: 1 }),
  say: (state, { drawings }) => {
    const drawing = drawings[state.drawing]
    return [isClosed(state, drawing) ? drawing.text : 'join']
  },
  act: (state, { drawings }, action) => {
    const drawing = drawings[state.drawing]
    if (isClosed(state, drawing) || Number(action) !== nextPoint(state, drawing)) return null
    const next = { ...state, joined: state.joined + 1 }
    return isClosed(next, drawing)
      ? { state: next, voice: 'say' }
      : { state: next, voice: 'keep', effect: BELLS[next.joined % BELLS.length] }
  },
  won: (state, { drawings }) => isClosed(state, drawings[state.drawing]),
  clips: ({ drawings }) => ['join', ...drawings.map((d) => d.text), ...BELLS],
  View,
}
