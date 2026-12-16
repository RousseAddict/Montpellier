import { g, frame, beam, post, polygon, tier, quad, cos, sin, pi } from './mesh.mjs'
import { elevation } from './dressed-stone.mjs'
import { segment } from './ecusson-fronts.mjs'
import { tones, wall, house, roof } from './republique.mjs'

const white = 0xf4efe4,
  ivory = 0xe3d8c1,
  slab = 0xd0c5b1,
  trim = 0x7a8583,
  iron = 0x434f53,
  stone = 0xc7b596
const wings = new Set(['B143503', 'B143505', 'B143507', 'B145498', 'B143433', 'B143440'])
const both = [-1, 1]
function pane(f, u, y, v, w, h, n, dark = false) {
  const b = f.box
  b(u, y, v, w, h, 0.077, dark ? 0x344548 : 0x506570, 183)
  for (let i = 0; i <= n; i++) b(u + w * (i / n - 0.5), y, v + 0.061, 0.064, h, 0.097, white)
  for (let t of [0, h - 0.062]) b(u, y + t, v + 0.066, w + 0.073, 0.062, 0.093, white)
  if (h > 2.3) b(u, y + h - 0.493, v + 0.059, w, 0.062, 0.078, trim)
}
// Individual exterior roller blinds behind the projecting columns.
function blind(box, u, head, v, width, height) {
  box(u, head - height, v, width, height, 0.049, 0xe7deca)
  box(u, head - height, v + 0.021, width, 0.041, 0.064, trim)
  tier(2)
  for (let i = 0.1; i < height; i += 0.1) box(u, head - i, v + 0.026, width, 0.012, 0.018, slab)
  tier(1)
}
// Reference façades facing the courtyard. Behind the posts the glazing
// runs through each bay. Set the outer frame clear of the survey wall.
function gallery(a, b, n, style) {
  const f = elevation(a, b),
    w = f.w,
    pitch = w / n,
    box = f.box,
    north = style === 'north',
    east = style === 'east',
    south = style === 'south',
    depth = north ? 1.32 : east ? 1.336 : 1.196,
    top = south ? 48.946 : north ? 48.956 : 48.46
  const base = 38.963
  box(0, base - 0.35, -0.25, w, top - base + 0.24, 0.52, ivory)
  for (let j = 0; j < n; j++) {
    const u = (j + 0.5 - n / 2) * pitch
    pane(f, u, 39.034, 0.162, pitch - 0.485, 2.766, Math.round(pitch / 1.327), true)
    box(u, 41.872, 0.174, pitch - 0.39, 0.36, 0.144, slab)
    const shops = (north && j >= 4) || (south && j >= 3 && j <= 7)
    if (shops) {
      box(u, 41.427, 0.34, pitch - 0.425, 0.376, 0.193, j % 3 === 0 ? 0xa9987e : 0xe2cd9c)
      box(u, 41.802, 0.449, pitch - 0.364, 0.065, 0.423, trim)
      for (const s of both) box(u + s * 0.189, 39.868, 0.34, 0.047, 0.623, 0.091, trim)
    }
    if (north) {
      box(u, 42.18, 0.743, pitch * 0.64, 2.81, 1.541, white)
      pane(f, u, 42.51, 1.521, pitch * 0.571, 2.13, 3)
      box(u, 44.934, 0.69, pitch * 0.691, 0.147, 1.785, slab)
      pane(f, u, 45.773, 0.16, pitch - 0.705, 1.724, 4)
      if (j % 3 !== 1) blind(box, u, 47.477, 0.323, pitch - 0.82, [0.51, 0.94, 1.302, 0.265][j % 4])
      if (j === 3 || j === 8) blind(box, u, 44.619, 1.679, pitch * 0.55, 0.84)
      box(u, 45.13, 1.297, pitch - 0.068, 0.45, 0.184, white)
      for (const t of [0.48, 0.94]) box(u, 45.11 + t, 1.296, pitch - 0.075, 0.054, 0.068, iron)
      tier(2)
      for (let k = 0; k < 15; k++)
        box(u + pitch * ((k + 0.5) / 15 - 0.5), 45.5, 1.29, 0.022, 0.58, 0.03, trim)
      tier(1)
    } else {
      if (south || east) {
        pane(f, u, 43.254, 0.138, pitch - 0.692, 1.413, 4)
        box(u, 44.746, 0.104, pitch - 0.168, 1.304, 0.294, slab)
        pane(f, u, 45.253, 0.263, pitch - 0.834, 0.411, 3)
        for (const s of both) {
          const p = u + s * pitch * 0.217
          pane(f, p, 46.083, 0.138, pitch * 0.39, 1.381, 2)
          if ((j + s + (south ? 1 : 3)) % 4 === 0)
            blind(box, p, 47.44, 0.282, pitch * 0.372, j % 3 === 1 ? 1.05 : 0.46)
        }
      }
      if (style === 'west') {
        const d = j % 2 === 0 ? 0.954 : 0.647
        box(u, 43.213, d / 2, pitch - 0.882, 2.683, d, 0xcbbb9f)
        pane(f, u, 43.517, d + 0.012, pitch - 1.098, 2.137, 3)
        box(u, 45.867, d / 2, pitch - 0.68, 0.155, d + 0.335, white)
        pane(f, u, 46.12, 0.144, pitch - 0.767, 1.358, 4)
        box(u, 46.01, 1.267, pitch - 0.26, 0.763, 0.148, ivory)
        box(u, 46.768, 1.271, pitch - 0.25, 0.044, 0.18, trim)
        if (j % 2) blind(box, u, 47.462, 0.326, pitch - 0.84, j === 1 ? 1.08 : 0.461)
      }
    }
  }
  for (let i = 0; i <= n; i++) {
    const u = (i - n / 2) * pitch
    if (east) post(...f.point(u, base - 0.15, depth), 0.196, top - base + 0.127, white, 12)
    else box(u, base - 0.17, depth, 0.313, top - base + 0.17, 0.367, white)
    if (!north) box(u, 42.142, 0.622, 0.154, top - 42.19, 1.224, ivory)
    box(u, base - 0.1, depth, 0.496, 0.351, 0.488, slab)
  }
  box(0, 42.139, depth / 2, w + 0.31, 0.246, depth + 0.452, white)
  if (!north) {
    box(0, 42.232, depth, w + 0.27, 0.884, 0.236, white)
    box(0, 43.112, depth, w + 0.31, 0.054, 0.291, slab)
    box(0, 42.133, depth + 0.104, w + 0.26, 0.054, 0.149, trim)
  }
  box(0, top - 0.611, depth / 2, w + 0.33, 0.614, depth + 0.432, white)
  box(0, top - 0.026, depth / 2, w + 0.426, 0.088, depth + 0.517, 0xded6c8)
}
// Keep the stepped parapets, service courts and rooftop plant from
// CityGML. The four wings and the two kiosks have flat mineral roofs.
export function pitotBuilding(id, faces) {
  if (!wings.has(id)) return false
  const kiosk = id === 'B143433' || id === 'B143440'
  for (let [kind, paths] of faces) {
    const r = paths[0]
    if (kind === 'R') {
      const h = r[0][1],
        c = kiosk ? 0xa4afac : h >= 48.6 ? 0xe4d9c7 : h < 46 ? 0xb1aba0 : 0xc3b7a4
      polygon(paths, ([x, , z]) => [x, z], c, 251)
      continue
    }
    if (kind !== 'W') continue
    let [x, , z] = r[0],
      [a, , b] = r.reduce((s, p) => (Math.hypot(p[0] - x, p[2] - z) > Math.hypot(s[0] - x, s[2] - z) ? p : s))
    const l = Math.hypot(x - a, z - b)
    if (l < 0.015) continue
    const X = (x + a) / 2,
      Z = (z + b) / 2,
      cap = Math.max(...r.map((p) => p[1])),
      base = Math.min(...r.map((p) => p[1]))
    // Replace the simplified projecting bays with the recessed gallery.
    // Keep the ends, parapets and courtyard returns of the original solid.
    if (
      id === 'B143505' &&
      r.every(([u, , v]) => u > -762.33 && u < -705.31 && v > -489.25 + 0.259 * (u + 762.23))
    )
      continue
    if (
      id === 'B143503' &&
      r.every(([u, , v]) => v >= -476.04 && v <= -437.45 && u >= -756.87 - 0.095 * (v + 437.48))
    )
      continue
    const fixed = paths.map((path) =>
      path.map(([u, y, v]) => [u, y < 39 && cap > 41 ? Math.min(y, g(u, v) - 0.218) : y, v]),
    )
    polygon(
      fixed,
      ([u, y, v]) => [((u - x) * (a - x) + (v - z) * (b - z)) / l, y],
      cap < 44 && base >= 40 ? slab : ivory,
      0,
    )
    if (cap > 47 && l > 2.1) {
      const edge = elevation([x, z], [a, b])
      edge.box(0, cap - 0.09, 0, l + 0.085, 0.115, 0.31, white)
    }
    if (l < 1.15 || cap - base < 2.835) continue
    const front = Z > -434 && Z < -407 && id !== 'B143503' && cap > 47 && base < 41
    const exposed = front || Z < -488 || X < -764 || X > -685
    if (!kiosk && !exposed) continue
    const target = kiosk
      ? [X + (X + (id === 'B143433' ? 714 : 746)), Z + (Z + (id === 'B143433' ? 455 : 456))]
      : Z < -488
        ? [X, -572]
        : front
          ? [X, -342]
          : [X < -764 ? -900 : -614, Z]
    const f = segment(r, ...target)
    tier(1)
    if (kiosk) {
      const h = Math.min(2.814, cap - 39.26)
      if (h > 1) pane(f, 0, 39.134, 0.065, l - 0.184, h, Math.ceil(l / 1.072), true)
      f.box(0, cap - 0.174, 0.099, l + 0.14, 0.19, 0.431, white)
    } else {
      const m = Math.max(1, Math.round(l / 3.053))
      for (let j = 0; j < m; j++) {
        const u = ((j + 0.5 - m / 2) * l) / m,
          y = f.grade(u)
        if (front && cap - y > 4.34) {
          pane(f, u, y + 0.165, 0.072, l / m - 0.309, 2.673, 2, true)
          pane(f, u, cap - 2.379, 0.089, l / m - 0.48, 1.647, 2)
        } else if (!front) {
          for (let h = cap - 2.612; h > y + 0.34; h -= 2.792) pane(f, u, h, 0.083, l / m - 0.47, 1.668, 2)
        }
      }
      if (front) f.box(0, cap - 2.83, 0.18, l + 0.023, 0.306, 0.502, white)
    }
    tier(0)
  }
  tier(1)
  if (id === 'B143507') {
    gallery([-710.27, -431.68], [-778.94, -438.09], 13, 'south')
    const f = elevation([-778.94, -438.09], [-710.27, -431.68])
    for (let i = 0; i < 9; i++) {
      const u = -30 + i * 7.4,
        v = i % 2 ? 10.94 : 4.63
      f.box(u, 48.045, v, 6.68, 0.085, 4.715, 0x9d9188, 251)
      for (let j = 0; j < 5; j++) f.box(u - 2.63 + 1.315 * j, 48.129, v, 0.04, 0.05, 4.716, slab)
    }
  }
  if (id === 'B143505') gallery([-762.23, -488.68], [-705.35, -473.93], 10, 'north')
  if (id === 'B143503') gallery([-756.63, -437.48], [-752.96, -475.99], 7, 'west')
  if (id === 'B145498') {
    gallery([-696.27, -475.99], [-700.39, -432.32], 8, 'east')
    const f = elevation([-696.27, -475.99], [-700.39, -432.32])
    for (let u of [-13, 0, 13]) {
      f.box(u, 47.517, -8.24, 5.163, 0.083, 3.127, 0x938b80, 251)
      for (let j = -2; j <= 2; j++) f.box(u + j, 47.596, -8.24, 0.041, 0.052, 3.127, slab)
    }
  }
  tier(0)
  return true
}

function colonnade() {
  const f = frame(-705.66, -456.97, 0.223)
  for (let j = -3; j <= 3; j++) {
    const v = j * 3.16
    for (let u of [-3.045, 0, 3.045]) {
      if (j === 0 && u === -3.045) continue
      f.box(u, 38.82, v, 0.314, 10.31, 0.303, white)
      f.box(u, 38.97, v, 0.528, 0.275, 0.526, slab)
    }
    for (let y of [45.75, 48.635]) f.box(0, y, v, 6.916, 0.338, 0.334, white)
    f.box(1.596, 42.577, v, 3.417, 0.172, 0.234, ivory)
  }
  for (let u of [-3.045, 0, 3.045]) {
    for (let y of [45.75, 48.635]) f.box(u, y, 0, 0.321, 0.338, 19.497, white)
    for (let j = -1; j <= 1; j++) f.box(u, 48.812, j * 7.457, 0.155, 0.77, 0.147, trim)
  }
  for (let j = -11; j < 12; j++) f.box(0.1, 48.994, j * 0.823, 6.635, 0.108, 0.135, trim)
  const x = -706.17,
    z = -462.014
  for (let i = 0; i < 4; i++) {
    const r = 10.141 - i * 0.436,
      h = 39.055 + 0.173 * i
    const p = (a, d, y) => [x + d * cos(a), y, z + d * sin(a)]
    for (let k = 0; k < 27; k++) {
      const a = pi + 0.077 + k * 0.0517
      quad(p(a, r, h), p(a + 0.0517, r, h), p(a + 0.0517, r - 0.452, h), p(a, r - 0.452, h), 0xe4dac4)
      quad(p(a, r, h - 0.237), p(a + 0.0517, r, h - 0.237), p(a + 0.0517, r, h), p(a, r, h), stone)
    }
  }
}
function stair() {
  const f = frame(-708.74, -423, 0.094)
  for (let j = 0; j < 27; j++) {
    const y = 39.065 + j * 0.1638,
      v = -7.46 + j * 0.456
    f.box(0, y - 0.443, v, 3.55, 0.458, 0.465, 0xd9cbb1)
    for (let s of both) {
      f.box(s * 1.849, y - 0.843, v, 0.273, 1.01, 0.469, slab)
      if (j % 3 === 0) post(...f.point(s * 1.776, y + 0.128, v), 0.032, 0.875, iron)
    }
  }
  for (let s of both)
    beam(f.point(s * 1.776, 40.066, -7.46), f.point(s * 1.776, 44.324, 4.41), 0.047, trim, 7)
}
export function pitotSquare(person) {
  const ground = [
    [-756.86, -437.26],
    [-752.82, -486.83],
    [-694.31, -473.62],
    [-698.27, -430.15],
    [-708.8, -431.37],
    [-710.64, -431.32],
  ]
  polygon([ground.map(([x, z]) => [x, 39.014, z])], ([x, , z]) => [x, z], 0xd6cab3, 251)
  const f = elevation([-710.27, -431.68], [-756.63, -437.48])
  for (let j = 1; j <= 5; j++) {
    const u = -17.6 + j * 5.741
    f.box(u, 39.013, 3.848, 4.743, 0.04, 0.253, 0xb5a691)
    for (let k = 0; k < 7; k++) {
      const v = 7.276 + k * 3.946
      f.box(u, 39.016, v, 0.355, 0.029, 0.355, 0x9f9788)
    }
  }
  stair()
  colonnade()
  tier(1)
  for (let [x, z] of [
    [-725, -445],
    [-734, -446],
    [-719, -444],
    [-751, -469],
  ]) {
    const b = frame(x, z, 0.09).box
    b(0, 39.011, 0, 2.03, 0.421, 0.567, slab)
    b(0, 39.398, 0, 2.21, 0.089, 0.64, ivory)
  }
  for (let [x, z] of [
    [-730, -469],
    [-727, -469],
    [-723, -469],
  ]) {
    post(x, 39.012, z, 0.094, 0.784, iron)
    post(x, 39.761, z, 0.624, 0.064, ivory, 14)
    for (let s of both)
      for (let t of both) {
        const b = frame(x + 0.683 * s, z + 0.623 * t, 0.1).box
        b(0, 39.027, 0, 0.284, 0.412, 0.284, iron)
        b(0, 39.44, 0, 0.415, 0.039, 0.416, 0xaf8453)
        b(0, 39.457, t * 0.183, 0.39, 0.365, 0.046, 0xb28557)
      }
  }
  tier(0)
  for (let [x, z] of [
    [-725, -447],
    [-724, -448],
    [-748, -442],
    [-735, -461],
    [-736, -461],
    [-722, -462],
    [-717, -438],
    [-716, -438],
    [-729, -472],
    [-751, -460],
    [-719, -456],
    [-720, -455],
  ])
    person(x, z, 39.03, true)
}

// CityGML wall index, facing point on the street, openings and upper floors.
// Window spacing and joinery between surveyed corners are reconstructed.
const houses = {
  B143496: ['ivoire', [15, -866, -424, 5, 1], [24, -854, -424, 2, 1], [17, -883, -433, 3, 2]],
  B143541: ['chaux', [1, -847, -420, 2, 1]],
  B143475: ['miel', [6, -837, -422, 3, 1]],
  B143585: ['craie', [0, -812, -420, 4, 1]],
  B143446: ['sable', [5, -793, -417, 2, 1], [16, -781, -428, 3, 1]],
  B143479: ['chaux', [6, -777, -450, 3, 2]],
  B143590: ['cendre', [6, -776, -516, 5, 1]],
  B143495: ['blond', [47, -790, -518, 4, 2], [19, -779, -495, 4, 2]],
  B143481: ['sable', [1, -834, -496, 4, 2], [5, -813, -499, 3, 2]],
  B143490: ['craie', [8, -862, -467, 4, 1], [15, -836, -446, 3, 1]],
  B143549: ['ivoire', [10, -863, -489, 4, 2], [13, -883, -486, 4, 2]],
  B143506: ['pierre', [75, -824, -482, 6, 3], [89, -844, -525, 4, 2]],
  B143508: ['craie', [22, -816, -527, 5, 3], [23, -842, -525, 8, 3], [27, -863, -555, 6, 3]],
  B143604: ['chaux', [23, -816, -518, 5, 2], [16, -825, -533, 4, 2]],
  B143497: ['blond', [24, -803, -516, 3, 3], [23, -793, -516, 3, 3], [22, -777, -522, 3, 3]],
  B143555: ['sable', [37, -754, -549, 8, 3], [35, -785, -561, 6, 3]],
  B143525: ['chaux', [7, -700, -489, 2, 1]],
  B143530: ['miel', [2, -645, -438, 3, 1]],
  B143603: ['pierre', [12, -624, -432, 6, 2], [10, -606, -441, 2, 2]],
  B143553: ['craie', [2, -638, -425, 6, 1], [1, -622, -408, 3, 1]],
}
export function pitotFronts(id, faces) {
  if (!houses[id]) return faces
  const [tone, ...fronts] = houses[id],
    seed = Number(id.slice(1))
  const done = new Set()
  for (const [i, x, z, n, levels] of fronts) {
    const [k, p] = faces[i]
    if (k !== 'W') throw Error('Missing Pitot street wall ' + id + '/' + i)
    const f = segment(p[0], x, z)
    const cap = Math.min(...p[0].filter(([, y]) => y > f.low + 3).map(([, y]) => y))
    if (!Number.isFinite(cap) || cap - f.grade(0) < 5.13) continue
    wall(f, p, tones[tone])
    const count = Math.min(levels, Math.max(1, Math.floor((cap - f.grade(0) - 0.41) / 2.81) - 1))
    house(f, n, count, tone, 'grille', count >= 2 && seed % 3 === 1 ? [1] : [], cap, seed + i)
    done.add(i)
  }
  const color = [0xb87b60, 0xc47f61, 0xd39c74, 0xc8896a][seed % 4]
  return faces.map(([k, r], i) => {
    if (done.has(i)) return ['modelled', r]
    if (k !== 'R') return [k, r]
    roof(r, id, color)
    return ['modelled', r]
  })
}
