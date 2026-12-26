import { spinePath } from '../art/geometry'

const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const FRECKLES = [
  [48, 58],
  [72, 48],
  [60, 80],
  [84, 72],
  [46, 96],
  [76, 98],
]

export function Hedgehog({ spines = ALL }: { spines?: number[] }) {
  return (
    <>
      {spines.map((i) => (
        <path
          key={i}
          d={spinePath(i)}
          fill="#6b4a3c"
          stroke="#6b4a3c"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      ))}
      <ellipse cx="62" cy="121" rx="15" ry="8" fill="#b98764" />
      <ellipse cx="124" cy="121" rx="15" ry="8" fill="#b98764" />
      <ellipse cx="90" cy="76" rx="62" ry="46" fill="#8a6250" />
      <path d="M112 40Q168 52 188 88Q164 122 104 121Q88 80 112 40Z" fill="#ecc9a0" />
      <path d="M104 121Q164 122 188 88Q150 108 98 104Z" fill="#dcb084" />
      <circle cx="118" cy="50" r="12" fill="#b98764" />
      <circle cx="187" cy="87" r="8" fill="#2b2a3d" />
      <circle cx="148" cy="76" r="5.5" fill="#2b2a3d" />
      <circle cx="150" cy="74" r="1.8" fill="#fff" />
      <path
        className="smile"
        d="M152 99q8 8 16 0"
        fill="none"
        stroke="#5a2230"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse className="mouth" cx="160" cy="102" rx="8" ry="6" fill="#6d2f33" />
      <circle cx="138" cy="92" r="7" fill="#dd8d72" opacity=".6" />
      {spines.length > 9 &&
        FRECKLES.map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            d={`M${x} ${y}l-9-9`}
            stroke="#5a3d32"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
    </>
  )
}
