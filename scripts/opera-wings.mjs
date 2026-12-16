import { frame, quad, tri, beam, lathe, tint, cos, sin, pi, g, tier } from './mesh.mjs'
import {
  elevation,
  course,
  pediment,
  column,
  windowBay,
  balcony,
  panelDoor,
  wallLight,
  both,
  ivory,
  buff,
  reveal,
  iron,
} from './dressed-stone.mjs'
import { letters } from './signs.mjs'

const axis = frame(-12.76, 23.4, 0.707),
  wall = (a, b) => elevation(axis.p(...a), axis.p(...b))
const limestone = 0xe2cfb2,
  casement = 0xd0cec3,
  green = 0x28534c

function plinth(f, cap) {
  const b = f.box
  b(0, 29.94, 0.019, f.w, 4.54, 0.116, 0xbba995, 250)
  b(0, 34.34, 0.076, f.w, 0.284, 0.304, ivory)
  for (let j = 0; j < 10; j++)
    b(0, 34.64 + j * 0.611, 0.003, f.w, 0.559, 0.139, j % 3 === 1 ? 0xe0ceb4 : limestone, 250)
  course(f, 40.86)
  b(0, 41.434, 0.08, f.w, 0.173, 0.276, ivory)
  b(0, cap - 1.46, 0.044, f.w, 0.84, 0.17, buff, 250)
  b(0, cap - 1.57, 0.11, f.w, 0.123, 0.302, ivory)
  course(f, cap - 0.636, f.w, 0, 0, true)
  for (const s of both) {
    const u = (f.w / 2 - 0.55) * s
    b(u, 41.55, 0.079, 1.046, cap - 43.071, 0.19, buff, 250)
    for (let j = 0; j < (cap - 42.9) / 0.58; j++)
      b(u, 41.6 + 0.58 * j, 0.14, j % 2 ? 0.95 : 1.1, 0.518, 0.201, ivory, 250)
    b(u, 34.59, 0.096, 1.03, 6.26, 0.181, buff, 250)
  }
}
function urn(f, u, y, v) {
  lathe(
    ...f.point(u, y, v),
    [
      [0.33, 0],
      [0.32, 0.15],
      [0.171, 0.28],
      [0.32, 0.45],
      [0.384, 0.711],
      [0.331, 0.79],
      [0.244, 0.91],
      [0.319, 0.991],
      [0.178, 1.074],
      [0.124, 1.27],
      [0, 1.36],
    ],
    buff,
    12,
  )
}
function portal(f, u, y, v, salle = false) {
  const b = f.box,
    top = y + 4.81
  b(u, y, v + 0.12, 2.38, 4.46, 0.134, reveal)
  panelDoor(f, u, y, v + 0.212, 2.2, 3.54, green)
  for (let j = -9; j <= 9; j++) b(u + j * 0.11, y + 3.51, v + 0.313, 0.034, 0.806, 0.045, green)
  b(u, y + 3.448, v + 0.297, 2.12, 0.102, 0.136, 0x92a092)
  for (const s of both) {
    const x = u + s * 1.69
    b(x, y - 0.15, v + 0.153, 1.03, 1.6, 0.707, limestone, 250)
    b(x, y + 1.416, v + 0.21, 1.16, 0.16, 0.82, ivory)
    column(f, x, y + 1.53, v + 0.398, 3.249, 0.308)
    for (let i = 0; i < 3; i++) b(x, y + 1.696 + 0.433 * i, v + 0.315, 0.763, 0.263, 0.834, buff)
    wallLight(f, u + s * 2.65, y + 3.64, v + 0.128)
  }
  b(u, top - 0.481, v + 0.229, 2.53, 0.46, 0.304, ivory)
  if (salle) letters(f, u, top - 0.39, v + 0.405, 1.97, 0.266, 97, 0x675645)
  course(f, top, 4.64, u, v + 0.328)
  b(u, top + 0.562, v + 0.282, 4.29, 0.735, 0.704, buff, 250)
  for (let j = -3; j <= 3; j++) b(u + j * 0.632, top + 0.644, v + 0.639, 0.243, 0.539, 0.17, ivory)
  pediment(f, u, top + 1.493, v + 0.627, 5.103, 0.965)
  const steps = Math.max(1, Math.round((y - f.grade(u, 1.51)) / 0.166))
  for (let j = 0; j < steps; j++) {
    let d = 1.01 + j * 0.322
    b(u, y - 0.59 - j * 0.164, v + d / 2, 2.846, 0.59, d, tint(ivory, 1 - 0.027 * j))
  }
}
function artists(f, x) {
  let y = 32.55
  panelDoor(f, x, y, 0.203, 1.63, 1.994)
  f.box(x + 1.338, y + 1.099, 0.139, 0.79, 1.042, 0.107, ivory)
  for (let i = 0; i < 6; i++)
    f.box(x + 1.338, y + 1.71 - 0.093 * i, 0.204, i % 3 ? 0.36 : 0.577, 0.026, 0.02, iron)
  for (let j = 0; j < 6; j++) {
    let a = j === 0 ? -1.24 : j * 0.98,
      b = (j + 1) * 0.98,
      h = j === 0 ? y : y - (j - 1) * 0.136,
      k = j === 0 ? y : h - 0.136
    const p = (u, t, r) => f.point(x + u, (u === a ? h : k) + t, r)
    for (let i = 0; i < 8; i++)
      quad(
        p(a, 0, 0.18 + i * 0.188),
        p(b, 0, 0.18 + i * 0.188),
        p(b, 0, 0.37 + i * 0.188),
        p(a, 0, 0.37 + i * 0.188),
        i % 2 ? 0x866952 : 0x795943,
      )
    quad(p(a, 0, 1.683), p(b, 0, 1.683), p(b, -0.46, 1.683), p(a, -0.46, 1.683), 0x887461)
    for (let d of [0.236, 1.65]) {
      beam(p(a, 0, d), p(a, 0.901, d), 0.027, iron)
      for (let t of [0.351, 0.91]) beam(p(a, t, d), p(b, t, d), 0.032, iron)
      if (j === 5) beam(p(b, 0, d), p(b, 0.91, d), 0.027, iron)
    }
  }
  for (let j = 0; j < 3; j++)
    f.box(x - 1.391 - j * 0.322, y - 0.57 - 0.163 * j, 0.93, 0.336, 0.408, 1.5, buff)
}
// Bay centres digitised from the rue des Étuves elevation (CAUE 34, p.7).
// The street falls below the main sill, exposing the basement progressively.
function flank(west) {
  const f = west ? wall([-17.88, 11.03], [-21.92, 63.68]) : wall([21.53, 63.23], [17.61, 11.09])
  const b = f.box,
    cap = west ? 51.04 : 51.42
  plinth(f, cap)
  const center = west ? 0 : 1.64
  for (const s of both) {
    const span = f.w / 2 - s * center - 4.175
    for (let j = 0; j < 5; j++) {
      const u = center + s * (3.563 + (span * (j + 0.5)) / 5),
        y = f.grade(u)
      windowBay(f, u, 34.994, 0.147, 2.645, 5.04, 'arch', 0x748084, casement)
      windowBay(f, u, 42.141, 0.086, 1.891, 4.433, j % 2 ? 'cap' : 'gable', 0x52616b, casement)
      balcony(f, u, 42.141, 0.326, 2.028)
      if (j % 2) {
        const p = f.point
        for (let k = 0; k < 12; k++) {
          let at = (i, t) => p(u + 1.39 * cos((pi * i) / 12), 47.03 + t + 0.527 * sin((pi * i) / 12), 0.387)
          quad(at(k, 0), at(k + 1, 0), at(k + 1, 0.188), at(k, 0.188), ivory)
        }
      }
      if (west && s === 1 && j === 2) artists(f, u)
      else if (y < 33.68) {
        const h = Math.min(1.809, 34.17 - y - 0.14)
        windowBay(f, u, 34.192 - h, 0.146, 1.21, h, 'bars', 0x38484a)
      }
    }
    for (let j = 0; j < 13; j++)
      b(center + s * 3.068, 41.58 + 0.598 * j, 0.158, j % 2 ? 1.016 : 0.927, 0.521, 0.394, limestone, 250)
    column(f, center + s * 1.491, 41.818, 0.32, 5.087, 0.276)
    b(center + s * 1.552, 41.568, 0.344, 1.016, 0.482, 0.701, ivory)
  }
  b(center, 34.52, 0.118, 6.675, 6.338, 0.181, buff, 250)
  portal(f, center, f.grade(center, 1.04) + 0.312, 0.139)
  windowBay(f, center, 42.145, 0.161, 2.296, 4.156, 'cap', 0x42505a, casement)
  balcony(f, center, 42.15, 0.611, 3.07)
  course(f, 46.97, 4.291, center, 0.18, true)
  b(center, 47.553, 0.182, 3.979, 0.754, 0.515, buff, 250)
  for (let i = -5; i <= 5; i++) b(center + i * 0.336, 47.63, 0.458, 0.133, 0.59, 0.135, ivory)
  const front = west ? wall([-18.63, 2.39], [-18.77, 10.98]) : wall([18.72, 11], [18.21, 2.26])
  plinth(front, 53.68)
  windowBay(front, 0, 34.971, 0.135, 2.281, 3.835, 'cap', 0x4c5a5d, casement)
  windowBay(front, 0, 42.16, 0.117, 3.84, 6.967, 'arch', 0x606c70, casement)
  balcony(front, 0, 42.1, 0.517, 4.08)
  for (let s of both) {
    column(front, s * 2.504, 41.724, 0.297, 7.745, 0.319)
    urn(front, s * 3.626, 53.69, 0)
  }
  course(front, 49.59, 6.57, 0, 0.146, true)
  pediment(front, 0, 52.33, 0.211, 7.294, 1.16)
  const tail = west ? wall([-21.76, 64.32], [-22.82, 75.99]) : wall([22.78, 76.02], [22.07, 64.39])
  plinth(tail, 51.48)
  for (let i of [-1, 0, 1]) {
    const u = i * 2.552
    windowBay(tail, u, 35.142, 0.132, 1.494, 2.77, 'cap')
    windowBay(tail, u, 39.131, 0.143, 1.338, 1.048)
    windowBay(tail, u, 42.19, 0.134, 1.726, 4.492, 'cap', 0x637173, casement)
    windowBay(tail, u, 32.248, 0.149, 1.201, 1.383, 'bars')
  }
  for (let i of [-3, -1, 1, 3]) column(tail, i * 1.275, 41.944, 0.228, 5.42, 0.235)
  course(tail, 47.44, 8.799, 0, 0.127, true)
  balcony(tail, 0, 42.03, 0.588, 8.386)
}
function crest(f) {
  const p = f.point
  f.box(0, 50.561, 0, 5.2, 0.396, 0.787, buff, 250)
  for (let s of both) {
    urn(f, s * 2.51, 50.864, 0.144)
    for (let i = 0; i < 7; i++) {
      const x = s * (0.7 + i * 0.161),
        t = 52.082 + 0.116 * i
      beam(p(x, 51.073, 0.33), p(x + s * 0.699, t, 0.396), 0.117, limestone)
    }
  }
  const oval = (i, r, d) => p(cos((i * pi) / 12) * r, 51.771 + sin((i * pi) / 12) * r * 1.223, d)
  for (let i = 0; i < 24; i++) {
    tri(p(0, 51.77, 0.677), oval(i, 0.764, 0.616), oval(i + 1, 0.764, 0.616), 0xb69d76)
    beam(oval(i, 0.789, 0.641), oval(i + 1, 0.789, 0.641), 0.118, ivory, 7)
  }
  urn(f, 0, 52.577, 0.437)
  for (let s of both) beam(p(s * 0.289, 51.312, 0.7), p(0, 52.076, 0.7), 0.074, ivory)
}
function moliere() {
  const f = wall([-14.23, 75.79], [14.16, 75.76])
  plinth(f, 50.64)
  for (let s of both) {
    const side = s < 0 ? wall([-22.82, 75.99], [-15.76, 75.88]) : wall([15.83, 75.95], [22.78, 76.02])
    plinth(side, 51.411)
    windowBay(side, 0, 42.27, 0.138, 1.826, 4.086, 'gable', 0x687375, casement)
    balcony(side, 0, 42.29, 0.47, 1.98)
    windowBay(side, 0, 35.119, 0.131, 1.67, 3.721, 'cap')
    windowBay(side, 0, 32.009, 0.163, 1.389, 1.592, 'bars')
    for (let q of both) wallLight(side, q * 1.876, 35.343, 0.168)
    urn(side, s * 2.643, 51.412, -0.144)
    for (let u of [9.56, 13.473]) column(f, s * u, 41.667, 0.372, 7.624, 0.397)
    const x = s * 11.483,
      c = s === 1 ? 0x58417c : 0xa34e71
    f.box(x, 41.96, 0.438, 2.938, 7.059, 0.053, c)
    for (let j = 0; j < 2; j++) f.box(x, 42.081 + 6.93 * j, 0.439, 3.12, 0.052, 0.131, iron)
    for (let j = 0; j < 5; j++)
      beam(
        f.point(x - 1.22, 46.4 + j * 0.365, 0.49),
        f.point(x + 1.221, 47.33 + j * 0.365, 0.49),
        0.065,
        tint(c, 1.38),
      )
    letters(f, x, 45.561, 0.501, 2.485, 0.311, 98, ivory)
    letters(f, x, 45.088, 0.501, 2.018, 0.295, 97, ivory)
  }
  for (let i of [-1, 0, 1]) {
    const u = i * 6.34
    portal(f, u, 32.014, 0.061, i === -1)
    windowBay(f, u, 41.894, 0.126, 4.294, 7.15, 'arch', 0x5d686b, casement)
    balcony(f, u, 41.858, 0.588, 4.916)
    for (let s of both) {
      const x = u + s * 2.344,
        p = f.point
      beam(p(x, 41.74, 0.562), p(x, 45.68, 1.37), 0.042, 0xb9a784)
      for (let j = 0; j < 3; j++) {
        const t = j * 0.274
        const a = (dy, w) => p(x + w * 0.834, 45.647 - w * 0.46 + dy, 1.367 + dy * 0.217 + w * 0.638)
        quad(
          a(0.0, t),
          a(0, t + 0.268),
          a(-1.764, t + 0.268),
          a(-1.764, t),
          [0x2c487c, 0xf1efe5, 0xb24842][j],
        )
      }
    }
  }
  for (let i of [-1, 1]) column(f, i * 3.17, 41.61, 0.334, 7.993, 0.381)
  crest(f)
}
export function theatreElevations(faces) {
  tier(1)
  flank(true)
  flank(false)
  moliere()
  tier(0)
  return faces.map(([k, rings]) => {
    if (k !== 'W') return [k, rings]
    for (const r of rings) for (const p of r) if (p[1] < 31) p[1] = Math.min(p[1], g(p[0], p[2]) - 0.47)
    return ['S', rings]
  })
}
