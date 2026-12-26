import { useEffect, useState } from 'react'
import { ui } from '../content/hr'
import styles from './buttons.module.css'
import { IconButton } from './IconButton'

export const NEXT_DELAY_MS = 1800

/**
 * Se activa un rato después de cada pantalla nueva, para evitar toques accidentales.
 * Hay que montarlo con `key` distinta en cada pantalla.
 */
export function NextButton({ toHome, onClick }: { toHome: boolean; onClick: () => void }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), NEXT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])
  return (
    <IconButton
      icon={toHome ? 'M5 17 18 6l13 11M9 15v15h18V15' : 'M6 18h23M19 8l10 10-10 10'}
      className={styles.go}
      aria-label={toHome ? ui.goHome : ui.next}
      disabled={!ready}
      onClick={onClick}
    />
  )
}
