export const areLinked = (links: [number, number][], a: number, b: number) =>
  links.some(([x, y]) => (x === a && y === b) || (x === b && y === a))
