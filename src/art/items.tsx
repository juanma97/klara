/** Objetos pequeños, centrados en el origen. */
import { YELLOW } from './palette'

export const Sun = () => (
  <>
    <circle r="27" fill={YELLOW} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <path
        key={a}
        d="M0-36V-45"
        stroke={YELLOW}
        strokeWidth="7"
        strokeLinecap="round"
        transform={`rotate(${a})`}
      />
    ))}
  </>
)

export const Flake = () =>
  [0, 60, 120].map((a) => (
    <path
      key={a}
      d="M0-34V34M-9-26L0-17L9-26M-9 26L0 17L9 26"
      transform={`rotate(${a})`}
      stroke="#fff"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
  ))

export const Apple = () => (
  <>
    <path d="M0-16Q-28-30-28 2Q-24 30 0 25Q24 30 28 2Q28-30 0-16Z" fill="#cf5f4c" />
    <path d="M0-16Q0-30 8-34" stroke="#6b4a3c" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M4-26q14-12 22-2q-12 10-22 2Z" fill="#6a9e62" />
  </>
)

export const Stone = () => (
  <>
    <path d="M-32 18Q-36-8-12-20Q18-28 32 2Q36 20 22 22H-24Q-31 22-32 18Z" fill="#8d8a92" />
    <path d="M10-19Q32-8 32 8Q34 22 22 22H4Q24 6 10-19Z" fill="#716e78" />
  </>
)

export const Leaf = () => (
  <>
    <path d="M-32 8Q-8-30 32-12Q14 26-32 8Z" fill="#7fae62" />
    <path d="M-32 8Q0 0 24-8" stroke="#567f45" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

export const Key = () => (
  <>
    <circle cx="-18" r="13" fill="none" stroke="#6d7480" strokeWidth="8" />
    <path d="M-4 0H32M22 0v12M32 0v14" stroke="#6d7480" strokeWidth="8" strokeLinecap="round" />
  </>
)

export const Nail = () => (
  <>
    <path d="M0-24V24" stroke="#6d7480" strokeWidth="8" />
    <path d="M-12-26H12" stroke="#6d7480" strokeWidth="9" strokeLinecap="round" />
    <path d="M-4 22h8L0 34Z" fill="#6d7480" />
  </>
)

export const Cube = () => (
  <>
    <rect x="-24" y="-24" width="48" height="48" rx="6" fill="#c99561" />
    <path d="M-24-8q24 8 48 0M-24 10q24-8 48 0" stroke="#a87545" strokeWidth="4" fill="none" />
  </>
)

export const Clip = () => (
  <path
    d="M-12 14V-14a12 12 0 0124 0V18a8 8 0 01-16 0V-10"
    fill="none"
    stroke="#6d7480"
    strokeWidth="6"
    strokeLinecap="round"
  />
)

export const Plume = () => (
  <>
    <path d="M-22 26Q-24-18 22-32Q28 6-14 18Z" fill="#fbf1e2" />
    <path d="M-26 32L14-22" stroke="#b9a88f" strokeWidth="4" strokeLinecap="round" />
  </>
)

export const Seed = () => <path d="M0-20Q20 0 8 18Q-6 26-14 12Q-18-4 0-20Z" fill="#8a5a3c" />

export const WateringCan = () => (
  <>
    <path d="M-20-14H18V26H-20Z" fill="#4f7fb8" />
    <path d="M8-14H18V26H8Z" fill="#3c669a" />
    <path d="M-20 10L-44-12M-50-6L-38-18" stroke="#4f7fb8" strokeWidth="9" strokeLinecap="round" />
    <path d="M18-6q22 0 18 16q-4 10-18 10" fill="none" stroke="#3c669a" strokeWidth="6" />
  </>
)
