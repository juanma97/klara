export function Face({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x - 10} cy={y} r="3.5" fill="#2b2a3d" />
      <circle cx={x + 10} cy={y} r="3.5" fill="#2b2a3d" />
      <path
        className="smile"
        d={`M${x - 7} ${y + 9}q7 7 14 0`}
        fill="none"
        stroke="#6d3a2a"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse className="mouth" cx={x} cy={y + 12} rx="6" ry="5" fill="#8a4a35" />
    </>
  )
}
