import { frame, g, beam, post, quad, cos, sin, tier, pi } from './mesh.mjs'
import { corridors, west, nearest, streetProfile } from './boulevard-levels.mjs'
import { fittings } from './platform.mjs'
import { stationRow } from './signs.mjs'

const steel = 0x657178,
  iron = 0x374047,
  limestone = 0xc9c0af,
  ivory = 0xe8dfc8,
  slate = 0x303f50
const sides = [-1, 1],
  distance = (p, q) => Math.hypot(p.x - q.x, p.z - q.z)
export function sharedTrack(n, x, z, u, v) {
  if (n === 4 || n === 2) return false
  const to = streetProfile((x + u) * 0.5, (z + v) * 0.5)
  if (!to || to.d > 3) return false
  return to.r.tracks.some((path) => nearest(path, x, z).d < 0.36 && nearest(path, u, v).d < 0.36)
}
function section(p) {
  const f = frame(p.x, p.z, p.angle),
    y = g(p.x, p.z)
  return (v, h) => f.point(0, y + h, v)
}
export function boulevard(covered, person, platforms, clearance) {
  tier(1)
  for (const r of corridors) {
    const pts = r.points
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1],
        b = pts[i]
      const l = section(a),
        t = section(b)
      const strip = (x, z, h, k, c, mat = 0) => {
        const u = a.s % 12
        quad(l(x, h), t(x, h), t(z, k), l(z, k), c, mat, u, x, u + b.s - a.s, z)
      }
      const babote = r === west && a.s > 240 && a.s < 260
      const pagezy = r === west && a.s > 47 && a.s < 63
      const crossing =
        r === west && (babote || pagezy || (a.s > 333 && a.s < 384) || (a.s > 503 && a.s < 533))
      const station = platforms.some((p) => distance(p, a) < 25.8)
      const platform = r === west && a.s > 878 ? 0xb4aea1 : 0xaea698
      strip(-3.35, 3.35, 0.072, 0.072, platform, 87)
      if (!crossing) strip(-0.064, 0.064, 0.084, 0.084, 0x837b71)
      for (const s of sides) {
        strip(3.35 * s, 3.59 * s, 0.071, 0.071, 0x837f7b, 87)
        strip(3.59 * s, 3.83 * s, 0.075, 0.075, babote ? platform : ivory, 87)
        // The south pavement borders a traffic lane. Its actual curb and
        // the Babote crossing are drawn on the same grade as the road.
        if (babote || pagezy || (r === west && s < 0 && a.s > 49 && a.s < 309)) continue
        const width = r === west ? (a.s > 850 ? 6.42 : 7.39) : 5.91
        strip(3.83 * s, width * s, 0.066, 0.06, limestone, 87)
        strip(width * s, (width + 0.145) * s, 0.061, 0.055, 0x918777)
        if (station || crossing || r !== west || a.s < 65 || a.s > 909) continue
        if (i % 4 === 1) {
          const f = frame(a.x, a.z, a.angle),
            v = s * 4.71,
            [x, z] = f.p(0, v)
          if (clearance([x, 0, z]) > 3.4 && !covered(x, z)) {
            const y = g(x, z) + 0.045
            post(x, y - 0.151, z, 0.057, 0.961, iron, 7)
            post(x, y + 0.705, z, 0.061, 0.073, ivory, 7)
          }
        }
        if ((i + (s < 0 ? 2 : 0)) % 3 === 0) {
          const f = frame(a.x, a.z, a.angle),
            v = s * (5.38 + 0.464 * sin(i * 4.53))
          let [x, z] = f.p(0.27 * cos(i * 3.41), v)
          if (!covered(x, z) && clearance([x, 0, z]) > 3.2) person(x, z, g(x, z) + 0.073, true)
        }
      }
      if (r === west && a.s > 72 && a.s < 887 && !crossing && !station && i % 10 === 0) {
        const f = frame(a.x, a.z, a.angle)
        const [x, z] = f.p(0, 4.5)
        if (covered(x, z) || clearance([x, 0, z]) < 3.1) continue
        const y = g(x, z)
        post(x, y, z, 0.087, 5.26, iron, 9, 0.06)
        f.box(0, y + 5.12, 4.01, 0.156, 0.131, 1.22, iron)
        f.box(0, y + 5.02, 3.52, 0.226, 0.119, 0.577, 0xffefc2, 24)
        f.box(0, y + 0.06, 4.5, 0.32, 0.29, 0.32, steel)
      }
    }
  }
  tier(0)
}
export function boulevardStop(p, r, t, sign, stations, person, covered, placement) {
  if (!['Observatoire', 'Saint-Guilhem - Courreau', 'Peyrou - Arc de Triomphe', 'Corum'].includes(p.name))
    return false
  const width = p.name === 'Corum' ? 4.63 : 4.99
  const row = stationRow(stations.findIndex((q) => q.name === p.name))
  const at = (u) => placement(r, t + u, 6)
  const height = (u) => 0.081 + 0.289 * Math.min(1, (25 - Math.abs(u)) / 4)
  const point = (s, v, offset = 0) => {
    const { f, y } = at(s)
    return f.point(0, y + height(s) + offset, sign * v)
  }
  tier(1)
  for (let i = -25; i < 25; i++) {
    const strip = (v, w, h, k, c, m = 0) =>
      quad(point(i, v, h), point(i + 1, v, h), point(i + 1, w, k), point(i, w, k), c, m, i, v, i + 1, w)
    strip(1.465, 1.465, -0.48, 0, 0x81796d)
    strip(1.465, 1.714, 0, 0, ivory, 87)
    strip(1.714, 1.811, 0, 0, 0x5c564c)
    strip(1.811, 2.208, 0, 0, 0xe7d7ae, 88)
    strip(2.208, width, 0, 0, 0xb7afa1, 87)
    strip(width, width, 0, -0.52, 0x887d6e)
  }
  for (let j of sides) {
    const { f, y, angle, x, z } = at(j * 7.4)
    // Short aligned bays avoid corner posts on the platform edge.
    const m = 3.52 * sign
    f.box(0, y + 3.513, m, 13.92, 0.18, 2.33, 0xd7dedc)
    f.box(0, y + 3.697, m, 13.734, 0.06, 2.028, 0x88a4a8)
    for (let k = -3; k <= 3; k++) {
      f.box(k * 2.3, y + 3.748, m, 0.055, 0.04, 2.01, iron)
      f.box(k * 2.3, y + 0.231, m + sign * 0.79, 0.105, 3.31, 0.107, iron)
    }
    fittings(f, 0, m, y, sign, 13.92)
    const face = frame(x, z, angle + (sign > 0 ? pi : 0))
    const w = p.name.startsWith('Peyrou') ? 7.91 : 7.41
    face.box(0, y + 2.87, -2.43, w + 0.18, 0.587, 0.155, 0x152839)
    const q = (u, h) => face.point(u, y + 2.882 + h, -2.335)
    quad(
      q(-w / 2, 0),
      q(w / 2, 0),
      q(w / 2, 0.564),
      q(-w / 2, 0.564),
      0xffffff,
      23,
      0.501,
      row[0],
      0.999,
      row[1],
    )
    for (let i = 0; i < p.lines.length; i++) {
      const n = p.lines[i],
        u = -5.31 + 0.66 * i
      face.box(
        u,
        y + 2.932,
        -2.426,
        0.559,
        0.512,
        0.153,
        [0, 0x0057a0, 0xe86429, 0x158998, 0xa27227, 0x467d3a][n],
      )
    }
  }
  for (let s of sides) {
    let { f, y, x, z, angle } = at(s * 17.33)
    const face = frame(x, z, angle + (sign > 0 ? pi : 0)),
      b = face.box
    b(0, y + 0.23, -3.97, 0.155, 3.75, 0.169, steel)
    b(0, y + 2.79, -3.84, 2.6, 0.797, 0.234, slate)
    b(0, y + 2.89, -3.709, 2.467, 0.608, 0.071, 0x161918)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 3; k++)
        b(
          -0.947 + 0.739 * k,
          y + 3.024 + 0.243 * j,
          -3.663,
          0.252 + sin(x + k * 14) * 0.091,
          0.054,
          0.021,
          0xe1983a,
          24,
        )
    b(0, y + 3.688, -3.94, 0.667, 0.501, 0.167, 0x185890)
    for (let i of [-1, 1]) b(i * 0.14, y + 3.847, -3.842, 0.045, 0.192, 0.034, ivory)
    b(0, y + 4.041, -3.842, 0.389, 0.052, 0.047, ivory)
    post(...face.point(1.258, y + 0.282, -4.091), 0.244, 1.1, iron, 12)
    post(...face.point(1.258, y + 1.334, -4.091), 0.269, 0.056, steel, 12)
  }
  for (let j = 0; j < 15; j++) {
    let u = -19.8 + 2.78 * j + 0.7 * sin(p.x + j),
      [x, y, z] = point(u, 2.76 + 0.37 * sin(j * 6.78 + p.z))
    if (!covered(x, z)) person(x, z, y, true)
  }
  tier(1)
  return true
}
