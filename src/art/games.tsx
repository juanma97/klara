/** Cosas y fondos de los juegos de tocar. Las cosas están centradas en el origen. */
import { Hedgehog } from '../characters/Hedgehog'
import { HomeTree, Table } from './forest'
import { GRASS, NIGHT, STAR } from './palette'
import { At, Ground, StarShape, TinyStars } from './shapes'

export const Cloud = () => (
  <g fill="#cfd3e6">
    <circle cx="-17" cy="5" r="17" />
    <circle cx="2" cy="-7" r="22" />
    <circle cx="21" cy="6" r="15" />
    <rect x="-17" y="6" width="38" height="16" />
  </g>
)

export const Shining = () => <StarShape x={0} y={0} r={26} />

const Post = () => <path d="M0 40V4M-14 40h28" stroke="#4a352a" strokeWidth="7" />

export const LampOff = () => (
  <>
    <Post />
    <circle cy="-12" r="17" fill="#6c7396" stroke="#4a352a" strokeWidth="5" />
  </>
)

export const LampOn = () => (
  <>
    <circle cy="-12" r="34" fill={STAR} opacity=".35" />
    <Post />
    <circle cy="-12" r="17" fill={STAR} stroke="#4a352a" strokeWidth="5" />
  </>
)

export const Crumb = () => (
  <path
    d="M-18 4Q-20-16 0-16T18 0Q16 18-2 16T-18 4Z"
    fill="#e8b86a"
    stroke="#a87545"
    strokeWidth="4"
  />
)

export const Puff = () => (
  <path
    d="M-24-8h30a9 9 0 10-9-9M-24 6h40a9 9 0 11-9 9M-24 20h18"
    stroke="#fff"
    strokeWidth="6"
    strokeLinecap="round"
    fill="none"
  />
)

export const Food = () => (
  <>
    <circle cy="3" r="20" fill="#cf5f4c" />
    <path d="M0-17q2-10 9-13" stroke="#6b4a3c" strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="-8" cy="-23" rx="9" ry="5" fill="#567f45" />
  </>
)

export const FallenLeaf = () => (
  <>
    <path d="M-28 0Q0-28 30 0Q0 26-28 0Z" fill="#dda24c" />
    <path d="M-34 0H24" stroke="#a87545" strokeWidth="4" strokeLinecap="round" />
  </>
)

export const SkyBackdrop = () => (
  <>
    <TinyStars />
    <Ground fill={NIGHT} />
  </>
)

export const HarbourBackdrop = () => (
  <>
    <TinyStars />
    <path d="M-600 280H1000V900H-600Z" fill="#40679a" />
    <At x={-70} y={20}>
      <path d="M130 250h140l-26 42h-88Z" fill="#b8604f" />
      <path d="M196 140v110" stroke="#6b4a3c" strokeWidth="7" />
      <path d="M206 144Q256 186 256 236H206Z" fill="#fbf1e2" />
    </At>
  </>
)

export const FeastBackdrop = () => (
  <>
    <Ground fill={GRASS} />
    <At x={20} y={70} s={0.95}>
      <Hedgehog />
    </At>
    <At x={260} y={345} s={1.4}>
      <Table full={false} />
    </At>
  </>
)

export const BedBackdrop = () => (
  <>
    <Ground fill={GRASS} />
    <At x={300} y={312} s={1.4}>
      <HomeTree />
    </At>
    <ellipse cx="120" cy="315" rx="90" ry="20" fill="#8a6250" />
  </>
)
