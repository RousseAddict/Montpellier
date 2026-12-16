// Local Lambert-93 metres. The origin of the parterre axes is the round
// fountain of the École systématique, aligned with the Orangerie.
export const center = [-592.2, -549.8],
  angle = -0.268
const c = Math.cos(angle),
  s = Math.sin(angle)
export function axes(x, z) {
  const a = x - center[0],
    b = z - center[1]
  return [c * a + s * b, -s * a + c * b]
}
export function projectGarden(u, v) {
  return [center[0] + c * u - s * v, center[1] + s * u + c * v]
}
// Perimeter on the inner side of the streets, including the courtyard
// of the Institute and the former service greenhouses.
export const border = [
  [-705.97, -728.9],
  [-708.4, -728.7],
  [-712.6, -736.4],
  [-701, -744.6],
  [-671, -771],
  [-645, -795.6],
  [-637, -793.1],
  [-535, -795.1],
  [-533, -769.1],
  [-522, -761.7],
  [-527, -744.3],
  [-528.4, -738.3],
  [-531, -708.8],
  [-522, -704.4],
  [-526.4, -684.1],
  [-525.9, -664.2],
  [-509.7, -658.2],
  [-491.8, -655.1],
  [-548.5, -504.2],
  [-564.8, -469.2],
  [-574.1, -466.2],
  [-591.3, -471],
  [-619.5, -504.3],
  [-654.6, -548],
  [-675.9, -577.8],
  [-679.7, -587.6],
  [-683.3, -616.6],
  [-690.3, -634.8],
  [-696.2, -655.7],
  [-700, -662.4],
  [-704.3, -673.3],
  [-710, -697.1],
  [-723, -714.4],
  [-705.8, -722.5],
]
export const lake = [
  [-678.8, -668.9],
  [-677.1, -670.6],
  [-674, -671.9],
  [-670, -672.7],
  [-665.7, -672.3],
  [-661.1, -673.5],
  [-657.9, -673.8],
  [-654, -672.4],
  [-651.1, -669.6],
  [-650.5, -666.9],
  [-652.3, -663.8],
  [-655, -662],
  [-658, -661.5],
  [-662.1, -661.6],
  [-668, -662.2],
  [-674.4, -664.6],
  [-677.8, -667],
]
export const beds = []
for (let x of [-19.4, -16.4, -13.4, -10.4, -7.4, -4.4, -1.4, 1.6, 4.6, 7.6, 10.6, 13.6, 16.6, 19.6]) {
  for (let side of [-1, 1]) {
    const low = side < 0 ? -28.4 : 1.87,
      high = side < 0 ? -1.87 : 24.3
    const gap = Math.abs(x) < 2 ? 6 : Math.abs(x) < 5 ? 4.2 : 1.87
    const a = side < 0 ? low : gap,
      b = side < 0 ? -gap : high
    if (x > 7 && x < 15) {
      const r = side < 0 ? -4.2 : 4.2
      beds.push([x, side < 0 ? a : r, side < 0 ? r : b])
    } else beds.push([x, a, b])
  }
}
export const gauges = [-1, 1].flatMap((d) =>
  Array.from({ length: 19 }, (_, j) => [-49.7 + 7.3 * j, -46.72 + d * 2.82]),
)
const smooth = (x) => {
  let t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}
export function gardenLevel(x, z, h) {
  const [u, v] = axes(x, z)
  const join = (y, d) => {
    h += (y - h) * smooth(d)
  }
  // Water level and clear, slightly sloping apron under the glasshouse.
  join(30.27, (1.19 - Math.hypot((x + 664.3) / 15.8, (z + 667.45) / 7.52)) / 0.28)
  join(30.85 - 0.0034 * (x + 681), Math.min((32 - Math.abs(x + 681.9)) / 7, (14 - Math.abs(z + 731)) / 6))
  // Level crossing and the four cultivated plots, below the raised walk.
  const a = 33.05 - 0.009 * u + 0.0055 * v
  join(a, Math.min((40 - Math.abs(u + 9)) / 7, (v + 41) / 7, (31 - v) / 7))
  // The north face of Richer's raised walk drops to the arboretum.
  const crest = 32.31 - 0.013 * u
  const rise = smooth((v + 58.3) / 8.2)
  join(crest - 1.94 * (1 - rise), Math.min((v + 66) / 7, (-v - 34) / 6, (u + 65) / 14, (101 - u) / 12))
  join(30.88, Math.min((19 - Math.abs(u - 80)) / 6, (22 - Math.abs(v + 68)) / 8))
  // The southern well stands on a stone terrace. Pull the ground back
  // behind the wall instead of draping the gravel path over its face.
  join(
    32.41 + 2.45 * smooth((u - 41) / 4.6),
    Math.min((14 - Math.abs(v + 19)) / 5, (u - 27) / 7, (56 - u) / 6),
  )
  // The boulevard is higher than the garden. Bring the walk up to the
  // entrance, keeping the steep part on the garden side of the railings.
  const along = -(x + 491.8) * 0.35177 + (z + 655.1) * 0.93609
  const across = (x + 491.8) * 0.93609 + (z + 655.1) * 0.35177
  const depth = 4.5 + 24 * smooth((22 - Math.abs(along - 24.11)) / 15)
  join(
    32.34 + 0.0456 * along,
    Math.min((along + 7) / 12, (162 - along) / 16, (across + depth + 1) / depth, (14 - across) / 6),
  )
  return h
}
