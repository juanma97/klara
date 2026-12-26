const HAIR = [
  [40, 52],
  [48, 32],
  [68, 22],
  [90, 30],
  [102, 50],
  [36, 72],
  [106, 70],
]

export function Professor({ liquid = '#6a9e62' }: { liquid?: string }) {
  return (
    <>
      <path d="M52 196v44M88 196v44" stroke="#3f5d6b" strokeWidth="22" />
      <path d="M38 246h26M78 246h26" stroke="#2b2a3d" strokeWidth="14" strokeLinecap="round" />
      <path d="M42 112Q70 98 98 112L112 204H28Z" fill="#e0a63f" />
      <path d="M84 106L98 112L112 204H88Z" fill="#c78d30" />
      <path d="M70 108v96" stroke="#c78d30" strokeWidth="3" />
      <path
        d="M46 124L22 168M96 124L128 146"
        stroke="#e0a63f"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <circle cx="20" cy="172" r="9" fill="#a8704f" />
      <circle cx="133" cy="148" r="9" fill="#a8704f" />
      {HAIR.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="17" fill="#3b2a2a" />
      ))}
      <circle cx="71" cy="70" r="33" fill="#a8704f" />
      <circle cx="58" cy="68" r="11" fill="#fff" stroke="#c65a48" strokeWidth="4" />
      <circle cx="85" cy="68" r="11" fill="#fff" stroke="#c65a48" strokeWidth="4" />
      <circle cx="58" cy="69" r="4" fill="#2b2a3d" />
      <circle cx="85" cy="69" r="4" fill="#2b2a3d" />
      <path
        className="smile"
        d="M63 87q8 8 16 0"
        fill="none"
        stroke="#5a2230"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse className="mouth" cx="71" cy="90" rx="8" ry="6" fill="#5a2230" />
      <path
        d="M136 108h18M139 108v20L124 158Q122 166 130 166h30q8 0 6-8L151 128v-20"
        fill="#ffffffb0"
        stroke="#fff"
        strokeWidth="4"
      />
      <path d="M131 146h28l6 12q2 6-5 6h-30q-7 0-5-6Z" fill={liquid} />
    </>
  )
}
