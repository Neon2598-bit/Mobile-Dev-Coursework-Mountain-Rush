export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const toRgb = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))

export const mix = (a: string, b: string, t: number) => {
  const [ra, ga, ba] = toRgb(a)
  const [rb, gb, bb] = toRgb(b)
  return `rgb(${Math.round(lerp(ra, rb, t))}, ${Math.round(lerp(ga, gb, t))}, ${Math.round(lerp(ba, bb, t))})`
}
