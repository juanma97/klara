/** Los diez lugares del mapa del erizo, centrados en el origen. */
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

export const Mushroom = () => (
  <>
    <path d="M-8 0h16l3 18h-22Z" fill="#fbf1e2" />
    <path d="M-32 2Q-28-32 0-32T32 2Z" fill="#c65a48" />
    <circle cx="-12" cy="-12" r="5" fill="#fff" />
    <circle cx="10" cy="-18" r="5" fill="#fff" />
  </>
)

export const Lake = () => (
  <>
    <ellipse cy="4" rx="40" ry="18" fill="#5f93b8" />
    <ellipse cx="4" cy="-4" rx="14" ry="10" fill="#7fae62" />
    <circle cx="-3" cy="-14" r="5" fill="#7fae62" />
    <circle cx="11" cy="-14" r="5" fill="#7fae62" />
    <circle cx="-3" cy="-15" r="2" fill="#2b2a3d" />
    <circle cx="11" cy="-15" r="2" fill="#2b2a3d" />
  </>
)

export const Stump = () => (
  <>
    <path d="M-24-16V14q24 10 48 0V-16Z" fill="#8a6250" />
    <ellipse cy="-16" rx="24" ry="9" fill="#d9b48c" />
    <ellipse cy="-16" rx="12" ry="4" fill="none" stroke="#a87545" strokeWidth="2" />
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

export const OwlTree = () => (
  <>
    <rect x="-7" y="-6" width="14" height="28" fill="#7a5a48" />
    <circle cy="-24" r="30" fill="#56795d" />
    <circle cy="-22" r="12" fill="#8a6250" />
    <path d="M-7-24h5M2-24h5" stroke="#2b2a3d" strokeWidth="2.5" />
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

export const HareHouse = () => (
  <>
    <path d="M-34 16Q-30-24 0-24T34 16Z" fill="#7d9a5e" />
    <circle cy="4" r="13" fill="#4a352a" />
    <path d="M-5 4q-6-24 1-24t2 22M5 4q6-24-1-24t-2 22" fill="#e6dccf" />
  </>
)

export const Den = () => (
  <g transform="translate(-40 -42) scale(.4)">
    <path d="M0 130Q10 20 100 14Q190 20 200 130Z" fill="#a9774f" />
    <path d="M100 14Q190 20 200 130H150Q160 50 100 14Z" fill="#8d603f" />
    <circle cx="96" cy="92" r="38" fill="#5b3c2c" />
    <path d="M62 130V92a34 34 0 0168 0v38Z" fill="#d9925a" />
    <path d="M96 60v70" stroke="#b97644" strokeWidth="3" />
    <circle cx="118" cy="98" r="4" fill="#5b3c2c" />
    <path
      d="M30 48q20-30 42-14q-14 22-42 14ZM120 22q26-18 42 6q-24 14-42-6ZM164 66q24-8 30 14q-22 6-30-14Z"
      fill="#dda24c"
    />
  </g>
)

export const SpineBunch = () => (
  <path
    d="M-20 18L-15-26L-2 18ZM2 18L14-26L20 18Z"
    fill="#6b4a3c"
    stroke="#6b4a3c"
    strokeWidth="4"
    strokeLinejoin="round"
  />
)
