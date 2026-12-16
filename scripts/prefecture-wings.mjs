import { tier, lathe, beam, sin, pi } from './mesh.mjs'
import {
  elevation,
  course,
  column,
  windowBay,
  balcony,
  panelDoor,
  both,
  ivory,
  buff,
  iron,
} from './dressed-stone.mjs'
import { letters } from './signs.mjs'

const stone = 0xe5d7bd
function principal(f, count, ganges = false) {
  const b = f.box
  b(0, 45.126, 0.037, f.w, 3.102, 0.119, 0xb3a592, 250)
  if (!ganges) for (let i = 0; i < 10; i++) b(0, 48.25 + 0.469 * i, 0.035, f.w, 0.428, 0.155, stone, 250)
  for (let y of [48.13, 52.966, 53.316, 60.079]) b(0, y, 0.111, f.w, 0.167, 0.329, ivory)
  course(f, 61.256, f.w, 0, 0, true)
  for (let s of both) {
    const u = s * (f.w * 0.5 - 0.527)
    b(u, 48.26, 0.088, 0.853, 12.767, 0.181, buff, 250)
    b(u, 59.51, 0.149, 1.042, 0.406, 0.231, ivory)
    b(u, 59.28, 0.203, 0.925, 0.197, 0.238, stone)
  }
  for (let i = 0; i < count; i++) {
    const k = i - (count - 1) / 2,
      x = (k * (f.w - 0.715)) / count
    if (!ganges || k !== 0)
      windowBay(f, x, 48.54, 0.143, 1.854, 3.475, ganges ? 'bars' : 'cap', 0x495153, 0x817971)
    windowBay(
      f,
      x,
      53.944,
      0.129,
      1.929,
      4.398,
      ganges ? 'plain' : i % 2 ? 'cap' : 'gable',
      0x5b6367,
      0x938b7e,
    )
    if (ganges) {
      b(x, 58.536, 0.095, 2.269, 0.223, 0.17, ivory)
      b(x, 58.674, 0.187, 0.32, 0.739, 0.239, buff)
      for (let a = 0; a < 3; a++) b(x, 59.348 - 0.128 * a, 0.226, 0.527 - 0.065 * a, 0.088, 0.214, ivory)
    } else {
      for (let t = -4; t <= 4; t++) b(x + 0.192 * t, 53.944, 0.218, 0.061, 4.403, 0.053, 0xc5bdac)
      for (let t = 0; t < 2; t++) b(x, 55.22 + 1.584 * t, 0.236, 1.875, 0.068, 0.077, ivory)
    }
  }
}
function cambaceres() {
  const f = elevation([-232.65, -351.57], [-233.57, -320.09]),
    b = f.box
  principal(f, 7, true)
  const y = 48.057
  for (let i = 0; i < 3; i++)
    b(0, y - i * 0.156 - 0.4, 0.711 + i * 0.162, 3.991, 0.408, 1.59 + i * 0.322, stone)
  panelDoor(f, 0, y, 0.202, 3.768, 4.596, 0xa39984)
  for (let s of both) {
    const x = s * 2.508
    for (let j of both) {
      column(f, x + j * 0.396, y, 0.604, 4.899, 0.334)
      b(x + j * 0.396, 47.17, 0.572, 0.715, 0.968, 0.794, buff, 250)
    }
    b(s * 3.402, 47.2, 0.074, 0.613, 5.859, 0.33, stone, 250)
    b(s * 3.402, 52.7, 0.137, 0.824, 0.207, 0.52, ivory)
    b(s * 3.402, 53.405, 0.144, 0.472, 6.61, 0.234, buff, 250)
  }
  // Raised panels in the old stone doorway, with a central carved boss.
  for (let s of both) {
    for (let y of [48.87, 50.131, 51.681]) {
      b(s * 0.893, y, 0.374, 1.089, 0.649, 0.074, 0xc5b8a3)
      b(s * 0.893, y + 0.082, 0.425, 0.931, 0.483, 0.051, 0xa49987)
    }
  }
  lathe(
    ...f.point(0, 51.476, 0.409),
    [
      [0.049, 0],
      [0.247, 0.316],
      [0.216, 0.527],
      [0, 0.678],
    ],
    0x83725d,
    9,
  )
  b(0, 52.834, 0.345, 6.917, 0.588, 0.86, stone)
  letters(f, 0, 52.945, 0.816, 3.996, 0.339, 99, 0x665748)
  course(f, 53.36, 7.34, 0, 0.586)
  balcony(f, 0, 53.932, 1.083, 7.218)
  for (const s of both)
    for (let i = 0; i < 9; i++) b(s * 3.584, 53.975, 0.066 + i * 0.116, 0.045, 0.824, 0.031, iron)
}
function office(f, count, h, base, inner = false) {
  const b = f.box,
    w = f.w
  const levels = h - base > 15.6 ? 4 : h - base > 10 ? 3 : 2
  const dy = (h - base - 0.56) / levels,
    pitch = w / count
  b(0, h - 0.613, 0.075, w, 0.346, 0.278, 0xc6bdae, 250)
  b(0, h - 0.235, 0.096, w + 0.083, 0.159, 0.34, 0xf2e5ce)
  for (let i = 0; i < levels; i++) {
    const y = base + dy * i
    b(0, y + 0.12, 0.038, w, 0.228, 0.172, 0xc2b39c)
    for (let j = 0; j < count; j++) {
      const x = pitch * (j - (count - 1) * 0.5)
      windowBay(
        f,
        x,
        y + 0.784,
        0.094,
        Math.min(pitch * 0.568, 1.689),
        dy - 1.296,
        !i && !inner ? 'bars' : 'plain',
        0x576064,
        0xb7b3a9,
      )
    }
  }
  for (let s of both) {
    b(s * (w / 2 - 0.244), base - 0.248, 0.064, 0.359, h - base - 0.366, 0.137, ivory)
    beam(
      f.point(s * (w / 2 - 0.292), base - 0.377, 0.187),
      f.point(s * (w / 2 - 0.292), h - 0.498, 0.187),
      0.059,
      0x938d81,
      7,
    )
  }
}
function fence(a, b, gate = false) {
  const f = elevation(a, b),
    p = f.point
  const n = Math.round(f.w / 0.146),
    c = 0x3b4341
  for (let j = 0; j <= n; j++) {
    const u = f.w * (j / n - 0.5),
      y = f.grade(u, 0),
      door = gate && f.w / 2 - u < 3.923
    const h = door ? 2.54 + 0.31 * sin((pi * (f.w / 2 - u)) / 3.923) : 2.54
    f.box(u, y + (door ? 0.05 : 0.54), 0, 0.039, h - (door ? 0.04 : 0.53), 0.042, c)
    if (!door) f.box(u, y - 0.573, 0, f.w / n + 0.006, 1.166, 0.271, buff, 250)
    if (j < n)
      for (let o of [0.507, 2.264]) beam(p(u, y + o), p(u + f.w / n, f.grade(u + f.w / n, 0) + o), 0.036, c)
    if (j % 18 === 0) f.box(u, y, 0.01, 0.096, 2.651, 0.119, c)
  }
  if (gate)
    for (let d of [0.167, 3.944]) {
      const u = f.w / 2 - d,
        y = f.grade(u)
      f.box(u, y - 0.37, 0, 0.491, 3.164, 0.516, stone, 250)
      f.box(u, y + 2.763, 0, 0.687, 0.167, 0.647, ivory)
      lathe(
        ...p(u, y + 2.93),
        [
          [0.129, 0],
          [0.203, 0.14],
          [0.157, 0.254],
          [0, 0.319],
        ],
        stone,
        12,
      )
    }
}
export function prefectureElevations(faces) {
  tier(1)
  cambaceres()
  for (const [a, b, n] of [
    [[-231.59, -319.59], [-232.01, -310.33], 2],
    [[-178.44, -305.26], [-176.71, -314.56], 2],
    [[-174.65, -314.53], [-169.57, -341.45], 6],
  ])
    principal(elevation(a, b), n)
  // Rue Bonnier-d’Alco bends around the rear block. Each return has
  // its own coursing and measured height. The low gallery fronts the court.
  for (const [a, b, n, cap, base] of [
    [[-231.67, -384.72], [-232.36, -372.87], 4, 61.24, 45.22],
    [[-219.72, -384.19], [-231.67, -384.72], 4, 61.24, 45.24],
    [[-209.68, -381.46], [-219.75, -383.47], 3, 51.38, 45.58],
    [[-203.55, -380.99], [-219.8, -381.59], 5, 61.24, 45.75],
    [[-198.58, -378.79], [-203.9, -378.97], 2, 61.2, 46.293],
    [[-180.46, -374.64], [-198.74, -380.14], 6, 61.2, 46.95],
    [[-164.12, -369.85], [-174.81, -373.06], 4, 61.2, 47.15],
    [[-166.23, -358.64], [-164.12, -369.85], 4, 61.2, 47.15],
    [[-177.88, -359.06], [-166.23, -358.64], 4, 61.2, 47.25],
    [[-230.17, -365.76], [-177.75, -363.76], 16, 63.21, 47.68],
    [[-229.53, -365.74], [-229.95, -352.32], 4, 54.36, 46.8],
    [[-197.22, -345.37], [-196.48, -361.76], 5, 54.36, 47.95],
    [[-170.38, -341.97], [-199.7, -343.62], 9, 54.36, 47.62],
  ])
    office(elevation(a, b), n, cap, base)
  const yard = elevation([-170.41, -341.49], [-204.93, -343.51])
  for (let j = -3; j <= 3; j++) windowBay(yard, j * 4.609, 55.476, 0.108, 1.976, 3.943, 'cap')
  course(yard, 61.212, yard.w, 0, 0, true)
  course(elevation([-210.77, -350.74], [-232.65, -351.57]), 61.262)
  const north = elevation([-210.77, -350.74], [-232.65, -351.57])
  for (let i = -2; i <= 2; i++) windowBay(north, i * 4.106, 55.187, 0.129, 1.742, 3.857, 'cap')
  // Parapet around the low service terrace and the set-back flat roof.
  for (let [a, b, y] of [
    [[-196.48, -361.76], [-197.22, -345.37], 54.36],
    [[-170.38, -341.97], [-199.7, -343.62], 54.36],
    [[-228.92, -365.07], [-178.33, -363.21], 63.21],
    [[-203.9, -378.97], [-222.18, -379.59], 66.19],
  ]) {
    const e = elevation(a, b)
    e.box(0, y - 0.191, 0, e.w, 0.362, 0.191, 0xc9c2b3, 250)
    e.box(0, y + 0.164, 0, e.w, 0.066, 0.254, 0xe0d7c4)
  }
  fence([-169.89, -341.27], [-166.61, -358.94], true)
  fence([-231.85, -351.37], [-231.2, -374.22])
  tier(0)
  // Keep the small southern light well and the clock pavilion independent.
  return faces.map(([k, rings]) => {
    if (k !== 'W') return [k, rings]
    if (rings[0].every(([x, y, z]) => x > -202 && x < -188 && z > -333 && z < -317)) return [k, rings]
    return ['S', rings]
  })
}
