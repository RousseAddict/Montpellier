// Lambert-93 chainage, from the centre of the Porte to the west.
// Offset increases southwards. The axis crosses B145523 at s = 272 m.
export const angle = 0.093
const c = Math.cos(angle),
  r = Math.sin(angle)
export const xy = (s, v) => [-551.52 - c * s - r * v, -308.91 - r * s + c * v]
export const sv = (x, z) => [-c * (x + 551.52) - r * (z + 308.91), -r * (x + 551.52) + c * (z + 308.91)]
export const chaussée = (s) => 51.39 + s * (s < 0 ? 0.016 : 0.0053)
export const giral = (v) =>
  chaussée(36.8) - 0.01 * Math.min(14, Math.abs(v)) - 0.073 * Math.max(0, Math.abs(v) - 14)
export function terrace(s) {
  if (s < 49) return 51.795
  if (s < 210) return 51.795 + 0.00912 * (s - 49)
  if (s < 222) return 53.263 + 0.029 * (s - 210)
  return 54.215
}
export const sideWidth = (s) => Math.min(63.1, 51 + Math.max(0, s - 47), 52.7 + Math.max(0, 225 - s))
export const tramHeight = (v) => 44.34 - 0.014 * v + 0.009 * Math.max(0, v - 19)
export function peyrouGrade(x, z, h) {
  const [s, v] = sv(x, z),
    a = Math.abs(v)
  const blend = (target, m) => h + (target - h) * Math.min(1, Math.max(0, m))
  // Lower the bare-earth mesh under the two decks and the retaining walls.
  // Keep the rail profile continuous across both edges of the bridge.
  if (s > 0 && s < 27 && a < 48) {
    const ramp = Math.min(s - 1, 25 - s)
    h = blend(tramHeight(v), Math.min(ramp / 4, (48 - a) / 7))
  }
  if (s > 1 && s < 11 && v < -11 && v > -85)
    h = blend(tramHeight(v), Math.min((s - 1) / 2.8, (11 - s) / 2, (-11 - v) / 3, (v + 85) / 6))
  if (s >= -80 && s < 2 && a < 13)
    h = blend(chaussée(s) - 0.067, Math.min((s + 80) / 10, (13 - a) / 3, (2 - s) / 2))
  if (s > 20 && s < 49 && a < 60) h = blend(giral(v) - 0.21, Math.min((s - 20) / 6, (60 - a) / 6))
  if (s > 42 && s < 291 && a < 71) {
    const w = sideWidth(s)
    let low = s > 223 ? 48.42 : 48.6
    if (s < 61) low = Math.min(giral(v) - 0.41, 51.41)
    let high = terrace(s) - 0.39
    if (s > 221 && s < 226) high = 53.36
    if (s > 266 && a > 19) high = Math.min(high, 53.6 - 0.55 * (s - 266))
    const d = Math.min(s - 47, 270 - s, w - a)
    const grade = low + Math.max(0, Math.min(1, (d - 1) / 3)) * (high - low)
    h = blend(grade, Math.min((s - 42) / 4, (291 - s) / 5, (71 - a) / 6))
  }
  return h
}
