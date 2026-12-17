// Rue Du Guesclin, looking back from the tram. The short parcels share
// a cornice, but the ironwork, balconies and portal axes change at each lot.
import { quad, tier, beam, polygon, tint } from './mesh.mjs'
import { elevation, course, balcony, panelDoor, wallLight, windowBay } from './dressed-stone.mjs'
import { face, band, pane, vent } from './ponge.mjs'
import { oriented } from './antigone-blocks.mjs'

const main = new Map([
  // survey number, wall index, bays, portal, continuous balcony floors
  [227, [25, 7, 3, [1, 3]]],
  [192, [50, 4, 1, [1]]],
  [176, [27, 4, 2, [3]]],
  [218, [6, 4, 1, [1, 3]]],
  [175, [18, 4, 2, []]],
  [215, [8, 4, 1, [1]]],
])
const east = [
  257, 243, 258, 244, 256, 197, 217, 180, 210, 182, 212, 208, 198, 167, 162, 174, 190, 216, 171, 227, 192,
  176, 218, 175, 215, 145, 117, 134, 118, 196, 225, 178, 221, 181, 168, 187, 209, 200, 213, 172, 163, 219,
  195, 170, 186, 166,
]
const ids = new Set([
  ...east.map((n) => 'B140' + n),
  'B139071',
  ...[7129, 7188, 7394, 7535, 7292, 7266, 7304, 7441, 7337, 7561, 7566, 7451, 7449, 7530, 7409].map(
    (n) => 'B10' + n,
  ),
])
const limestone = [0xdacdb9, 0xddd2bf, 0xcdbda9, 0xe4d7c1, 0xd0c2b5, 0xe3dac9, 0xe5d2b6]
const pale = 0xefe3cd,
  iron = 0x384144,
  ash = 0x968675
const sides = [-1, 1]
const plane = ([x, , z]) => [x, z]

// Check the actual adjoining footprints, including courts, before
// decorating a surveyed wall that might be a party wall.
export function duGuesclinBlocks(buildings) {
  const plots = []
  for (let [id, faces, { x, z }] of buildings) {
    if (x < 140 || x > 385 || z < -76 || z > 300) continue
    for (let [type, rings] of faces) if (type === 'G') plots.push([id, rings])
  }
  function inside(x, z, r) {
    let hit = false
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [a, , b] = r[i],
        [u, , v] = r[j]
      if (b > z !== v > z && x < a + ((u - a) * (z - b)) / (v - b)) hit = !hit
    }
    return hit
  }
  const exposed = (id, f, u) => {
    const [x, z] = f.p(u, 0.69)
    return !plots.some(
      ([other, rings]) =>
        other !== id && inside(x, z, rings[0]) && !rings.slice(1).some((r) => inside(x, z, r)),
    )
  }
  return (id, faces) => {
    if (!ids.has(id)) return false
    const n = Number(id.slice(-4)),
      key = main.get(n)
    const col = key ? limestone[[...main.keys()].indexOf(n)] : limestone[(n * 11 + 3) % 7]
    for (let [i, [type, rs]] of faces.entries()) {
      if (type === 'G') continue
      const r = rs[0],
        lo = Math.min(...r.map((p) => p[1])),
        hi = Math.max(...r.map((p) => p[1]))
      if (type === 'R') {
        roof(n, rs, lo, hi)
        if (n === 7129 && i === 6) terrace(r, hi)
        continue
      }
      const f = oriented(r)
      face(rs, col, 25, () => [n === 7129 ? 1 : 0, -52])
      if (lo > 32 || hi - lo < 3) continue
      const ground = f.grade(0) + 0.218
      const eaves = Math.min(...r.filter((p) => p[1] > lo + 2.7).map((p) => p[1]))
      if (lo > ground - 0.5) band(f, Math.min(ground, lo) - 1, Math.max(0, lo - ground) + 1.14, 0.12, ash)
      if (n === 7129 && i >= 28 && i <= 32) {
        apartment(f)
        continue
      }
      if (n === 227 && [7, 8, 9, 11, 43].includes(i)) {
        rounded(f, ground)
        continue
      }
      if (f.w < 1.85) continue
      if (key && i === key[0]) {
        dressed(f, n, ground, eaves, ...key.slice(1))
        continue
      }
      if (n === 227 && i === 12) {
        dressed(f, n, ground, eaves, 6, 2, [1, 3])
        continue
      }
      if (n === 212 && i === 6) {
        for (let k of [-1, 0, 1]) shutter(f, k * 2.8, ground + 0.93, 1.12, 1.82, 0x72797a, true)
        band(f, 30.69, 0.18, 0.35, pale)
        balcony(f, 0, 30.94, 0.15, f.w - 0.18)
        continue
      }
      if (n === 212 && i === 8) {
        for (let k of [-1, 0, 1]) windowBay(f, k * 2.77, 31.07, 0.132, 1.27, 2.31, 'cap')
        course(f, 33.48)
        tier(0)
        continue
      }
      if (![-0.34, 0, 0.34].some((k) => exposed(id, f, k * f.w))) continue
      const show =
        n === 7188 ||
        (n === 197 && [4, 5].includes(i)) ||
        (n === 257 && [7, 8, 9].includes(i)) ||
        (n === 198 && [5, 57].includes(i)) ||
        n === 145 ||
        n === 117 ||
        n === 7394 ||
        n === 7535 ||
        n === 7292 ||
        n === 7266
      const cap = Math.min(eaves, hi)
      if (cap - ground < 3.29) continue
      neighbours(f, n, i, ground, cap, show, (u) => exposed(id, f, u))
    }
    tier(0)
    return true
  }
}
function apartment(f) {
  const cream = 0xe4dfd1,
    caramel = 0xb89e82
  const n = Math.max(2, Math.round(f.w / 3.12)),
    step = f.w / n
  band(f, 46.26, 0.449, 0.423, cream)
  for (let j = 0; j < 6; j++) {
    const y = 26.37 + j * 3.313
    const balcony = j > 0 && f.w > 14
    band(f, y - 0.094, 0.199, balcony ? 0.941 : 0.245, cream)
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5 - n / 2) * step
      const h = j === 0 ? 2.789 : 2.441
      f.box(u, y + 0.165, 0.05, step - 0.174, h + 0.284, 0.162, caramel)
      pane(f, u, y + 0.243, 0.148, step - 0.352, h, 0x465969, 3, 2)
      for (let dx of [-0.153, 0.153]) f.box(u + step * dx, y + 0.24, 0.21, 0.063, h, 0.079, pale)
      if (j > 0)
        f.box(
          u,
          y + 2.44 - ((j + k) % 3) * 0.32,
          0.231,
          step - 0.38,
          0.286 + ((j + k) % 3) * 0.32,
          0.105,
          cream,
        )
      if (balcony) {
        f.box(u, y + 0.151, 0.87, step - 0.083, 0.776, 0.092, 0x758183)
        f.box(u, y + 0.96, 0.871, step, 0.048, 0.073, iron)
      }
    }
  }
  for (let k = 0; k <= n; k++) f.box((k - n / 2) * step, 26.231, 0.316, 0.204, 20.394, 0.662, cream)
}
function terrace(r, y) {
  for (let i = 0; i < r.length; i++) {
    let a = r[i],
      b = r[(i + 1) % r.length]
    for (let t of [0.19, 0.465]) beam([a[0], y + t, a[2]], [b[0], y + t, b[2]], 0.164, 0xccc4b9, 4)
  }
  const f = elevation(plane(r[3]), plane(r[2]))
  for (let u of [0.09, 0.286]) vent(f, u * f.w, y + 0.04, 3.46)
}
function roof(n, rs, y, h) {
  const r = rs[0]
  const tile = [0xbd7756, 0xcb7e5b, 0xbf7757, 0xd38560, 0xc47858, 0xcb8666][n % 6]
  const flat = h - y < 0.09
  polygon(rs, plane, flat ? 0xb6a38d : tile, flat ? 86 : 207)
  if (flat || h - y < 0.45) return
  for (let j = 0; j < r.length; j++) {
    const a = r[j],
      b = r[(j + 1) % r.length],
      d = Math.hypot(a[0] - b[0], a[2] - b[2])
    if (d < 1.33) continue
    if (Math.min(a[1], b[1]) > h - 0.21 && a[0] + a[2] < b[0] + b[2]) {
      beam(a, b, 0.117, tint(tile, 1.09), 7)
    } else if (Math.max(a[1], b[1]) < y + 0.12 && d > 4.3) {
      beam(a, b, 0.072, 0x948c83, 6)
    }
  }
}

function shutter(f, u, y, w, h, col, closed = false) {
  const b = f.box
  if (!closed) pane(f, u, y, 0.055, w, h, 0x425566)
  for (let s of sides) {
    const x = u + s * w * (closed ? 0.246 : 0.76)
    b(x, y, 0.102, 0.477 * w, h, 0.105, col)
    b(x, y + 0.092, 0.17, 0.387 * w, h - 0.19, 0.042, tint(col, 0.83))
    tier(2)
    for (let j = 0; j < 8; j++) {
      const a = y + 0.154 + (j * (h - 0.27)) / 8
      const p = (dx, dy) => f.point(x + dx, a + dy, 0.196)
      quad(p(-w * 0.19, 0), p(w * 0.19, 0), p(w * 0.19, 0.042), p(-w * 0.19, 0.042), tint(col, 1.12))
    }
    tier(0)
  }
}
function consoleStone(f, u, y, v) {
  f.box(u, y - 0.158, v * 0.47, 0.31, 0.174, v, pale)
  f.box(u, y - 0.311, v * 0.333, 0.231, 0.17, v * 0.67, 0xcab69a)
  f.box(u, y - 0.51, 0.132, 0.189, 0.213, 0.261, pale)
  tier(1)
  beam(f.point(u - 0.127, y - 0.29, v * 0.61), f.point(u + 0.127, y - 0.29, v * 0.61), 0.086, ash, 8)
  tier(0)
}
function balconyRun(f, u, y, w, depth = 0.89) {
  const b = f.box
  b(u, y - 0.192, depth * 0.48, w + 0.19, 0.189, depth + 0.155, pale)
  b(u, y - 0.253, depth * 0.42, w + 0.045, 0.081, depth + 0.058, ash)
  balcony(f, u, y, depth, w)
  tier(1)
  for (let s of sides) b(u + w * 0.49 * s, y, 0.49 * depth, 0.041, 0.88, 0.058, iron)
  const n = Math.max(1, Math.round(w / 1.54))
  for (let k = 0; k <= n; k++) b(u + (k / n - 0.5) * w, y, depth, 0.049, 0.946, 0.074, iron)
  tier(0)
}
function rounded(f, y) {
  for (let a of [y + 0.38, 30.55, 34.58, 38.11, 41.6]) band(f, a, 0.188, 0.287, pale)
  for (let a of [30.85, 38.45]) {
    band(f, a - 0.15, 0.156, 0.92, pale)
    const b = f.point
    const w = f.w * 0.71
    quad(b(-w, a, 0.864), b(w, a, 0.864), b(w, a + 0.91, 0.864), b(-w, a + 0.91, 0.864), iron, 8, 0, 0, 2, 1)
    band(f, a + 0.893, 0.057, 0.889, iron)
  }
}
function dressed(f, n, base, cap, count, door, continuous) {
  const step = f.w / count,
    b = f.box
  const high = [30.91, 34.87, 38.48]
  const tone = [0x3e5058, 0x475155, 0x3e5258, 0x414d56][n % 4]
  band(f, base - 0.47, 1.04, 0.185, 0xb4a08a)
  for (let j = 0; j < 10; j++) band(f, base + 0.57 + j * 0.367, 0.039, 0.088, ash)
  for (let y of high) band(f, y - 0.231, 0.177, 0.225, pale)
  course(f, cap - 0.619, f.w, 0, 0, true)
  for (let s of sides) {
    b((f.w / 2 - 0.164) * s, base, 0.058, 0.328, cap - base - 0.56, 0.207, 0xe7d9bf)
    b((f.w / 2 - 0.121) * s, base + 0.08, 0.197, 0.088, cap - base - 0.61, 0.097, 0x827d71)
  }
  for (let j = 0; j < 3; j++)
    if (continuous.includes(j + 1)) balconyRun(f, 0, high[j], f.w - 0.19, j === 0 ? 0.92 : 0.724)
  for (let k = 0; k < count; k++) {
    const u = (k + 0.5 - count / 2) * step
    const h = 30.35 - base
    if (k === door) {
      windowBay(f, u, base + 0.05, 0.119, 1.834, h - 0.15, 'arch', 0x26323a, tone)
      panelDoor(f, u, base + 0.018, 0.207, 1.838, h - 1.04, tone)
      b(u, base - 0.016, 0.306, 2.19, 0.136, 0.643, 0x978a7d)
      b(u, 30.132, 0.266, 0.387, 0.432, 0.3, pale)
      wallLight(f, u + 1.231, base + 2.74, 0.245)
    } else {
      windowBay(f, u, base + 0.783, 0.108, 1.363, h - 1.317, 'bars', 0x474948, 0x686b6a)
      if ((n + k) % 7 === 2) shutter(f, u, base + 0.788, 1.35, h - 1.338, 0xc7bba6, true)
      b(u, 30.08, 0.158, 0.258, 0.277, 0.248, pale)
    }
    tier(0)
    for (let j = 0; j < 3; j++) {
      const y = high[j]
      const hasFull = continuous.includes(j + 1)
      const w = j === 2 ? 1.216 : 1.366,
        height = [2.85, 2.602, 2.254][j]
      windowBay(f, u, y + 0.048, 0.098, w, height, j === 0 ? 'cap' : 'plain', 0x43556a, 0x969083)
      tier(0)
      const closed = (n + k * 7 + j * 13) % 11 < 2
      if (closed) shutter(f, u, y + 0.087, w, height - 0.075, (n + k) % 3 ? 0xb1a99b : 0x969990, true)
      else if ((n + k + j) % 4 === 0) b(u, y + height * 0.66, 0.153, w, height * 0.35, 0.071, 0xc4b6a0)
      if (!hasFull) balconyRun(f, u, y, 1.934, j === 2 ? 0.41 : 0.674)
      for (let s of sides) consoleStone(f, u + s * 0.712, y - 0.161, hasFull ? 0.791 : 0.516)
      tier(1)
      if (j === 0) {
        b(u, y + height + 0.177, 0.206, 0.257, 0.246, 0.221, pale)
        for (let s of sides) b(u + 0.797 * s, y + 2.681, 0.219, 0.191, 0.282, 0.213, 0xd9c7ae)
      }
      tier(0)
    }
  }
}

function neighbours(f, n, i, ground, cap, show, exposed) {
  const b = f.box
  const count = Math.max(1, Math.round(f.w / 3.12)),
    step = f.w / count
  const levels = Math.max(1, Math.round((cap - ground) / 3.78)),
    rise = (cap - ground) / levels
  const trim = [0x8b9191, 0x8d9187, 0xb2aca1, 0x667778, 0xa9aa9e][n % 5]
  const shop = [7292, 7266, 7535, 7394].includes(n) && step > 2.4
  const full = show && [197, 257, 7394].includes(n) && [-0.42, 0, 0.42].every((k) => exposed(f.w * k))
  if (show) course(f, cap - 0.54)
  else band(f, cap - 0.31, 0.215, 0.216, pale)
  band(f, ground - 0.57, 1.02, 0.139, 0xb4a795)
  for (let j = 0; j < levels; j++) {
    const y = ground + rise * j + 0.134
    if (j && show) band(f, y - 0.219, 0.122, 0.209, pale)
    if (j === 1 && full) balconyRun(f, 0, y, f.w - 0.24, 0.838)
    for (let k = 0; k < count; k++) {
      const u = (k + 0.5 - count / 2) * step
      if (!exposed(u)) continue
      const t = n * 13 + i + k * 3 + j * 7,
        w = Math.min(1.245, step * 0.512)
      if (!j && shop) {
        pane(f, u, y, 0.142, step - 0.328, rise - 0.679, 0x34424a, 2, 2)
        b(u, y + rise - 0.758, 0.193, step - 0.089, 0.511, 0.245, iron)
        b(u, y + rise - 0.257, 0.42, step - 0.104, 0.119, 0.893, n % 2 ? 0x5b6254 : 0x793e33)
        b(u, y, 0.172, 0.065, rise - 0.745, 0.093, ash)
      } else if (!j && k === Math.floor(count / 2) && show && f.w > 5.1) {
        panelDoor(f, u, f.grade(u) + 0.212, 0.156, 1.727, rise - 0.633, 0x435458)
        b(u, y + rise - 0.652, 0.164, 1.975, 0.164, 0.293, pale)
      } else if (show) {
        const wide = j > 0 && (j === 1 || t % 4 === 0)
        const sill = wide ? 0.009 : 0.72,
          height = Math.min(2.69, rise - 0.9 - sill)
        windowBay(f, u, y + sill, 0.112, w, height, j === 1 ? 'cap' : j ? 'plain' : 'bars', 0x505e68, trim)
        tier(0)
        if (wide && !(j === 1 && full)) balconyRun(f, u, y, w + 0.46, 0.489)
        if (t % 7 === 0) shutter(f, u, y + sill + 0.022, w, height - 0.05, trim, true)
      } else {
        const h = Math.min(rise - 1.35, 1.898)
        pane(f, u, y + 0.711, 0.05, w, h, 0x475662, 2, 2)
        tier(1)
        b(u, y + 0.615, 0.093, w + 0.186, 0.111, 0.211, pale)
        if (t % 3 && step > 2.69)
          for (let s of sides) b(u + s * w * 0.741, y + 0.714, 0.069, w * 0.435, h, 0.095, trim)
        tier(0)
      }
    }
  }
}
