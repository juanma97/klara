/** Dibujos del paso «una palabra, tres idiomas», en un lienzo de 400 × 145. */
import { Hedgehog } from '../characters/Hedgehog'
import { Professor } from '../characters/Professor'
import { BigStar } from '../characters/Star'
import { At } from './shapes'

export const StarWord = () => <BigStar x={200} y={70} r={42} />

export const HedgehogWord = () => (
  <At x={105} y={5}>
    <Hedgehog />
  </At>
)

export const ProfessorWord = () => (
  <At x={150} y={-14} s={0.62}>
    <Professor />
  </At>
)
