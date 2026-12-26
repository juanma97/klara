import type { KeyboardEvent, ReactNode } from 'react'

export const isActivation = (event: KeyboardEvent) => event.key === 'Enter' || event.key === ' '

/** Zona del dibujo que se puede tocar o activar con el teclado. */
export function Hit({
  label,
  onActivate,
  children,
}: {
  label: string
  onActivate: () => void
  children: ReactNode
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onActivate}
      onKeyDown={(event) => {
        if (!isActivation(event)) return
        event.preventDefault()
        onActivate()
      }}
    >
      {children}
    </g>
  )
}
