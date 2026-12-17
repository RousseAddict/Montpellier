import { top } from './elevation.mjs'
import { bofillFront, isBofill } from './bofill.mjs'
// A WallSurface can describe an entire arc. Triangulation in a single plane
// then spans the courtyard. Unfold the two matching edges along their length.
import { quad, tri, post, frame, lathe, hyp, pi, g, tier } from './mesh.mjs'
const place = new Set([858, 837, 839, 840, 842, 836, 897, 898, 903, 877, 878, 872, 884, 885])
const europe = new Set([845, 846, 847, 848, 849, 879, 893, 904, 908])
const key = (p) => p[0] + ',' + p[2]
const dist = (a, b) => hyp(b[0] - a[0], b[2] - a[2])
const heading = (a, b) => Math.atan2(b[2] - a[2], b[0] - a[0])
const turn = (a, b, c) => Math.cos(heading(a, b) - heading(b, c))
export const counts = { unfolded: 0, joined: 0, antigone: 0, columns: 0 }
function split(r) {
  const columns = new Map(),
    edges = new Map()
  for (let i = 0; i < r.length; i++) {
    const p = r[i],
      q = r[(i + 1) % r.length],
      a = key(p),
      b = key(q)
    if (!columns.has(a)) columns.set(a, [p[0], p[1], p[2], p[1]])
    let c = columns.get(a)
    c[1] = Math.min(c[1], p[1])
    c[3] = Math.max(c[3], p[1])
    if (a === b) continue
    let k = a < b ? a + '|' + b : b + '|' + a
    if (!edges.has(k)) edges.set(k, [])
    edges.get(k).push([a, b, p[1] + q[1]])
  }
  if (columns.size < 2 || edges.size !== columns.size - 1) return
  const out = new Map(),
    ends = new Set()
  for (let pair of edges.values()) {
    if (pair.length !== 2) return
    let [a, b] = pair[0][2] < pair[1][2] ? pair[0] : pair[1]
    if (out.has(a) || ends.has(b)) return
    out.set(a, b)
    ends.add(b)
  }
  let start = [...out.keys()].find((k) => !ends.has(k)),
    list = []
  while (start && list.length <= columns.size) {
    list.push(columns.get(start))
    start = out.get(start)
  }
  if (list.length === columns.size) return list
}
const canMeet = (a, b) => Math.abs(a[1] - b[1]) < 0.025 && Math.abs(a[3] - b[3]) < 0.025
export function wallRuns(id, faces) {
  let handled = new Set(),
    runs = []
  const num = Number(id.slice(1)) - 106000
  const neo = place.has(num) || europe.has(num)
  const byStart = new Map(),
    byEnd = new Map()
  for (let face of faces) {
    let [t, rings] = face
    if (t !== 'W' || rings.length !== 1 || (!neo && rings[0].length < 5)) continue
    const points = split(rings[0])
    if (!points) continue
    const a = points[0],
      b = points.at(-1)
    let curve =
      points.length > 2 &&
      points.some((p) => Math.abs((p[0] - a[0]) * (b[2] - a[2]) - (p[2] - a[2]) * (b[0] - a[0])) > 0.025 * dist(a, b))
    const tall = neo && points.every((p) => p[3] - p[1] > 8 && Math.abs(p[3] - a[3]) < 0.12)
    if (!curve && !tall) continue
    if (curve) counts.unfolded++
    const run = { points, tall }
    handled.add(face)
    runs.push(run)
    if (tall) {
      if (!byStart.has(key(a))) byStart.set(key(a), [])
      if (!byEnd.has(key(b))) byEnd.set(key(b), [])
      byStart.get(key(a)).push(run)
      byEnd.get(key(b)).push(run)
    }
  }
  for (let run of runs) {
    if (run.used) continue
    run.used = true
    let line = run.points.slice()
    if (run.tall) {
      for (let rev of [false, true]) {
        while (true) {
          let a = rev ? line[0] : line.at(-1)
          let next = (rev ? byEnd : byStart)
            .get(key(a))
            ?.find(
              (r) =>
                !r.used &&
                canMeet(a, rev ? r.points.at(-1) : r.points[0]) &&
                (rev ? turn(r.points.at(-2), a, line[1]) : turn(line.at(-2), a, r.points[1])) > 0.935,
            )
          if (!next) break
          next.used = true
          counts.joined++
          if (rev) line.unshift(...next.points.slice(0, -1))
          else line.push(...next.points.slice(1))
        }
      }
    }
    const bank = ['B102808', 'B102809', 'B102813', 'B102815'].includes(id)
    surface(line, run.tall ? num : bank ? -1 : 0)
  }
  return handled
}
function surface(path, num) {
  let total = 0
  for (let i = 0; i < path.length; i++) {
    const a = path[i],
      p = path[i - 1],
      b = path[i + 1]
    if (p) total += dist(a, p)
    a.s = total
    const angle = heading(p || a, b || a)
    a.nx = -Math.sin(angle)
    a.nz = Math.cos(angle)
  }
  if (!total) return
  const center = path[Math.floor(path.length / 2)]
  const avg = path.reduce((q, p) => q + g(p[0], p[2]), 0) / path.length
  const cap = path[0][3],
    low = path[0][1],
    base = low < avg + 1.7 ? avg : low,
    h = cap - base
  const euro = europe.has(num),
    nombre = num === 858
  const n = Math.max(1, Math.round(total / (euro ? 4.94 : nombre ? 3.31 : num === -1 ? 2.05 : 3.47)))
  const count = Math.max(1, Math.min(10, Math.round(h / 3.26)))
  const refined = isBofill(num) && total >= 1.8 && h >= 8
  const mat = refined ? 25 : total < 1.38 || h < 4 ? 0 : euro ? 38 : num ? 37 : 21
  const stone = 0xe3d5bb,
    trim = 0xf2e7cf,
    dark = 0xb5a488
  const pos = (p, y, d = 0) => [p[0] + p.nx * d, y, p[2] + p.nz * d]
  const edge = (p) => Math.min(p[1], p[1] < avg + 1.7 ? g(p[0], p[2]) - 0.52 : p[1])
  const coord = (p, y) =>
    !mat
      ? [0, 0]
      : mat === 21
        ? [(p.s * n) / (5 * total), Math.max(0, (y - base) / h)]
        : [(p.s * n) / (total * 4), Math.min(20, Math.max(-3, ((y - base) * count) / Math.max(1, h)))]
  for (let i = 1; i < path.length; i++) {
    let p = path[i - 1],
      q = path[i],
      a = edge(p),
      b = edge(q)
    const c = mat === 21 ? 0xfaf9f3 : stone
    tri(pos(p, a), pos(q, b), pos(q, q[3]), c, mat, coord(p, a), coord(q, b), coord(q, q[3]))
    tri(pos(p, a), pos(q, q[3]), pos(p, p[3]), c, mat, coord(p, a), coord(q, q[3]), coord(p, p[3]))
  }
  if (num <= 0 || h < 8 || total < 1.8) return
  counts.antigone++
  const at = (s) => {
    let i = 1
    while (i < path.length - 1 && path[i].s < s) i++
    const a = path[i - 1],
      b = path[i],
      t = (s - a.s) / (b.s - a.s)
    return frame(a[0] + t * (b[0] - a[0]), a[2] + t * (b[2] - a[2]), heading(a, b))
  }
  let mid = at(total / 2),
    [x, z] = mid.p(0)
  const outward = (cx, cz) => hyp(x - cx, z - cz) > hyp(...mid.p(0, 1).map((v, i) => v - [cx, cz][i]))
  const interior = nombre && outward(681.6, 2.55) && hyp(x - 681.6, z - 2.55) < 60
  const esplanade = euro && outward(1341, 56)
  // Sweep stepped stonework along the survey, including the underside
  // of the cantilever. Use a shared normal at every intermediate sample.
  function band(profile) {
    const vertices = path.filter((p, i) => !i || i === path.length - 1 || p.s - path[i - 1].s > 0.45 || i % 4 === 0)
    for (let i = 1; i < vertices.length; i++) {
      let a = vertices[i - 1],
        b = vertices[i]
      for (let j = 1; j < profile.length; j++) {
        let [v, y] = profile[j - 1],
          [u, k, c] = profile[j]
        quad(pos(a, y, v), pos(b, y, v), pos(b, k, u), pos(a, k, u), c || stone)
      }
    }
    for (let p of [vertices[0], vertices.at(-1)])
      for (let i = 1; i < profile.length; i++) {
        const [v, y] = profile[i - 1],
          [u, k] = profile[i]
        quad(pos(p, y, -0.02), pos(p, y, v), pos(p, k, u), pos(p, k, -0.02), stone)
      }
  }
  if (refined) {
    counts.columns += bofillFront({ num, total, base, cap, at, band, interior })
    return
  }
  // Many of the projecting eaves already belong to the survey. Measure
  // only the remaining projection, independently for each curved run.
  let depth = esplanade ? 1.47 : 0.78
  if (interior) {
    let widths = []
    for (let j = 0; j < 11; j++) {
      let f = at(((j + 0.5) * total) / 11),
        w = 0.36
      for (let d = 0.5; d <= 4.85; d += 0.25) {
        const h = top(...f.p(0, d))
        if (!h || h < cap - 1.16 || h > cap + 1.65) break
        w = d
      }
      widths.push(w)
    }
    depth = widths.sort((a, b) => a - b)[5]
  }
  band([
    [-0.04, cap - 1.11],
    [0.39, cap - 1.11, dark],
    [0.42, cap - 0.74],
    [depth * 0.81, cap - 0.48, dark],
    [depth, cap - 0.33],
    [depth, cap + 0.03, trim],
    [depth - 0.11, cap + 0.14],
    [0, cap + 0.14, trim],
    [-0.04, cap - 0.04],
  ])
  const ledge = cap - h / count
  const width = interior ? Math.min(1.64, depth * 0.72 + 0.26) : esplanade ? 1.16 : 0.51
  band([
    [-0.04, ledge - 0.42],
    [width * 0.72, ledge - 0.42, dark],
    [width * 0.72, ledge - 0.21],
    [width, ledge - 0.12],
    [width, ledge + 0.14, trim],
    [-0.03, ledge + 0.15],
  ])
  band([
    [-0.05, base + 3.07],
    [0.27, base + 3.07],
    [0.29, base + 3.34, trim],
    [-0.03, base + 3.36],
  ])
  tier(1)
  const bay = total / n
  for (let i = 0; i < n; i++) {
    const f = at(bay * (i + 0.5))
    if (interior) {
      f.box(0, cap - 1.1, depth * 0.3, 0.53, 0.63, depth * 0.642, stone)
      for (let j = -2; j <= 2; j++) f.box((j * bay) / 5, ledge - 0.76, width * 0.72, 0.23, 0.42, 0.46, trim)
    }
    for (let j = 1; j < count - 1; j++) {
      const y = base + (j * h) / count
      f.box(0, y + 0.35, 0.08, bay * (euro ? 0.79 : 0.61), 0.118, 0.32, trim)
    }
    if (!euro && !interior && total > 7) {
      f.box(-bay * 0.5, base, 0.114, 0.38, ledge - base - 0.26, 0.41, stone)
      f.box(-bay * 0.5, ledge - 0.77, 0.154, 0.68, 0.27, 0.61, trim)
    }
  }
  tier(0)
  if (total < 5 || h < 12) return
  const step = esplanade ? 1 : interior ? 3 : 4
  for (let i = 0; i <= n; i += step) {
    if (!esplanade && !interior && total < 10) break
    const f = at(Math.max(0.22, Math.min(total - 0.22, i * bay)))
    const r = esplanade ? 0.75 : interior ? 0.89 : 0.49
    const [a, b] = f.p(0, esplanade ? 0.72 : interior ? 0.76 : 0.21)
    const foot = Math.max(low - 0.2, Math.min(base, g(a, b)) - 0.35)
    const length = ledge - foot
    f.box(0, foot, 0.19, r * 2.36, 3.41, r * 2.16, stone)
    lathe(
      a,
      foot,
      b,
      [
        [r * 1.26, 3.29],
        [r * 1.26, 3.59],
        [r * 1.03, 3.7],
        [r, 3.91],
        [r * 0.87, length - 1.36],
        [r * 1.13, length - 1.06],
        [r * 1.24, length - 0.92, trim],
        [r * 1.24, length - 0.71],
        [r * 1.38, length - 0.62],
        [r * 1.38, length - 0.36],
      ],
      stone,
      14,
    )
    f.box(0, ledge - 0.78, 0.45, r * 2.95, 0.38, r * 2.87, trim)
    counts.columns++
  }
}
