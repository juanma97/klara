import { ui } from '../content/hr'
import styles from './Candle.module.css'

/** La vela se consume con el tiempo: nunca se enseñan números mientras juega. */
export function Candle({ remaining, limit }: { remaining: number; limit: number }) {
  const ratio = Math.min(1, Math.max(0, remaining / limit))
  const height = 6 + 26 * ratio
  return (
    <svg
      className={styles.candle}
      viewBox="0 0 44 56"
      role="img"
      aria-label={ui.candle(Math.ceil(remaining / 60))}
    >
      <ellipse cx="22" cy="50" rx="19" ry="5" fill="#8a6250" />
      <rect x="14" y={48 - height} width="16" height={height} rx="3" fill="#fbf1e2" />
      {ratio > 0 && <path d={`M22 ${32 - height}q8 9 0 15q-8-6 0-15Z`} fill="#f0c654" />}
    </svg>
  )
}
