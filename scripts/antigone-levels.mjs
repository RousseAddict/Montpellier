// Pedestrian spine on Bofill's axis, in local Lambert-93 metres. Keep
// the crossfall away from the level jets, then descend to Thessalie.
export const axis = 0.084
const c = Math.cos(axis),
  s = Math.sin(axis)
export function promenade(x, z) {
  return [(x - 681.6) * c + (z - 2.55) * s, (z - 2.55) * c - (x - 681.6) * s]
}
const blend = (h, y, t) => h + (y - h) * Math.min(1, Math.max(0, t))
export function antigoneLevel(x, z, h) {
  if (x < 542 || x > 967 || z < -251 || z > 103) return h
  const [u, v] = promenade(x, z),
    w = Math.abs(v)
  const pavement = 20.31 + 0.0034 * Math.max(0, -u - 39) + 0.0019 * Math.max(0, w - 24)
  const y = u < 74 ? pavement : 20.31 - 0.0129 * (u - 74)
  // At Paul-Bec the rails and the foot of the two staircases meet at grade.
  const level = blend(y, 20.81, (-u - 76) / 23)
  const side = u < -72 ? 49 : u < 76 ? 76 : 39
  h = blend(h, level, Math.min((u + 136) / 9, (263 - u) / 31, (side - w) / 11))
  // The ground survey passes beneath parts of the offices, producing
  // abrupt ledges across the surface of the car parks. Interpolate between
  // the forecourts and the allée, with a separate upper landing at the west.
  if (z < -119) {
    const south = 21.45 - 0.0205 * (x - 707)
    const north = 23.58 - 0.032 * (x - 707)
    const yard = blend(south, north, (-z - 138) / 79)
    const landing = blend(24.19, 26.93, (-z - 134) / 34)
    const offices = blend(yard, landing, (695 - x) / 41)
    h = blend(h, offices, Math.min((x - 584) / 22, (893 - x) / 34, (z + 224) / 18, (-119 - z) / 16))
  }
  // Thèbes crosses the shopping court behind the north hemicycle.
  if (u > 32 && v < -28) {
    const court = 20.3 - 0.0107 * (u - 43) + 0.0038 * (v + 51)
    h = blend(h, court, Math.min((u - 32) / 12, (225 - u) / 22, (-28 - v) / 14, (v + 96) / 13))
  }
  // Reduce false pits under the tree canopy. This is also the bed of
  // the two tram tracks, which curve away from the boulevard at Frenay.
  const line = -101.61 + 0.0836 * (x - 635)
  if (x >= 617) {
    const rail = 22.05 - 0.021 * Math.max(0, Math.min(82, x - 620)) - 0.0078 * Math.max(0, x - 702)
    const t = Math.min((x - 617) / 13, (916 - x) / 22, (line + 18 - z) / 9, (z - line + 10) / 4)
    h = blend(h, rail, t)
  } else if (z < -39) {
    const north = 20.8 + Math.min(1.25, Math.max(0, (-z - 63) * 0.034))
    h = blend(h, north, Math.min((x - 587) / 9, (z + 103) / 8, (-z - 39) / 9))
  }
  // Common landing in the bend between the two alignments.
  const curve = Math.min((x - 610) / 8, (630 - x) / 9, (z + 109) / 6, (-94 - z) / 5)
  return blend(h, 21.99 - 0.014 * (z + 99), curve)
}
