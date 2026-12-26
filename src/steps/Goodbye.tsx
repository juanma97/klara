import { Farewell } from '../art/endings'
import type { World } from '../worlds/types'
import { Scene } from './Scene'

/** Pantalla final: la de cada mundo, o la despedida cuando se acaba el tiempo. */
export function Goodbye({ world, timeUp }: { world: World; timeUp: boolean }) {
  const Ending = timeUp ? Farewell : world.Ending
  return (
    <Scene>
      <Ending />
    </Scene>
  )
}
