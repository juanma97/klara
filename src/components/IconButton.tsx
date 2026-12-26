import type { ButtonHTMLAttributes } from 'react'
import styles from './buttons.module.css'

export function IconButton({
  icon,
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { icon: string }) {
  return (
    <button type="button" className={`${styles.button} ${className}`} {...props}>
      <svg viewBox="0 0 36 36" width="40" height="40" aria-hidden="true">
        <path
          d={icon}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
