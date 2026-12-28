import { ui } from '../content/hr'
import styles from './StepBar.module.css'

interface Props {
  total: number
  current: number
  finished: boolean
  onBack: () => void
}

export function StepBar({ total, current, finished, onBack }: Props) {
  return (
    <div className={styles.bar}>
      <button type="button" className={styles.back} aria-label={ui.back} onClick={onBack}>
        <svg viewBox="0 0 30 30" aria-hidden="true">
          <path
            d="M4 15 15 5l11 10M8 13v12h14V13"
            fill="none"
            stroke="#2b2a3d"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className={styles.dots} role="img" aria-label={ui.step(current + 1, total)}>
        {Array.from({ length: total }, (_, i) => (
          <i
            key={i}
            className={finished || i < current ? styles.done : i === current ? styles.now : ''}
          />
        ))}
      </div>
    </div>
  )
}
