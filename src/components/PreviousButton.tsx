import { ui } from '../content/hr'
import styles from './buttons.module.css'
import { IconButton } from './IconButton'

export function PreviousButton({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  return (
    <IconButton
      icon="M30 18H7M17 8 7 18l10 10"
      className={styles.button}
      aria-label={ui.previous}
      disabled={disabled}
      onClick={onClick}
    />
  )
}
