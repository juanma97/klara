import { useEffect, useState } from 'react'
import { AudioPlayer } from '../audio/player'
import { useAudio } from '../hooks/useAudio'
import { usePlayLimit } from '../hooks/usePlayLimit'
import { useStory } from '../hooks/useStory'
import { useVisible } from '../hooks/useVisible'
import { worlds } from '../worlds'
import { Home } from './Home'
import { Play } from './Play'

/** Al acabarse el tiempo se deja terminar la frase, como mucho esto. */
const GRACE_MS = 15_000

export function App({ player: given }: { player?: AudioPlayer }) {
  const [player] = useState(() => given ?? new AudioPlayer())
  const audio = useAudio(player)
  const { session, send, open, next, back, waiting } = useStory(player)
  const visible = useVisible()
  const inWorld = session.world !== null
  const timeUp = session.phase === 'timeUp'
  const limit = usePlayLimit(inWorld && !timeUp && visible)
  const expired = inWorld && !timeUp && limit.locked

  useEffect(() => {
    if (expired) return player.finishCurrent(() => send({ type: 'timeUp' }), GRACE_MS)
  }, [expired, player, send])

  if (!inWorld) {
    return (
      <Home
        worlds={worlds}
        locked={limit.locked}
        ready={limit.ready}
        unlockInSeconds={limit.unlockInSeconds}
        onOpen={open}
        onLocked={() => audio.play(['lock'])}
      />
    )
  }

  // Con el tiempo agotado no empieza nada nuevo mientras termina la frase.
  const whileTimeLasts =
    <T extends unknown[]>(run: (...args: T) => void) =>
    (...args: T) => {
      if (!expired) run(...args)
    }

  return (
    <Play
      session={session}
      audio={audio.snapshot}
      talking={audio.speaking}
      remaining={limit.remainingSeconds}
      limit={limit.limitSeconds}
      onBack={() => send({ type: 'home' })}
      onAct={whileTimeLasts((action: string) => send({ type: 'act', action }))}
      onNext={whileTimeLasts(next)}
      onPrevious={whileTimeLasts(back)}
      waiting={waiting}
      onListen={whileTimeLasts(() => send({ type: 'listen' }))}
    />
  )
}
