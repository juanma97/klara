/** Escenarios de los experimentos. `done` son los objetos ya colocados. */
import { FLOOR, YELLOW } from './palette'
import { Apple, Clip, Cube, Key, Leaf, Nail, Plume, Seed, Stone } from './items'
import { At, Ground } from './shapes'

export interface SceneProps {
  done: string[]
}

function Snowman({ stage }: { stage: number }) {
  if (stage) {
    return (
      <g data-testid={stage === 2 ? 'ice' : 'water'}>
        <ellipse cx="50" cy="93" rx="42" ry="10" fill={stage === 2 ? '#dff1f7' : '#7fb0cf'} />
        {stage === 2 && (
          <path d="M30 92l18-6M50 97l22-7" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        )}
        <path d="M60 84h22v-14H60Z" fill="#b8604f" transform="rotate(14 70 80)" />
      </g>
    )
  }
  return (
    <>
      <circle cx="50" cy="72" r="26" fill="#fff" />
      <path d="M62 49a26 26 0 010 46q12-20 0-46Z" fill="#d5dfec" />
      <circle cx="50" cy="35" r="18" fill="#fff" />
      <path d="M36 50q14 8 28 0l2 7q-16 9-32 0Z" fill="#c65a48" />
      <path d="M38 20h24l-3-14H41Z" fill="#b8604f" />
      <circle cx="44" cy="34" r="2.6" fill="#2b2a3d" />
      <circle cx="57" cy="34" r="2.6" fill="#2b2a3d" />
      <path d="M50 38l13 4-13 2Z" fill="#e48f48" />
      <circle cx="50" cy="66" r="2.6" fill="#2b2a3d" />
      <circle cx="50" cy="78" r="2.6" fill="#2b2a3d" />
    </>
  )
}

export const MeltScene = ({ done }: SceneProps) => (
  <>
    <Ground fill={FLOOR} />
    <At x={110} y={100} s={1.8}>
      <Snowman stage={done.length} />
    </At>
  </>
)

const IN_WATER = {
  apple: { x: 110, y: 186, Art: Apple },
  stone: { x: 165, y: 304, Art: Stone },
  leaf: { x: 210, y: 186, Art: Leaf },
  key: { x: 275, y: 310, Art: Key },
}

export const FloatScene = ({ done }: SceneProps) => (
  <>
    <Ground fill={FLOOR} />
    <path d="M60 190H340V306q0 24-24 24H84q-24 0-24-24Z" fill="#8fc0d8" />
    {done.map((id) => {
      const { x, y, Art } = IN_WATER[id as keyof typeof IN_WATER]
      return (
        <At key={id} x={x} y={y} s={0.9}>
          <Art />
        </At>
      )
    })}
    <path d="M60 206H340V306q0 24-24 24H84q-24 0-24-24Z" fill="#4f8fb8" opacity=".35" />
    <path
      d="M56 160V306q0 28 28 28H316q28 0 28-28V160"
      fill="none"
      stroke="#fff"
      strokeWidth="8"
      strokeLinecap="round"
    />
  </>
)

const ON_MAGNET = {
  nail: { x: 150, y: 146, s: 0.95, Art: Nail },
  cube: { x: 60, y: 312, s: 0.9, Art: Cube },
  clip: { x: 250, y: 152, s: 0.95, Art: Clip },
  plume: { x: 345, y: 312, s: 0.9, Art: Plume },
}

export const MagnetScene = ({ done }: SceneProps) => (
  <>
    <Ground fill={FLOOR} />
    <path d="M150 180V240a50 50 0 00100 0V180" fill="none" stroke="#c65a48" strokeWidth="36" />
    <path d="M150 180v24M250 180v24" stroke="#e9e6e2" strokeWidth="36" />
    {done.map((id) => {
      const { x, y, s, Art } = ON_MAGNET[id as keyof typeof ON_MAGNET]
      return (
        <At key={id} x={x} y={y} s={s}>
          <Art />
        </At>
      )
    })}
  </>
)

export const PlantScene = ({ done }: SceneProps) => {
  const n = done.length
  return (
    <>
      <Ground fill={FLOOR} />
      <path d="M130 235H270L250 330H150Z" fill="#b8604f" />
      <path d="M225 235H270L250 330H220Z" fill="#9c4c3e" />
      <ellipse cx="200" cy="235" rx="70" ry="14" fill={n > 1 ? '#4a352a' : '#7a5a48'} />
      {n === 1 && (
        <At x={200} y={232} s={0.6}>
          <Seed />
        </At>
      )}
      {n === 2 && (
        <path
          d="M200 235V205M200 212q-16-14-24-4M200 212q16-14 24-4"
          stroke="#6a9e62"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {n > 2 && (
        <g className="fade" data-testid="flower">
          <path d="M200 235V130" stroke="#6a9e62" strokeWidth="9" strokeLinecap="round" />
          <path
            d="M200 205q-46-34-58 2q28 24 58-2ZM200 185q46-34 58 2q-28 24-58-2Z"
            fill="#6a9e62"
          />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="200"
              cy="92"
              rx="13"
              ry="20"
              fill={YELLOW}
              transform={`rotate(${a} 200 115)`}
            />
          ))}
          <circle cx="200" cy="115" r="14" fill="#8a5a3c" />
        </g>
      )}
    </>
  )
}
