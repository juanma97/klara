import type { CSSProperties } from 'react'
import type { Point } from '../hooks/useDrag'
import styles from './GuideHand.module.css'

/** Mano que enseña el primer arrastre. */
export function GuideHand({ from, to }: { from: Point; to: Point }) {
  const path = {
    '--a': `${from.x}px`,
    '--b': `${from.y}px`,
    '--c': `${to.x}px`,
    '--d': `${to.y}px`,
  }
  return (
    <g
      className={styles.hand}
      style={path as CSSProperties}
      aria-hidden="true"
      data-testid="guide-hand"
    >
      <circle r="15" fill="#fff" opacity=".6" />
      <path
        d="M-6 38V2a6 6 0 0112 0V20l14 4q8 3 6 12l-4 20H2L-14 36q-2-8 8-4Z"
        fill="#fbf1e2"
        stroke="#2b2a3d"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </g>
  )
}
