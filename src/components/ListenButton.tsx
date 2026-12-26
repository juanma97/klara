import { ui } from '../content/hr'
import { IconButton } from './IconButton'

export function ListenButton({ onClick }: { onClick: () => void }) {
  return (
    <IconButton
      icon="M5 14v8h6l8 7V7l-8 7ZM25 12q5 6 0 12"
      aria-label={ui.listen}
      onClick={onClick}
    />
  )
}
