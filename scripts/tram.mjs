import { articulated } from './articulated.mjs'
import { boulevard, boulevardStop, sharedTrack } from './boulevards.mjs'
import { magueloneStop } from './maguelone.mjs'
import { stationRow } from './signs.mjs'
import { magueloneRail } from './maguelone-grade.mjs'
import { inTramCut } from './joffre-levels.mjs'
import { tramGrade, underCover, uv } from './triangle-levels.mjs'
import { sv } from './peyrou-levels.mjs'
import { fittings } from './platform.mjs'
import fs from 'node:fs'
import { pi, cos, sin, frame, beam, tier, g, post, quad, tri } from './mesh.mjs'
const { stations, platforms, routes } = JSON.parse(fs.readFileSync('.cache/transit.json'))
const iron = 0x474c50,
  stone = 0xc7b9a6,
  cream = 0xfff0d7
const colors = [0, 0x145fa3, 0xe65325, 0x2583a0, 0xa27643, 0x65772a]
// Convert to a common distance along the polyline so the articulated bodies
// and their bogies follow curves and grades separately.
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
function elevation(x, z) {
  if (x >= 1385 && x <= 1457 && Math.abs(z - 877 + (x - 1388) * 0.689) < 12) return 14.48
  return magueloneRail(x, z, tramGrade(x, z, g(x, z)))
}
for (let r of routes) {
  const m = [0]
  for (let i = 1; i < r.path.length; i++) m.push(m.at(-1) + dist(r.path[i], r.path[i - 1]))
  r.m = m
  r.at = (t) => {
    t = Math.min(m.at(-1), Math.max(0, t))
    let i = 1
    while (m[i] < t) i++
    const a = r.path[i - 1],
      b = r.path[i]
    return a.map((v, k) => v + ((b[k] - v) * (t - m[i - 1])) / (m[i] - m[i - 1]))
  }
}
function snap(p) {
  let min = Infinity,
    found
  for (let r of routes) {
    if (!p.lines.includes(r.n)) continue
    for (let i = 1; i < r.path.length; i++) {
      const [x, z] = r.path[i - 1],
        [a, b] = r.path[i],
        len = r.m[i] - r.m[i - 1]
      const t = Math.min(len, Math.max(0, ((p.x - x) * (a - x) + (p.z - z) * (b - z)) / len))
      const d = Math.hypot(x + ((a - x) * t) / len - p.x, z + ((b - z) * t) / len - p.z)
      if (d < min) {
        min = d
        found = { r, t: r.m[i - 1] + t }
      }
    }
  }
  return found
}
function placement(r, t, w) {
  const [x, z] = r.at(t),
    a = r.at(t - w / 2),
    b = r.at(t + w / 2)
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0])
  const y = elevation(x, z)
  return { f: frame(x, z, angle), angle, x, z, y }
}
// Interpolate the coping and the tactile strip together. Outside the
// shelter the ends of each quay slope down to the crossing.
function antigoneQuay(f, sign) {
  const at = (u, v, offset = 0) => {
    const h = elevation(...f.p(Math.max(-21.45, Math.min(21.45, u))))
    const ground = g(...f.p(u, sign * v))
    const ramp = Math.max(0, Math.abs(u) - 21.45) / 4.77
    const y = (h + 0.34) * (1 - ramp) + (ground + 0.038) * ramp
    return f.point(u, y + offset, sign * v)
  }
  for (let i = -22; i < 22; i++) {
    const station = (j) => 1.0725 * j + Math.sign(j) * Math.max(0, Math.abs(j) - 20) * 1.3125
    const a = station(i),
      b = station(i + 1)
    const strip = (v, w, c, h = 0) => quad(at(a, v, h), at(b, v, h), at(b, w, h), at(a, w, h), c)
    strip(1.585, 4.735, stone)
    strip(1.593, 1.8, cream, 0.022)
    strip(1.875, 2.224, 0xe6dcc5, 0.018)
    strip(4.55, 4.735, 0x8c8980, 0.022)
    for (const v of [1.585, 4.735]) quad(at(a, v), at(b, v), at(b, v, -0.9), at(a, v, -0.9), 0x938c80)
    tier(2)
    for (let j = 0; j < 6; j++) {
      const u = a + ((b - a) * (j + 0.5)) / 6
      f.box(u, at(u, 2)[1] + 0.018, sign * 2.05, 0.035, 0.017, 0.297, 0xc0b8a3)
    }
    tier(0)
  }
}
function vehicle(r, t, n) {
  if (n === 4 || n === 5 || n === 2) return articulated(r, t, placement, n)
  const c = colors[n]
  const count = 7
  const l = 6.02
  for (let j = 0; j < count; j++) {
    const offset = j - (count - 1) / 2
    const { f, y } = placement(r, t + offset * l, l)
    const b = f.box,
      p = f.point
    b(0, y + 0.22, 0, l - 0.1, 2.88, 2.52, c)
    b(0, y + 3.1, 0, l - 0.12, 0.24, 2.47, 0xf3f0e2)
    b(0, y + 3.3, 0, l * 0.71, 0.26, 1.6, 0x99a1a2)
    if (j < count - 1) b(l / 2, y + 0.27, 0, 0.34, 2.82, 2.39, 0x343639)
    for (let s of [-1, 1]) {
      b(0, y + 1.2, 1.26 * s, l - 0.15, 1.62, 0.04, 0x122230)
      for (let i = -2; i <= 2; i++) {
        b((i * l) / 5, y + 1.26, s * 1.292, l / 5 - 0.121, 1.45, 0.016, 0x254150, 9)
        if (n === 3)
          tri(
            p((i * l) / 5 - 0.64, y + 0.36, 1.315 * s),
            p((i * l) / 5 + 0.67, y + 0.46, 1.315 * s),
            p((i * l) / 5, y + 1.26, 1.32 * s),
            [0, 0, 0, 0xff9442, 0, 0xf2c673][n],
          )
        else
          for (let k of [-1, 1])
            tri(
              p((i * l) / 5, y + 0.61, 1.33 * s),
              p((i * l) / 5 + 0.48 * k, y + 1, 1.33 * s),
              p((i * l) / 5 + 0.15 * k, y + 0.76, 1.33 * s),
              cream,
            )
      }
      if (!(j % 2)) {
        b(0, y + 0.26, s * 1.34, 1.77, 2.54, 0.08, 0x192831)
        for (let k of [-1, 1]) b(k * 0.41, y + 0.57, s * 1.394, 0.735, 1.97, 0.038, 0x4b6974, 9)
      }
      if (offset * s === (count - 1) / 2) {
        const nose = (a, h, d) => p(s * (l / 2 - 0.055 + d * cos(a)), y + h, 1.22 * sin(a))
        const rows = [
          [0.23, 0.54],
          [0.69, 1.12],
          [1.15, 1.17],
          [2.61, 0.58],
          [2.94, 0.38],
          [3.13, 0],
        ]
        for (let i = 1; i < rows.length; i++)
          for (let k = -7; k < 7; k++) {
            const q = (k, i) => nose((k * pi) / 14, ...rows[i])
            quad(
              q(k, i - 1),
              q(k + 1, i - 1),
              q(k + 1, i),
              q(k, i),
              [0, c, c, 0x1c384c, 0x122632, c][i],
              i === 3 ? 9 : 0,
            )
          }
        for (let k of [-1, 1]) b(s * (l / 2 + 0.86), y + 0.84, k * 0.805, 0.12, 0.18, 0.32, cream, 24)
        b(s * (l / 2 + 0.56), y + 2.69, 0, 0.088, 0.125, 1.32, 0xffad43, 24)
      }
    }
    if (!offset)
      for (let d of [-0.45, 0.45]) {
        beam(p(0, y + 3.53, d), p(1.94, y + 4.62, d), 0.045, iron)
        beam(p(1.94, y + 4.62, d), p(0, y + 5.67, d), 0.045, iron)
        beam(p(0, y + 5.67, -0.86), p(0, y + 5.67, 0.86), 0.06, iron)
      }
  }
}
function clearance([x, , z]) {
  let best = Infinity
  for (let r of routes)
    for (let i = 1; i < r.path.length; i++) {
      const [a, b] = r.path[i - 1]
      if (Math.abs(x - a) > 12 || Math.abs(z - b) > 12) continue
      const dx = r.path[i][0] - a,
        dz = r.path[i][1] - b
      const t = Math.min(1, Math.max(0, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)))
      best = Math.min(best, Math.hypot(x - a - t * dx, z - b - t * dz))
    }
  return best
}
export function network(covered, person) {
  boulevard(covered, person, platforms, clearance)
  const occupied = new Set(),
    poles = []
  tier(1)
  for (let r of routes) {
    let last = -100
    for (let i = 1; i < r.path.length; i++) {
      let [x, z] = r.path[i - 1],
        [u, v] = r.path[i]
      if (inTramCut((x + u) / 2, (z + v) / 2)) continue
      if (sharedTrack(r.n, x, z, u, v)) continue
      let key = [x, z, u, v].map((n) => Math.round(n * 2)).join(',')
      if (occupied.has(key)) continue
      occupied.add(key)
      const point = (j, d, h) => {
        let a = r.path[Math.max(0, j - 1)],
          b = r.path[Math.min(r.path.length - 1, j + 1)],
          p = r.path[j]
        let l = dist(a, b) || 1
        const x = p[0] - ((b[1] - a[1]) * d) / l,
          z = p[1] + ((b[0] - a[0]) * d) / l
        return [x, elevation(p[0], p[1]) + h, z]
      }
      if (Math.hypot(x - 49, z + 11) > 43) {
        quad(
          point(i - 1, -1.48, 0.052),
          point(i - 1, 1.48, 0.052),
          point(i, 1.48, 0.052),
          point(i, -1.48, 0.052),
          0x928f86,
          36,
        )
      }
      for (let off of [-0.7175, 0.7175]) {
        quad(
          point(i - 1, off - 0.087, 0.106),
          point(i - 1, off + 0.087, 0.106),
          point(i, off + 0.087, 0.106),
          point(i, off - 0.087, 0.106),
          iron,
        )
        quad(
          point(i - 1, off - 0.025, 0.119),
          point(i - 1, off + 0.025, 0.119),
          point(i, off + 0.025, 0.119),
          point(i, off - 0.025, 0.119),
          0xb5bbbc,
        )
      }
      if (Math.hypot(x - 49, z + 11) < 35) continue
      tier(2)
      const contact = (j) => {
        const [a, b] = r.path[j]
        const v = uv(a, b)[1]
        const dip =
          a > 120 && a < 340 && b > -490 && b < -60 ? Math.min(1, Math.max(0, (13 - v) / 19)) * 0.94 : 0
        return point(j, 0, 5.69 - dip)
      }
      beam(contact(i - 1), contact(i), 0.022, iron, 3)
      if (
        !underCover(x, z) &&
        !(x < -545 && x > -582 && Math.abs(sv(x, z)[1]) < 15) &&
        r.m[i] - last > 32 &&
        poles.every((p) => dist(p, [x, z]) > 21) &&
        !platforms.some((p) => Math.hypot(p.x - x, p.z - z) < 25)
      ) {
        const d = [4.1, -4.1, 5.36, -5.36].find((k) => {
          const q = point(i, k, 0)
          return !covered(q[0], q[2]) && clearance(q) > 2.63
        })
        if (!d) {
          tier(1)
          continue
        }
        last = r.m[i]
        poles.push([x, z])
        const foot = point(i, d, -0.27)
        post(...foot, 0.121, 7.28, iron, 6, 0.078)
        beam(point(i, d, 6.23), point(i, -0.44, 5.68), 0.047, iron)
        beam(point(i, d, 6.93), point(i, 0, 5.73), 0.023, iron)
      }
      tier(1)
    }
  }
  const vehicles = {
    'Gare Saint-Roch': 1,
    'Gare Saint-Roch - République': 3,
    'Léon Blum': 1,
    'Port Marianne': 3,
    Observatoire: 4,
    Corum: 2,
    'Pablo Picasso': 3,
    'Rives du Lez': 4,
    'Peyrou - Arc de Triomphe': 5,
    Odysseum: 1,
    'Mondial 98': 1,
  }
  const used = new Set()
  for (let p of platforms) {
    if (p.name === 'Comédie') continue
    const { r, t } = snap(p),
      { x, z, f, y, angle } = placement(r, t, 30)
    const other = platforms
      .filter((q) => q !== p && q.name === p.name)
      .sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]
    const sign = (other.z - z) * cos(angle) - (other.x - x) * sin(angle) > 0 ? -1 : 1
    if (
      !boulevardStop(p, r, t, sign, stations, person, covered, placement) &&
      !magueloneStop(p, f, sign, stations, person)
    ) {
      if (p.name === 'Antigone' || p.name === 'Léon Blum') antigoneQuay(f, sign)
      else
        for (let k = -5; k <= 5; k++) {
          const u = k * 3.9
          const h = elevation(...f.p(u)) + 0.34
          f.box(u, h - 0.84, 3.16 * sign, 3.92, 0.84, 3.15, stone)
          f.box(u, h, 1.79 * sign, 3.9, 0.041, 0.23, cream)
        }
      for (let j of [-1, 1]) {
        const u = j * 7.34,
          h = elevation(...f.p(u))
        f.box(u, h + 3.5, sign * 3.45, 13.9, 0.185, 2.38, 0xd8dddb)
        f.box(u, h + 3.689, sign * 3.44, 13, 0.08, 2, 0x8da5aa)
        for (let m = -2; m <= 2; m++) f.box(u + 3.32 * m, h - 0.1, sign * 4.16, 0.094, 3.61, 0.1, iron)
        fittings(f, u, sign * 3.45, h, sign, 13.9)
        const i = stations.findIndex((s) => s.name === p.name)
        const a = (d, k) => f.point(u + d, h + 2.88 + k, sign * 2.39)
        quad(
          a(-3.5, 0),
          a(3.5, 0),
          a(3.5, 0.59),
          a(-3.5, 0.59),
          0xffffff,
          23,
          sign > 0 ? 0.501 : 0.999,
          stationRow(i)[0],
          sign > 0 ? 0.999 : 0.501,
          stationRow(i)[1],
        )
      }
      for (let j = 0; j < 10; j++) {
        let u = -17.25 + j * 3.74 + Math.sin(j + x)
        let [a, b] = f.p(u, sign * (2.6 + 0.43 * Math.cos(z + j)))
        if (!covered(a, b)) person(a, b, elevation(...f.p(u)) + 0.36)
      }
    }
    if (!used.has(p.name) && p.lines.includes(vehicles[p.name])) {
      const n = vehicles[p.name]
      used.add(p.name)
      const track = snap({ ...p, lines: [n] })
      vehicle(track.r, track.t, n)
    }
  }
  const extra = snap({ x: -520, z: -88, lines: [4] })
  vehicle(extra.r, extra.t, 4)
  tier(0)
  console.log('Tram', occupied.size, 'track segments,', poles.length, 'masts,', used.size + 2, 'trains')
}
