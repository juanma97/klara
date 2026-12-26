import { StarShape, TinyStars, Ground } from '../art/shapes'
import { NIGHT } from '../art/palette'
import { Star } from '../characters/Star'
import { ui } from '../content/hr'
import type { ConfigOf } from '../worlds/types'
import { Hit } from './Hit'
import { Scene } from './Scene'
import type { StepDefinition, StepViewProps } from './types'

const NOTE_SECONDS = 0.62

function View({ config, act, audio }: StepViewProps<ConfigOf<'song'>, null>) {
  const note = audio.clip === 'mel' ? Math.floor(audio.time / NOTE_SECONDS) % 8 : -1
  return (
    <Scene>
      <TinyStars />
      {config.stars.map(([x, y], i) => (
        <g key={x} opacity={i === note ? 1 : 0.3}>
          <StarShape x={x} y={y} r={13} />
        </g>
      ))}
      <Hit label={ui.playSong} onActivate={() => act('play')}>
        <g style={{ transform: 'translate(200px, 160px)' }}>
          <g className="bob">
            <Star />
          </g>
        </g>
      </Hit>
      <Ground fill={NIGHT} />
    </Scene>
  )
}

export const song: StepDefinition<ConfigOf<'song'>, null> = {
  init: () => null,
  say: () => ['song'],
  act: (state) => ({ state, voice: ['mel'] }),
  caption: (_, { lyrics, lineSeconds }, { clip, time }) =>
    clip === 'mel' ? lyrics[Math.min(lyrics.length - 1, Math.floor(time / lineSeconds))] : null,
  clips: () => ['song', 'mel'],
  View,
}
