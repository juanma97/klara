import { StarShape } from '../art/shapes'
import { Face } from './Face'

/** Estrella con halo, para portada, palabra y sueltas. */
export function BigStar({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r * 1.7} fill="#fff" opacity=".1" />
      <circle cx={x} cy={y} r={r * 1.35} fill="#fff" opacity=".1" />
      <StarShape x={x} y={y} r={r} />
      <Face x={x} y={y} />
    </>
  )
}

/** La Estrella Polar, con brazos. Centrada en el origen. */
export function Star() {
  return (
    <>
      <circle r="86" fill="#fff" opacity=".1" />
      <path
        d="M-44 10q-22 0-30-20M44 10q22 0 30-20"
        stroke="#e5bf63"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <StarShape x={0} y={0} r={50} />
      <Face x={0} y={-2} />
    </>
  )
}
