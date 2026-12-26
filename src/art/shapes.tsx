import type { ReactNode } from 'react'
import { starPath } from './geometry'
import { STAR } from './palette'

export function At({
  x,
  y,
  s = 1,
  children,
}: {
  x: number
  y: number
  s?: number
  children: ReactNode
}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}

export function StarShape({
  x,
  y,
  r,
  fill = STAR,
}: {
  x: number
  y: number
  r: number
  fill?: string
}) {
  return (
    <path
      d={starPath(x, y, r)}
      fill={fill}
      stroke={fill}
      strokeWidth={r * 0.28}
      strokeLinejoin="round"
    />
  )
}

export function Ground({ fill }: { fill: string }) {
  return <path d="M-600 310Q200 260 1000 310V900H-600Z" fill={fill} />
}

const TINY = [
  [40, 60],
  [95, 150],
  [150, 40],
  [330, 50],
  [365, 140],
  [300, 220],
  [60, 240],
  [210, 90],
]

export function TinyStars() {
  return TINY.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#fff" opacity=".7" />)
}

export function Tree({
  x,
  y,
  s,
  fill = '#56795d',
}: {
  x: number
  y: number
  s: number
  fill?: string
}) {
  return (
    <At x={x} y={y} s={s}>
      <rect x="-6" y="0" width="12" height="42" rx="4" fill="#7a5a48" />
      <circle cy="-14" r="32" fill={fill} />
      <path d="M8-45A32 32 0 018 17Q26-14 8-45Z" fill="#000" opacity=".1" />
    </At>
  )
}

export function House({ x, wall, roof }: { x: number; wall: string; roof: string }) {
  return (
    <>
      <rect x={x} y="215" width="70" height="85" fill={wall} />
      <path d={`M${x - 8} 217L${x + 35} 175L${x + 78} 217Z`} fill={roof} />
      <rect x={x + 24} y="240" width="22" height="26" rx="4" fill="#fbe7b5" />
    </>
  )
}
