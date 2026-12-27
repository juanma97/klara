/** Lugares del camino a casa, centrados en el origen, y los mechones de púas. */
const FLOWERS = [
  [-22, 0, '#cf5f4c'],
  [0, -12, '#fbf1e2'],
  [22, 0, '#f0c654'],
] as const
const BERRIES = [
  [-16, -8],
  [0, -16],
  [14, -6],
  [-6, 4],
  [16, 8],
]

export const Meadow = () => (
  <path d="M-20 8v-14M0 8v-20M20 8v-12" stroke="#a9c07f" strokeWidth="6" strokeLinecap="round" />
)

export const Stump = () => (
  <>
    <path d="M-24-16V14q24 10 48 0V-16Z" fill="#8a6250" />
    <ellipse cy="-16" rx="24" ry="9" fill="#d9b48c" />
    <ellipse cy="-16" rx="12" ry="4" fill="none" stroke="#a87545" strokeWidth="2" />
  </>
)

export const BerryBush = () => (
  <>
    <ellipse cy="-4" rx="32" ry="24" fill="#567f45" />
    {BERRIES.map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="5" fill="#8a4a7a" />
    ))}
  </>
)

export const Bridge = () => (
  <>
    <path d="M-42 14Q0 6 42 14" stroke="#5f93b8" strokeWidth="14" fill="none" />
    <path d="M-36 8Q0-26 36 8" stroke="#a87545" strokeWidth="11" fill="none" />
    <path d="M-22-4v-14M0-10v-14M22-4v-14" stroke="#7a5a48" strokeWidth="5" />
  </>
)

export const Flowers = () =>
  FLOWERS.map(([x, y, fill]) => (
    <g key={x}>
      <path d={`M${x} ${y}V18`} stroke="#567f45" strokeWidth="4" />
      <circle cx={x} cy={y} r="10" fill={fill} />
      <circle cx={x} cy={y} r="4" fill="#8a6250" />
    </g>
  ))

export const SpineBunch = () => (
  <path
    d="M-20 18L-15-26L-2 18ZM2 18L14-26L20 18Z"
    fill="#6b4a3c"
    stroke="#6b4a3c"
    strokeWidth="4"
    strokeLinejoin="round"
  />
)
