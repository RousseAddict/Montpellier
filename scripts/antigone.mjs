import { frame, beam, post, lathe, g, tier, pi, quad, tri, record } from './mesh.mjs'
import { axis, promenade } from './antigone-levels.mjs'
import { pane } from './ponge.mjs'

const stone = 0xe4d7bf,
  iron = 0x3f494c,
  timber = 0x925d3b,
  light = 0xfff2d2
const spine = frame(681.6, 2.55, axis),
  sides = [-1, 1]
function local(u, v, a = 0) {
  const [x, z] = spine.p(u, v)
  return { ...frame(x, z, axis + a), y: g(x, z) }
}

// The two concentric squares of planes have gaps in the tree inventory.
// Keep surveyed trees wherever available, including the gaps at the gates.
export function squareTrees(trees) {
  const ring = []
  const near = trees.filter(([x, z]) => Math.abs(x - 682) < 46 && Math.abs(z - 3) < 46)
  for (let sign of sides)
    for (let i = -7; i <= 7; i++) {
      const u = i * 3.51 + 0.29
      for (let d of [23.74, 27.53]) {
        for (let [a, b] of [
          [u, sign * d],
          [sign * d, u],
        ]) {
          if (Math.abs(a) > 21 && Math.abs(b) < 4.84) continue
          const [x, z] = spine.p(a, b)
          if (near.some(([X, Z]) => Math.hypot(X - x, Z - z) < 2.65)) continue
          ring.push([x, z, 10.62])
          near.push([x, z])
        }
      }
    }
  // Groups visible in the orthophoto behind the offices, and the
  // small planted courts either side of the shopping gallery.
  for (const [x, z, h] of [
    [702, -157, 10.6],
    [699, -164, 12.4],
    [700, -173, 13.5],
    [694, -181, 14.6],
    [702, -188, 12.3],
    [696, -195, 11.5],
    [780, -182, 13.6],
    [773, -189, 14.4],
    [784, -191, 12.7],
    [791, -183, 11.5],
    [780, -200, 11.7],
    [765, -181, 9.8],
    [830, -169, 10.5],
    [824, -163, 8.4],
    [796, -131, 9.4],
    [804, -135, 10.5],
    [814, -128, 11.5],
    [875, -152, 12.5],
    [881, -162, 12],
    [636, -70, 10],
    [627, -78, 10.4],
    [634, -82, 9.5],
    [643, -79, 10.5],
    [620, -69, 7.6],
    [630, -49, 8],
    [620, -41, 8],
    [614, -52, 10],
    [617, -58, 9],
    [677, -80, 8],
    [764, -50, 7.3],
    [776, -54, 8.2],
    [786, -36, 7.2],
    [838, -49, 8.7],
    [852, -54, 9.2],
  ])
    if (!trees.some(([X, Z]) => Math.hypot(X - x, Z - z) < 3.85)) ring.push([x, z, h])
  return ring
}
export function treeSize(x, z, h, width) {
  const [u, v] = promenade(x, z),
    m = Math.max(Math.abs(u), Math.abs(v))
  const mill = u > 76 && u < 238 && Math.abs(v) < 32
  const ring = m > 20 && m < 30
  const height = Math.min(
    h,
    (ring ? 10.8 : mill ? 10.33 : 7.11) + (ring ? 0.69 : 1.51) * Math.sin(x * 48.2 + z * 0.118),
  )
  return [height, Math.min(width, height * (ring ? 0.653 : mill ? 0.815 : 0.72))]
}

function lightPost(f) {
  const [x, z] = f.p(0),
    y = f.y
  lathe(
    x,
    y - 0.1,
    z,
    [
      [0.228, 0],
      [0.211, 0.543],
      [0.122, 0.71],
      [0.086, 4.19],
      [0.29, 4.37],
      [0.314, 4.58, light, 24],
      [0.37, 4.64],
      [0.039, 4.78],
    ],
    iron,
    9,
  )
}
function bench(f) {
  const y = f.y,
    b = f.box
  for (const s of sides) {
    b(0.854 * s, y - 0.066, 0, 0.096, 0.504, 0.56, iron)
    b(0.854 * s, y + 0.305, 0.228, 0.071, 0.55, 0.081, iron)
    b(0.854 * s, y + 0.581, 0.011, 0.074, 0.071, 0.44, iron)
  }
  for (let k = -2; k <= 2; k++) b(0, y + 0.414, k * 0.107, 2.04, 0.075, 0.092, timber)
  for (let k = 0; k < 3; k++) b(0, y + 0.552 + k * 0.113, 0.192, 2.04, 0.094, 0.053, timber)
}
function parasol(f, c) {
  const b = f.box,
    p = f.point,
    y = f.y
  post(...p(0, y - 0.02), 0.047, 2.65, 0x948a76)
  const rim = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([u, v]) => p(u * 1.655, y + 2.274, v * 1.655))
  for (let i = 0; i < 4; i++) {
    const a = rim[i],
      d = rim[(i + 1) % 4]
    tri(a, d, p(0, y + 2.728), c)
    const lower = ([x, Y, z]) => [x, Y - 0.134, z]
    quad(a, d, lower(d), lower(a), c)
    beam(a, p(0, y + 2.706), 0.027, 0xe2d7c1)
  }
  tier(2)
  for (const s of sides) {
    b(s * 0.834, y - 0.045, 0, 0.09, 0.78, 0.092, iron)
    b(s * 0.834, y + 0.723, 0, 0.722, 0.071, 0.72, 0xcab197)
    for (const k of sides) {
      b(s * 0.834, y + 0.388, k * 0.682, 0.47, 0.086, 0.437, 0x614f3e)
      b(s * 0.834, y + 0.412, k * 0.867, 0.457, 0.428, 0.049, 0x806550)
      for (const a of sides) b(s * 0.834 + a * 0.182, y - 0.078, k * 0.682, 0.045, 0.481, 0.385, iron)
    }
  }
  tier(1)
}
function stand(f) {
  const y = f.y,
    b = f.box
  b(0, y - 0.211, 0, 4.63, 2.936, 2.21, 0x63584b)
  b(0, y + 2.684, 0, 5.27, 0.267, 2.89, 0x414f50)
  b(0, y + 2.95, 0, 5.38, 0.094, 3.01, 0xadab9d)
  for (const s of sides) {
    pane(f, 0, y + 1.073, s * 1.12, 4.24, 1.436, 0x3d5155)
    b(0, y + 1, s * 1.26, 4.51, 0.112, 0.41, 0xc5b49c)
    for (let u of [-2.1, 0, 2.1]) b(u, y, s * 1.141, 0.084, 2.72, 0.08, iron)
  }
}
function plaza() {
  // Square grating and the bronze nozzles under the existing 5 × 5 jets.
  for (const s of sides)
    for (let i = 0; i < 2; i++) {
      const f = local(0, 0, (i * pi) / 2)
      f.box(0, f.y + 0.012, s * 6.251, 12.64, 0.021, 0.181, 0x3b3d3b)
      for (let j = -51; j <= 51; j++) f.box(j * 0.12, f.y + 0.033, s * 6.251, 0.034, 0.018, 0.153, 0x898681)
    }
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++) {
      const a = spine.p(i * 2.46, j * 2.46)
      post(a[0], g(...a), a[1], 0.171, 0.059, 0x88745c, 10)
    }
  for (const sign of sides) {
    for (let j of [-16, -8, 8, 16]) {
      bench(local(j, 19.85 * sign, sign > 0 ? 0 : pi))
      bench(local(19.85 * sign, j, sign < 0 ? pi / 2 : -pi / 2))
    }
    for (let t of [-1, 1]) {
      lightPost(local(18.76 * t, 18.76 * sign))
      lightPost(local(33.72 * t, 4.32 * sign))
    }
    for (let i = 0; i < 3; i++) {
      parasol(local(-44.7 + i * 3.61, sign * 10.6), sign > 0 ? 0xeae1cb : 0x55837c)
      parasol(local(33.93 + i * 3.72, sign * 9.4), i === 1 ? 0xbca586 : 0xf2e6d3)
    }
    for (const a of [-12, -8, -4, 4, 8, 12]) {
      const f = local(a, sign * 33.71)
      if (Math.abs(a) !== 8) parasol(f, sign > 0 ? 0xe4dac9 : 0x9b7962)
    }
    for (let j of [-1, 1]) {
      const f = local(31.11 * j, sign * 14.06)
      post(...f.point(0, f.y - 0.06), 0.31, 0.982, iron, 12)
      post(...f.point(0, f.y + 0.861), 0.341, 0.063, 0xada693, 12)
    }
  }
}

export function antigoneStreets(person) {
  record()
  tier(1)
  plaza()
  for (let s of sides) {
    for (let j = 0; j <= 8; j++) {
      const u = 93.7 + j * 16.26
      if (j !== 2 && j !== 5) bench(local(u, 4.89 * s, s > 0 ? 0 : pi))
      lightPost(local(u + 5.9, 5.13 * s))
    }
    for (let j of [0, 1, 2, 3, 4, 5]) {
      const f = local(-72.62, s * (5.47 + j * 1.55))
      post(...f.point(0, f.y - 0.055), 0.081, 0.958, iron)
      post(...f.point(0, f.y + 0.844), 0.096, 0.091, light)
    }
    for (let v of [7.72, 22.21]) {
      lightPost(local(-103.9, v * s))
      bench(local(-101.62, v * s, s > 0 ? 0 : pi))
    }
  }
  stand(local(-98.2, 14.74))
  stand(local(108.21, -10.12))
  for (let i of [-1, 0, 1]) parasol(local(109.5 + i * 3.65, 9.79), 0xd6b499)
  tier(0)
  for (let i = 0; i < 42; i++) {
    const [x, z] = spine.p(-77 + 4.37 * i, (i % 2 ? 1 : -1) * (2.14 + 1.53 * Math.sin(i * 18.32)))
    if (Math.abs(i * 4.37 - 77) > 14 && Math.abs(i * 4.37 - 77) < 100) person(x, z, g(x, z) + 0.015)
  }
  for (let i = 0; i < 24; i++) {
    const [x, z] = spine.p(-111 + (i % 6) * 1.627 + Math.cos(i * 3.19), -21 + (42 * ((i * 7) % 23)) / 23)
    person(x, z, g(x, z) + 0.015)
  }
}
