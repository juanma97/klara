import { ui } from '../content/hr'
import styles from './Countdown.module.css'

const two = (n: number) => String(n).padStart(2, '0')

export const formatDuration = (seconds: number) =>
  `${two(Math.floor(seconds / 3600))}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`

export function Countdown({ seconds }: { seconds: number }) {
  return (
    <div className={styles.wait} role="timer">
      <span>{ui.countdown}</span>
      <b>{formatDuration(seconds)}</b>
    </div>
  )
}
