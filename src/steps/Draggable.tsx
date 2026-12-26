import type { PointerEvent, ReactNode } from 'react'
import type { Point } from '../hooks/useDrag'
import { isActivation } from './Hit'
import styles from './steps.module.css'

interface Props {
  label: string
  home: Point
  /** Posición mientras se arrastra; null cuando está en su sitio. */
  at: Point | null
  onStart: (event: PointerEvent<SVGGElement>) => void
  /** Alternativa con teclado: coloca el objeto directamente. */
  onPlace: () => void
  children: ReactNode
}

export function Draggable({ label, home, at, onStart, onPlace, children }: Props) {
  const { x, y } = at ?? home
  return (
    <g
      className={`${styles.drag} ${at ? styles.dragging : ''}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      onPointerDown={onStart}
      onKeyDown={(event) => {
        if (!isActivation(event)) return
        event.preventDefault()
        onPlace()
      }}
    >
      <circle r="42" fill="#fff" opacity=".28" />
      {children}
    </g>
  )
}
