/** Portadas de los mundos y dibujos de las pantallas finales. */
import { Hedgehog } from '../characters/Hedgehog'
import { Professor } from '../characters/Professor'
import { BigStar, Star } from '../characters/Star'
import { FLOOR, GRASS, NIGHT } from './palette'
import { At, Ground, StarShape, TinyStars } from './shapes'

export const StarCover = () => (
  <svg viewBox="0 0 200 170" aria-hidden="true">
    <BigStar x={100} y={88} r={48} />
    <StarShape x={28} y={40} r={9} />
    <StarShape x={176} y={34} r={7} />
    <StarShape x={172} y={140} r={8} />
  </svg>
)

export const ProfessorCover = () => (
  <svg viewBox="0 0 190 260" aria-hidden="true">
    <Professor />
  </svg>
)

export const HedgehogCover = () => (
  <svg viewBox="-10 -14 220 160" aria-hidden="true">
    <Hedgehog />
  </svg>
)

export const StarEnding = () => (
  <>
    <TinyStars />
    <Ground fill={NIGHT} />
    <g className="bob">
      <At x={200} y={165} s={1.2}>
        <Star />
      </At>
    </g>
  </>
)

export const ProfessorEnding = () => (
  <>
    <Ground fill={FLOOR} />
    <g className="bob">
      <At x={120} y={45} s={1.05}>
        <Professor />
      </At>
    </g>
  </>
)

export const HedgehogEnding = () => (
  <>
    <Ground fill={GRASS} />
    <g className="bob">
      <At x={50} y={90} s={1.6}>
        <Hedgehog />
      </At>
    </g>
  </>
)

/** Despedida al acabarse el tiempo: la estrella, el erizo y el profesor. */
export const Farewell = () => (
  <>
    <TinyStars />
    <g className="who" style={{ transform: 'translate(200px, 130px)' }}>
      <g className="bob">
        <Star />
      </g>
    </g>
    <Ground fill={NIGHT} />
    <At x={20} y={238} s={0.55}>
      <Hedgehog />
    </At>
    <At x={290} y={170} s={0.55}>
      <Professor />
    </At>
  </>
)
