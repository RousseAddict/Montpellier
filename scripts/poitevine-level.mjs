// Street axis from the BD TOPO way, heights in metres along its length.
// Keep the raised garden on the north side behind its retaining wall.
const profile = [
  [0, 40.51],
  [12, 40.12],
  [29, 39.78],
  [43, 39.88],
  [61, 40.17],
  [78, 40.79],
  [93, 41.99],
  [105, 43.17],
  [118, 44.53],
  [124, 44.94],
]
export function poitevineLevel(x, z, h) {
  const s = (x + 549) * 0.84975 - (z + 160) * 0.5272
  const v = (x + 549) * 0.5272 + (z + 160) * 0.84975
  if (Math.abs(v) > 6.3 || s <= 5 || s >= 124) return h
  const i = profile.findIndex(([u]) => u >= s)
  const [a, y] = profile[i - 1],
    [b, Y] = profile[i]
  const w = Math.min(1, (s - 5) / 5, (124 - s) / 6, Math.max(0, (6.3 - Math.abs(v)) / 3.48))
  return h + (y + ((Y - y) * (s - a)) / (b - a) + 0.014 * Math.abs(v) - h) * w * w * (3 - 2 * w)
}
