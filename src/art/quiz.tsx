/** Dibujos de las respuestas, en un lienzo de 100 × 104. */
import { Hedgehog } from '../characters/Hedgehog'
import { Ant, Owl } from './animals'
import { Apple, Cube, Key, Leaf, Stone } from './items'
import { At } from './shapes'
import type { ComponentType } from 'react'

const centred = (Item: ComponentType) => () => (
  <At x={50} y={52} s={1.1}>
    <Item />
  </At>
)

export const OwlPicture = () => (
  <At x={-92} y={-6} s={0.45}>
    <Owl branch={false} />
  </At>
)

export const AntsPicture = () => (
  <>
    <At x={4} y={40}>
      <Ant />
    </At>
    <At x={50} y={60} s={0.9}>
      <Ant />
    </At>
    <At x={8} y={84} s={0.9}>
      <Ant />
    </At>
  </>
)

export const HedgehogPicture = () => (
  <At x={4} y={18} s={0.46}>
    <Hedgehog />
  </At>
)

export const LeafPicture = centred(Leaf)
export const ApplePicture = centred(Apple)
export const StonePicture = centred(Stone)
export const KeyPicture = centred(Key)
export const CubePicture = centred(Cube)
