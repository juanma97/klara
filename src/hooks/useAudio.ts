import { useMemo, useSyncExternalStore } from 'react'
import type { AudioPlayer } from '../audio/player'
import type { ClipKey } from '../content/hr'

/** Frases y palabras mueven la boca; la nana y las campanitas, no. */
const isSpeech = (clip: ClipKey | null) => clip !== null && clip !== 'mel'

export function useAudio(player: AudioPlayer) {
  const snapshot = useSyncExternalStore(player.subscribe, player.getSnapshot)
  const controls = useMemo(
    () => ({
      play: (keys: ClipKey[], onDone?: () => void) => player.play(keys, onDone),
      enqueue: (keys: ClipKey[]) => player.enqueue(keys),
      stop: () => player.stop(),
    }),
    [player],
  )
  return { ...controls, snapshot, speaking: isSpeech(snapshot.clip) }
}
