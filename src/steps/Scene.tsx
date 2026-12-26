import type { SVGProps } from 'react'
import styles from './steps.module.css'

/** Lienzo común de los dibujos: 400 de ancho y escala al hueco disponible. */
export function Scene({
  height = 360,
  className = '',
  ...props
}: SVGProps<SVGSVGElement> & { height?: number }) {
  return (
    <svg className={`fade ${styles.scene} ${className}`} viewBox={`0 0 400 ${height}`} {...props} />
  )
}
