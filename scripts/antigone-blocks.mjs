// Buildings along the two northern streets. Preserve the City's rings
// (including the three atria) and the surveyed changes of roof height.
import { frame, polygon, quad, tier, g, beam } from './mesh.mjs'
import { elevation } from './dressed-stone.mjs'
import { bay, curtain, band, pane, face, ends, vent, coping } from './ponge.mjs'
import { topCornice, arcade } from './polygone.mjs'

const cream = 0xebe1cf,
  sand = 0xd5c6af,
  aluminium = 0xacaea9,
  bronze = 0x635e58
const wings = new Set([841, 843])
const entries = new Set([838, 860, 864, 871, 873, 874, 875, 887, 890, 900])

// The bottom edge of the wall runs left to right when seen from outside.
// Integrating along the ring also handles stepped and split sill lines.
export function oriented(r) {
  const [a, b] = ends(r)
  let area = 0
  for (let i = 0; i < r.length; i++) {
    const [x, y, z] = r[i],
      [X, Y, Z] = r[(i + 1) % r.length]
    area += ((x - X) * (b[0] - a[0]) + (z - Z) * (b[1] - a[1])) * (y + Y)
  }
  return area > 0 ? elevation(a, b) : elevation(b, a)
}

function wing(f, y) {
  const n = Math.round(f.w / 3.56)
  for (let l = 0; l < 3; l++) {
    const h = y + l * 7.19
    arcade(f, n, f.w, 0.064, h, 7.12)
    topCornice(f, f.w, h + 6.68, 0.061)
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5 - n / 2) * f.w) / n
      f.box(u, h + 2.29, 0.212, (f.w / n) * 0.834, 0.127, 0.101, cream)
      f.box(u, h + 0.17, 0.197, 0.098, 5.99, 0.087, aluminium)
    }
  }
}
function panels(f, x, y, z, n, m) {
  // Narrow north-south strings, separated by gravel maintenance paths.
  f.box(x, y + 0.062, z, n * 1.11, 0.106, m * 1.62, aluminium)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const u = x + 1.11 * (i + 0.5 - n * 0.5),
        v = z + 1.62 * (j + 0.5 - m * 0.5)
      const p = (a, b) => f.point(u + a, y + 0.268 - b * 0.114, v + b)
      quad(p(-0.532, -0.79), p(0.532, -0.79), p(0.532, 0.79), p(-0.532, 0.79), j % 2 ? 0x435264 : 0x3d4d60)
      f.box(u, y + 0.15, v - 0.771, 1.096, 0.208, 0.053, 0x889198)
    }
}
function plant(num) {
  if (num === 860) {
    const f = frame(594.56, -163.6, -0.0023)
    for (let i = 0; i < 12; i++) {
      const n = i < 4 ? 5 : i < 8 ? 8 : i < 10 ? 6 : 3
      panels(f, 3.15 + i * 4.66 + (i > 3 ? 1.91 : 0), 35.58, 15.84 - 0.81 * n, 3, n)
    }
    for (let x of [3.76, 6.31, 14.15, 40.55]) vent(f, x, 35.58, 2.11)
    vent(f, 26.6, 47.06, -25.4, 2.6, 3)
  }
  if (num === 864) {
    const f = frame(826.1, -166.72, -0.0024)
    for (let i of [-1, 1]) {
      for (let v of [-14, -3, 10, 15.29]) panels(f, i * 21.38, 36.84, v, 4, v === 15.29 ? 2 : 5)
      for (let u of [-14.9, -6.35, 6.35, 14.9]) panels(f, u, 36.84, i * 22, 6, 3)
      vent(f, -2, 36.84, i * 21.5)
    }
  }
  if (num === 873) {
    const f = frame(732.62, -152.09, -0.002)
    for (const s of [-1, 1]) for (const u of [-6.6, 2.1]) vent(f, u, 36.95, s * 16.4, 2.02, 1.67)
  }
  if (num === 871) {
    const f = frame(736, -85, 0.083)
    for (let i of [3, 15, 21, 42, 59]) vent(f, i, 24.31, 4.76, 1.3, 1.3)
  }
}

// Two differently aligned eaves flank the shallow vault. Follow each
// surveyed roof facet with the ribs instead of levelling it to a box.
function market(f, y, h) {
  const n = Math.max(1, Math.round(f.w / 3.43))
  const step = f.w / n
  for (let j = 0; j < n; j++) {
    const u = (j + 0.5 - n / 2) * step
    bay(f, u, y + 0.22, step - 0.3, h - 1.04, 3, 2, 0xafaead, 0.103, 0x465059)
    f.box(u - step * 0.5, y - 0.26, 0.29, 0.198, h + 0.27, 0.624, cream)
    beam(
      f.point(u - step * 0.5, y + h - 2, 0.48),
      f.point(u - step * 0.5, y + h - 0.28, 1.52),
      0.089,
      aluminium,
    )
  }
  band(f, y + h - 0.72, 0.75, 0.581, 0xd0cec4)
  band(f, y + h - 0.23, 0.167, 1.62, 0x979890)
  for (let j = 0; j <= n * 2; j++)
    f.box((j - n) * step * 0.5, y + h - 0.296, 0.956, 0.072, 0.091, 1.324, cream)
}
// At the ends of each hall the survey splits the gable under every
// change of roof pitch. Continue the doors and the screen over those joins.
function marketEnd(f, y, ceiling) {
  const top = ceiling - 0.135
  const transom = y + 2.83
  const n = Math.max(1, Math.round(f.w / 1.07))
  const b = f.box
  pane(f, 0, y + 0.12, 0.087, f.w, transom - y - 0.12, 0x394751)
  pane(f, 0, transom, 0.075, f.w, top - transom, 0x333f45)
  for (let i = 0; i < n; i++) {
    const u = (i / n - 0.5) * f.w
    b(u, y - 0.17, 0.142, 0.088, top - y + 0.17, 0.183, aluminium)
    b(u + (f.w / n) * 0.5, y + 1.26, 0.171, f.w / n, 0.059, 0.082, 0xc2bdb3)
  }
  const blades = Math.ceil(f.w / 0.196)
  for (let j = 0; j < blades; j++) {
    const u = ((j + 0.5) / blades - 0.5) * f.w
    b(u, transom, 0.189, 0.064, top - transom, 0.147, 0x888b89)
  }
  band(f, transom - 0.07, 0.17, 0.296, aluminium)
  band(f, top - 0.12, 0.19, 0.34, cream)
  b(-f.w * 0.5, y - 0.48, 0.275, 0.154, top - y + 0.54, 0.436, 0xe3dfd5)
}

// Both CityGML solids go to the outside of the canopy. The curtain
// wall is set back under it, not extended beyond the measured eaves.
// Use the same affine map at the common corners of the split gables.
function recessedHall(num, rings) {
  const west = num === 890
  const cx = west ? 841.37 : 895.05
  const cz = west ? -114.21 : -105.24
  const s = west ? 0.0416 : 0.0836
  const shrink = ([x, y, z]) => {
    const u = x - cx + (z - cz) * s,
      v = z - cz - (x - cx) * s
    const dx = (u * 2.03) / (west ? 20.9 : 23.45),
      dz = (v * 1.51) / (west ? 10.46 : 6)
    return [x - dx + s * dz, y, z - dz - s * dx]
  }
  return rings.map((r) => {
    const back = r.map(shrink)
    for (let j = 0; j < r.length; j++) {
      const k = (j + 1) % r.length,
        a = r[j],
        b = r[k]
      if (Math.min(a[1], b[1]) < 22.7) continue
      const w = Math.hypot(a[0] - b[0], a[2] - b[2])
      if (w < 0.025) continue
      const point = (t, d, h) =>
        a.map(
          (v, i) =>
            (v + d * (v - back[j][i])) * (1 - t) + (b[i] + d * (b[i] - back[k][i])) * t + (i === 1 ? h : 0),
        )
      const end = Math.abs(b[0] - a[0]) < w * 0.2
      // Rolled edges follow the slope of each bay, with a glazed lip
      // and exposed stays in front of the metal screen.
      const lip = end ? 0.173 : 0.055
      quad(point(0, -1, -0.114), point(1, -1, -0.114), point(1, 0, -0.114), point(0, 0, -0.114), 0x9b9b93)
      quad(point(0, 0, 0), point(1, 0, 0), point(1, 0, -0.114), point(0, 0, -0.114), 0x808585)
      quad(point(0, 0, 0), point(1, 0, 0), point(1, lip, 0), point(0, lip, 0), 0xb4c6c8, 9)
      beam(point(0, lip, 0), point(1, lip, 0), 0.055, aluminium)
      if (end) {
        const n = Math.ceil(w / 0.72)
        for (let i = 0; i < n; i++) beam(point(i / n, -1, -0.19), point(i / n, lip, -0.067), 0.05, 0x5c696b)
        if (w > 1.35) beam(point(0, -0.81, -1.46), point(0, -0.09, -0.17), 0.072, aluminium)
      }
    }
    return back
  })
}

function storefront(f, y, h, n) {
  const step = f.w / n
  for (let i = 0; i < n; i++) {
    const x = step * (i + 0.5 - n * 0.5)
    bay(f, x, y + 0.16, step - 0.36, h - 0.98, 3, 1, bronze, 0.08, 0x465762)
    f.box(x - step * 0.5, y - 0.12, 0.112, 0.305, h + 0.113, 0.33, sand)
    f.box(x, y + h - 0.783, 0.232, step - 0.32, 0.46, 0.49, i % 4 ? 0x575352 : 0x55665f)
  }
  band(f, y + h - 0.29, 0.223, 0.843, cream)
}
function office(f, num, y, h) {
  const rows = Math.max(1, Math.round(h / (num === 864 ? 3.27 : 3.46)))
  const n = Math.max(1, Math.round(f.w / 3.28))
  if (num === 890 || num === 900) {
    market(f, y, h)
    return
  }
  if (num === 871) {
    storefront(f, y, h, n)
    return
  }
  if (num === 838 || num === 860) {
    curtain(f, y, h, Math.max(1, Math.round(f.w / 1.4)), rows, num === 838 ? 0x58768b : 0x646766)
    for (let r = 1; r <= rows; r++) {
      const top = y + (h * r) / rows
      band(f, top - 0.291, 0.265, 0.43, num === 860 ? cream : aluminium)
      if (num === 860) band(f, top - 0.435, 0.105, 0.59, 0xb8af9f)
    }
    return
  }
  const step = h / rows,
    w = f.w / n,
    offices = num === 873 || num === 864
  for (let j = 0; j < rows; j++) {
    const z = y + step * j
    if (!j && y < 22.3 && f.w > 10.4 && num !== 875) {
      storefront(f, y, step, n)
      continue
    }
    if (offices) {
      pane(f, 0, z + 0.39, 0.044, f.w, step - 0.56, 0x495b62)
      band(f, z + 0.24, 0.275, 0.29, bronze)
    }
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5 - n / 2) * w
      if (offices) {
        f.box(u - w * 0.5, z, 0.173, 0.279, step, 0.369, cream)
        for (let sign of [-1, 1])
          f.box(u + sign * w * 0.164, z + 0.46, 0.102, 0.057, step - 0.51, 0.107, aluminium)
        f.box(u, z + 0.77, 0.117, w - 0.26, 0.082, 0.15, bronze)
      } else {
        bay(f, u, z + 0.614, w * 0.706, step * 0.64, 2, 1, 0xe6e3db, 0.067, num === 874 ? 0x455965 : 0x646762)
        f.box(u, z + 0.461, 0.173, w * 0.782, 0.152, 0.423, cream)
      }
    }
    band(f, z + step - 0.31, 0.31, num === 873 ? 0.74 : 0.5, num === 887 ? 0xc1b9a9 : cream)
    if (num === 873) band(f, z + step - 0.68, 0.37, 0.598, sand)
  }
}
export function antigoneBuilding(id, faces) {
  const num = Number(id.slice(1)) - 106000
  if (!entries.has(num) && !wings.has(num)) return false
  for (const [i, [type, source]] of faces.entries()) {
    if (type === 'G' || type === 'modelled') continue
    const inset = (num === 890 || num === 900) && type === 'W' && source[0].some((p) => p[1] < 22)
    const rs = inset ? recessedHall(num, source) : source
    const r = rs[0]
    if (type === 'R') {
      const h = r[0][1]
      polygon(
        rs,
        ([x, , z]) => [x, z],
        num === 890 || num === 900
          ? num === 900
            ? i === 1 || i === 4
              ? 0xe4dfd6
              : 0x99acb1
            : i === 6 || i === 7
              ? 0xf0eadf
              : 0xa5adb0
          : wings.has(num)
            ? 0xcdb699
            : num === 871 || num === 874
              ? 0xbcaa95
              : 0xc7c2b7,
        86,
      )
      if (num === 890 || num === 900) {
        if ((num === 890 ? [1, 6, 7, 9] : [1, 4]).includes(i)) {
          const [a, b] = ends(r)
          const edges = r
            .map((p, k) => [p, r[(k + 1) % r.length]])
            .filter(([p, q]) => Math.abs(p[0] - q[0]) > Math.abs(a[0] - b[0]) * 0.65)
          if (edges.length === 2) {
            const next = ([p, q], t) =>
              p.map((x, j) => x + (q[j] - x) * (p[0] < q[0] ? t : 1 - t) + (j === 1 ? 0.048 : 0))
            for (let j = 0; j <= 28; j++)
              beam(next(edges[0], j / 28), next(edges[1], j / 28), 0.048, 0x878a86)
          }
        }
      } else if (
        r.every((p) => p[1] === h) &&
        Math.max(...r.map((p) => p[0])) - Math.min(...r.map((p) => p[0])) > 9
      ) {
        for (const ring of rs) coping(ring, h, cream, 0.193)
      }
      continue
    }
    const y = Math.min(...r.map((p) => p[1])),
      top = Math.max(...r.map((p) => p[1]))
    const f = oriented(r)
    const ceiling = Math.min(...r.filter((p) => p[1] > y + 2).map((p) => p[1]))
    // Extend only the plinth. Setbacks above terraces keep their own sills.
    const ground = y < 22 || (num === 860 && y < 27.4)
    if (ground) for (const p of r) if (p[1] === y) p[1] = Math.min(y, g(p[0], p[2]) - 0.41)
    face(
      rs,
      num === 838 ? 0x979da0 : num === 890 || num === 900 ? 0xced0c7 : num === 874 ? 0xd2b89a : 0xe2d6bf,
    )
    if (type !== 'W' || top - y < 2.65 || rs.length > 1) continue
    if ((num === 890 || num === 900) && ground && f.w < 12) {
      if (f.w > 0.29) marketEnd(f, Math.max(y - 0.38, f.grade(0)), ceiling)
      continue
    }
    if (num === 871 && f.w < 2.11 && f.w > 0.08) {
      pane(f, 0, y + 0.32, 0.045, f.w, top - y - 1.13, 0x4d5d67)
      band(f, top - 0.58, 0.49, 0.322, cream)
      if (i % 4 === 0) f.box(0, y, 0.088, 0.104, top - y, 0.189, bronze)
    }
    if (f.w < 2.11) continue
    if (wings.has(num)) {
      if (num === 841 ? [9, 10, 11].includes(i) : [5, 6, 7, 8].includes(i)) wing(f, y)
      continue
    }
    if (!r.every(([, h]) => h <= y + 0.55 || h >= top - 0.55) && r.length > 5) {
      // Above the undercroft the zig-zag glazing spans the full bay.
      if (num === 838 && top > 40) office(f, num, 26.48, top - 26.48)
      continue
    }
    const base = ground ? Math.max(y - 1, Math.min(top - 2.6, f.grade(0))) : y
    if (top - base > 2.57) office(f, num, base, top - base)
  }
  tier(1)
  plant(num)
  tier(0)
  return true
}
