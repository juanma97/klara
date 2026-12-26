/** Animales y lugares del cuento de Ježurka. Los animales apoyan los pies en el origen. */
import type { ReactNode } from 'react'
import { At } from './shapes'

const INK = '#2b2a3d'

function Animal({ body, belly, children }: { body: string; belly: string; children: ReactNode }) {
  return (
    <>
      <ellipse cx="-12" cy="-4" rx="11" ry="6" fill={body} />
      <ellipse cx="12" cy="-4" rx="11" ry="6" fill={body} />
      <ellipse cy="-24" rx="24" ry="24" fill={body} />
      <ellipse cy="-20" rx="13" ry="16" fill={belly} />
      {children}
    </>
  )
}

const Eyes = ({ y = -62 }: { y?: number }) => (
  <>
    <circle cx="-9" cy={y} r="3.5" fill={INK} />
    <circle cx="9" cy={y} r="3.5" fill={INK} />
  </>
)

export const Fox = () => (
  <Animal body="#d9772f" belly="#fbf1e2">
    <path d="M18-18q34 4 28-30q-4 18-32 14Z" fill="#d9772f" />
    <path d="M46-48q4 10-3 16q-1-9-8-11Z" fill="#fbf1e2" />
    <path d="M-27-72l2-26l18 14ZM27-72l-2-26l-18 14Z" fill="#d9772f" />
    <path d="M-28-68Q0-100 28-68L0-38Z" fill="#d9772f" />
    <path d="M-28-68L0-38l28-30Q10-60 0-60T-28-68Z" fill="#fbf1e2" />
    <circle cy="-42" r="5" fill={INK} />
    <Eyes y={-66} />
  </Animal>
)

export const Wolf = () => (
  <Animal body="#7c8494" belly="#cfd3dc">
    <path d="M18-16q34 8 30-26q-8 14-32 8Z" fill="#7c8494" />
    <path d="M-28-70l-1-30l21 17ZM28-70l1-30l-21 17Z" fill="#7c8494" />
    <ellipse cy="-64" rx="28" ry="25" fill="#7c8494" />
    <ellipse cy="-52" rx="16" ry="13" fill="#cfd3dc" />
    <circle cy="-57" r="5" fill={INK} />
    <Eyes y={-70} />
  </Animal>
)

export const Bear = () => (
  <Animal body="#8a5a3c" belly="#c99a6e">
    <circle cx="-22" cy="-86" r="11" fill="#8a5a3c" />
    <circle cx="22" cy="-86" r="11" fill="#8a5a3c" />
    <circle cy="-64" r="30" fill="#8a5a3c" />
    <ellipse cy="-52" rx="15" ry="12" fill="#c99a6e" />
    <circle cy="-57" r="5" fill={INK} />
    <Eyes y={-70} />
  </Animal>
)

export const Boar = () => (
  <Animal body="#6d5a55" belly="#8d7771">
    <path d="M-26-74l-8-22l22 10ZM26-74l8-22l-22 10Z" fill="#6d5a55" />
    <ellipse cy="-62" rx="29" ry="26" fill="#6d5a55" />
    <ellipse cy="-52" rx="15" ry="11" fill="#d9a08c" />
    <circle cx="-5" cy="-52" r="2.5" fill={INK} />
    <circle cx="5" cy="-52" r="2.5" fill={INK} />
    <path
      d="M-15-48q-8-2-7-11M15-48q8-2 7-11"
      stroke="#fbf1e2"
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
    />
    <Eyes y={-70} />
  </Animal>
)

/** La casita de Ježurka bajo el árbol viejo; apoya en el origen. */
export const HomeTree = () => (
  <>
    <path d="M-28 0q10-40 6-90h44q-4 50 6 90Z" fill="#7a5a48" />
    <circle cx="-34" cy="-110" r="36" fill="#56795d" />
    <circle cx="34" cy="-112" r="38" fill="#56795d" />
    <circle cy="-136" r="42" fill="#628a68" />
    <path d="M-20 0v-26a20 20 0 0140 0V0Z" fill="#d9925a" stroke="#4a352a" strokeWidth="4" />
    <circle cx="9" cy="-18" r="3" fill="#4a352a" />
    <circle cy="-62" r="10" fill="#fbe7b5" stroke="#4a352a" strokeWidth="3" />
  </>
)

/** La casa de la zorra; apoya en el origen. */
export const FoxHouse = () => (
  <>
    <path d="M-36 0v-46h72V0Z" fill="#e8c3a0" />
    <path d="M-46-44L0-84l46 40Z" fill="#b8604f" />
    <path d="M-11 0v-24a11 11 0 0122 0V0Z" fill="#8a6250" />
    <circle cx="23" cy="-28" r="7" fill="#fbe7b5" />
  </>
)

export const Letter = () => (
  <>
    <rect x="-50" y="-32" width="100" height="64" rx="6" fill="#fbf1e2" />
    <path d="M-50-28L0 8l50-36" fill="none" stroke="#c9ad86" strokeWidth="5" />
    <path d="M0 24C-22 10-12-6 0 4C12-6 22 10 0 24Z" fill="#cf5f4c" />
  </>
)

/** Mesa puesta, o los platos vacíos después de comer. */
export const Table = ({ full }: { full: boolean }) => (
  <>
    <path d="M-62 0v-34M62 0v-34" stroke="#7a5a48" strokeWidth="9" />
    <rect x="-80" y="-44" width="160" height="14" rx="6" fill="#a87545" />
    {[-48, 0, 48].map((x) => (
      <ellipse key={x} cx={x} cy="-46" rx="21" ry="6" fill="#fbf1e2" />
    ))}
    {full && (
      <>
        <circle cx="-48" cy="-58" r="12" fill="#cf5f4c" />
        <path d="M-18-48q0-30 18-30t18 30Z" fill="#f0c654" />
        <circle cx="42" cy="-54" r="7" fill="#8a4a7a" />
        <circle cx="54" cy="-55" r="7" fill="#8a4a7a" />
        <circle cx="48" cy="-65" r="7" fill="#8a4a7a" />
      </>
    )}
  </>
)

export const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <At x={x} y={y} s={s}>
    <path d="M0 18C-34-4-18-30 0-12C18-30 34-4 0 18Z" fill="#cf5f4c" />
  </At>
)
