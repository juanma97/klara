export const Snail = () => (
  <>
    <path
      d="M235 296h110q20-4 18-30l-4-34"
      stroke="#e3c39a"
      strokeWidth="24"
      strokeLinecap="round"
      fill="none"
    />
    <path d="M354 222l-6-22M364 222l8-20" stroke="#e3c39a" strokeWidth="5" strokeLinecap="round" />
    <circle cx="363" cy="232" r="4" fill="#2b2a3d" />
    <circle cx="285" cy="242" r="46" fill="#b8604f" />
    <path
      d="M285 236a12 12 0 11-12 14a24 24 0 1136 12"
      stroke="#f1cfa4"
      strokeWidth="7"
      fill="none"
      strokeLinecap="round"
    />
  </>
)

export const Owl = ({ branch = true }: { branch?: boolean }) => (
  <>
    {branch && <path d="M600 170H250" stroke="#7a5a48" strokeWidth="16" strokeLinecap="round" />}
    <path d="M270 160V95q0-46 45-46t45 46v65Z" fill="#8a6250" />
    <path d="M272 72l4-30 24 14ZM358 72l-4-30-24 14Z" fill="#8a6250" />
    <ellipse cx="315" cy="134" rx="26" ry="26" fill="#ecc9a0" />
    <circle cx="297" cy="88" r="17" fill="#fff" />
    <circle cx="333" cy="88" r="17" fill="#fff" />
    <circle cx="297" cy="88" r="7" fill="#2b2a3d" />
    <circle cx="333" cy="88" r="7" fill="#2b2a3d" />
    <path d="M308 101h14l-7 13Z" fill="#f0c654" />
  </>
)

export const Ant = () => (
  <>
    <path
      d="M8 6l-6 12M18 7l0 12M28 6l6 12M37-6q4-12 10-12M33-7q0-12 5-15"
      stroke="#3b2a2a"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <ellipse cx="7" cy="2" rx="9" ry="7" fill="#5a3a34" />
    <circle cx="20" cy="2" r="6" fill="#5a3a34" />
    <circle cx="33" r="8" fill="#5a3a34" />
    <circle cx="36" cy="-2" r="2" fill="#fff" />
  </>
)
