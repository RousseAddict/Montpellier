import { frame, quad, lathe, beam, post, pi, cos, sin, tier, g } from './mesh.mjs'
import {
  course,
  windowBay,
  panelDoor,
  ivory,
  buff,
  both,
  iron,
  elevation,
  wallLight,
} from './dressed-stone.mjs'
import { high } from './medecine-levels.mjs'
import { bench } from './squares.mjs'

const street = frame(-405.86, -489.1, 0.237),
  front = frame(-462.44, -508.21, 0.0352)
const leaf = 0x536839

function avenue(f, count) {
  const b = f.box
  course(f, 53.33, f.w, 0, 0, true)
  for (let y of [37.36, 42.24, 48.65]) b(0, y, 0.102, f.w, 0.19, 0.32, ivory)
  const pitch = f.w / count
  for (let j = 0; j < count; j++) {
    const u = pitch * (j - (count - 1) / 2),
      floor = f.grade(u, 0.26)
    for (let [y, h, w] of [
      [38.19, 3.213, 1.43],
      [43.386, 3.775, 1.51],
      [49.112, 1.916, 1.126],
    ]) {
      let lower = Math.max(floor + 0.204, y)
      windowBay(
        f,
        u,
        lower,
        0.102,
        w,
        h + y - lower,
        y < 39 ? 'bars' : y > 48 ? 'plain' : 'cap',
        0x56605e,
        0xc7c0aa,
      )
    }
    if (floor < 36.1)
      windowBay(f, u, Math.max(33.21, floor + 0.24), 0.111, 1.487, 37 - Math.max(33.21, floor + 0.24), 'arch')
    for (let i = -2; i <= 2; i++) {
      let a = u + (i * pitch) / 5
      b(a, 51.524, 0.133, 0.218, 1.501, 0.313, buff)
      b(a, 52.31, 0.246, 0.285, 0.758, 0.296, ivory)
      b(a, 52.857, 0.311, 0.42, 0.33, 0.363, ivory)
    }
    if (j === 0 || j === count - 1 || j % 7 === 4) {
      const a = u + (j === 0 ? -0.456 : 0.456) * pitch
      beam(f.point(a, floor, 0.232), f.point(a, 53.12, 0.232), 0.083, 0xa19279, 7)
    }
  }
}
function cloister(f, n, cap) {
  const b = f.box
  course(f, cap - 0.68)
  const pitch = f.w / n
  for (let i = 0; i < n; i++) {
    const x = pitch * (i - (n - 1) * 0.5)
    windowBay(f, x, 31.876, 0.156, Math.min(2.24, pitch * 0.565), 4.109, 'arch', 0x474d48, 0xbeb7a2)
    for (let j = 0; j < 3; j++) {
      const y = 38.326 + j * 5.063
      if (y + 2.2 >= cap) continue
      windowBay(f, x, y, 0.117, 1.57, Math.min(3.043, cap - 0.824 - y), j === 0 ? 'cap' : 'plain', 0x596461)
    }
  }
  for (let u of both) b(u * (f.w / 2 - 0.294), 31.43, 0.074, 0.522, cap - 32.36, 0.227, buff, 250)
  for (let y of [37.256, 42.369, 47.632]) if (y < cap - 0.78) b(0, y, 0.145, f.w, 0.194, 0.344, ivory)
}
export function medicine(faces) {
  tier(1)
  // The long street wing has a chamfered corner and two different alignments.
  avenue(elevation([-492.06, -573.17], [-515.04, -513.89]), 14)
  avenue(elevation([-480.2, -603.92], [-492.06, -573.17]), 7)
  avenue(elevation([-511.07, -510.83], [-497.38, -510.23]), 3)
  avenue(elevation([-469.44, -599.77], [-480.2, -603.92]), 2)
  for (let i = -7; i <= 7; i++)
    if (i) {
      const u = 4.59 * i
      windowBay(front, u, 33.188, 0.163, 1.982, 3.552, 'arch', 0x525851, 0xaba899)
      for (let k = -4; k <= 4; k++) front.box(u + k * 0.187, 33.188, 0.286, 0.04, 2.706, 0.044, iron)
    }
  for (let [a, b, n, h] of [
    [[-470.42, -521.25], [-469.62, -555.86], 7, 53.76],
    [[-466.41, -550.6], [-442.95, -549.07], 5, 42.46],
    [[-459.15, -526.72], [-464, -526.88], 1, 37.45],
    [[-451.21, -526.27], [-459.15, -526.72], 2, 37.45],
    [[-446.48, -525.9], [-451.21, -526.27], 1, 37.43],
    [[-483.46, -541.87], [-483.99, -521.73], 4, 53.67],
    [[-443.16, -567.28], [-466.15, -568.74], 5, 45.15],
    [[-497.69, -525.38], [-490.32, -542.8], 4, 42.83],
  ])
    cloister(elevation(a, b), n, h)
  const rearHall = elevation([-444.58, -520.42], [-454.31, -520.77])
  for (let i of both)
    for (let y of [38.728, 44.196]) windowBay(rearHall, i * 2.195, y, 0.117, 1.771, 3.107, 'cap')
  course(rearHall, 49.478)
  const returnWall = elevation([-454.31, -520.68], [-470.42, -521.25])
  for (let i = -1; i <= 1; i++) {
    for (let y of [38.235, 43.41, 48.781])
      windowBay(returnWall, 4.731 * i, y, 0.183, 1.571, y > 47 ? 2.013 : 3.224, 'cap')
  }
  course(returnWall, 52.568)
  const inner = elevation([-471.33, -594.87], [-481.3, -569.02])
  for (let i = -2; i <= 2; i++) {
    for (let y of [38.212, 43.41, 48.781])
      windowBay(inner, i * 4.737, y, 0.18, 1.46, y > 47 ? 2.137 : 3.335, 'cap')
  }
  tier(0)
  return faces.map(([k, rings]) => {
    if (k !== 'W') return [k, rings]

    for (const path of rings)
      for (const p of path) if (p[1] < 34.9) p[1] = Math.min(p[1], g(p[0], p[2]) - 0.584)
    return ['S', rings]
  })
}
function cypress(x, z, h) {
  const y = g(x, z)
  post(x, y - 0.29, z, 0.166, 1.554, 0x685344, 8)
  for (let i = 0; i < 19; i++) {
    const a = i * 2.79,
      k = h * (1 - i * 0.029),
      r = (1.249 - 0.036 * i) * 0.744
    lathe(
      x + 0.34 * cos(a),
      y + 0.68 + 0.014 * i,
      z + 0.33 * sin(a),
      Array.from({ length: 12 }, (_, j) => {
        const t = j / 11,
          shape = 0.926 * Math.sin(pi * t) ** 0.532 * (1.1 - 0.31 * t)
        return [0.048 + r * shape * (1 + 0.143 * sin(i * 9 + j * 7)), k * t, i % 2 ? 0x50683a : 0x5c7138, 254]
      }),
      leaf,
      7,
      i * 0.521,
    )
  }
}
export function schoolGround(person) {
  const f = street,
    p = f.point
  // The street and garden share one edge. Each slab follows the crossfall.
  for (let i = -93; i < -25; i++) {
    const a = i,
      b = i + 1
    const h = (x, v) => high(x) + (v - 2.55) * 0.004
    function ribbon(v, w, c, m = 250, d = 0) {
      const q = (x, t) => p(x, h(x, t) + d, t)
      quad(q(a, v), q(b, v), q(b, w), q(a, w), c, m)
    }
    if (i < -30) {
      const open = i >= -61 && i < -54
      const parapet = open ? 0 : 0.827
      for (let v of [2.31, 2.795]) {
        quad(
          p(a, 31.4, v),
          p(b, 31.4, v),
          p(b, high(b) + parapet, v),
          p(a, high(a) + parapet, v),
          0xb9a68c,
          250,
        )
      }
      ribbon(2.23, 2.865, ivory, 250, parapet + 0.022)
      if (!open) {
        for (let v of [2.23, 2.865])
          quad(
            p(a, high(a) + 0.698, v),
            p(b, high(b) + 0.698, v),
            p(b, high(b) + 0.85, v),
            p(a, high(a) + 0.85, v),
            ivory,
          )
        if (i === -62 || i === -54)
          f.box(i === -62 ? -61 : -54, high(i) - 0.71, 2.554, 0.27, 1.58, 0.657, buff, 250)
      }
      ribbon(2.797, 3.382, 0xbcae9d)
    }
    ribbon(3.343, 6.599, i % 3 ? 0xcabda7 : 0xcabca5)
    ribbon(6.602, 6.89, ivory)
    ribbon(6.89, 9.576, 0x89817a, 0, -0.032)
    ribbon(9.576, 9.823, ivory)
    const x = a + 0.5
    if (i % 6 === 0 && Math.abs(x + 57.5) > 5) {
      post(...p(x, high(x) - 0.035, 6.37), 0.056, 0.834, iron, 7)
      post(...p(x, high(x) + 0.763, 6.37), 0.076, 0.099, buff, 7)
    }
  }
  tier(1)
  for (let u of [-19, -13.6, -8.75, 8.32, 12.64, 16.43]) {
    const v = 4.361 + 0.176 * u,
      [x, z] = front.p(u, v)
    let y = g(x, z)
    front.box(u, y - 0.153, v, 3.583, 0.391, 1.646, buff, 250)
    for (let j = -3; j <= 3; j++) {
      const [a, b] = front.p(u + j * 0.455, v + 0.133 * sin(j + u))
      lathe(
        a,
        y + 0.197,
        b,
        [
          [0.35, 0],
          [0.616, 0.349, leaf, 254],
          [0.539, 0.831, 0x697e43, 254],
          [0.279, 1.061 + 0.21 * sin(j * 14), leaf, 254],
          [0, 1.259, 0x647438, 254],
        ],
        j % 2 ? leaf : 0x63753e,
        9,
      )
    }
  }
  for (let i = -85; i < -30; i += 8) {
    const p = f.point
    if (Math.abs(i + 57) < 5) continue
    const y = high(i)
    f.box(i, y + 0.087, 2.528, 0.563, 0.879, 0.664, buff, 250)
    f.box(i, y + 0.891, 2.539, 0.669, 0.166, 0.71, ivory)
  }
  // The x-axis follows the paving of the cloister.
  const yard = frame(-454.418, -537.562, 0.063)
  for (let i of [-2, -1, 1, 2]) {
    let x = i * 4.237
    cypress(...yard.p(x, -8.866), 7.73 + (i % 2) * 0.673)
    yard.box(x, 31.352, -8.866, 2.56, 0.451, 2.61, 0xafa281, 250)
  }
  for (let s of both) {
    for (let x of [-8.7, 0, 8.7]) {
      const a = x + s * 0.131
      for (let j = 0; j < 8; j++) {
        const [u, v] = yard.p(a + j * 0.41 - 1.418, 9.936)
        lathe(
          u,
          31.633,
          v,
          [
            [0.22, 0],
            [0.35, 0.421, 0x5b6f3e, 254],
            [0.238, 0.697, 0x607d3e, 254],
            [0, 0.82, leaf, 254],
          ],
          leaf,
          7,
        )
      }
    }
  }
  for (let i of both) {
    for (let j = 0; j < 3; j++) {
      const x = i * 8.862,
        z = -3.1 + j * 4.1
      bench(...yard.p(x, z), pi / 2 + 0.063, 2.681)
    }
  }
  for (let [u, v] of [
    [-49, 4.1],
    [-67, 3.94],
    [-75, 5.3],
    [-41, 4.48],
    [-35, 4.5],
    [-28, 5.38],
    [-56, 5.59],
  ])
    person(...f.p(u, v), high(u) + 0.028, true)

  for (let [x, z] of [
    [-499.7, -566.8],
    [-503.92, -554.66],
    [-514.492, -522.076],
    [-467, -540],
    [-460, -532],
    [-456, -533],
    [-452, -532],
    [-450, -544],
    [-399, -494],
    [-392, -502],
    [-418, -495],
    [-408, -496],
    [-384, -503],
  ])
    person(x, z, undefined, true)
  tier(0)
}

const neighbours = {
  B138295: [
    [[-497.58, -498.44], [-517.69, -504.84], 5, 55.11, 3, true],
    [[-519.16, -504.01], [-522.87, -494.46], 3, 55.11, 3],
    [[-501.27, -487.28], [-497.58, -498.44], 3, 55.11, 3],
  ],
  B138296: [
    [[-450.7, -481.5], [-485.51, -489.71], 10, 48.78, 2, true],
    [[-485.51, -489.71], [-488.73, -476.06], 4, 48.85, 2],
    [[-454.22, -467.92], [-450.7, -481.5], 4, 48.81, 2],
  ],
  B138306: [
    [[-383.89, -566.64], [-390.02, -538.63], 8, 43.23, 3],
    [[-391.63, -534.58], [-386.71, -522.16], 4, 42.88, 3],
    [[-383.77, -515.79], [-369.79, -519.51], 4, 42, 2],
  ],
}
export function schoolNeighbours(id, faces) {
  const sections = neighbours[id]
  if (!sections) return faces
  const walls = new Set()
  tier(1)
  for (const [a, b, count, cap, floors, door] of sections) {
    const f = elevation(a, b)
    const length = f.w
    const selected = faces.find(
      ([k, [r]]) =>
        k === 'W' && [a, b].every(([x, z]) => r.some((p) => Math.hypot(x - p[0], z - p[2]) < 0.03)),
    )
    if (!selected) throw Error('Missing street segment ' + id)
    walls.add(selected)
    const base = f.grade(0),
      dy = (cap - base - 0.67) / floors
    course(f, cap - 0.62, length, 0, 0, true)
    for (let i = 0; i < floors; i++) {
      const y = base + dy * i
      if (i) f.box(0, y - 0.094, 0.137, length, 0.162, 0.282, ivory)
      for (let j = 0; j < count; j++) {
        const x = ((j + 0.5 - count * 0.5) * (length - 1)) / count
        if (door && i === 0 && j === Math.floor(count / 2)) {
          const ground = f.grade(x)
          panelDoor(f, x, ground - 0.08, 0.19, 2.136, 3.259, 0x494737)
          course(f, ground + 3.319, 2.671, x, 0.117)
          for (let s of both) wallLight(f, x + s * 1.466, ground + 2.448, 0.16)
          continue
        }
        const y0 = i === 0 ? Math.max(f.grade(x) + 0.677, y + 0.894) : y + 0.697
        const h = y + dy - 0.856 - y0
        windowBay(f, x, y0, 0.11, 1.571, h, i === 0 ? 'bars' : i === 1 ? 'cap' : 'plain', 0x424950, 0xb9b9af)
        if (i && length / count > 3.45)
          for (let s of both) {
            const u = x + s * 1.186
            f.box(u, y0, 0.072, 0.544, h, 0.093, 0x848376, 248)
            for (let z of [0.065, h - 0.147]) f.box(u, y0 + z, 0.142, 0.568, 0.068, 0.077, 0x605f55)
          }
      }
    }
    for (let s of both) {
      const u = s * (length / 2 - 0.327)
      f.box(u, base - 0.695, 0.063, 0.426, cap - base, 0.161, buff, 250)
      beam(f.point(u, f.grade(u), 0.242), f.point(u, cap - 0.55, 0.242), 0.059, 0x8c8475, 7)
    }
  }
  tier(0)
  return faces.map((face) => (walls.has(face) ? ['S', face[1]] : face))
}
export function cathedralReturn() {
  const f = elevation([-438.63, -549.2], [-432.67, -527.96])
  for (let j = -2; j <= 2; j++) {
    let u = j * 4.23
    windowBay(f, u, 31.921, 0.181, 2.51, 4.747, 'arch', 0x404447, 0x968c7c)
    for (let s of both) {
      f.box(u + s * 1.926, 31.457, 0.194, 0.591, 6.183, 0.573, buff, 250)
      f.box(u + s * 1.926, 36.765, 0.317, 0.757, 0.219, 0.728, ivory)
    }
  }
  course(f, 37.199)
  // Stone surrounds for the narrow lancets in the polygonal apse.
  for (let [a, b] of [
    [
      [-414.78, -589.73],
      [-413.34, -584.5],
    ],
    [
      [-416.62, -596.45],
      [-415.22, -591.34],
    ],
    [
      [-412.89, -582.89],
      [-411.59, -578.13],
    ],
    [
      [-424.1, -599.36],
      [-420.73, -600.29],
    ],
  ]) {
    const wall = elevation(b, a)
    windowBay(wall, 0, 34.813, 0.132, 2.106, 8.61, 'arch', 0x323f4b, 0x8d8477)
    for (let u of [-0.53, 0.53]) wall.box(u, 34.801, 0.271, 0.099, 7.667, 0.181, buff)
  }
}
