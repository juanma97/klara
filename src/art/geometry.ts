export function starPath(x: number, y: number, r: number): string {
  let d = ''
  for (let i = 0; i < 10; i++) {
    const q = i % 2 ? r * 0.52 : r
    const t = -Math.PI / 2 + (i * Math.PI) / 5
    d += `${i ? 'L' : 'M'}${(x + q * Math.cos(t)).toFixed(1)} ${(y + q * Math.sin(t)).toFixed(1)}`
  }
  return `${d}Z`
}

export function spinePath(i: number): string {
  const a = ((165 + (i * 145) / 9) * Math.PI) / 180
  const x = 90 + 56 * Math.cos(a)
  const y = 75 + 44 * Math.sin(a)
  const n = a + Math.PI / 2
  const ex = 90 + 92 * Math.cos(a)
  const ey = 75 + 78 * Math.sin(a)
  return `M${x + 11 * Math.cos(n)} ${y + 11 * Math.sin(n)}L${ex} ${ey}L${x - 11 * Math.cos(n)} ${y - 11 * Math.sin(n)}Z`
}
