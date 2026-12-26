/** Fondos de las escenas de los cuentos, en un lienzo de 400 × 360. */
import { Ant, Owl, Snail } from './animals'
import { Apple, Leaf, Stone } from './items'
import { GRASS, NIGHT, STAR } from './palette'
import { At, Ground, House, StarShape, TinyStars, Tree } from './shapes'

const night = <Ground fill={NIGHT} />
const grass = <Ground fill={GRASS} />

const Sea = () => (
  <>
    <path d="M-600 280H1000V900H-600Z" fill="#40679a" />
    <path
      d="M60 316q20-12 40 0t40 0M250 332q20-12 40 0t40 0"
      stroke="#fff"
      opacity=".45"
      fill="none"
      strokeWidth="4"
    />
  </>
)

const Boat = ({ x }: { x: number }) => (
  <At x={x} y={0}>
    <g className="sail">
      <path d="M130 250h140l-26 42h-88Z" fill="#b8604f" />
      <path d="M196 140v110" stroke="#6b4a3c" strokeWidth="7" />
      <path d="M206 144Q256 186 256 236H206Z" fill="#fbf1e2" />
      <path d="M186 160Q150 194 148 236H186Z" fill="#eadcc6" />
    </g>
  </At>
)

const LEAVES = [
  [60, 70],
  [150, 50],
  [250, 90],
  [340, 60],
  [320, 150],
  [50, 170],
  [210, 150],
]

const Leaves = () =>
  LEAVES.map(([x, y], i) => (
    <At key={x} x={x} y={y} s={0.9}>
      <path
        d="M-18 0Q0-20 20 0Q0 18-18 0Z"
        fill={i % 2 ? '#b8604f' : '#f0c654'}
        transform={`rotate(${i * 40})`}
      />
    </At>
  ))

const Ants = ({ x, y = 292, k = 0.75 }: { x: number; y?: number; k?: number }) =>
  [0, 1, 2].map((i) => (
    <At key={i} x={x + (i * 28 * k) / 0.75 - 20} y={y} s={k * 0.62}>
      <Ant />
    </At>
  ))

const Brook = () => (
  <>
    {grass}
    <path d="M215 296Q272 306 335 296L365 900H190Z" fill="#5f93b8" />
    <path
      d="M232 325q12-8 24 0t24 0M262 350q12-8 24 0t24 0"
      stroke="#fff"
      opacity=".5"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
    <Tree x={372} y={240} s={1.1} />
  </>
)

export const Z1 = () => (
  <>
    <TinyStars />
    {night}
  </>
)

export const Z2 = () => (
  <>
    <TinyStars />
    <StarShape x={200} y={70} r={16} />
    <StarShape x={290} y={130} r={13} />
    <StarShape x={340} y={50} r={15} />
    <StarShape x={250} y={220} r={12} />
    {night}
  </>
)

export const Z3 = () => (
  <>
    <g className="turn">
      {[75, 105, 140].map((r) => (
        <circle
          key={r}
          cx="200"
          cy="150"
          r={r}
          fill="none"
          stroke="#fff"
          opacity=".3"
          strokeWidth="2"
          strokeDasharray="6 10"
        />
      ))}
      <StarShape x={275} y={150} r={11} />
      <StarShape x={105} y={195} r={11} />
      <StarShape x={270} y={29} r={11} />
      <StarShape x={110} y={42} r={11} />
    </g>
    {night}
  </>
)

export const Z5 = () => (
  <>
    <TinyStars />
    <Sea />
    <Boat x={-60} />
  </>
)

export const Z6 = () => (
  <>
    <TinyStars />
    <path
      d="M170 150L240 112"
      stroke={STAR}
      strokeWidth="4"
      strokeDasharray="4 12"
      strokeLinecap="round"
    />
    <Sea />
    <Boat x={-60} />
  </>
)

export const Z7 = () => (
  <>
    <TinyStars />
    <Sea />
    <path d="M280 285Q340 240 1000 250V900H280Z" fill="#5a7a63" />
    <At x={130} y={-22}>
      <House x={190} wall="#e8c3a0" roof="#b8604f" />
    </At>
    <Boat x={-90} />
  </>
)

export const Z8 = () => (
  <>
    <TinyStars />
    <StarShape x={60} y={90} r={12} />
    <StarShape x={340} y={80} r={12} />
    {night}
  </>
)

export const H1 = () => (
  <>
    <Tree x={40} y={250} s={1.3} />
    <Tree x={370} y={255} s={1.2} />
    {grass}
  </>
)

export const H2 = () => (
  <>
    <Tree x={50} y={240} s={1.5} />
    <path
      d="M20 90q60-40 110 0t110 0M90 150q50-30 90 0t90 0"
      stroke="#fff"
      opacity=".6"
      strokeWidth="6"
      fill="none"
      strokeLinecap="round"
    />
    {grass}
  </>
)

export const H3 = () => (
  <>
    <Tree x={340} y={240} s={1.5} fill="#8a7a55" />
    {grass}
    <Leaves />
  </>
)

export const H4 = () => (
  <>
    {grass}
    <At x={300} y={285}>
      <Apple />
    </At>
    <Leaves />
  </>
)

export const H5 = () => (
  <>
    {grass}
    <Snail />
  </>
)

export const H6 = () => (
  <>
    {grass}
    <Owl />
  </>
)

export const H7 = () => (
  <>
    <Tree x={60} y={250} s={1.2} />
    <Tree x={350} y={250} s={1.4} />
    {grass}
  </>
)

export const H8 = () => grass

export const R1 = () => (
  <>
    <Tree x={40} y={255} s={1.2} />
    <Tree x={365} y={250} s={1.3} />
    {grass}
  </>
)

export const R2 = () => (
  <>
    <Brook />
    <Ants x={150} />
  </>
)

export const R3 = () => (
  <>
    <Brook />
    <Ants x={150} />
    <path
      d="M190 240Q270 190 350 240M350 240l-16-4M350 240l-6-16"
      stroke="#fff"
      strokeWidth="5"
      strokeDasharray="2 12"
      strokeLinecap="round"
      fill="none"
    />
  </>
)

export const R4 = () => (
  <>
    <Brook />
    <Ants x={150} />
    <At x={275} y={350} s={0.7}>
      <Stone />
    </At>
    <path
      d="M255 292q-8-22-20-24M275 288v-30M295 292q8-22 20-24"
      stroke="#fff"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
  </>
)

export const R5 = () => (
  <>
    <Brook />
    <Ants x={150} />
    <At x={275} y={350} s={0.7}>
      <Stone />
    </At>
    <At x={275} y={298} s={1.1}>
      <Leaf />
    </At>
  </>
)

export const R6 = () => (
  <>
    <Brook />
    <At x={275} y={298} s={1.5}>
      <Leaf />
    </At>
    <Ants x={245} y={285} />
    <path
      d="M130 190q30-16 56 0t56 0M140 215q24-12 46 0t46 0"
      stroke="#fff"
      opacity=".7"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
  </>
)

export const R7 = () => (
  <>
    <Brook />
    <At x={300} y={298} s={1.3}>
      <Leaf />
    </At>
    <Ants x={335} />
  </>
)

export const R8 = () => (
  <>
    {grass}
    <Ants x={290} y={300} k={1.2} />
  </>
)
