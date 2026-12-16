import { tier, quad, lathe } from './mesh.mjs'
import { glass } from './heritage.mjs'
import {
  elevation,
  windowBay,
  course,
  column,
  balcony,
  pediment,
  both,
  iron,
  ivory,
  buff,
} from './dressed-stone.mjs'
import { letters } from './signs.mjs'

// Intercept only the street façades. The small returns in the survey are
// retained, as are the neighbouring roof slopes and their different heights.
function banque(f) {
  const b = f.box
  for (let i = -2; i <= 2; i++) {
    const x = i * 3.324
    for (let y of [35.647, 40.29]) {
      windowBay(f, x, y, 0.192, 1.821, y > 40 ? 2.653 : 3.171, 'cap', 0x5f6667, 0xcccabe)
      if (y > 40) for (let s of both) b(x + s * 0.397, y, 0.303, 0.084, 2.717, 0.073, ivory)
    }
    glass(f, x, 30.463, 0.173, 2.599, 3.407, 3, 1, 0x384647)
    b(x, 33.894, 0.199, 2.811, 0.631, 0.17, Math.abs(i) === 2 ? 0xada395 : 0x214d83)
    if (i === 0) letters(f, x, 33.955, 0.297, 1.344, 0.56, 94)
  }
  for (let j = -2.5; j <= 2.5; j++) {
    const x = j * 3.324
    b(x, 30.44, 0.12, 0.698, 13.373, 0.398, buff, 250)
    column(f, x, 30.59, 0.203, 4.02, 0.263)
    if (Math.abs(j) < 2.5) column(f, x, 35.491, 0.253, 8.07, 0.243)
  }
  for (let y of [34.676, 39.48, 43.684]) course(f, y, 16.954, 0, 0.09, y > 40)
  for (let i = -19; i <= 19; i++) {
    let x = i * 0.429
    if (Math.abs(i) < 6) continue
    lathe(
      ...f.point(x, 44.193, 0.013),
      [
        [0.139, 0],
        [0.125, 0.101],
        [0.067, 0.319],
        [0.139, 0.617],
        [0.12, 0.74],
      ],
      buff,
      7,
    )
  }
  b(0, 44.932, 0, 17.267, 0.146, 0.604, ivory)
  b(0, 44.148, -0.127, 5.342, 1.494, 0.711, buff, 250)
  b(0, 44.289, 0.235, 4.957, 1.2, 0.139, ivory)
  letters(f, 0, 44.916, 0.312, 3.16, 0.489, 101, 0x8a6e41)
  pediment(f, 0, 45.584, 0.246, 5.66, 0.916)
  for (let x of [-8, -5.14, 0, 5.14, 8])
    lathe(
      ...f.point(x, x ? 45.032 : 46.577, 0),
      [
        [0.234, 0],
        [0.151, 0.191],
        [0.26, 0.414],
        [0.23, 0.532],
        [0.303, 0.611],
        [0, 0.807],
      ],
      buff,
      9,
    )
}
function brasserie(f, n) {
  const b = f.box,
    p = f.point
  const w = f.w
  for (let j = 0; j < n; j++) {
    const u = w * ((j + 0.5) / n - 0.5)
    let y = f.grade(u) - 0.096
    glass(f, u, y, 0.094, w / n - 0.433, 34.911 - y, 3, 2, 0x38443e)
    for (let s of both) b(u + s * ((w / n) * 0.5 - 0.134), y, 0.125, 0.22, 35.711 - y, 0.314, 0x353734)
    for (let j = 0; j < 3; j++) {
      const h = 36.107 + 4.083 * j
      windowBay(f, u, h, 0.109, 1.642, j === 2 ? 2.744 : 3.069, j === 0 ? 'cap' : 'plain', 0x485160)
      if (j === 1) balcony(f, u, h, 0.509, 1.978)
    }
  }
  for (let y of [35.678, 39.773, 47.377]) course(f, y, w, 0, 0, y > 46)
  for (let y of [36.087, 44.164]) {
    b(0, y - 0.183, 0.321, w, 0.174, 0.881, ivory)
    balcony(f, 0, y, 0.754, w - 0.243)
  }
  quad(
    p(-w / 2, 35.544, 0.23),
    p(w / 2, 35.544, 0.23),
    p(w / 2, 34.82, 1.762),
    p(-w / 2, 34.82, 1.762),
    0x36433c,
  )
  b(0, 34.488, 1.749, w, 0.342, 0.079, 0x243930)
  letters(f, 0, 34.52, 1.802, 7.296, 0.295, 100)
}
function epargne(f, n, signed) {
  const b = f.box,
    w = f.w
  for (let i = 0; i < n; i++) {
    const u = w * ((i + 0.5) / n - 0.5)
    for (let k = 0; k < 4; k++) {
      let h = 34.613 + 3.696 * k
      windowBay(f, u, h, 0.147, 1.573, 2.46, 'plain', 0x48525d, 0xb4b0a5)
      b(u, h + 2.49, 0.146, 1.791, 0.23, 0.243, ivory)
    }
    let y = f.grade(u) - 0.072
    glass(f, u, y, 0.215, w / n - 0.499, 33.372 - y, 2, 2, iron)
    for (let s of both) b(u + s * (w / n - 0.38) * 0.5, y, 0.137, 0.423, 49.337 - y, 0.39, buff, 250)
  }
  b(0, 33.36, 0.21, w, 0.711, 0.396, signed ? 0x994639 : 0xc9bba7)
  if (signed) letters(f, 0, 33.488, 0.425, 6.306, 0.476, 102)
  course(f, 49.11)
}
export function moliereFront(id, faces) {
  if (!['B140073', 'B140104', 'B139989'].includes(id)) return faces
  const parts =
    id === 'B140073'
      ? [[[-29.01, 98.75], [-38.51, 112.58], banque, 0.532]]
      : id === 'B140104'
        ? [[[-22.53, 88.19], [-0.37, 93.48], (f) => brasserie(f, 6)]]
        : [
            [[-58.28, 111.93], [-70.49, 103.8], (f) => epargne(f, 5, true)],
            [[-73.59, 136.43], [-57.8, 114.84], (f) => epargne(f, 8, false)],
            [[-73.28, 104.4], [-87.68, 126.08], (f) => epargne(f, 8, false)],
          ]
  tier(1)
  for (const [a, b, draw] of parts) draw(elevation(a, b))
  tier(0)
  return faces.map(([k, rings]) => {
    if (
      k === 'W' &&
      parts.some(([[x, z], [X, Z], , depth = 0.11]) => {
        const a = X - x,
          b = Z - z,
          len = Math.hypot(a, b)
        return rings[0].every(([u, y, v]) => {
          const d = ((u - x) * a + (v - z) * b) / len
          return d > -0.12 && d < len + 0.12 && Math.abs((u - x) * b - (v - z) * a) < depth * len
        })
      })
    )
      return ['S', rings]
    return [k, rings]
  })
}
