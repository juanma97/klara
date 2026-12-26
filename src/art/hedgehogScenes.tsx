/** Fondos del cuento de Ježurka, en un lienzo de 400 × 360. */
import { Bear, Boar, Fox, FoxHouse, Heart, HomeTree, Letter, Table, Wolf } from './forest'
import { GRASS, STAR } from './palette'
import { At, Ground, StarShape, Tree } from './shapes'

const grass = <Ground fill={GRASS} />

export const H1 = () => (
  <>
    <Tree x={40} y={250} s={1.3} />
    <Tree x={370} y={255} s={1.2} />
    {grass}
  </>
)

export const H2 = () => (
  <>
    <Tree x={370} y={245} s={1.4} />
    {grass}
    <StarShape x={80} y={90} r={20} fill={STAR} />
    <StarShape x={200} y={55} r={26} fill={STAR} />
    <StarShape x={320} y={90} r={20} fill={STAR} />
  </>
)

export const H3 = () => (
  <>
    <Tree x={360} y={250} s={1.2} />
    {grass}
    <g className="bob">
      <At x={290} y={130} s={1.2}>
        <Letter />
      </At>
    </g>
  </>
)

const Meal = ({ full }: { full: boolean }) => (
  <>
    {grass}
    <At x={345} y={255} s={1.3}>
      <FoxHouse />
    </At>
    <At x={270} y={305} s={1.2}>
      <Fox />
    </At>
    <At x={255} y={335}>
      <Table full={full} />
    </At>
  </>
)

export const H4 = () => <Meal full />
export const H5 = () => <Meal full={false} />

export const H6 = () => (
  <>
    {grass}
    <At x={345} y={305} s={1.2}>
      <Fox />
    </At>
    {/* Ježurka piensa en su casa. */}
    <circle cx="235" cy="150" r="9" fill="#fbf1e2" />
    <circle cx="255" cy="122" r="14" fill="#fbf1e2" />
    <circle cx="305" cy="80" r="62" fill="#fbf1e2" />
    <At x={305} y={125} s={0.6}>
      <HomeTree />
    </At>
  </>
)

export const H7 = () => (
  <>
    <Tree x={40} y={245} s={1.3} />
    <Tree x={370} y={250} s={1.1} />
    {grass}
    <At x={70} y={312} s={1.3}>
      <Fox />
    </At>
  </>
)

export const H8 = () => (
  <>
    {grass}
    <At x={285} y={312} s={1.4}>
      <HomeTree />
    </At>
  </>
)

export const H9 = () => (
  <>
    {grass}
    <At x={55} y={305} s={0.9}>
      <HomeTree />
    </At>
    <At x={225} y={318} s={1.1}>
      <Wolf />
    </At>
    <At x={300} y={318} s={1.2}>
      <Bear />
    </At>
    <At x={370} y={320}>
      <Boar />
    </At>
  </>
)

export const H10 = () => (
  <>
    {grass}
    <At x={320} y={310} s={1.2}>
      <HomeTree />
    </At>
    <Heart x={70} y={110} />
    <Heart x={150} y={60} s={0.7} />
  </>
)

export const H11 = () => (
  <>
    {grass}
    <At x={300} y={312} s={1.4}>
      <Fox />
    </At>
    <Heart x={225} y={110} />
  </>
)

export const H12 = () => (
  <>
    {grass}
    <g fill="#8d93a8">
      <circle cx="255" cy="90" r="30" />
      <circle cx="295" cy="75" r="38" />
      <circle cx="337" cy="92" r="28" />
    </g>
    <path
      d="M255 135l-8 22M295 130l-8 22M335 135l-8 22"
      stroke="#5f93b8"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <At x={235} y={290} s={0.65}>
      <Wolf />
    </At>
    <At x={295} y={288} s={0.7}>
      <Bear />
    </At>
    <At x={355} y={290} s={0.6}>
      <Boar />
    </At>
  </>
)

export const H13 = () => (
  <>
    <Tree x={375} y={255} s={1} />
    {grass}
    <At x={95} y={312} s={1.4}>
      <HomeTree />
    </At>
  </>
)

export const H14 = () => (
  <>
    {grass}
    <At x={340} y={305}>
      <HomeTree />
    </At>
    <Heart x={60} y={120} />
    <Heart x={200} y={70} s={1.4} />
    <Heart x={300} y={90} s={0.7} />
  </>
)
