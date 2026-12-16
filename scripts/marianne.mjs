import fs from 'node:fs'
import {
  pi,
  tau,
  sin,
  cos,
  hyp,
  rand,
  box,
  post,
  tri,
  quad,
  lathe,
  beam,
  g,
  frame,
  tier,
  record,
  polygon,
} from './mesh.mjs'
import { local } from './coords.mjs'
const limestone = 0xdecbb1,
  light = 0xf2e5ce,
  stone = 0xb3a18d,
  mullion = 0xc6c6ba,
  steel = 0x333d47,
  glass = 0x58829f
const bank = frame(1480.7, 70.28, pi / 2 + 0.084)
function curtain(f, u, v, y, w, h, cols, rows) {
  const p = f.point,
    b = f.box
  const l = u - w / 2,
    r = u + w / 2
  quad(p(l, y, v), p(r, y, v), p(r, y + h, v), p(l, y + h, v), glass, 30, 0, 0, cols, rows)
  for (let i = 0; i <= cols; i++) b(l + (i * w) / cols, y, v, 0.083, h, 0.129, mullion)
  for (let i = 0; i <= rows; i++) b(u, y + (i * h) / rows, v, w, i % 3 ? 0.063 : 0.093, 0.145, mullion)
}
// The survey closes the entire central span. Replace its envelope using the
// measured corner piers, rear roof box and parapet, leaving a recessed portal.
function region() {
  const b = bank.box,
    p = bank.point
  quad(p(-51, 9.36, -4), p(51, 9.36, -4), p(51, 9.36, 9), p(-51, 9.36, 9), 0x4e8683, 31)
  record('B102810')
  b(0, 8.85, -13, 43.5, 5.75, 26.86, limestone)
  // The square opening above the atrium sits 3.6 m below the parapet.
  b(0, 37.65, -12.5, 32, 14.24, 24.86, limestone)
  b(0, 51.89, -17.04, 32, 3.71, 15.78, limestone)
  b(0, 51.89, -0.72, 32, 3.71, 1.3, limestone)
  for (let s of [-1, 1]) b(4.68 * s, 51.89, -5.26, 1.66, 3.71, 7.78, limestone)
  b(0, 51.89, -5.26, 7.7, 0.08, 7.78, 0x80776e)
  b(-2.36, 51.97, -6.87, 1.42, 0.45, 2.46, 0xaea99e)
  for (const x of [-3.87, 3.87]) b(x, 55.59, -5.26, 0.11, 0.19, 7.82, light)
  for (const v of [-9.14, -1.38]) b(0, 55.59, v, 7.79, 0.19, 0.11, light)
  b(0, 55.58, -19, 22.5, 3.33, 14.68, stone)
  for (let s of [-1, 1]) {
    b(s * 13.1, 14.5, -12.6, 15.3, 41.12, 24.83, limestone)
    b(s * 18.65, 9.15, -0.68, 6.18, 5.51, 6.25, limestone)
    b(s * 18.65, 14.54, -1.03, 5.62, 41.2, 5.53, stone)
    b(s * 21.12, 14.57, -10.79, 1.46, 40.95, 17.52, limestone)
    const side = frame(...bank.p(21.86 * s, -12.5), 0.084 + (s > 0 ? 0 : pi))
    curtain(side, 0, 0, 14.8, 22.9, 32.75, 14, 21)
    for (let j = -3; j <= 3; j++) side.box(j * 3.25, 47.75, 0, 1.89, 5.86, 0.43, glass, 30)
    for (let j of [47.4, 53.68, 54.95]) side.box(0, j, 0, 25.5, 0.48, 0.7, light)
    for (let a = 0; a < 4; a++) b(s * 5.5, 14.5, -4 - a * 5, 0.3, 23.05, 0.33, stone)
    b(s * 5.47, 14.6, -12.5, 0.28, 23.08, 24.9, stone)
    for (let i = 0; i < 14; i++) b(s * 5.31, 14.6 + i * 1.68, -12.4, 0.03, 0.025, 24.73, 0x63584b)
  }
  for (let i = 0; i < 16; i++) b(0, 37.6, -i * 1.6, 10.9, 0.09, 0.11, 0x938675)
  // Glass set deep behind the arch, with narrow metal crossbars and a lobby.
  curtain(bank, 0, -12.3, 14.59, 10.66, 23.03, 4, 15)
  for (let j = 1; j <= 7; j++) b(0, 14.56 + 2.99 * j, -12.1, 10.64, 0.132, 0.36, steel)
  for (let i of [-3, 0, 3]) b(i, 14.58, -12.09, 2.72, 3.03, 0.17, 0x2a3c48, 30)
  for (let face of [0, 1]) {
    const f = face ? frame(...bank.p(0, -25.19), -0.5 * pi + 0.084) : bank
    const b = f.box
    for (let s of [-1, 1]) {
      curtain(f, s * 11.12, 0.058, 14.63, 9.83, 32.55, 7, 21)
      b(s * 6.22, 14.54, 0.4, 1.62, 24.4, 1.22, light)
      // Incised stone joints, recessed panels and layered portal capitals.
      for (let j = 0; j < 14; j++) {
        b(s * 6.41, 15.26 + j * 1.592, 1.014, 1.08, 0.025, 0.038, stone)
        if (j % 2 === 0) b(11.23 * s, 15.18 + j * 1.524, 0.182, 8.06, 0.052, 0.134, mullion)
      }
      for (let j = 0; j < 4; j++) {
        b(s * 6.24, 37.24 + j * 0.175, 0.762, 1.91 + j * 0.09, 0.114, 0.65 + j * 0.116, limestone)
        b(s * 18.61, 47.91 + j * 0.226, 2.412, 6.24 + j * 0.042, 0.099, 0.41 + j * 0.111, limestone)
      }
      for (let x of [6.38, 9.52, 12.64, 15.74]) {
        b(x * s, 52.69, 0.211, 1.986, 0.174, 0.31, light)
        b(x * s, 49.85, 0.211, 1.986, 0.113, 0.27, mullion)
        b(x * s, 48.02, 0.184, 0.074, 4.71, 0.21, mullion)
      }
      for (let j = 0; j < 11; j++) b(s * (5.04 + 1.026 * j), 53.881, 0.345, 0.278, 0.444, 0.382, limestone)
      b(s * 11.13, 47.13, 0.381, 9.88, 0.138, 0.708, stone)
      b(s * 6.1, 14.54, 1.09, 0.58, 0.78, 0.16, stone)
      b(s * 6.22, 37.93, 0.58, 2.07, 0.51, 1.44, stone)
      for (let i = 0; i < 3; i++)
        b(s * (5.43 + 0.18 * i), 14.65, 1.04 - i * 0.06, 0.09, 23.25, 0.2, limestone)
      b(s * 7.06, 14.61, 0.194, 0.23, 26.16, 0.59, limestone)
      b(s * 4.67, 41.18, 0.16, 0.65, 9.74, 0.74, light)
      for (let i = 0; i < 4; i++) b(s * (6.41 + i * 3.12), 47.97, 0.047, 2.07, 5.18, 0.21, glass, 30)
      for (let i = 0; i < 3; i++) b(s * (7.93 + i * 3.15), 47.85, 0.156, 0.97, 5.78, 0.52, light)
      b(s * 11.13, 47.18, 0.22, 10.19, 0.6, 0.75, light)
      b(s * 18.59, 14.5, -0.43, 6.04, 41.14, 3.55, stone)
      // Each corner is a three-sided bay set forward of the glass wall.
      for (let j = -1; j <= 1; j++) {
        let a = j * 0.534
        const panel = frame(
          ...f.p(s * 18.59 + 1.82 * j, 2.31 - Math.abs(j) * 0.51),
          pi / 2 + 0.084 - a + face * pi,
        )
        curtain(panel, 0, 0.09, 14.72, 1.97, 30.45, 1, 19)
        curtain(panel, 0, 0.04, 45.92, 1.92, 1.92, 1, 1)
      }
      for (let [y, h, d] of [
        [14.3, 0.41, 4.97],
        [45.19, 0.67, 5.09],
        [47.86, 0.38, 5.06],
        [48.24, 0.48, 5.41],
        [53.97, 0.38, 5.16],
        [54.52, 1.1, 5.46],
      ])
        b(18.59 * s, y, 0, 6.34, h, d, light)
      for (let i = -1; i <= 1; i++) b(s * 18.59 + i * 2, 48.74, 2.09, 1.02, 5.37, 0.21, glass, 30)
      for (let i = -1.5; i <= 1.5; i++) b(s * 18.59 + i * 1.82, 48.41, 2.23, 0.8, 5.82, 0.65, light)
    }
    for (let j = -3; j <= 3; j++) {
      b(j * 1.46, 14.51, 0.173, 0.061, 1.077, 0.116, steel)
      if (j < 3) b(j * 1.46 + 0.731, 15.53, 0.172, 1.48, 0.065, 0.091, steel)
    }
    for (let j = 0; j < 4; j++) b(0, 37.56 + j * 0.19, 1.06 - j * 0.07, 10.98 + j * 0.4, 0.21, 0.46, light)
    b(0, 38.39, 0.16, 14.32, 0.46, 1.36, limestone)
    curtain(f, 0, 0.32, 38.8, 13.84, 1.79, 7, 1)
    for (let u of [-6, -3, 3, 6]) b(u, 38.8, 0.45, 1.81, 1.91, 1.03, limestone)
    b(0, 40.63, 0.43, 14.51, 0.68, 1.22, light)
    b(0, 41.28, 0.36, 14.92, 0.21, 1.61, stone)
    curtain(f, 0, 0.26, 41.57, 7.58, 7.68, 3, 3)
    for (let i = 0; i < 4; i++) {
      b(0, 49.13 + i * 0.19, 0.5, 7.83 + i * 0.52, 0.24, 0.15 + i * 0.147, light)
      for (let s of [-1, 1])
        b(s * (3.87 + i * 0.21), 41.53, 0.53, 0.2, 7.79 + 0.19 * i, 0.19 + i * 0.13, limestone)
    }
    curtain(f, 0, 0.13, 50.34, 8.9, 2.83, 6, 2)
    for (let s of [-1, 1]) b(1.48 * s, 50.32, 0.21, 0.73, 2.99, 0.47, light)
    b(0, 53.23, 0.11, 32.2, 0.64, 0.55, limestone)
    b(0, 54.35, 0.15, 32.2, 0.77, 0.87, light)
    b(0, 55.07, 0.1, 32.25, 0.47, 0.92, stone)
  }
  b(0, 14.44, -25.6, 44, 0.27, 3.38, limestone)
  b(0, 58.91, -18.7, 3.88, 0.25, 7.27, 0xc5bfb3)
  b(0, 59.16, -19.52, 1.22, 1.34, 2.85, 0x958d7e)
  for (let i = -2; i <= 2; i++) {
    const u = 3.96 * i,
      base = 58.87
    post(...p(u, base, -24.1), 0.045, 4.4, steel)
    const colors = [[0xc02935], [0x2849a4], [0x234797, 0xffffff, 0xd93832], [0xc62736], [0x283f92]][i + 2]
    if (i !== 0) {
      for (let k = 0; k < 12; k++) {
        const a = (k * tau) / 12
        const u1 = 1.18 + 0.49 * cos(a),
          dy = 3.42 + 0.49 * sin(a)
        const star = (k, r) =>
          p(
            u + u1 + r * sin((k * pi) / 5),
            base + dy + r * cos((k * pi) / 5),
            -24.1 + 0.29 * sin(3.5 * (u1 + r * sin((k * pi) / 5))) + 0.048,
          )
        for (let j = 0; j < 10; j++)
          tri(star(0, 0), star(j, j % 2 ? 0.034 : 0.094), star(j + 1, j % 2 ? 0.094 : 0.034), 0xffdb5e)
      }
    }
    for (let k = 0; k < 12; k++) {
      const q = (i, h) =>
        p(u + 0.197 * i, base + h - 0.022 * i + 0.09 * sin(i * 0.52), -24.1 + 0.29 * sin(0.69 * i))
      quad(
        q(k, 2.78),
        q(k + 1, 2.78),
        q(k + 1, 4.36),
        q(k, 4.36),
        colors[Math.floor((k * colors.length) / 12)],
      )
    }
  }
  record()
  // Riverfront plinth, stairways and the circular forecourt on the east side.
  // Retaining wall and crossed iron balustrade on the Antigone shore.
  b(0, 8.93, 55.2, 78, 1.24, 6.31, 0xbdae96)
  for (let i = -19; i < 20; i++) {
    b(i * 2, 10.11, 52.34, 0.083, 0.98, 0.095, steel)
    b(i * 2 + 1, 11.06, 52.34, 2.02, 0.074, 0.09, steel)
    for (let s of [-1, 1])
      beam(p(i * 2 + 1 - s, 10.2, 52.34), p(i * 2 + 1 + s, 11.05, 52.34), 0.029, steel, 4)
  }
  for (let s of [-1, 1])
    for (let v of [56, 76]) {
      const u = s * (v === 56 ? 9 : 12)
      const [x, z] = bank.p(u, v),
        y = g(x, z)
      b(u, y - 0.09, v, 1.14, 1.13, 1.15, limestone)
      b(u, y + 1.02, v, 1.2, 0.23, 1.2, light)
      post(x, y + 1.23, z, 0.346, 3.02, light, 12, 0.29)
      b(u, y + 4.22, v, 1.04, 0.46, 1.02, limestone)
      b(u, y + 4.67, v, 1.21, 0.142, 1.22, light)
    }
  b(0, 9.05, -6, 75.9, 5.49, 12.73, limestone)
  for (let i = 0; i < 5; i++) b(0, 9.5 + i, 0.37, 75.7, 0.026, 0.07, stone)
  for (let s of [-1, 1]) {
    b(s * 73, 9.1, -10.65, 48, 0.94, 20.5, stone)
    for (let i = 0; i < 22; i++) {
      let u = s * (49 + i * 2.04)
      b(u, 9.85, -0.7, 0.09, 1.16, 0.102, steel)
      b(u, 11, -0.7, 2.1, 0.086, 0.099, steel)
    }
    for (let i = 0; i < 4; i++) {
      let u = s * (23.8 + 4.41 * i)
      b(u, 14.6, -0.35, 0.49, 1.37, 0.52, light)
      b(u, 15.95, -0.35, 0.68, 0.18, 0.71, limestone)
    }
    for (let i = 0; i < 9; i++)
      b(s * 43.1, 9.72 + i * 0.53, -13.22 - i * 0.89, 10.52, 0.54, 5.22, limestone)
  }
  for (let i = -12; i <= 12; i++) b(i * 3, 9.35, 0.37, 0.021, 5.04, 0.04, stone)
  for (let s of [-1, 1]) {
    for (let i = 0; i < 26; i++)
      b((38.2 + i * 0.42) * s, 9.59, -11.4, 0.45, 4.93 - 0.177 * i, 20.02, limestone)
    b(s * 29.21, 14.34, -0.36, 13.56, 0.4, 0.8, light)
    for (let i = 0; i < 17; i++) b(s * (22 + i * 0.83), 14.65, -0.38, 0.085, 1, 0.091, steel)
    b(s * 28.62, 15.65, -0.38, 13.55, 0.088, 0.11, steel)
  }
  const [cx, cz] = bank.p(0, -35)
  post(cx, 14.27, cz, 21.34, 1.19, light, 72)
  for (let i = 0; i < 8; i++) post(cx, 14.42 - i * 0.139, cz, 21.48 + i * 0.5, 0.91, limestone, 72)
  for (let k = -31; k <= 31; k++) {
    const angle = (k * pi) / 32
    beam(
      p(4.35 * sin(angle), 15.481, -35 + 4.35 * cos(angle)),
      p(21.28 * sin(angle), 15.481, -35 + 21.28 * cos(angle)),
      0.012,
      0xb7a792,
      3,
    )
  }
  for (let j of [4.35, 11.35, 16.35, 21.19]) {
    for (let k = 0; k < 96; k++) {
      const a = (k * tau) / 96,
        t = ((k + 1) * tau) / 96
      beam(
        p(j * sin(a), 15.482, -35 + j * cos(a)),
        p(j * sin(t), 15.482, -35 + j * cos(t)),
        0.031,
        0xae9984,
        4,
      )
    }
  }
  for (let s of [-1, 1]) {
    for (let v of [-38, -47, -52]) {
      const u = 6.47 * s
      post(...p(u, 15.47, v), 0.072, 5.32, steel)
      beam(p(u, 20.74, v), p(u - s * 0.97, 20.16, v), 0.049, steel)
      b(u - 0.934 * s, 20.066, v, 0.368, 0.168, 0.364, steel)
      b(u - 0.934 * s, 20.033, v, 0.339, 0.048, 0.326, light, 24)
    }
    for (let j = 0; j < 8; j++) {
      const u = s * (3.6 + j * 0.92)
      post(...p(u, 15.45, -30.24), 0.071, 0.83, steel)
      post(...p(u, 16.24, -30.24), 0.074, 0.031, light)
    }
  }
  for (let u of [-20, 20])
    for (let v of [-34, -58]) {
      let [x, z] = bank.p(u, v)
      post(x, g(x, z), z, 1.07, 2.47, stone, 12)
      post(x, g(x, z) + 2.46, z, 1.14, 0.38, light, 12)
    }
}
function water() {
  const features = JSON.parse(fs.readFileSync('.cache/port_surface_hydrographique.json')).features
  for (let f of features) {
    const xy = f.geometry.coordinates[0][0].map(local),
      lake = f.properties.nature === 'Lac'
    if (!lake && (f.properties.nature !== 'Ecoulement naturel' || xy.length < 20)) continue
    for (let [min, max, h] of lake
      ? [[800, 1050, 12.13]]
      : [
          [-121, 237, 9.38],
          [237, 442.5, 7.98],
          [442.5, 628, 7.17],
          [628, 817, 6.43],
          [817, 1080, 6.07],
          [1080, 1260, 5.55],
        ]) {
      let path = xy.slice(0, -1)
      for (let [k, s] of [
        [min, 1],
        [max, -1],
      ]) {
        let out = []
        for (let i = 0; i < path.length; i++) {
          let [a, b] = path[i],
            [x, z] = path[(i + 1) % path.length]
          if ((b - k) * s >= 0) out.push([a, b])
          if (b < k != z < k) out.push([a + ((x - a) * (k - b)) / (z - b), k])
        }
        path = out
      }
      if (path.length < 3) continue
      polygon([path.map(([x, z]) => [x, h, z])], ([x, y, z]) => [x, z], 0x4e8683, 31)
    }
  }
  // Build the bridge decks above the bare-earth terrain using IGN alignments.
  const roads = JSON.parse(fs.readFileSync('.cache/port_troncon_de_route.json')).features
  const widths = {
    'Passerelle Athena': 4.6,
    'Passerelle Aphrodite': 4.6,
    'Pont Raymond Chauliac': 10,
    'Avenue du Pont Juvénal': 17.3,
    'Passerelle des Barons de Caravetes': 4.25,
    'Pont Jean Zuccarelli': 10,
    'Pont André Lévy': 13,
  }
  for (let feature of roads) {
    const p = feature.properties,
      pts = feature.geometry.coordinates,
      w = widths[p.nom_voie_ban_gauche]
    if (!w || p.position_par_rapport_au_sol < 1) continue
    for (let i = 1; i < pts.length; i++) {
      let a = pts[i - 1],
        b = pts[i],
        [x, z] = local(a),
        [u, v] = local(b),
        len = hyp(x - u, z - v),
        f = frame(x, z, Math.atan2(v - z, u - x)),
        t = w > 6 ? 0.85 : 0.37
      const point = (m, h, d) => f.point(m, a[2] + ((b[2] - a[2]) * m) / len + h, d)
      quad(
        point(0, 0, -w / 2),
        point(0, 0, w / 2),
        point(len, 0, w / 2),
        point(len, 0, -w / 2),
        w > 6 ? 0x7c7976 : 0xcbbba6,
      )
      for (let s of [-1, 1]) {
        const k = (w / 2) * s
        quad(point(0, 0, k), point(len, 0, k), point(len, -t, k), point(0, -t, k), limestone)
        for (let j = 0; j < 3; j++)
          beam(point(0, 0.2 + j * 0.45, k), point(len, 0.2 + j * 0.45, k), 0.045, steel, 5)
        for (let j = 0; j < len; j += 2) beam(point(j, 0, k), point(j, 1.12, k), 0.048, steel, 5)
        if (w > 6)
          quad(
            point(0, 0.01, k),
            point(len, 0.01, k),
            point(len, 0.01, k - s * 1.5),
            point(0, 0.01, k - s * 1.5),
            stone,
          )
      }
    }
  }
  for (let [x, z, h] of [
    [1455.2, 68.1, 19.5],
    [1720, 944, 8],
  ]) {
    const y = z < 120 ? 9.39 : 12.14
    lathe(
      x,
      y,
      z,
      [
        [0.69, 0],
        [0.55, h * 0.31],
        [0.38, h * 0.75],
        [0.26, h * 0.83],
        [0, h * 0.89],
      ],
      0xbde4ee,
      16,
    )
    tier(3)
    for (let i = 0; i < 78; i++) {
      const a = (tau * i) / 78,
        r = 0.15 + rand() * 0.71,
        k = h * (0.79 + 0.27 * rand())

      const d = rand() * 1.55
      for (let j = 0; j < 7; j++) {
        let t = j / 7,
          b = (j + 1) / 7
        const q = (t, w) => [
          x + (r + t * t * d) * cos(a) + w * sin(a),
          y + k * t,
          z + (r + t * t * d) * sin(a) - w * cos(a),
        ]
        const w = 0.105 + 0.21 * t
        quad(q(t, -w), q(b, -w), q(b, w), q(t, w), 0xe5fcff, 32, 0, t, 1, b)
      }
    }
    lathe(
      x,
      y,
      z,
      [
        [0.5, 0.18],
        [1.2, 0.1],
        [3.52, 0.035, 0xf1fcf8, 32],
      ],
      0xc8ebee,
      40,
    )
    tier(0)
  }
}
function arbre() {
  // The municipal footprint follows the extended balconies. Model a recessed
  // glazed core and vary the cantilevers across the sixteen residential levels.
  const f = frame(1529.45, 251.6, 0.183)
  const shape = (a) => [11.3 * cos(a) + 0.84 * sin(2 * a), 20.48 * sin(a) + 1.08 * cos(3 * a)]
  const point = (a, h) => f.point(shape(a)[0], h, shape(a)[1])
  for (let i = 0; i < 48; i++) {
    const a = (i * tau) / 48,
      b = ((i + 1) * tau) / 48
    quad(point(a, 13.37), point(b, 13.37), point(b, 63.08), point(a, 63.08), 0x7b94a1, 30, 0, 0, 2, 16)
    beam(point(a, 13.37), point(a, 63.11), 0.14, 0xf3f1eb)
    tri(point(a, 63.09), point(b, 63.09), f.point(0, 63.09), 0xe7e2d4)
    for (let level = 0; level <= 16; level++) {
      const h = 15.22 + 2.99 * level
      beam(point(a, h), point(b, h), 0.19, 0xf9f8ef, 5)
    }
  }
  for (let j = 0; j < 16; j++) {
    let n = j === 0 ? 13 : 12
    for (let i = 0; i < n; i++) {
      let a = ((i + 0.44 * (j % 2) + 0.18 * sin(j * 0.71 + i * 3.1)) * tau) / n
      let [x, z] = f.p(...shape(a)),
        t = Math.atan2(11.3 * sin(a), 20.48 * cos(a)) + 0.183
      let b = frame(x, z, t),
        y = 15.22 + j * 2.99,
        // Radial extent of the occupied envelope at 15 degree intervals.
        limit = [
          4.8, 4.8, 6.1, 8.2, 8, 6.9, 5.9, 5.3, 4.2, 3.7, 5.45, 7.3, 6.9, 7.7, 7.6, 5.8, 6.1, 7, 5.7, 5.4,
          7.35, 8, 8.4, 6.8,
        ],
        sector = ((a * 24) / tau + 24) % 24,
        k0 = Math.floor(sector),
        reach = limit[k0] + (limit[(k0 + 1) % 24] - limit[k0]) * (sector - k0),
        d = Math.min(3.5 + rand() * 4, reach * (j === 15 ? 0.85 : 0.99)),
        w = 3.3 + rand() * 2.35
      b.box(d / 2 - 0.42, y, 0, d + 0.84, 0.27, w, 0xfffdf2)
      b.box(d - 0.08, y + 0.24, 0, 0.105, 1.02, w, 0xcdd6d7)
      b.box(d - 0.06, y + 1.24, 0, 0.139, 0.096, w, 0xffffff)
      for (let s of [-1, 1]) {
        b.box(d / 2, y + 1.24, (s * w) / 2, d, 0.066, 0.083, 0xfffef8)
        beam(b.point(d - 0.28, y, s * w * 0.43), b.point(0.17, y + 2.88, s * w * 0.43), 0.06, 0xe1ded7)
      }
      if (i % 3 === j % 3)
        for (let k = 0; k < 7; k++) b.box((d * k) / 7, y + 2.76, 0, 0.12, 0.125, w, 0xf7f8f3)
    }
  }
}
// Trace the upper canopies from the orthophoto. Coordinates below are in
// decimetres from (772500, 6278983), with the image's southward y axis.
function couronnement() {
  // Additional terrace rims at the upper residential level, surveyed in
  // radial sections, below the crown.
  const f = frame(1529.45, 251.6, 0.183)
  for (const [i, d] of [
    [2, 3.75],
    [4, 7.32],
    [5, 5.83],
    [7, 1.77],
    [8, 1.98],
    [10, 1.82],
    [11, 5.76],
    [12, 6.13],
    [14, 5.32],
    [16, 3.58],
    [18, 3.5],
    [19, 2.85],
    [20, 5.85],
    [21, 4.9],
    [22, 3.21],
  ]) {
    const a = (i * tau) / 24
    const q = frame(
      ...f.p(11.3 * cos(a) + 0.84 * sin(2 * a), 20.48 * sin(a) + 1.08 * cos(3 * a)),
      Math.atan2(11.3 * sin(a), 20.48 * cos(a)) + 0.183,
    )
    q.box(d / 2 - 0.17, 62.91, 0, d + 0.34, 0.205, 3.94, 0xf8faf1)
    for (const side of [-1, 1])
      beam(q.point(0, 60.07, side * 1.81), q.point(d - 0.36, 62.94, side * 1.81), 0.072, 0xfefefa)
  }
  // Outboard centre, inboard centre, width, elevation of the slatted roof.
  for (const [ax, az, bx, bz, width, h] of [
    [278, 125, 299, 202, 30, 67.21],
    [325, 122, 320, 176, 34, 67.38],
    [377, 157, 361, 202, 34, 67.46],
    [397, 220, 350, 207, 31, 67.31],
    [384, 266, 327, 257, 35, 66.54],
    [248, 147, 283, 207, 38, 67.24],
    [199, 179, 252, 250, 40, 67.65],
    [167, 212, 234, 249, 38, 67.69],
    [140, 245, 223, 274, 41, 68.43],
    [135, 305, 222, 308, 39, 68.4],
    [83, 353, 166, 342, 43, 63.11],
    [166, 342, 207, 337, 43, 68.48],
    [112, 440, 171, 416, 48, 63.08],
    [171, 416, 219, 397, 48, 68.55],
    [158, 485, 191, 464, 38, 63.12],
    [191, 464, 224, 443, 38, 67.45],
    [216, 501, 273, 444, 38, 67.68],
    [248, 527, 293, 462, 41, 67.59],
    [304, 539, 318, 470, 44, 67.55],
    [341, 522, 322, 463, 39, 67.41],
    [352, 469, 309, 434, 36, 66.86],
    [357, 360, 304, 350, 33, 68.21],
  ]) {
    const len = hyp(bx - ax, bz - az) / 10,
      w = width / 10
    // Align the roof image to the surface model. The western canopies
    // project past the rooftop and sit one storey below it.
    const q = frame(1503.25 + ax / 10, 218.5 + az / 10, Math.atan2(bz - az, bx - ax))
    q.box(len / 2, h - 0.18, 0, len, 0.064, w, 0xa9b4b8)
    for (let side of [-1, 1]) {
      q.box(len / 2, h - 0.22, w * side * 0.5, len, 0.27, 0.14, 0xfdfdf5)
      q.box((len * (side + 1)) / 2, h - 0.22, 0, 0.15, 0.27, w, 0xfdfdf5)
      const deck = h < 64 ? 60.24 : 63.07
      q.box(len - 0.34, deck, (w * 0.5 - 0.15) * side, 0.15, h - deck, 0.15, 0xfdfdf5)
      beam(
        q.point(len - 0.19, deck + 0.21, (w * 0.5 - 0.15) * side),
        q.point(len * 0.41, h - 0.18, (w * 0.5 - 0.15) * side),
        0.06,
        0xfdfdf5,
      )
    }
    for (let u = 0.3; u < len; u += 0.39) q.box(u, h - 0.1, 0, 0.094, 0.13, w, 0xf4f4f0)
  }
}
export function marianne() {
  region()
  record()
  water()
  record('B102558')
  arbre()
  couronnement()
  record()
}
