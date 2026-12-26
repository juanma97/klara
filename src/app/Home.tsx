import type { CSSProperties } from 'react'
import { Countdown } from '../components/Countdown'
import { ui } from '../content/hr'
import type { World } from '../worlds/types'
import styles from './Home.module.css'

interface Props {
  worlds: World[]
  locked: boolean
  ready: boolean
  unlockInSeconds: number
  onOpen: (world: World) => void
  onLocked: () => void
}

export function Home({ worlds, locked, ready, unlockInSeconds, onOpen, onLocked }: Props) {
  return (
    <main className={styles.home}>
      <header className={styles.header}>
        <h1>{locked ? ui.lockedTitle : ui.homeTitle}</h1>
      </header>
      {locked && <Countdown seconds={unlockInSeconds} />}
      <div className={styles.worlds}>
        {worlds.map((world) => (
          <button
            key={world.id}
            type="button"
            className={`${styles.world} ${locked ? styles.locked : ''}`}
            style={{ '--hill': world.hill } as CSSProperties}
            aria-disabled={locked || !ready}
            onClick={() => {
              if (locked) onLocked()
              else if (ready) onOpen(world)
            }}
          >
            <world.Cover />
            <span>
              {world.name}
              <small>{locked ? ui.resting : world.description}</small>
            </span>
          </button>
        ))}
      </div>
    </main>
  )
}
