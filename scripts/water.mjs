import { frame, post, lathe, g, tau, cos, sin, quad, tier, beam } from './mesh.mjs'

// A core of water, atomised plume and separate droplets. Single instant
// in the cycle. Each nozzle follows the local height of the paving.
export function jet(x, z, h, y = g(x, z), radius = 0.043, flush = false) {
  const phase = x * 6.33 + z * 3.46
  const water = 0xc2dde1
  if (!flush) {
    post(x, y - 0.038, z, 0.213, 0.08, 0x62625d, 10)
    post(x, y + 0.043, z, 0.109, 0.016, 0xb7b7aa, 10)
    post(x, y + 0.059, z, 0.067, 0.015, 0x354046, 10)
  } else post(x, y + 0.056, z, 0.024, 0.009, 0x404245, 7)
  let center = (t) => [
    x + h * t * t * 0.03 + radius * sin(phase + t * 13) * t,
    y + 0.08 + t * h,
    z + radius * t * sin(phase * 3 + t * 18),
  ]
  for (let i = 0; i < 6; i++) {
    const t = i / 7
    beam(center(t), center(t + 0.146), radius * (1.1 - t * 0.47), i % 2 ? water : 0xa1c7d0, 6)
  }
  tier(3)
  for (let i = 0; i < 4; i++) {
    const a = 0.7854 * i + phase,
      dx = cos(a),
      dz = sin(a)
    const p = (t, side) => {
      let [x, y, z] = center(t)
      let w = side * (radius * 1.62 + h * t * t * 0.104)
      return [x + w * dx, y, z + w * dz]
    }
    for (let n = 0; n < 5; n++) {
      let t = n * 0.2
      quad(p(t, -1), p(t, 1), p(t + 0.2, 1), p(t + 0.2, -1), water, 32, 0, t, 1, t + 0.2)
    }
    const base = (t, s) => [x + t * dx - s * dz, y + 0.067 + (1 - Math.abs(t)) * 0.24, z + t * dz + s * dx]
    quad(base(-0.71, -0.16), base(0.71, -0.16), base(0.06, 0.19), base(-0.06, 0.19), water, 32)
  }
  tier(2)
  for (let i = 1; i < 25; i++) {
    const a = phase + i * 2.399,
      t = 0.86 + 0.2 * cos(a * 11.8) - 0.001 * i * i,
      r = 0.028 * i * h * 0.046 + 0.092 * h * (1 - t)
    const [px, py, pz] = center(t),
      dx = r * cos(a),
      dz = r * sin(a)
    beam(
      [px + dx, py, pz + dz],
      [px + dx + 0.012, py + 0.046 + 0.045 * sin(i * 7), pz + dz],
      0.014,
      0xe6f1f2,
      3,
    )
  }
  tier(0)
}
export function esplanade() {
  const f = frame(129.22, -146, 0.151)
  for (let i = -10; i <= 10; i++)
    for (let j = -1; j <= 1; j++) {
      const h = 0.24 + 2.76 * (0.5 + 0.5 * cos(i * 0.69 + j * 1.23))
      jet(...f.p(i * 0.872, j * 1.24), h)
    }
  for (let i = 0; i < 70; i++) jet(...f.p(0, -5.48 - i * 2.968), 0.26 + 1.14 * (0.5 + 0.5 * sin(i * 0.74)))
}

export function thessalie() {
  const x = 996.3,
    z = 28.2,
    y = g(x, z)
  const bronze = 0x526458,
    edge = 0xb8a98f,
    ledge = 0xd5c6ae
  lathe(
    x,
    y,
    z,
    [
      [8.48, -0.33],
      [8.48, 0.16],
      [8.15, 0.16],
      [8.15, 0.32],
      [8, 0.38],
      [7.99, 0.61, ledge],
      [7.57, 0.61, ledge],
      [7.53, 0.48],
      [0, 0.48, 0x759d9d, 7],
    ],
    edge,
    72,
  )
  lathe(
    x,
    y,
    z,
    [
      [2.58, 0.42],
      [2.49, 0.61],
      [2.26, 0.69],
      [1.88, 0.87],
      [1.8, 1.07],
      [0, 1.07],
    ],
    edge,
    36,
  )
  lathe(
    x,
    y,
    z,
    [
      [0.83, 1.03],
      [0.72, 1.37],
      [0.34, 1.61],
      [0.34, 2.93],
      [0.57, 3.31],
      [1.94, 3.68],
      [2.08, 3.94],
      [2.16, 4.06],
      [2.14, 4.18],
      [0, 4.14, 0x789490, 7],
    ],
    bronze,
    48,
  )
  for (let i = 0; i < 3; i++) {
    let a = (i * tau) / 3
    const f = frame(x - sin(a) * 0.93, z + cos(a) * 0.93, a),
      p = (u, h, v = 0) => f.point(u, y + h, v)
    jet(...f.p(0, 2.1), 1.18, y + 0.472, 0.085)
    lathe(
      ...p(0, 1.07),
      [
        [0.245, 0.85],
        [0.298, 1.03],
        [0.191, 1.32],
        [0.321, 1.78],
        [0.228, 1.89],
        [0.115, 1.95],
        [0.109, 2.1],
      ],
      bronze,
      12,
    )
    lathe(
      ...p(0.018, 3.04, 0.058),
      [
        [0.097, -0.02],
        [0.175, 0.174],
        [0.164, 0.34],
        [0, 0.427],
      ],
      bronze,
      12,
    )
    for (let s of [-1, 1]) {
      const A = p(s * 0.17, 2.11),
        K = p(s * 0.16, 1.62, 0.14 * s),
        F = p(s * 0.21, 1.14, -0.062 * s)
      beam(A, K, 0.14, bronze, 9)
      beam(K, F, 0.105, bronze, 9)
      beam(F, p(s * 0.2, 1.12, 0.187), 0.085, bronze, 9)
      const E = p(s * 0.48, 3.11, 0.02)
      beam(p(s * 0.218, 2.85), E, 0.108, bronze, 9)
      beam(E, p(s * 0.39, 3.67, -0.07), 0.091, bronze, 9)
    }
  }
  for (let i = 0; i < 24; i++) {
    let a = (tau * i) / 24
    const p = (t) => [
      x + cos(a) * (6.89 - 5.36 * t),
      y + 0.52 + t * 0.43 + 9.44 * t * (1 - t),
      z + sin(a) * (6.89 - 5.36 * t),
    ]
    for (let j = 0; j < 17; j++) beam(p(j / 17), p((j + 1) / 17), 0.029, j % 2 ? 0xbad3d5 : 0xd4e7e2, 5)
    post(...p(0), 0.083, 0.132, bronze)
    const w = (r) => [x + cos(a) * r, z + sin(a) * r]
    const [dx, dz] = w(7.77)
    const step = frame(dx, dz, a)
    step.box(0, y + 0.606, 0, 0.445, 0.012, 0.028, 0x786b5c)
  }
}
