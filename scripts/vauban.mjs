import { ShapeUtils, Vector2 } from 'three'
import { frame, quad, tri, beam, lathe, post, g, tier } from './mesh.mjs'
import { section } from './ballon-levels.mjs'
import {
  roads,
  forks,
  boulevard,
  montmorency,
  spirale,
  valencay,
  ventadour,
  frontage,
  walkway,
  towardsJoffre,
  towardsAntigone,
  fromAntigone,
  circle,
  junction,
  laneWidth,
  edge,
} from './vauban-levels.mjs'
const concrete = 0xc6bba9,
  cap = 0xe5dccb,
  pale = 0xd5c7b5,
  metal = 0x4b5255,
  road = 0x505256,
  white = 0xf4edda
const mv = ([x, y, z], d) => [x, y + d, z],
  at = ([x, , z], y) => [x, y, z]
const between = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const surfaces = []
function facet(a, b, c, col, m) {
  // UV -62 selects the two plaza finishes in the shared paving shader.
  if (m === 89 || m === 90) {
    const uv = [m - 89, -62]
    tri(a, b, c, col, 87, uv, uv, uv)
  } else if (m === 86) tri(a, b, c, col, 86)
  else {
    // Rebase by whole tile repeats to stay in the signed UV range.
    const mid = (Math.min(a[0], b[0], c[0]) + Math.max(a[0], b[0], c[0])) / 2
    const origin = 490 + 25 * Math.round((mid - 490) / 25)
    const coords = ([x, , z]) => [(x - origin) * 0.32, (z + 159) * 0.32]
    tri(a, b, c, col, m, coords(a), coords(b), coords(c))
  }
}
function floor(p, col = concrete, m = 87, holes = []) {
  const vec = (path) => path.map(([x, , z]) => new Vector2(x, z))
  const indices = ShapeUtils.triangulateShape(vec(p), holes.map(vec))
  const vertices = p.concat(...holes)
  for (const [i, j, k] of indices) {
    const a = vertices[i],
      b = vertices[j],
      c = vertices[k]
    facet(a, b, c, col, m)
    surfaces.push([a, b, c])
  }
}
function patch(a, b, c, d, col = road, m = 86) {
  facet(a, b, c, col, m)
  facet(c, d, a, col, m)
}
function wall(a, b, h = 23.9, col = 0xb4aa97) {
  quad(a, b, at(b, h), at(a, h), col, 25)
}
function rail(a, b, posts = 1) {
  for (let h of [0.29, 0.92, 1.06]) beam(mv(a, h), mv(b, h), h > 1 ? 0.048 : 0.028, metal)
  for (let j = 0; j < posts; j++) post(...mv(between(a, b, j / posts), -0.032), 0.048, 1.1, metal, 6)
}
function railRun(line) {
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i]
    rail(a, b, Math.ceil(Math.hypot(a[0] - b[0], a[2] - b[2]) / 1.52))
  }
}
function lamp([x, y, z], height = 4.75) {
  post(x, y - 0.13, z, 0.084, height + 0.16, metal, 9, 0.052)
  post(x, y - 0.07, z, 0.161, 0.68, metal)
  lathe(
    x,
    y + height,
    z,
    [
      [0.08, 0],
      [0.312, 0.32, 0xffefd2, 24],
      [0.32, 0.381],
      [0.12, 0.53],
      [0, 0.59],
    ],
    metal,
    10,
  )
}
const apron = (a, s) => edge(a, s, 0, 0.13)
const foot = (a, s) => edge(a, s, walkway(a, s), 0.13)
function part(path, i, j, s, outer = apron) {
  return path.filter((a) => a[7] >= i && a[7] <= j).map((a) => outer(a, s))
}
function kerb(a, b, p, q, mat) {
  quad(a, b, mv(b, 0.13), mv(a, 0.13), pale)
  const u = between(mv(a, 0.13), p, 0.135),
    v = between(mv(b, 0.13), q, 0.135)
  patch(mv(a, 0.13), mv(b, 0.13), v, u, cap)
  patch(u, v, q, p, concrete, mat)
}
function lane(path) {
  const start = path === spirale || path === montmorency || path === frontage ? 2 : 1
  const marking = (a, b, u, v, h = 0.023, col = white) =>
    patch(section(a, u, h), section(b, u, h), section(b, v, h), section(a, v, h), col)
  for (let i = start; i < path.length - (path === frontage ? 1 : 0); i++) {
    const a = path[i - 1],
      b = path[i],
      k = a[7]
    patch(edge(a, -1), edge(b, -1), edge(b, 1), edge(a, 1))
    for (let s of [-1, 1]) {
      if (path === boulevard && forks.some(([n, sign]) => s === sign && k >= n && k < n + 1)) continue
      const A = edge(a, s),
        B = edge(b, s),
        P = foot(a, s),
        Q = foot(b, s)
      kerb(A, B, P, Q, path === boulevard && k < 10 ? 89 : 87)
      const bridge = (path === boulevard && k >= 9 && k < 12) || (path === spirale && k >= 10 && k < 16)
      const pit = path === valencay && k > 2 && k < 9
      if (bridge) {
        const C = mv(P, -0.79),
          D = mv(Q, -0.79)
        quad(P, Q, D, C, pale, 25)
        if (s === 1) quad(C, D, mv(foot(b, -1), -0.79), mv(foot(a, -1), -0.79), 0x948879)
        if (path !== boulevard || s < 0) {
          rail(P, Q)
          beam(mv(P, -0.19), mv(Q, -0.19), 0.115, cap)
        }
      } else wall(P, Q, Math.min(P[1] - 1.13, Q[1] - 1.13, path === ventadour ? 19.6 : 20.6))
      if (pit && s === 1 && k < 6.3) beam(P, Q, 0.092, cap)
      if (i % 14 === 0) {
        let d = s * (laneWidth(a, s) - 0.19)
        marking(a, b, d - 0.112, d + 0.112, 0.013, 0x343434)
        for (let j = -2; j < 3; j++)
          marking(a, b, d + j * 0.045 - 0.012, d + j * 0.045 + 0.013, 0.028, 0x9d9991)
      }
      if (
        path !== ventadour &&
        i % 27 === 8 &&
        !(path === valencay && k >= 5 && k < 10) &&
        !(path === boulevard && k < 10) &&
        s === -1
      )
        lamp(between(P, apron(a, s), 0.5))
    }
    const avenue = path === towardsAntigone || path === fromAntigone
    if (((path === boulevard && k >= 19) || (avenue && k >= 6) || path === frontage) && i % 6 < 3)
      for (const d of [-1, 1]) {
        const m = laneWidth(a, d) * d
        marking(a, b, m - 0.21 * d, m - 0.13 * d)
      }
    if (
      (path === boulevard && [644, 718, 813, 855].some((x) => Math.abs(x - a[0]) < 1.27)) ||
      (avenue && [659, 677, 705, 804, 862].some((x) => Math.abs(x - a[0]) < 1.24)) ||
      (path === frontage && [717, 765].some((x) => Math.abs(x - a[0]) < 1.12))
    ) {
      for (let d = -a[3] + 0.27; d < a[4] - 0.38; d += 0.66) marking(a, b, d, d + 0.35)
    }
    if (((path === boulevard && k < 2) || (path === valencay && k < 6)) && i % 5 < 3)
      marking(a, b, -0.066, 0.066)
    if (
      (path === boulevard && [6, 10, 14, 17].some((t) => k >= t && k < t + 0.14)) ||
      (path === valencay && k > 1 && k < 1.22) ||
      (path === spirale && k > 7 && k < 7.2)
    ) {
      for (let d = -1.5; d < 1.71; d += 0.56) marking(a, b, d, d + 0.34)
    }
  }
  soften(path)
}
// Bridge the two open curb returns with a shared break line. The street
// and its branches use precisely the same vertices at each T junction.
function branch(k, s, path, reverse = false) {
  const lip = part(boulevard, k, k + 1, s, edge)
  const end = reverse ? path.at(-2) : path[1],
    side = reverse ? -s : s,
    L = edge(end, -side),
    R = edge(end, side)
  const centre = between(lip[Math.floor(lip.length / 2)], section(end, 0), 0.55)
  const ring = [...lip, L, R, lip[0]]
  for (let i = 1; i < ring.length; i++) tri(centre, ring[i - 1], ring[i], road, 86)
  for (const [a, b, d] of [
    [junction(boulevard, k), R, side],
    [junction(boulevard, k + 1), L, -side],
  ]) {
    const p = foot(a, s),
      q = foot(end, d)
    kerb(edge(a, s), b, p, q, 87)
    wall(p, q, Math.min(23.9, p[1] - 1.1, q[1] - 1.1))
  }
}
function soften(path) {
  if (path === frontage || path === valencay || path === ventadour || path === montmorency) return
  const a = path.at(-1)
  function atDist(d, l, h) {
    const [x, y, z] = section(a, d, h),
      u = x + l * a[5],
      v = z + l * a[6]
    const X = 2 * Math.floor(u / 2),
      Z = 2 * Math.floor(v / 2),
      p = (u - X) / 2,
      q = (v - Z) / 2
    const ground =
      p + q < 1
        ? g(X, Z) * (1 - p - q) + p * g(X + 2, Z) + q * g(X, Z + 2)
        : g(X + 2, Z + 2) * (p + q - 1) + g(X, Z + 2) * (1 - p) + g(X + 2, Z) * (1 - q)
    return [u, Math.max(ground + 0.021, y + ((ground - y) * l) / 9), v]
  }
  for (let i = 0; i < 9; i++) {
    const p = (d, h = 0) => atDist(d, i, h),
      q = (d, h = 0) => atDist(d, i + 1, h)
    patch(p(-a[3]), q(-a[3]), q(a[4]), p(a[4]))
    for (const s of [-1, 1]) {
      const d = s * laneWidth(a, s)
      quad(p(d), q(d), q(d, 0.13), p(d, 0.13), pale)
      patch(p(d, 0.13), q(d, 0.13), q(d + s * 1.41, 0.13), p(d + s * 1.41, 0.13), concrete, 87)
    }
  }
}
function roundabout() {
  const W = montmorency.at(-1),
    NW = towardsJoffre[0],
    S = valencay[0],
    NE = fromAntigone[0],
    E = towardsAntigone[0]
  const rim = []
  function turn(path, sign, next, other, from, to, r = 14.38) {
    let a = edge(path, sign),
      p = foot(path, sign)
    rim.push(a)
    const n = Math.ceil((to - from) / 5)
    for (let i = 0; i <= n + 1; i++) {
      const t = ((from + ((to - from) * i) / n) * Math.PI) / 180
      const b = i > n ? edge(next, other) : circle(t, r)
      const q = i > n ? foot(next, other) : circle(t, r + 1.41, 0.13)
      kerb(a, b, p, q, 87)
      wall(p, q, 26.72)
      rim.push(b)
      a = b
      p = q
    }
  }
  turn(NW, 1, NE, -1, -127, -25)
  turn(NE, 1, E, -1, 2, 13)
  turn(E, 1, S, -1, 35, 106, 13.91)
  turn(S, 1, W, 1, 136, 146, 14.01)
  turn(W, -1, NW, -1, 177, 203)
  const inner = Array.from({ length: 72 }, (_, i) => circle((i * Math.PI) / 36, 7.94))
  floor(rim, road, 86, [inner])
  const planted = []
  for (let i = 0; i < 72; i++) {
    const t = (i * Math.PI) / 36,
      u = ((i + 1) * Math.PI) / 36
    const a = circle(t, 6.09, 0.17),
      b = circle(u, 6.09, 0.17)
    kerb(inner[i], inner[(i + 1) % 72], a, b, 87)
    planted.push(a)
    if (i % 3 === 1)
      patch(
        circle(t, 8.25, 0.028),
        circle(u, 8.25, 0.028),
        circle(u, 8.37, 0.028),
        circle(t, 8.37, 0.028),
        white,
      )
  }
  floor(planted, 0x73824b, 86)
  for (let i = 0; i < 20; i++)
    post(...circle((i * Math.PI) / 10, 4.79, 0.13), 0.8, 0.66 + 0.12 * Math.sin(3 * i), 0x677446, 7, 0.66)
  for (const line of [montmorency, towardsJoffre, towardsAntigone, fromAntigone]) {
    const i = line === montmorency ? line.length - 4 : 3
    for (let j = -2; j <= 2; j++) {
      const f = line[i],
        g = line[i + 1],
        u = j * 0.565
      patch(
        section(f, u - 0.17, 0.024),
        section(f, u + 0.17, 0.024),
        section(g, u + 0.17, 0.024),
        section(g, u - 0.17, 0.024),
        white,
      )
    }
  }
  floor(
    [
      ...fromAntigone.map((p) => foot(p, 1)),
      ...towardsAntigone.map((p) => foot(p, -1)).reverse(),
      circle(0.223, 15.79, 0.13),
      circle(0.038, 15.79, 0.13),
    ],
    0x74784e,
    86,
  )
  const verge = part(towardsAntigone, 0, 6, 1, foot)
  floor(
    [
      ...verge,
      [607, 26.83, -218.13],
      [578, 27.35, -216.12],
      [548, 27.96, -214.69],
      [539.7, 27.98, -211.3],
      [532, 27.52, -212],
      [528, 28.31, -223],
      circle(1.77, 15.32, 0.13),
      circle(1.3, 15.32, 0.13),
      circle(1, 15.32, 0.13),
      circle(0.611, 15.32, 0.13),
    ],
    0x878259,
    86,
  )
  floor(
    [
      [530.81, 27.19, -201.34],
      [532, 27.52, -212],
      [539.7, 27.98, -211.3],
      [548, 27.96, -214.69],
      [578, 27.35, -216.12],
      [584, 27.31, -210],
      [583.4, 27.04, -201],
      [575.7, 27.05, -199.9],
      [531, 27.15, -200],
    ],
    0x928c88,
    86,
  )
  for (let i = 0; i < 14; i++) {
    const u = 534.6 + i * 2.91
    patch([u, 27.18, -201], [u + 0.084, 27.18, -201], [u + 0.084, 27.47, -205.42], [u, 27.47, -205.42], white)
  }
  for (let i of [1, 2, 4, 8, 11, 12])
    car(536.02 + i * 2.91, -203.44, -1.58, i % 3 === 0 ? 0x404b52 : i % 3 === 1 ? 0xc8c7c4 : 0x858f94)
  const west = montmorency.filter((p) => p[7] >= 6).map((p) => foot(p, 1))
  floor([...west, circle(2.5, 15.42, 0.13), foot(S, 1), [513.3, 28.45, -225.6]])
  floor([foot(S, -1), circle(1.87, 15.32, 0.13), [528, 28.31, -223]])
  floor(
    [
      ...montmorency.filter((p) => p[7] >= 3).map((p) => foot(p, -1)),
      circle(3.09, 15.79, 0.13),
      circle(3.32, 15.79, 0.13),
      circle(3.54, 15.79, 0.13),
      ...towardsJoffre.map((p) => foot(p, -1)),
      [460, 29, -232.8],
    ],
    0x777954,
    86,
  )
}

function squares() {
  // Recover the open triangles between the two office wings, including
  // the retaining face above the much lower end of rue de Valençay.
  const a = part(boulevard, 0, 9, 1, foot)
  const b = part(boulevard, 4, 9, -1, foot)
  const c = part(montmorency, 0.01, 6, 1, foot)
  const corner = [437.14, 30.02, -176.53]
  const west = [
    ...a,
    [499.97, 30.09, -161.04],
    [491.3, 30.07, -162],
    [486.3, 30.09, -163],
    [463.3, 30.03, -168.6],
    corner,
    [433.34, 31.92, -206.27],
  ]
  const garden = frame(444.9, -190.67, -0.124)
  const { point: p, box } = garden
  const cut = [p(-7.45, 31.61, -13.69), p(7.45, 31.31, -13.69), p(7.45, 30.12, 12.02), p(-7.45, 30.09, 12.02)]
  floor(west, 0xdaccb8, 89, [cut])
  for (let i = 0; i < 4; i++) {
    const A = cut[i],
      B = cut[(i + 1) % 4]
    wall(A, B, 29.32)
    beam(mv(A, 0.09), mv(B, 0.09), 0.132, cap)
  }
  railRun([...cut, cut[0]])
  const east = [
    ...b,
    [508.94, 29.89, -167.96],
    [500.92, 30.08, -175.81],
    [497.19, 30.16, -209.89],
    [473.93, 30.61, -206.45],
    [472.14, 30.75, -219.93],
    ...c.slice(0, 17).reverse(),
  ]
  floor(east, 0xdacdb9, 89)
  // Upper pavements on either side of the ramp.
  const south = [
    ...c.slice(16),
    [513.3, 28.45, -225.6],
    [512.26, 27.9, -211.55],
    [509.9, 27.91, -211.1],
    [508.32, 29.22, -224.12],
    [472.14, 30.75, -219.93],
  ]
  floor(south)
  const wallTop = part(boulevard, 9, 12, -1, foot)
  const north = [
    ...wallTop,
    [532, 28.73, -142.2],
    [524, 29.2, -150.9],
    [515.12, 29.68, -160.7],
    [509, 29.89, -167.96],
  ]
  floor(north)
  for (let j = 1; j < 4; j++) wall(north.at(-j), north.at(-j - 1))
  const abutment = [
    north.at(-1),
    north.at(-2),
    [512.73, 25.16, -172.84],
    [509.9, 27.91, -211.1],
    [497.19, 30.16, -209.89],
    [500.92, 30.08, -175.81],
  ]
  floor(abutment)
  const gap = [
    ...part(valencay, 0, 6, 1, foot),
    [513.91, 24.85, -162.42],
    [512.73, 25.16, -172.84],
    [509.9, 27.91, -211.1],
    [512.26, 27.9, -211.55],
    [513.3, 28.45, -225.6],
  ]
  floor(gap)
  const base = [
    ...part(valencay, 0, 9, -1, foot),
    [534.81, 24.71, -151.15],
    [527.9, 25, -151.33],
    [521.61, 25.81, -157.74],
    [524.43, 26.5, -166.7],
    [530.81, 27.19, -201.34],
    [532, 27.52, -212],
    [528, 28.31, -223],
  ]
  floor(base, 0xc5baaa)
  const lower = [...part(valencay, 9, 11, -1, foot), [578.21, 24.95, -151.48], [534.81, 24.71, -151.15]]
  floor(lower, 0x938f87, 86)
  const kerbside = part(valencay, 9, 11, 1, foot)
  const grove = part(boulevard, 13, 18, -1, foot)
  const lowGarden = [
    ...kerbside,
    [586.2, 25.36, -137],
    [603, 25.33, -133],
    ...grove.reverse(),
    [537.87, 26.96, -138.57],
  ]
  floor(lowGarden, 0x768058, 86)
  // The garden is a sunken court. The higher stone wall carries the path.
  box(0, 29.34, -0.84, 14.9, 0.56, 25.71, 0x697148)
  for (let side of [-1, 1]) {
    box(side * 3.24, 29.89, -0.55, 0.95, 0.055, 21.11, concrete)
    for (let j of [-10.67, -0.32, 9.53]) box(side * 3.58, 29.9, j, 6.93, 0.059, 0.82, concrete)
    for (let i = -5; i <= 5; i++) {
      const q = p(side * 5.7, 29.9, 2.14 * i - 0.84)
      post(...q, 1.12, 0.61 + 0.22 * Math.sin(i), 0x596333, 8, 0.89)
    }
  }
  for (let u of [-0.86, 1.03])
    for (let v of [-7.21, 2.58, 7.1]) post(...p(u, 29.9, v), 0.96, 0.66, 0x81945c, 8, 0.72)
  const w = part(boulevard, 0, 3, -1, foot)
  floor([...w, [452, 30.98, -222.52], [439.21, 31.98, -221.06]])
  railRun(w)
  for (let i = 0; i < 3; i++) lamp(a[7 + i * 19])
}

// Re-join the two decks of the former mairie at the Anne-Marie de Backer stair.
function esplanade() {
  const steps = frame(483.08, -141.53, 0.199)
  for (let i = 0; i < 15; i++) {
    const h = 32.79 - i * 0.171
    steps.box(1.76 + i * 0.326, h - 0.225, 0, 0.328, 0.232, 6.84, 0xc5ac94)
    steps.box(1.914 + i * 0.326, h - 0.042, 0, 0.048, 0.062, 6.84, cap)
  }
  for (const s of [-1, 1]) {
    for (const h of [0, 0.71, 0.83])
      beam(
        steps.point(1.54, 32.83 + h, s * 3.35),
        steps.point(6.49, 30.26 + h, s * 3.35),
        h ? 0.046 : 0.151,
        h ? metal : pale,
      )
    for (let i = 0; i <= 5; i++)
      post(...steps.point(1.57 + 0.979 * i, 32.61 - 0.513 * i, s * 3.35), 0.058, 1.09, metal)
  }
  const landing = part(boulevard, 9, 12, 1, foot)
  const near = part(spirale, 0.01, 4, 1, foot)
  const L = steps.point(6.49, 30.24, -3.44),
    R = steps.point(6.49, 30.24, 3.44)
  const apron = [
    ...landing,
    ...near,
    [522.2, 28.4, -119],
    [518, 28.61, -124.22],
    [511.5, 29.15, -127.78],
    [505, 29.72, -130.17],
    [498.21, 30, -133.1],
    [489.5, 30.16, -133.78],
    R,
    L,
    [491, 30.48, -148.14],
    [501.3, 30.26, -146.16],
    [506, 30.07, -147.64],
  ]
  floor(apron, 0xd1bca3)
  // The hotel's curved terrace projects above the boulevard pavement.
  floor(
    [
      [483, 30.42, -129.54],
      [488.5, 30.39, -133.4],
      [489.5, 30.16, -133.78],
      [498.21, 30, -133.1],
      [505, 29.72, -130.17],
      [511.5, 29.15, -127.78],
      [506, 30.23, -123],
      [483, 30.45, -123],
    ],
    0xd1bca3,
  )

  const bed = [
    [486.17, 32.79, -151.14],
    [505.23, 30.25, -147.25],
    [501.3, 30.26, -146.16],
    [491, 30.48, -148.14],
    L,
    steps.point(1.52, 32.81, -3.44),
  ]
  floor(bed, 0x74784c, 86)
  for (let i = 0; i < 5; i++) wall(bed[i], bed[i + 1], 26)
  const triangle = [
    R,
    steps.point(1.52, 32.8, 3.44),
    [483, 32.77, -129.54],
    [488.5, 31.7, -133.4],
    [489.5, 30.16, -133.78],
  ]
  floor(triangle, 0xb89e8c)
  for (let i = 0; i < 4; i++) wall(triangle[i], triangle[i + 1], 26)
  const lot = [
    near.at(-1),
    ...part(spirale, 4.1, 10, 1, foot),
    [542.2, 26.21, -64],
    [516.29, 27.28, -70.66],
    [505.7, 28.65, -72.2],
    [503.14, 28.14, -81.7],
    [515.43, 27.81, -86.2],
    [509.2, 27.81, -104.1],
    [522.2, 28.4, -119],
  ]
  floor(lot, 0x958e85, 86)
  const entry = [
    [542.2, 26.21, -64],
    [516.29, 27.28, -70.66],
    [505.7, 28.65, -72.2],
    [498.9, 28.86, -65.9],
    [514.49, 27.7, -62.2],
    [536.98, 26.29, -57.98],
    [542.6, 26.24, -58.1],
  ]
  floor(entry, 0xb5a994)
  for (let i = 3; i < 6; i++) wall(entry[i], entry[i + 1], 20.88)
  railRun([entry[5], entry[6], entry[0]])
  for (let i = 0; i < 7; i++) {
    const a = between(entry[1], entry[0], 0.53 + i * 0.064)
    post(...mv(a, -0.14), 0.092, 1.07, metal, 8)
  }
  // The service ramp passes beneath the viaduct. Both planted banks
  // share the vertices of its pavements right up to the abutments.
  const outer = part(spirale, 0.01, 10, -1, foot)
  const left = part(ventadour, 0, 8, 1, foot)
  const right = part(ventadour, 0, 8, -1, foot)
  const exit = part(spirale, 16, 17, -1, foot)
  floor([...outer, ...left.slice().reverse(), ...part(boulevard, 13, 18, 1, foot).reverse()], 0x787c51, 86)
  floor([...right, ...exit, [600.7, 24.52, -101.03]], 0x797d53, 86)
  for (const s of [-1, 1]) {
    const bank = part(ventadour, 8, 10, s, foot)
    const end = s === 1 ? outer.at(-1) : exit[0]
    const crest = bank.map((a) => at(a, s === 1 ? 25.03 : 23.33))
    for (let i = 1; i < crest.length; i++) quad(bank[i - 1], bank[i], crest[i], crest[i - 1], 0xb4ac9f, 25)
    const heel = s === 1 ? [543, 25.39, -68] : [570, 23.5, -68]
    floor([end, bank[0], crest[1], ...crest.slice(2), heel], 0x84825c, 86)
    wall(end, bank[0], 19.98)
    wall(heel, end, 19.98)
  }
  const tunnel = ventadour.at(-1)
  const A = foot(tunnel, -1),
    B = foot(tunnel, 1)
  quad(A, B, at(B, 24.21), at(A, 24.21), 0x323337)
  beam(at(A, 24.28), at(B, 24.28), 0.22, concrete)
  for (const s of [-1, 1]) railRun(part(spirale, 9, 10, s, foot))
  const edgeDeck = [
    [505.41, 30, -146.3],
    [504.69, 29.81, -141.98],
    [513.7, 29.35, -139.91],
    [514.52, 29.49, -144.21],
  ]
  floor(edgeDeck, 0x788052, 86)
  for (let i = 0; i < 4; i++) wall(edgeDeck[i], edgeDeck[(i + 1) % 4], 28.5)
  // Arrival by the Allée Jean de Beins bridge. Its alignment is offset
  // from the end of the d’Aguesseau apron and the parking level below.
  const start = [358.94, 34.25, -180.65],
    end = [397.41, 33.13, -169.7]
  const P = (t, s, h = 0) => {
    const [x, y, z] = between(start, end, t)
    return [x - 0.665 * s, y + h, z + 2.33 * s]
  }
  patch(P(0, -1), P(1, -1), P(1, 1), P(0, 1), 0xb6a697, 87)
  patch(P(0, -1, -0.43), P(1, -1, -0.43), P(1, 1, -0.43), P(0, 1, -0.43), 0xa49e93)
  for (const s of [-1, 1]) {
    quad(P(0, s), P(1, s), P(1, s, -0.43), P(0, s, -0.43), concrete)
    rail(P(0, s), P(1, s), 31)
  }
  const crossover = [
    P(1, -1),
    [410.11, 32.85, -168.89],
    [422.31, 32.82, -172.24],
    [424.71, 32.79, -167.1],
    [420.4, 32.79, -168.1],
    [419.31, 32.79, -162.6],
    P(1, 1),
  ]
  floor(crossover, 0xc8b29f, 90)
  for (const [i, j] of [
    [0, 1],
    [5, 6],
  ]) {
    rail(crossover[i], crossover[j], 16)
    wall(crossover[i], crossover[j], 32.22)
  }
  floor(
    [
      [410.11, 32.85, -168.89],
      [407.78, 32.87, -181.72],
      [422.81, 32.86, -183.51],
      [422.31, 32.82, -172.24],
    ],
    0x606f42,
    86,
  )
  railRun([crossover[5], [414.66, 32.81, -139.51]])
  const court = [
    [395, 25.49, -170.21],
    [420.33, 25.88, -168.05],
    [414.66, 25.77, -139.51],
    [393.41, 25.51, -143.7],
    [390.1, 25.48, -145.18],
  ]
  floor(court, 0x918a82, 86)
  for (let i = 0; i < 2; i++) post(...P(0.36 + i * 0.44, 0, -8.14), 0.46, 7.76, 0xb2a693, 10)
  // On the former council building the small internal court is open to the sky.
  floor(
    [
      [442.8, 27.39, -87],
      [446, 27.39, -101.67],
      [460.51, 27.39, -98.62],
      [457.5, 27.39, -84.17],
    ],
    0xb8aa98,
    90,
  )
}
export const vaubanTrees = [
  [440.23, -197.9, 5.91],
  [442.92, -184.7, 5.79],
  [446.59, -179.31, 4.92],
  [450.39, -189, 6.52],
  [443.55, -189.51, 4.71],
  [414.94, -176.01, 5.1],
  [416.57, -171.85, 4.29],
  [541, -116.2, 7.4],
  [546.7, -119.81, 9.2],
  [549, -113, 7.9],
  [555.42, -113.1, 8.33],
  [561.9, -114.26, 8.37],
  [538.67, -107.33, 9.3],
  [545, -105, 8.75],
  [549.86, -100.78, 8.5],
  [539.87, -97.41, 10.06],
  [544.31, -90.87, 8.74],
  [560.65, -86.4, 8.1],
  [564.19, -93.63, 10.8],
  [571.22, -95.12, 9.91],
  [577.59, -96.11, 9.87],
  [569.68, -86.66, 8.16],
  [565, -82.09, 7.43],
  [546.2, -137.15, 8.16],
  [553.92, -134.09, 9.3],
  [560.07, -134.17, 8.9],
  [491.42, -147.94, 3.18],
  [499.78, -145.19, 3.49],
]
export function vaubanTree(x, z, y) {
  if (x > 605 && x < 886 && z < -95 && z > -242) return level(x, z)
  if (x < 392 || x > 611 || z < -255 || z > -71) return y
  if (x > 510 && z < -201) return level(x, z)
  if (x > 438 && x < 452 && z > -199 && z < -176) return 29.91
  if (x > 411 && x < 420 && z > -180 && z < -171) return 32.8
  if (x > 490 && x < 501 && z > -150 && z < -144) return 30.2
  if (x > 532 && x < 586 && z > -151 && z < -79) return level(x, z)
  return y
}
export function vaubanStreets() {
  surfaces.length = 0
  tier(0)
  for (const road of roads) lane(road)
  for (const fork of forks) branch(...fork)
  roundabout()
  squares()
  esplanade()
  boulevardEast()
}

// Match each furnishing to the actual planar facet, including on the
// slightly twisted surface between the street and the garden.
function level(x, z) {
  let y = -Infinity
  for (const [[a, h, b], [u, m, v], [p, k, q]] of surfaces) {
    const det = (u - a) * (q - b) - (v - b) * (p - a)
    if (Math.abs(det) < 1e-6) continue
    const s = ((x - a) * (q - b) - (z - b) * (p - a)) / det
    const t = ((u - a) * (z - b) - (v - b) * (x - a)) / det
    if (s >= 0 && t >= 0 && s + t <= 1) y = Math.max(y, h + s * (m - h) + t * (k - h))
  }
  if (!Number.isFinite(y)) return g(x, z)
  return y
}
export function car(x, z, a, col, y = level(x, z)) {
  const f = frame(x, z, a),
    b = f.box
  b(0, y + 0.223, 0, 4.1, 0.54, 1.76, col)
  const base = (d, t) => f.point(1.56 * d - 0.11, y + 0.759, t * 0.827)
  const top = (d, t) => f.point(1.018 * d - 0.19, y + 1.31, t * 0.713)
  for (const d of [-1, 1]) {
    quad(base(d, -1), base(d, 1), top(d, 1), top(d, -1), 0x384855)
    quad(base(-1, d), base(1, d), top(1, d), top(-1, d), 0x425462)
    for (const t of [-1, 1]) beam(base(d, t), top(d, t), 0.063, col, 5)
  }
  b(-0.19, y + 1.299, 0, 2.09, 0.096, 1.47, col)
  for (let s of [-1, 1]) {
    beam(f.point(0, y + 0.75, 0.83 * s), f.point(0, y + 1.31, 0.713 * s), 0.058, metal, 5)
    b(0.91, y + 0.82, 0.92 * s, 0.192, 0.142, 0.29, col)
    b(2.047 * s, y + 0.32, 0, 0.047, 0.13, 1.71, metal)
    for (let d of [-1, 1]) {
      b(2.05 * s, y + 0.52, 0.62 * d, 0.059, 0.15, 0.36, s > 0 ? white : 0xa6352a)
      const p = (t) => f.point(1.32 * s, y + 0.31, t * d)
      beam(p(0.67), p(0.948), 0.324, 0x292c2e, 14)
      const rim = (r, k, v) =>
        f.point(1.32 * s + r * Math.cos((k * Math.PI) / 7), y + 0.31 + r * Math.sin((k * Math.PI) / 7), v * d)
      for (let k = 0; k < 14; k++) {
        tri(p(0.948), rim(0.324, k, 0.948), rim(0.324, k + 1, 0.948), 0x292c2e)
        tri(p(0.97), rim(0.183, k, 0.969), rim(0.183, k + 1, 0.969), 0x9f9c97)
      }
    }
  }
}
function planter(x, z, r) {
  const y = level(x, z)
  lathe(
    x,
    y - 0.09,
    z,
    [
      [r * 0.71, 0],
      [r, 0.68],
      [r, 0.77],
      [r * 0.88, 0.77],
      [r * 0.88, 0.66],
      [0, 0.66, 0x584937],
    ],
    pale,
    8,
  )
  for (let j = 0; j < 9; j++) {
    const t = j * 2.3999
    post(
      x + 0.36 * r * Math.sin(t),
      y + 0.546,
      z + 0.45 * r * Math.cos(t),
      r * 0.411,
      0.34 + 0.27 * Math.cos(t * 3) ** 2,
      j % 3 ? 0x697840 : 0x596634,
      7,
      r * 0.252,
    )
  }
}
export function vaubanFurniture(person) {
  // Stone pots are set out in two staggered rows, following the diagonal
  // paving on either side of the narrow section of the boulevard.
  for (const [x, z] of [
    [460, -193],
    [462.1, -190.9],
    [464.2, -188.8],
    [469, -184],
    [471.1, -181.9],
    [473.2, -179.8],
    [457.7, -181],
    [458.5, -177.5],
    [481, -200],
    [484, -201],
    [492, -192],
    [493.7, -185.1],
    [513, -137],
    [503.5, -137],
    [520.2, -105.2],
  ])
    planter(x, z, 0.92)
  const f = frame(445, -190.7, -0.124)
  for (let v of [-10, -3.4, 4.1, 9.9]) {
    const [x, z] = f.p(-5.46, v)
    lathe(
      x,
      29.91,
      z,
      [
        [0.143, 0],
        [0.156, 0.8],
        [0.81, 1.94, 0x4b5932],
        [0.759, 4.78, 0x516334],
        [0.37, 6.29, 0x465633],
        [0, 7.6, 0x58663a],
      ],
      0x674939,
      9,
    )
  }
  const colours = [0xd6d8d6, 0x464e5a, 0x849399, 0xe1dccf, 0x394348, 0xa94b34]
  for (let [i, [x, z, t]] of [
    [490, -204, -1.693],
    [494, -198, -1.697],
    [495, -192, -1.7],
    [461, -184.3, 0.1],
    [464, -178, 0.1],
    [495, -168.6, 0.79],
    [500.1, -163.41, 0.79],
    [505.93, -157.46, 0.79],
    [517.6, -106, 0.09],
    [519.4, -99, 0.22],
    [521, -94, 0.19],
    [522, -88, 0.13],
    [402, -162, -1.38],
    [405, -161.4, -1.38],
    [408, -160.9, -1.38],
  ].entries())
    car(x, z, t, colours[i % colours.length])
  for (let [x, z] of [
    [467, -198.4],
    [485, -190],
    [489.6, -187],
    [461, -194.1],
    [482, -174.8],
    [514, -146],
    [525.6, -126.52],
    [518.51, -93.11],
  ])
    lamp([x, level(x, z), z])
  for (let [x, z] of [
    [471, -190.3],
    [469, -188],
    [486, -184.75],
    [485.05, -184.25],
    [464, -203],
    [473.12, -195],
    [490, -198.3],
    [481, -204],
    [476, -172.47],
    [451.75, -176.9],
    [456.76, -183.71],
    [463.38, -176.82],
    [498, -171.7],
    [510.01, -141.22],
    [499.7, -134.7],
    [520.45, -124.9],
    [505.41, -93.3],
    [484.8, -169.26],
    [496, -181],
    [463.3, -182.23],
    [461.81, -183.3],
    [497, -137.9],
    [493.85, -139.1],
  ]) {
    const y = level(x, z)
    if (y > g(x, z) + 0.021) person(x, z, y, true)
  }
  for (let [x, z] of [
    [426, -154],
    [429, -153.8],
    [433.85, -155.31],
    [439, -148.2],
    [452, -152],
    [454.1, -148],
    [457.2, -151],
    [471, -142.9],
    [477.66, -140],
    [469.4, -149.2],
    [441, -142.22],
    [461.3, -147.8],
    [422.9, -160.85],
    [442.4, -156],
  ])
    person(x, z, 32.84, true)
  for (let [x, z] of [
    [415, -87.67],
    [415.79, -87.1],
    [409.66, -84.4],
    [401, -82.2],
    [419.73, -90.6],
    [421.01, -90.71],
    [420.24, -83.34],
  ])
    person(x, z, 32.65, true)
  // The light poles in the centre of Vauban have pairs of globes.
  for (const [x, z] of [
    [460, -188.62],
    [468, -180.8],
    [485.2, -196.1],
  ]) {
    const y = level(x, z)
    post(x, y - 0.08, z, 0.094, 4.29, metal, 8)
    beam([x - 0.57, y + 4.22, z], [x + 0.57, y + 4.22, z], 0.068, metal)
    for (let s of [-1, 1])
      lathe(
        x + s * 0.5,
        y + 4.25,
        z,
        [
          [0.091, 0],
          [0.34, 0.22, white, 24],
          [0.34, 0.54, white, 24],
          [0.04, 0.73, white, 24],
        ],
        white,
        10,
      )
  }
}

// Parking and tree pits on the service side of boulevard d'Antigone.
// Follow the two different centre lines up to the kerb returns.
function boulevardEast() {
  const island = part(boulevard, 23, 27, -1, foot)
  const returnLane = frontage.slice(1, -1).map((a) => foot(a, 1))
  floor([...island, ...returnLane.reverse()], 0x85817b, 86)
  const inner = part(frontage, 0.001, 10.999, -1, foot)
  const north = part(boulevard, 18, 22, -1, foot)
  floor(
    [
      ...north,
      ...inner,
      ...part(boulevard, 28, 31, -1, foot),
      [884, 18.61, -113],
      [863, 18.71, -111],
      [861, 18.79, -107],
      [820, 19.26, -109],
      [818, 19.3, -123],
      [804, 19.46, -123],
      [793, 20.09, -128],
      [753, 20.96, -132.8],
      [713, 21.53, -132.83],
      [697, 22.15, -130],
      [673, 22.59, -125],
      [642, 23.85, -128],
      [613, 25.09, -134],
      [603, 25.33, -133],
    ],
    0xb7afa0,
  )
  const west = part(towardsAntigone, 6, 16, 1, foot)
  floor(
    [
      ...west,
      [877, 17.92, -215],
      [827, 19.92, -214.8],
      [767, 22.13, -212.65],
      [712, 24.14, -209.8],
      [674, 25.58, -201],
      [597, 27.14, -200.54],
      [578, 27.35, -216.12],
      [607, 26.83, -218.13],
    ],
    0xb9ad9e,
  )
  // Both retaining walls drop to the lower sidewalk where the crossing
  // approaches the tramway. The pedestrian paths use their own grade.
  const shoulder = part(boulevard, 18, 31, 1, foot)
  for (let j = 1; j < shoulder.length; j++) {
    const a = shoulder[j - 1],
      b = shoulder[j],
      down = ([x, , z]) => [x, g(x, z + 2.8) + 0.036, z + 2.8]
    patch(a, b, down(b), down(a), 0x74784e, 86)
  }
  const palette = [0xede8dd, 0x596977, 0x353a41, 0x87392e, 0xd7d5cf, 0x747e86, 0x3e535d]
  for (const [x, z, n, angle, heading] of [
    [628, -120.99, 10, 0.076, -0.02],
    [719.53, -115.53, 9, 0.08, 0.35],
    [748.7, -113.19, 8, 0.08, 0.35],
    [776.35, -110.9, 6, 0.08, 0.35],
    [617, -207, 12, 0.013, -0.08],
    [806, -212, 14, -0.014, 0.19],
  ]) {
    const lot = frame(x, z, angle)
    for (let i = 0; i < n; i++) {
      const [X, Z] = lot.p(i * 2.92)
      if (i % 6 !== 3) car(X, Z, angle + heading + Math.PI / 2, palette[(i + Math.round(X)) % palette.length])
      const stripe = frame(...lot.p((i - 0.5) * 2.92), angle + heading)
      const m = (a, b) => {
        let [X, Z] = stripe.p(a, b)
        return [X, level(X, Z) + 0.034, Z]
      }
      patch(m(-0.043, -2.19), m(0.043, -2.19), m(0.043, 2.19), m(-0.043, 2.19), 0xe4dfcf)
    }
  }
  for (let x of [702, 712, 723, 735, 751, 762, 778, 790]) {
    const z = -125.3 + 0.079 * (x - 705)
    lamp([x, level(x, z), z], 5.5)
  }
}
