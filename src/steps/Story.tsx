import type { ConfigOf } from '../worlds/types'
import { Scene } from './Scene'
import type { StepDefinition, StepViewProps } from './types'

interface State {
  scene: number
}

function View({ config, state }: StepViewProps<ConfigOf<'story'>, State>) {
  const { who, Background } = config.scenes[state.scene]
  const { Character } = config
  return (
    <Scene>
      <g key={state.scene} className="fade">
        <Background />
      </g>
      <g
        className="who"
        style={{ transform: `translate(${who.x}px, ${who.y}px) scale(${who.scale})` }}
      >
        <g className="bob">
          <Character />
        </g>
      </g>
    </Scene>
  )
}

export const story: StepDefinition<ConfigOf<'story'>, State> = {
  init: ({ scenes }, _, fromEnd) => ({ scene: fromEnd ? scenes.length - 1 : 0 }),
  say: ({ scene }, { scenes }) => [scenes[scene].text],
  next: ({ scene }, { scenes }) =>
    scene < scenes.length - 1 ? { state: { scene: scene + 1 }, voice: 'say' } : null,
  back: ({ scene }) => (scene > 0 ? { state: { scene: scene - 1 }, voice: 'say' } : null),
  fragment: ({ scene }) => scene,
  clips: ({ scenes }) => scenes.map((s) => s.text),
  View,
}
