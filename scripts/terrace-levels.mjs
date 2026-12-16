// Edge of the Canourgue belvedere, from way 1357546850. The last
// ordinate is the lower street level from the 50 cm terrain model.
export const parapet = [
  [-339.6, -416.54, 44.84],
  [-342.3, -421.05, 43.21],
  [-344.6, -424.56, 42.21],
  [-347.25, -427.51, 41.67],
  [-350.26, -429.7, 41.05],
  [-353.8, -431.26, 40.88],
  [-358.04, -431.83, 40.49],
  [-362, -431.54, 40.33],
  [-364.15, -430.75, 40.23],
  [-365.68, -429.97, 40.31],
  [-374.17, -418.64, 43.08],
  [-379.71, -411.24, 45.38],
  [-384.79, -404.45, 47.68],
]
export const gardenLevel = (x, z) => 48.823 - 0.014 * (x + 360.56) + 0.011 * (z + 414.8)
const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
export function terraceLevel(x, z, h) {
  if (x < -438 || x > -332 || z < -506 || z > -395) return h
  if (z < -472) {
    // A landing above the street, with a flight running along the wall.
    const [u, v] = pierUV(x, z)
    const edge = Math.min(u + 26, 13 - u, v + 5, 6.25 - v)
    if (edge <= 0) return h
    const street = 32.715 - 0.006 * u + 0.059 * v
    return h + (street - h) * smooth(edge / 3.3)
  }
  if (z < -439 || x < -394) return h
  let nearest = Infinity,
    low,
    side
  for (let j = 1; j < parapet.length; j++) {
    const [a, b, m] = parapet[j - 1],
      [c, d, n] = parapet[j],
      dx = c - a,
      dz = d - b
    const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz)))
    const distance = Math.hypot(x - a - dx * t, z - b - dz * t)
    if (distance >= nearest) continue
    side = (x - a) * dz - (z - b) * dx
    nearest = distance
    low = m + t * (n - m)
  }
  const edge = Math.min(-336 - x, -400 - z)
  const high = gardenLevel(x, z)
  if (side < 0) return h + (low - h) * smooth((6 - nearest) / 3) * smooth(edge / 6)
  const under = low + (high - 0.023 - low) * smooth((nearest - 1.5) / 4.7)
  return h + (under - h) * smooth((12 - nearest) / 4) * smooth(edge / 6)
}
export const pierUV = (x, z) => [
  (x + 405.86) * Math.cos(0.237) + (z + 489.1) * Math.sin(0.237),
  (z + 489.1) * Math.cos(0.237) - (x + 405.86) * Math.sin(0.237),
]
export const gardenRim = [...parapet, [-375.3, -402.11], [-357.9, -409.45], [-345.71, -411.1]]
export const stairHeight = (u) => 33.294 + Math.min(14, Math.max(0, Math.floor((3.84 - u) / 1.156))) * 0.188
export function walkingSurface(x, z, soil) {
  if (x < -438 || x > -332 || z < -506 || z > -395) return soil
  if (z < -472) {
    const [u, v] = pierUV(x, z)
    if (u >= -25 && u < 12 && v >= 0 && v < 6.63)
      return Math.max(soil, v > 3.33 ? 36.071 - u * 0.024 : stairHeight(u))
    return soil
  }
  let inside = false
  for (let j = 0; j < gardenRim.length; j++) {
    const [a, b] = gardenRim[j],
      [c, d] = gardenRim[(j + 1) % gardenRim.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) inside = !inside
  }
  return inside ? Math.max(soil, gardenLevel(x, z)) : soil
}
