/** Personajes colocados con el punto de apoyo en el origen, para moverse por el cuento. */
import { Hedgehog } from '../characters/Hedgehog'
import { Professor } from '../characters/Professor'
import { At } from './shapes'

export const HedgehogInStory = () => (
  <At x={-95} y={-130}>
    <Hedgehog />
  </At>
)

export const ProfessorInStory = () => (
  <At x={-75} y={-250}>
    <Professor />
  </At>
)
