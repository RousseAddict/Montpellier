import { post, lathe, tier, beam, quad, polygon, frame } from './mesh.mjs'
import { elevation } from './dressed-stone.mjs'
import { glass } from './heritage.mjs'
import { letters } from './signs.mjs'
import { oldGlazing } from './polygone.mjs'
const ivory = 0xe1d8c9,
  cream = 0xf0eadc,
  sand = 0xcfc4b3,
  joint = 0x998f83,
  glassBlue = 0x4b606f,
  metal = 0x434747
const plane = ([x, , z]) => [x, z]
const texture = ([x, , z]) => [(x - 443) * 0.32, (z + 133) * 0.32]
const sides = [-1, 1]
export { bay, pane, curtain, coping, vent, band, face, ends }
function ends(r) {
  const far = (p) =>
    r.reduce((a, b) => (Math.hypot(a[0] - p[0], a[2] - p[2]) < Math.hypot(b[0] - p[0], b[2] - p[2]) ? b : a))
  const a = far(r[0]),
    b = far(a)
  return [plane(a), plane(b)]
}
function face(rs, colour, material = 25, uv) {
  const [a, b] = ends(rs[0])
  const f = elevation(a, b)
  if (f.w < 0.008) return
  const [u, v] = b.map((x, i) => (x - a[i]) / f.w)
  polygon(rs, ([x, y, z]) => [(x - a[0]) * u + (z - a[1]) * v, y], colour, material, uv)
}
function front(faces, i, x, z) {
  const [type, [r]] = faces[i]
  if (type !== 'W' && type !== 'modelled') throw Error('Missing surveyed façade ' + i)
  const [a, b] = ends(r)
  return (b[0] - a[0]) * z - (b[1] - a[1]) * x > 0 ? elevation(a, b) : elevation(b, a)
}
function coping(r, h, colour = ivory, height = 0.23) {
  for (let j = 0; j < r.length; j++) {
    const a = r[j],
      b = r[(j + 1) % r.length],
      f = elevation(plane(a), plane(b))
    if (f.w < 0.16) continue
    f.box(0, h - 0.062, 0, f.w + 0.044, height, 0.19, colour)
    f.box(0, h + height - 0.065, 0, f.w + 0.081, 0.055, 0.275, 0xb5b1a7)
  }
}
function band(f, y, h, d, col) {
  f.box(0, y, d * 0.49, f.w + 0.032, h, d, col)
}
function pane(f, u, y, v, w, h, col = glassBlue, n = 1, r = 1) {
  glass({ ...f, glassMaterial: 52 }, u, y, v, w, h, n, r, col)
}
function bay(f, u, y, w, h, n = 2, rows = 2, col = cream, depth = 0.066, shade = glassBlue) {
  const b = f.box
  b(u, y - 0.066, depth - 0.038, w + 0.144, h + 0.12, 0.106, 0x544f4b)
  pane(f, u, y, depth + 0.023, w, h, shade, n, rows)
  for (let i = 0; i <= n; i++)
    b(u + w * (i / n - 0.5), y, depth + 0.067, i === 0 || i === n ? 0.079 : 0.051, h, 0.086, col)
  for (let j = 0; j <= rows; j++) b(u, y + (h * j) / rows, depth + 0.069, w + 0.06, 0.061, 0.091, col)
}
function vent(f, u, y, v, w = 1.89, d = 2.18) {
  const b = f.box
  b(u, y - 0.04, v, w + 0.14, 0.25, d + 0.16, 0x898582)
  b(u, y + 0.18, v, w, 1.03, d, 0xc4c3bb)
  for (let s of sides) {
    b(u, y + 0.33, v + s * d * 0.5, w - 0.2, 0.69, 0.051, metal)
    for (let j = 0; j < 6; j++)
      b(u, y + 0.35 + j * 0.122, v + s * (d * 0.5 + 0.035), w - 0.17, 0.046, 0.082, 0xa7a69e)
  }
  const [x, z] = f.p(u, v)
  post(x, y + 1.208, z, 0.381 * w, 0.057, 0x434443, 15)
  for (let j = -3; j <= 3; j++)
    b(u + j * 0.081 * w, y + 1.265, v, 0.036, 0.021, (0.73 - 0.029 * j * j) * w, 0x878b8c)
}
// Aluminium mullions around bronze, silvered glazing, with a darker
// spandrel on every floor. The cantilever stops over the pale plinth.
function curtain(f, base, h, n, rows, colour = 0x566577, v = 0.108) {
  const pitch = f.w / n,
    step = h / rows
  for (let j = 0; j < rows; j++) {
    const y = base + j * step
    pane(f, 0, y, v, f.w, step * 0.39, 0x424853, n, 1)
    pane(f, 0, y + step * 0.39, v, f.w, step * 0.61, colour, n, 1)
    for (let u of [0, 0.39]) f.box(0, y + step * u, v + 0.046, f.w, 0.057, 0.116, metal)
  }
  for (let i = 0; i <= n; i++) {
    const u = pitch * (i - n * 0.5)
    f.box(u, base, v + 0.067, 0.084, h, 0.153, 0x353837)
    f.box(u, base, v + 0.148, 0.028, h, 0.035, 0xb2a591)
  }
  f.box(0, base + h - 0.036, v + 0.053, f.w + 0.18, 0.091, 0.23, 0xacaa9e)
}
function mairie(faces) {
  for (const [i, x, z, n] of [
    [85, 0, -1, 12],
    [86, -1, 0, 30],
    [87, 0, 1, 12],
    [88, 1, 0, 30],
  ]) {
    const f = front(faces, i, x, z)
    curtain(f, 37.1, 18.46, n, 6, 0x62717d)
    band(f, 36.79, 0.31, 0.31, 0x363434)
    if (i === 85 || i === 88)
      for (let j = 0; j < n / 2; j++)
        f.box(((j + 0.5 - n / 4) * f.w) / (n / 2), 55.57, 0, 1.09, 0.195, 0.22, 0x988976)
    if (i === 86 || i === 87) {
      band(f, 31.9, 0.58, 0.32, 0xc4c0b2)
      for (let j = 0; j < n / 2; j++) {
        const u = ((j + 0.5 - n / 4) * f.w) / (n / 2)
        if (i === 87 || u < -12) bay(f, u, 33.74, 0.78, 1.27, 1, 1, sand)
        if (i === 86) bay(f, u, 27.49, 1.95, 2.97, 2, 2, metal)
      }
    }
  }
  curtain(front(faces, 69, 0, -1), 26.22, 4.11, 28, 1, 0x475151)
  const gallery = front(faces, 88, 1, 0)
  for (let i = -12; i <= 12; i++) {
    const u = i * 1.63
    gallery.box(u, 55.36, 0.17, 0.19, 0.38, 0.11, metal)
    beam(gallery.point(u - 0.287, 55.47, 0.24), gallery.point(u, 56.04, 0.24), 0.045, metal)
    beam(gallery.point(u + 0.287, 55.47, 0.24), gallery.point(u, 56.04, 0.24), 0.045, metal)
  }
  for (const [i, x, z, base, h, n] of [
    [32, 0, -1, 32.87, 5.28, 21],
    [38, 1, 0, 31.91, 6.28, 30],
    [40, -1, 0, 35.33, 2.83, 17],
    [39, -1, 0, 32.74, 5.45, 13],
    [33, 0, 1, 32.79, 5.41, 14],
    [66, 0, 1, 32.64, 2.82, 13],
    [35, 1, 0, 27.47, 10.76, 9],
    [36, 0, 1, 27.47, 10.76, 9],
  ]) {
    const f = front(faces, i, x, z)
    curtain(f, base, h, n, h > 8 ? 3 : 1, 0x6a635d)
    band(f, base - 0.04, 0.223, 0.36, 0x999187)
  }
  const penthouse = front(faces, 124, 0, -1)
  curtain(penthouse, 38.61, 5.39, 14, 2, 0x5b625f)
  for (const [i, z] of [
    [24, -1],
    [27, 1],
  ])
    curtain(front(faces, i, z, 0), 38.4, 7.61, 5, 2)
  const door = front(faces, 66, 0, 1)
  band(door, 35.14, 0.74, 1.39, cream)
  for (let i of [-6, 0, 6]) door.box(i, 32.59, 1.06, 0.157, 2.67, 0.173, 0x737874)
  const atrium = frame(456.82, -118.43, 0.1986)
  // Twenty-three individual lanterns in the 4–5–5–5–4 pattern seen from above.
  for (let j = -2; j <= 2; j++) {
    const n = Math.abs(j) === 2 ? 4 : 5
    for (let i = 0; i < n; i++) {
      const [x, z] = atrium.p((i - (n - 1) * 0.5) * 4.64, j * 4.01)
      lathe(
        x,
        39.82,
        z,
        [
          [2.03, 0],
          [2.03, 0.23, 0x918679],
          [1.82, 0.28, cream],
          [1.69, 0.43, ivory],
          [1.42, 0.49, cream],
          [1.39, 0.52, metal],
          [1.12, 0.68, 0xb5c5c4],
          [0.51, 0.84, 0xc0cecc],
          [0, 0.87, 0xdfe1d7],
        ],
        ivory,
        24,
      )
    }
  }
  const deck = frame(450, -150, 0.214)
  for (const u of [-11, 8]) {
    deck.box(u, 32.835, 0, 3.12, 0.38, 11.43, 0xb39d87)
    deck.box(u, 33.21, 0, 2.81, 0.05, 11.1, 0x685945)
    for (let j = -4; j <= 4; j++)
      post(
        ...deck.point(u + 0.42 * Math.sin(j), 33.25, j * 1.08),
        0.91,
        0.43 + 0.3 * Math.cos(j + u),
        j % 2 ? 0x6d7748 : 0x818849,
        9,
        0.73,
      )
  }
  for (let v of [-7.65, 7.63]) deck.box(0, 32.836, v, 52, 0.027, 0.19, 0xc4a393)
  for (let u of [-23, -19, -16, 14, 18, 22]) deck.box(u, 32.84, 0, 0.154, 0.033, 15.46, 0xcdb09c)
  const f = frame(414.91, -86.04, 0.199)
  for (let j = -3; j <= 3; j++) f.box(j * 2.44, 32.61, -1.57, 0.049, 0.06, 7.61, 0x998a7e)
  for (let u of [-5, 2]) for (let v of [-0.27, 3.14]) f.box(u, 32.62, v, 4.29, 0.47, 0.72, 0xd1c7b1)
  const mast = frame(404.17, -114.26, 0.199)
  for (let [x, z, h] of [
    [1, -6, 7.9],
    [-3, 1, 4.81],
    [1, 9, 5.14],
  ]) {
    const p = mast.point(x, 58.91, z)
    post(...p, 0.068, h, metal, 6, 0.031)
    for (let s of sides) beam(mv(p, h * 0.69), mast.point(x + s * 1.3, 59, z + s * 2), 0.018, metal)
  }
}
const mv = ([x, y, z], h) => [x, y + h, z]
function offices(faces) {
  for (let [i, x, z, n] of [
    [6, -1, 0, 3],
    [7, 0, 1, 6],
    [8, -1, 0, 8],
    [9, -1, 1, 3],
    [10, 1, 1, 1],
    [11, 1, 0, 8],
    [13, 1, 0, 1],
    [15, 1, 0, 3],
    [32, 0, -1, 9],
  ]) {
    const f = front(faces, i, x, z),
      w = f.w / n
    const upper = i === 11 || i === 13 || i === 15
    for (let j = 0; j < 3; j++) {
      const y = 30.51 + j * 2.82
      band(f, y - 0.247, 0.053, 0.12, 0xb4aa9a)
      for (let k = 0; k < n; k++) {
        const u = (k + 0.5 - n / 2) * w
        if ((i === 7 || i === 8) && j === 0 && k === 1) {
          bay(f, u, 30.06, 3.18, 2.74, 3, 2, metal)
          f.box(u, 32.73, 0.69, 3.71, 0.21, 1.43, 0xa09b8c)
        } else bay(f, u, y, Math.min(3.31, w - 0.69), 2.19, 3, 3, 0xd9d7cd, 0.084, 0x546372)
        if (upper && j === 0) bay(f, u, 27.51, Math.min(w - 0.79, 3.03), 2.29, 3, 2, sand)
      }
    }
    band(f, 38.42, 0.14, 0.16, 0xb7ad9e)
    band(f, 38.66, 0.25, 0.277, ivory)
    for (let j = 0; j <= n; j++) f.box(w * (j - n * 0.5), 30.04, 0.155, 0.169, 8.37, 0.15, 0xe9decd)
  }
  const f = frame(488, -215, -0.128)
  for (let i of [0, 1, 2]) vent(f, -6.9 + i * 2.24, 38.9, 1.67, 1.58, 1.94)
  for (let x of [-4.6, -4.15]) f.box(x, 38.94, 0, 0.18, 0.24, 9.8, 0xb6b3a9)
}
function residence(faces) {
  for (let [i, x, z, n] of [
    [53, 0, 1, 26],
    [54, 1, 1, 2],
    [55, 1, -1, 3],
    [56, 0, -1, 12],
    [82, 0, -1, 8],
    [85, 1, 0, 9],
    [86, 0, -1, 13],
    [87, -1, 0, 5],
    [88, 0, 1, 4],
    [89, 1, 0, 4],
    [90, 0, 1, 4],
    [91, -1, 0, 6],
  ]) {
    const f = front(faces, i, x, z),
      w = f.w / n
    const hotel = i === 56 || i === 55 || i === 54,
      back = [53, 88, 89, 90, 91].includes(i)
    for (let j = 0; j < 4; j++) {
      const y = 33.47 + j * 3.13
      band(f, y - 0.34, 0.043, 0.088, 0xa69b8a)
      for (let k = 0; k < n; k++) {
        const u = (k + 0.5 - n / 2) * w,
          wide = !hotel && k % 5 === 1 && i !== 53
        if (i === 55 && k === 1) continue
        if (k % 4 === 1 && !back && i !== 55) f.box(u - w * 0.5, 33.03, 0.11, 0.282, 12.4, 0.172, sand)
        bay(
          f,
          u,
          y,
          wide ? 2.38 : 1.56,
          wide ? 2.37 : 1.71,
          wide ? 2 : 1,
          2,
          hotel ? 0xcac8c0 : metal,
          0.064,
          hotel ? 0x738698 : 0x49576a,
        )
        if (!wide && (k + 3 * j + i) % 7 < 2) f.box(u, y + 1.25, 0.181, 1.66, 0.508, 0.11, 0xc5bba9)
        if (wide) {
          f.box(u, y - 0.12, 0.368, 2.71, 0.13, 0.84, cream)
          f.box(u, y + 0.08, 0.743, 2.61, 0.83, 0.075, 0x778486, 9)
          f.box(u, y + 0.88, 0.742, 2.68, 0.066, 0.089, metal)
        } else f.box(u, y - 0.104, 0.133, 1.84, 0.122, 0.32, ivory)
      }
    }
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5 - n / 2) * w
      if (i === 56) {
        bay(f, u, 30.03, w - 0.196, 2.73, 2, 2, metal)
      } else if (i === 55) {
        bay(f, u, 30.01, w - 0.24, 3.11, 2, 2, metal)
      } else if (!back && i !== 54) {
        bay(f, u, 30.38, 1.74, 2.36, 2, 2, metal)
      } else if (i === 53 && k % 2 === 0) f.box(u, 32.99, 0.074, 1.09, 0.377, 0.14, metal)
      if (k % 3 === 2 && i !== 55 && i !== 56) bay(f, u, 45.86, 1.47, 0.69, 2, 1, sand)
    }
    for (let h of [32.88, 45.71, 46.92, 47.26])
      band(f, h, h === 45.71 ? 0.19 : 0.089, h > 45 ? 0.27 : 0.15, h < 46 ? joint : ivory)
    if (i === 55) {
      curtain({ ...f, w: 2.05 }, 33.12, 13.78, 2, 4, glassBlue, 0.13)
      f.box(0, 32.69, 1.03, 10.61, 0.235, 2.23, 0x665952)
      for (let s of sides) post(...f.point(s * 4.78, 29.86, 1.87), 0.089, 2.86, metal)
    }
    if (i === 56) {
      f.box(-12.1, 34.11, 0.57, 2.92, 2.97, 0.183, 0xb43326)
      letters(f, -12.1, 35.23, 0.673, 2.47, 0.64, 52)
      f.box(0, 32.68, 1.02, 19.47, 0.42, 2.37, ivory)
      f.box(-7, 47.47, 0, 7.68, 1.17, 0.24, 0xf1e8d7)
      letters(f, -7, 47.51, 0.128, 7.14, 1.07, 52, 0xab3228)
    }
  }
  const f = frame(471.01, -161.12, 0.216)
  for (let j = -1; j <= 1; j++) {
    f.box(5, 47.34, j * 3.1, 45.15, 0.4, 0.71, 0xaba89e)
    for (let u = -16; u < 28; u += 4.32) f.box(u, 47.69, j * 3.1, 0.22, 0.07, 0.783, 0xf3ebdb)
  }
  for (let i = 0; i < 4; i++) vent(f, -6 + i * 3.2, 47.34, 1.49, 1.78, 1.83)
  const awning = frame(484.01, -166.92, 0.219)
  awning.box(0, 32.36, 0, 10.72, 0.19, 5.24, 0x6f6860)
  awning.box(0, 32.43, -2.58, 10.87, 0.42, 0.22, ivory)
  for (let u of [-4.91, 4.91]) post(...awning.point(u, 29.86, -2.19), 0.106, 2.76, metal)
  for (let i = -6; i <= 6; i++) awning.box(i * 0.807, 32.25, 0, 0.11, 0.19, 5.22, 0x928e83)
  const shaft = [478.42, -150.98]
  post(shaft[0], 32.78, shaft[1], 1.39, 10.38, ivory, 24)
  for (let y of [34.74, 39.79, 43.14]) post(shaft[0], y, shaft[1], 1.41, 0.31, metal, 24)
}

// Roof lettering mounted on the parapets seen from the boulevard.
const strokes = {
  A: '062046 1333',
  B: '060030414223033344453606',
  C: '403010010515263646',
  E: '40000646 0333',
  F: '400006 0333',
  G: '4130100105152636464323',
  H: '0006 4046 0343',
  I: '002040 2026 062646',
  K: '0006 0340 1346',
  L: '000646',
  M: '0600234046',
  N: '06004640',
  O: '100105163645413010',
  P: '06003041423303',
  Q: '100105163645413010 2446',
  R: '06003041423303 2346',
  S: '403010010213334445361606',
  T: '0040 2026',
  U: '000516364540',
  Y: '002340 2326',
}
export function nameplate(f, u, y, v, w, h, name, col) {
  const pitch = w / name.length
  for (let [i, c] of [...name].entries())
    for (let line of (strokes[c] || '').split(' ')) {
      const p = (j) =>
        f.point(
          u + pitch * (i - name.length / 2 + 0.11 + 0.188 * Number(line[j])),
          y + ((6 - Number(line[j + 1])) * h) / 6,
          v,
        )
      for (let k = 2; k < line.length; k += 2) beam(p(k - 2), p(k), h * 0.061, col, 5)
    }
}
// The municipal surface closes the six-sided patio at deck height.
// The 50 cm LiDAR transects instead put its floor near 27.4 m NGF.
function mercureCourt(deck) {
  const corners = [
    [480.36, -100.57],
    [493.8, -97.87],
    [496.48, -91.16],
    [491.67, -85.83],
    [478.39, -88.48],
    [476.26, -95.25],
  ]
  const ring = (h) => corners.map(([x, z]) => [x, h, z])
  const base = ring(27.39),
    rim = ring(deck)
  polygon([base], plane, 0xbeb5a4, 87, texture)
  for (let i = 0; i < rim.length; i++) {
    const j = (i + 1) % rim.length
    quad(base[i], base[j], rim[j], rim[i], 0xb9a894, 25)
    const f = elevation(corners[i], corners[j])
    if (i === 0 || i === 1) curtain(f, 27.45, 3.34, Math.ceil(f.w / 1.51), 1, 0x49575a)
    for (const h of [0.35, 0.94]) beam(mv(rim[i], h), mv(rim[j], h), 0.047, metal)
    const count = Math.ceil(f.w / 1.5)
    for (let k = 0; k < count; k++) post(...f.point(f.w * (k / count - 0.5), deck), 0.046, 0.99, metal)
  }
  coping(rim, deck, ivory, 0.26)
  lathe(
    482.45,
    27.39,
    -97.11,
    [
      [1.7, 0],
      [1.83, 0.49],
      [1.66, 0.56],
      [1.55, 0.49],
      [0, 0.49, 0x686e45],
    ],
    sand,
    18,
  )
  for (let i = 0; i < 9; i++)
    post(
      482.45 + Math.sin(i * 2.4),
      27.86,
      -97.11 + Math.cos(i * 2.4),
      0.48,
      0.34 + 0.16 * Math.sin(i),
      0x647342,
      8,
      0.31,
    )
  return rim
}
function mercure(faces) {
  for (let [i, x, z] of [
    [12, 1, 1],
    [13, 1, 0],
    [14, 1, 0],
    [15, 1, -1],
    [16, 0, -1],
    [17, -1, -1],
    [18, 0, -1],
    [19, -1, 0],
    [20, -1, 0],
    [21, 0, 1],
    [22, -1, 0],
    [23, 0, 1],
  ]) {
    const f = front(faces, i, x, z),
      long = f.w > 10,
      n = long ? 5 : 2
    const pitch = f.w / n
    band(f, 34.57, 0.49, 0.39, 0x8a857d)
    for (let row = 0; row < 4; row++) {
      const y = 35.18 + row * 3.21
      band(f, y - 0.12, 0.055, 0.091, 0x999997)
      for (let k = 0; k < n; k++) {
        let u = pitch * (k + 0.5 - n * 0.5 + (row % 2 ? 0.14 : -0.14))
        bay(f, u, y + 0.17, 1.06, 2.37, 1, 1, 0x52525a, 0.094, 0x343f52)
        f.box(u + 0.68, y + 0.03, 0.158, 0.181, 2.74, 0.346, 0xf1e5d6)
        f.box(u, y + 0.16, 0.25, 1.28, 0.114, 0.39, 0xc2b8a7)
        f.box(u, y + 0.91, 0.331, 1.33, 0.05, 0.061, metal)
      }
    }
    band(f, 47.94, 0.19, 0.16, cream)
    if (i === 13 || i === 14 || i === 15 || i === 12) {
      curtain(f, 28.1, 5.56, n * 2, 2, 0x43525a)
      band(f, 31.59, 0.61, 1.79, 0xb2a594)
      for (let j = 0; j < n; j += 2) f.box(pitch * (j + 0.5 - n * 0.5), 27.11, 1.13, 0.46, 7.48, 0.74, ivory)
    }
    if (i >= 17 && i <= 22) curtain(f, 31.82, 2.61, n * 2, 1, 0x474f57)
    if (i === 17 || i === 14) {
      const sign = 'MERCURE HOTEL'
      nameplate(f, 0, 48.37, 0, 14.03, 1.16, sign, 0x513e58)
      for (let u of [-5, 0, 5]) f.box(u, 48.03, -0.08, 0.086, 0.74, 0.08, metal)
    }
  }
  const f = front(faces, 14, 1, 0)
  f.box(0.1, 30.58, 2.98, 12.11, 0.41, 5.97, ivory)
  for (let d of sides) {
    post(...f.point(4.88 * d, 27.37, 5.05), 0.151, 3.3, 0xacaba5)
    for (let j = -1; j < 2; j++) f.box(d * 4.93, 30.98, 3.46 + j * 0.79, 1.08, 0.127, 0.093, metal)
  }
  for (let j = 0; j < 3; j++) {
    const a = front(faces, [13, 14, 21][j], j === 2 ? 0 : 1, j === 2 ? 1 : 0)
    for (let i = -1; i <= 1; i++) vent(a, i * 2.61, 48.13, -4.01, 1.63, 1.9)
  }
}
function patio(faces) {
  for (let [i, x, z] of [
    [20, 0, -1],
    [23, 1, 0],
    [39, 0, 1],
    [50, 0, 1],
    [54, -1, 0],
    [59, -1, 0],
    [63, 0, 1],
    [64, 1, 0],
    [66, 1, 0],
    [69, 0, -1],
  ]) {
    const f = front(faces, i, x, z)
    const n = Math.ceil(f.w / 1.64)
    if (i !== 39) {
      pane(f, 0, 30.76, 0.24, f.w, 2.08, 0x354049, n, 1)
      for (let k = 0; k < n; k++) f.box(((k - n / 2) * f.w) / n, 30.73, 0.263, 0.079, 2.19, 0.172, metal)
      for (let h of [30.49, 32.72]) band(f, h, 0.224, 0.46, ivory)
      if ([59, 66, 69].includes(i)) band(f, 32.91, 1.58, 0.51, 0xe2e1d9)
    }
    if ([59, 66, 69, 39].includes(i)) {
      pane(f, 0, 26.42, 0.063, f.w, 3.8, 0x43484b, n, 1)
      for (let u = 1.24; u < f.w; u += 5.4) f.box(u - f.w / 2, 24.92, 0.117, 0.36, 5.41, 0.53, 0xaca89e)
      band(f, 30.11, 0.36, 0.49, 0xb4b5ac)
    }
  }
  // The light well separates the terrace and the eastern office wing.
  const well = frame(563.4, -176.3, -0.01)
  well.box(0, 25.87, 0, 10.7, 0.61, 23.25, 0xb1ab9d)
  for (let j = -4; j <= 4; j++) well.box(0.21, 26.48, j * 2.36, 9.2, 0.057, 0.11, 0x948a78)
  const f = frame(550.5, -176.1, 0)
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++) {
      const u = i * 3.94,
        v = j * 3.66
      f.box(u, 30.29, v, 3.37, 0.078, 3.16, 0xbcb9ad)
      f.box(u, 30.36, v, 2.87, 0.051, 2.78, 0xd6d1c8)
    }
}
// Low pavilion in front of the Galeries. Its rear edge is flush with
// the podium and the three exposed faces address the forecourt.
function pavilion(faces) {
  for (const [i, x, z] of [
    [0, 1, 0],
    [3, 0, -1],
    [13, -1, 0],
  ]) {
    const f = front(faces, i, x, z)
    curtain(f, 27.59, 3.82, 8, 1, 0x455362)
    for (const u of [-4.8, 4.8]) f.box(u, 26.61, 0.19, 0.39, 5.56, 0.42, ivory)
    band(f, 31.41, 0.61, 0.38, 0xaaa495)
    if (i === 3) {
      bay(f, 0, 27.59, 3.62, 2.82, 4, 1, metal, 0.247)
      f.box(0, 30.55, 0.94, 6.23, 0.215, 1.96, sand)
      for (const u of [-2.89, 2.89]) post(...f.point(u, 27.1, 1.66), 0.081, 3.45, metal)
      for (const u of [-0.11, 0.11]) f.box(u, 28.43, 0.43, 0.032, 0.76, 0.062, cream)
    }
  }
}
function mall(faces) {
  for (let i of [171, 181, 182, 183, 185, 187, 189]) {
    const f = front(faces, i, 0, -1)
    const h = i === 171 ? 45.81 : 46.92
    const n = Math.max(1, Math.round(f.w / 4.18))
    for (let j = 0; j < 6; j++) {
      const y = 27.24 + 3.11 * j
      band(f, y, 0.057, 0.147, 0x827f7b)
      if (i !== 171 && j >= 2) {
        pane(f, 0, y + 0.28, 0.06, f.w, 2.01, 0x57616b, n * 3, 1)
        for (let k = 0; k < n; k++) {
          const u = f.w * ((k + 0.5) / n - 0.5)
          f.box(u, y, 0.138, 0.327, 3.11, 0.32, ivory)
          for (let v of [-1, 1])
            f.box(u + (f.w / n) * v * 0.246, y + 0.24, 0.121, 0.072, 2.16, 0.115, 0x989793)
        }
        band(f, y + 2.32, 0.77, 0.23, 0xc4bdb1)
      }
    }
    band(f, h - 0.33, 0.35, 0.47, i === 171 ? 0xa8a6a2 : cream)
    if (i === 171) {
      for (let u of sides) f.box(u * 15.19, 26.59, 0.46, 0.85, 19.62, 0.94, 0x8a8b88)
      nameplate(f, 0.1, 41.61, 0.27, 26.7, 1.76, 'GALERIES LAFAYETTE', 0xf5f4e8)
      curtain(f, 27.2, 4.18, 19, 1)
    } else if (i > 181) {
      curtain(f, 32.79, 3.32, n * 3, 1)
      band(f, 36.1, 0.31, 1.21, sand)
    }
  }
  const f = frame(448, -58, 0.198)
  for (let i = 0; i < 7; i++) vent(f, 11 + i * 3.43, 46.92, 3.72, 2.4, 3.05)
  for (let u of [-46, -32, -17]) {
    for (let j = 0; j < 2; j++) vent(f, u + j * 3.16, 46.92, 1, 2.5, 4.26)
  }
  for (let v of [-4, -3.48, -3.12]) {
    f.box(-9, 47.01, v, 84.2, 0.33, 0.264, 0xaaa8a0)
    for (let i = 0; i < 22; i++) f.box(i * 3.9 - 50, 47.28, v, 0.127, 0.094, 0.33, 0xe7ddd1)
  }
  const g = frame(518.56, -55.8, 0.198)
  for (let i = -2; i <= 2; i++) vent(g, i * 3.8, 48.61, 0.33, 2.63, 2.99)
}
const modelled = {
  B106852: residence,
  B106853: mairie,
  B106870: mercure,
  B106883: offices,
  B106866: patio,
  B106856: mall,
  B106855: pavilion,
}
export function pongeBuilding(id, faces) {
  const build = modelled[id]
  if (!build) return false
  const city = id === 'B106853'
  for (let i = 0; i < faces.length; i++) {
    const [type, rs] = faces[i],
      r = rs[0]
    if (type === 'G' || type === 'modelled') continue
    if (build === residence && [38, 39, 40].includes(i)) continue
    if (build === mall) {
      if (oldGlazing(type, rs)) continue
      if (type === 'W' && !(i >= 171 && i <= 189 && i !== 175 && i !== 176 && i !== 177 && i !== 178))
        continue
      if (type === 'R' && ![105, 106, 119, 112].includes(i)) continue
      if (type !== 'R' && type !== 'W') continue
    }
    if (type === 'W' || type === 'S') {
      face(
        rs,
        city
          ? i <= 41
            ? 0xb7b6aa
            : 0xcccbc1
          : build === mall && i === 171
            ? 0x868790
            : build === patio
              ? 0xd1d0c7
              : build === residence
                ? 0xd2c7b9
                : ivory,
      )
    } else if (type === 'R') {
      const tile = (city && [5, 15, 22].includes(i)) || (build === mercure && i === 6)
      const col = tile
        ? i === 5
          ? 0xd3baa7
          : 0xbd816d
        : city && i === 18
          ? 0xb7a69a
          : build === patio
            ? 0xd8d3c5
            : build === residence
              ? 0xb4ab9f
              : 0xafa99f
      const rings = build === mercure && i === 6 ? [...rs, mercureCourt(r[0][1])] : rs
      polygon(rings, plane, col, tile ? 87 : 86, tile && i === 5 ? () => [1, -62] : texture)
      if (
        r.length > 2 &&
        !tile &&
        Math.max(...r.map((v) => v[1])) - Math.min(...r.map((v) => v[1])) < 0.04 &&
        ((build === pavilion && i === 6) ||
          (build === residence && i === 7) ||
          (build === offices && i === 0) ||
          (build === mercure && i === 4) ||
          (build === patio && i === 15) ||
          (city && [23, 7].includes(i)) ||
          (build === mall && i === 119))
      ) {
        coping(r, r[0][1], sand)
      }
    }
    if (build === mall) faces[i] = ['modelled', rs]
  }
  build(faces)
  tier(0)
  // Preserve the existing Polygone canopy, the west entrance and the rest of its surveyed envelope.
  return build !== mall
}
