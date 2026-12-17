// The tower, bank and south elevation of the shopping centre form a
// single municipal solid. Preserve its setbacks and the northern fronts.
import { beam, frame, post, polygon, quad, tier } from './mesh.mjs'
import { oriented } from './antigone-blocks.mjs'
import { band, bay, coping, curtain, face, nameplate, pane, vent } from './ponge.mjs'
import { oldGlazing } from './polygone.mjs'
import { elevation } from './dressed-stone.mjs'

const white = 0xeee9db,
  stone = 0xdacdbb,
  bronze = 0x75645a,
  silver = 0xc1c1ba,
  ink = 0x323c45
const plane = ([x, , z]) => [x, z]

// Four sloping cheeks per opening, narrowing towards the tinted sash.
// Keep them in the base mesh so the cast panels read from the viaduct.
function offices(f, i, base, top) {
  const n = Math.round(f.w / 1.81),
    pitch = f.w / n
  const rows = Math.floor((top - Math.max(base, 24.35) + 0.25) / 3)
  const step = (top - (i === 400 ? 41.78 : i <= 398 ? 24.48 : 35.81)) / rows
  const skin = [0xe2d9cd, 0xe8e0d2, 0xece5d7, 0xe4dbcf]
  for (let j = 0; j < rows; j++) {
    const y = top - (j + 1) * step
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5 - n / 2) * pitch
      const key = (k * 31 + j * 19 + i * 29 + j * k * 13) % 37
      const rect = (w, b, h, v) =>
        [
          [-w, b],
          [w, b],
          [w, b + h],
          [-w, b + h],
        ].map(([a, b]) => f.point(u + a, y + b, v))
      const rim = rect(pitch * 0.486, 0.027, step - 0.052, 0.215),
        glass = rect(0.464, 0.94, 1.33, 0.049)
      const colour = skin[(j + k * 3 + i) % 4]
      for (let a = 0; a < 4; a++) {
        const b = (a + 1) % 4
        quad(rim[a], rim[b], glass[b], glass[a], a === 0 ? white : a === 2 ? 0xb9afa2 : colour)
      }
      quad(...glass, key < 7 ? 0x627280 : 0x2e3946, 52, k, j, k + 1, j + 1)
      tier(1)
      if (key < 13) f.box(u, y + 2.225 - 0.065 * key, 0.068, 0.914, 0.045 + 0.065 * key, 0.039, 0xa9a396)
      f.box(u, y + 0.903, 0.144, 0.988, 0.054, 0.24, 0x8a8983)
      f.box(u, y + 2.017, 0.084, 0.923, 0.046, 0.061, ink)
      tier(0)
    }
  }
  for (let s of [-1, 1])
    f.box(s * (f.w * 0.5 - 0.025), top - rows * step, 0.08, 0.103, rows * step, 0.312, white)
  band(f, top - 0.18, 0.198, 0.272, white)
}
function bank(f, i, top) {
  if (i === 407 || i === 410) return
  const n = Math.max(2, Math.round(f.w / 3.68))
  const y = 23.55
  for (let k = 0; k < n; k++) {
    const u = ((k + 0.5 - n / 2) * f.w) / n
    const door = i === 408 && k === 1
    bay(
      f,
      u,
      y + 0.21,
      f.w / n - 0.26,
      3.72,
      door ? 3 : 1,
      door ? 1 : 3,
      silver,
      0.071,
      door ? 0x27374a : 0x817c76,
    )
    f.box(u + f.w / (2 * n), y, 0.13, 0.17, 4.07, 0.24, white)
  }
  const h = top - 28.49
  band(f, 27.5, 1.02, 0.757, 0xc1bdb3)
  band(f, 27.42, 0.084, 0.802, ink)
  if (i === 408 || i === 409) nameplate(f, 0, 27.735, 0.802, 13.92, 0.568, 'BANQUE POPULAIRE', 0x1d4673)
  curtain(f, 28.49, h, n * 2, 3, 0x2c465d, 0.591)
  for (let k = 0; k <= n; k++) {
    const u = ((k - n / 2) * f.w) / n
    f.box(u, 28.43, 0.69, 0.26, h + 0.69, 0.454, 0x243947)
    f.box(u, 28.51, 0.934, 0.11, h + 0.51, 0.052, silver)
    f.box(u, top + 0.55, 0.647, 0.302, 0.099, 0.63, white)
  }
  band(f, top - 0.19, 0.21, 0.786, ink)
  if (i === 408 || i === 409) {
    for (let k = 1; k < n; k++) {
      f.box(((k - n / 2) * f.w) / n, 29.08, 0.982, 0.066, h - 0.44, 0.052, white)
      f.box(((k - n / 2) * f.w) / n, top - 0.445, 0.983, 0.42, 0.299, 0.096, 0x4575a0)
    }
  }
  if (i === 408) {
    f.box(-3.68, 26.8, 1.12, 5.48, 0.207, 2.34, ink)
    for (let s of [-1, 1]) f.box(-3.68 + s * 2.56, 23.86, 2.18, 0.142, 3, 0.145, silver)
  }
}

// The hotel bay curves towards the drop-off. Each chord has a separate
// reflection normal. The two returns meet it at the original corners.
function bow(f) {
  const n = 17
  function p(j, v = 0) {
    const t = j / n
    return f.p(f.w * (t - 0.5), 0.04 + 1.56 * t * (1 - t) + v)
  }
  for (let k = 0; k < n; k++) {
    const a = elevation(p(k), p(k + 1))
    for (let j = 0; j < 7; j++) {
      const y = 28.12 + j * 2.936
      quad(
        a.point(-a.w / 2, y),
        a.point(a.w / 2, y),
        a.point(a.w / 2, y + 2.936),
        a.point(-a.w / 2, y + 2.936),
        0x2d425c,
        52,
        k,
        j,
        k + 1,
        j + 1,
      )
      band(a, y, 0.053, 0.081, 0x9da4a9)
      band(a, y + 0.935, 0.034, 0.053, 0x818694)
    }
    a.box(-a.w / 2, 28.12, 0.024, 0.048, 20.64, 0.088, silver)
    band(a, 48.62, 0.122, 0.152, silver)
    for (const y of [28.06, 48.61])
      quad(
        f.point((k / n - 0.5) * f.w, y),
        f.point(((k + 1) / n - 0.5) * f.w, y),
        a.point(a.w / 2, y),
        a.point(-a.w / 2, y),
        ink,
      )
    if (k < 3 || k > 13) continue
    pane(a, 0, 48.74, 0, a.w, 1.024, 0x8596a3)
    band(a, 49.77, 0.058, 0.086, silver)
    a.box(-a.w * 0.5, 48.69, 0, 0.055, 1.13, 0.059, silver)
  }
  curtain(f, 24.12, 3.98, 15, 1, 0x263a48)
  const b = f.box
  b(1.08, 27.68, 2.18, 12.16, 0.272, 4.64, ink)
  for (let j = 0; j < 12; j++) b(1.08 + (j - 5.5) * 0.99, 27.956, 2.7, 0.93, 0.056, 3.45, 0x7c939a, 52)
  for (let s of [-1, 1]) {
    b(1.08 + s * 4.61, 24.12, 3.84, 0.26, 3.62, 0.274, silver)
    b(1.08 + s * 3.32, 25.22, 4.31, 0.22, 5.03, 0.21, white)
  }
  b(1.08, 30.17, 4.31, 6.86, 0.19, 0.22, white)
  bay(f, 1.08, 24.16, 4.77, 3.41, 4, 1, silver, 0.38, 0x263641)
  b(1.08, 27.42, 4.51, 9.26, 0.55, 0.17, ink)
  nameplate(f, 1.08, 27.52, 4.61, 3.54, 0.352, 'PULLMAN', white)
}
function hotel(f, i, y, top) {
  if (i === 4) return bow(f)
  if ([3, 9, 10, 15, 24].includes(i)) {
    const n = Math.round(f.w / 1.58)
    curtain(f, 28.07, top - 28.07, n, Math.round((top - 28) / 3), 0x354966)
    for (let j = 0; j < n; j++)
      f.box(((j + 0.5 - n * 0.5) * f.w) / n, y, 0.092, 0.045, 28 - y, 0.12, 0xaea497)
    if (i === 3) {
      nameplate(f, 0, 46.09, 0.43, 7.47, 1.12, 'PULLMAN', white)
      for (let k = 0; k < 8; k++) f.box(((k - 3.5) * f.w) / 8, y, 0.058, 0.19, 3.81, 0.18, white)
    }
    band(f, 27.81, 0.26, 0.322, silver)
  } else if (i === 12 || i === 11) {
    const n = i === 12 ? 9 : 5
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5 - n * 0.5) * f.w) / n
      for (let l = 0; l < 6; l++) {
        const h = 32.85 + 3.07 * l
        bay(f, u, h, 1.56, 1.59, 1, 1, 0xb2a999, 0.047, 0x576576)
        f.box(u, h + 1.64, 0.143, 1.86, 0.143, 0.312, white)
        f.box(u, h - 0.115, 0.113, 1.85, 0.11, 0.312, stone)
      }
      f.box(u, 29.02, 0.012, 1.73, 1.67, 0.083, 0xc1b29e)
      f.box(u, 29.05, 0.08, 1.58, 1.55, 0.1, stone)
      bay(f, u, 24.18, 1.68, 3.29, 1, 2, bronze)
    }
    for (let h of [27.8, 31.72, 51.32]) band(f, h, 0.17, 0.236, white)
  } else if (i === 18 || i === 20) curtain(f, y + 0.02, top - y - 0.08, Math.round(f.w / 1.4), 1)
}
function terrace() {
  const b = frame(512.21, 53.3, 0.2).box
  // The blue strip on the orthophoto runs along the east parapet.
  b(-0.93, 48.69, 1.1, 6.29, 0.095, 18.53, 0xb6997e)
  for (let j = -34; j < 42; j++) b(-0.95, 48.786, j * 0.236, 6.21, 0.024, 0.021, 0x907661)
  b(0.19, 48.803, 0.92, 3.32, 0.12, 9.72, white)
  b(0.19, 48.924, 0.92, 2.94, 0.035, 9.24, 0x318b9c, 52)
  for (let j = -1; j <= 1; j++) {
    b(-2.73, 48.81, 0.83 + j * 2.47, 1.89, 0.19, 0.92, bronze)
    b(-2.73, 49, 0.83 + j * 2.47, 1.85, 0.094, 0.887, white)
    b(-3.44, 49.08, 0.83 + j * 2.47, 0.44, 0.176, 0.882, stone)
  }
  for (let v of [-7.48, -4.42, 6.75, 9.87]) {
    for (let u of [-3.58, 1.86]) b(u, 48.77, v, 0.102, 2.32, 0.098, white)
    b(-0.86, 51.05, v, 5.52, 0.121, 0.131, white)
  }
  for (let i = 0; i < 19; i++)
    for (let v of [-5.94, 8.31]) b(-3.57 + i * 0.3, 51.18, v, 0.175, 0.103, 3.31, white)
}

function mallWall(i, f, y, h) {
  if (i >= 396 && i <= 405) return offices(f, i, y, h)
  if (i >= 406 && i <= 411) return bank(f, i, h)
  if (i >= 388 && i <= 391) {
    const base = Math.max(y, 24.12)
    for (let j = 1; j < f.w / 0.793; j++)
      f.box(j * 0.793 - f.w / 2, base, 0.011, 0.027, h - base, 0.049, 0x776252)
    for (let v = h - 2.8; v > base; v -= 2.99) band(f, v, 0.049, 0.041, bronze)
    if (f.w > 10) for (let j = 0; j < 13; j++) band(f, h - 2.24 + j * 0.138, 0.069, 0.175, ink)
    band(f, h - 0.198, 0.233, 0.132, white)
    return
  }
  if (f.w < 0.42) {
    if (i >= 263 && i < 353) {
      for (let j = 45.97; j > Math.max(y, 24); j -= 2.92) band(f, j, 0.104, 0.09, silver)
    }
    return
  }
  if (h - y < 2.65 || f.w < 1.45) return
  if ([222, 223, 252, 219, 256, 257, 353, 393, 428].includes(i)) {
    const base = Math.max(24.31, y)
    for (let j = h - 3.44; j > base; j -= 3.07) {
      if (i === 222 || i === 252 || i === 428) curtain(f, j, 2.36, Math.round(f.w / 1.7), 1, 0x475361, 0.048)
      else {
        const n = Math.round(f.w / 3.3)
        for (let k = 0; k < n; k++)
          bay(f, ((k + 0.5 - n / 2) * f.w) / n, j + 0.38, Math.min(2.27, f.w / n - 0.55), 1.57, 2, 1, white)
      }
      band(f, j - 0.08, 0.159, 0.212, white)
    }
  } else if ([215, 216, 217, 218, 367, 366, 368, 369, 205, 203, 426].includes(i)) {
    const gold = i === 367 || i === 368 || i === 369
    const low = gold ? 32.78 : 29.04
    if (i !== 203) band(f, 23.89, low - 23.89, 0.107, 0x302f32)
    const n = Math.max(1, Math.round(f.w / 4.34))
    for (let j = 0; j <= n; j++) {
      const u = (j / n - 0.5) * f.w
      if (i !== 205 && i !== 203) f.box(u, 23.98, 0.167, 0.36, low - 23.98, 0.474, 0xbcb5a7)
      f.box(u, low, 0.081, 0.074, h - low, 0.174, gold ? 0x806442 : 0x888884)
    }
    for (let j = low; j < h - 0.2; j += gold ? 2.31 : 1.42) band(f, j, 0.118, 0.217, gold ? 0xc0a376 : silver)
    tier(1)
    if (gold)
      for (let j = 0; j < n * 11; j++)
        f.box(((j + 0.5) / (n * 11) - 0.5) * f.w, low, 0.059, 0.09, h - low, 0.139, 0xc3a675)
    else for (let j = low; j < h - 0.1; j += 0.281) band(f, j, 0.068, 0.134, 0xacaeac)
    tier(0)
    band(f, h - 0.44, 0.464, 0.361, white)
  } else if (i >= 414 && i <= 417) {
    for (let j = 0; j < 11; j++) band(f, h - 0.42 - j * 0.22, 0.127, 0.201, ink)
  } else if (y < 26 && h > 28) {
    band(f, 24.06, Math.min(h - 24.5, 3.54), 0.068, 0x35383a)
    band(f, h - 0.36, 0.367, 0.223, silver)
    for (let j = 28.22; j < h; j += 1.36) band(f, j, 0.094, 0.145, 0xbeb4a6)
  }
}

function mallPlant() {
  const f = frame(465.1, 40.45, 0.198)
  for (let v of [-5.7, -1.96, 1.72, 5.4]) vent(f, 7.1, 77.92, v, 1.67, 2.66)
  for (let v of [-10, -6.9, -3.8]) vent(f, -9.93, 74.94, v, 1.69, 2.23)
  for (let s of [-1, 1]) {
    const y = s > 0 ? 77.95 : 74.96
    f.box(s * 5.12, y, s * 3.25, 0.75, 0.244, 20.3, 0x999893)
    f.box(s * 5.12, y + 0.246, s * 3.25, 0.63, 0.061, 20.28, silver)
  }
  for (let [x, z, y, n] of [
    [384, 3, 46.95, 3],
    [410, -8, 51.37, 4],
    [437, 7, 51.37, 5],
    [484, -4, 51.37, 2],
    [495, 13.6, 49.04, 3],
    [510, -1, 45.16, 6],
    [527, 7, 45.16, 3],
  ]) {
    const a = frame(x, z, 0.195)
    for (let k = 0; k < n; k++) vent(a, (k + 0.5 - n * 0.5) * 2.88, y, 0, 2.12, 3.12)
    a.box(0, y, 2.26, 2.9 * n, 0.48, 0.873, 0xa7a39d)
    for (let k = 0; k < n; k++) a.box((k + 0.5 - n * 0.5) * 2.88, y + 0.49, 2.26, 0.128, 0.098, 0.91, silver)
  }
}

const houses = new Map([
  ['B107139', 0xdbcbba],
  ['B107135', 0xe1d9cb],
  ['B106974', 0xf0e5d6],
  ['B107025', 0xd3bfa9],
  ['B107030', 0xd6bc9f],
])
export function facade(f, base, top, paint) {
  const height = top - base
  if (f.w < 1.41 || height < 3.15) return
  const n = Math.max(1, Math.round(f.w / 3.18)),
    step = height / Math.max(1, Math.round(height / 3.33))
  band(f, top - 0.36, 0.16, 0.217, stone)
  band(f, top - 0.194, 0.196, 0.342, white)
  band(f, base, 0.292, 0.107, bronze)
  for (let j = 0; j < Math.round(height / step); j++) {
    const door = j === 0 && f.w > 5
    const h = Math.min(2.29, step * 0.683)
    if (j) band(f, base + j * step - 0.038, 0.12, 0.194, white)
    for (let k = 0; k < n; k++) {
      const u = ((k + 0.5 - n / 2) * f.w) / n,
        y = base + j * step + 0.33
      const w = Math.min(1.24, (f.w / n) * 0.51)
      if (door && k === 0) bay(f, u, base + 0.028, w + 0.29, h + 0.41, 2, 2, bronze, 0.038, ink)
      else {
        bay(f, u, y, w, h, 2, 3, white, 0.055, 0x454e51)
        f.box(u, y + h + 0.055, 0.107, w + 0.38, 0.162, 0.286, white)
        tier(1)
        const grey = paint === 0xe1d9cb ? 0x677372 : 0x94897e
        for (let s of [-1, 1]) f.box(u + s * w * 0.753, y, 0.106, w * 0.43, h, 0.07, grey)
        tier(0)
      }
      if (j) {
        const d = j === 1 ? 0.77 : 0.243
        f.box(u, y - 0.156, d * 0.455, w + 0.58, 0.144, d, stone)
        f.box(u, y + 0.738, d - 0.05, w + 0.463, 0.047, 0.065, ink)
        tier(1)
        for (let l = -5; l <= 5; l++)
          f.box(u + (l * (w + 0.39)) / 10, y - 0.04, d - 0.05, 0.032, 0.799, 0.038, ink)
        for (let s of [-1, 1]) f.box(u + s * (w + 0.397) * 0.5, y + 0.738, d * 0.45, 0.054, 0.05, d, ink)
        tier(0)
      }
    }
  }
}

export function polygoneSud(id, faces) {
  const mall = id === 'B106856',
    pullman = id === 'B106844',
    house = houses.get(id)
  if (!mall && !pullman && !house && id !== 'B106933') return false
  for (let [i, [type, rs]] of faces.entries()) {
    if (type === 'modelled' || type === 'G') continue
    const r = rs[0],
      y = Math.min(...r.map((p) => p[1])),
      top = Math.max(...r.map((p) => p[1]))
    if (mall) {
      if (oldGlazing(type, rs)) continue
      if (type === 'R' ? !((i >= 62 && i <= 103) || i === 111) : !(i >= 193 && i <= 430 && i !== 204))
        continue
    }
    if (type === 'R') {
      if (house) {
        polygon(rs, plane, 0xc07a57, 207)
        for (let j = 0; j < r.length; j++) {
          const a = r[j],
            b = r[(j + 1) % r.length]
          if (a[1] === top && b[1] === top && top - y > 0.65) beam(a, b, 0.087, 0xdb8d62, 6)
        }
      } else {
        polygon(rs, plane, i === 65 ? ink : i === 79 ? 0xb09c8b : 0xbab3a6, 86)
        if (top - y < 0.1 && r.length < 50 && r.length >= 4) coping(r, top, silver, top > 68 ? 0.426 : 0.237)
      }
    } else {
      const gold = [367, 368, 369].includes(i)
      const paint =
        house ||
        (!mall
          ? stone
          : i >= 388 && i <= 391
            ? 0xa68a79
            : i >= 396 && i <= 405
              ? 0xa49888
              : i >= 263 && i <= 352
                ? ink
                : gold
                  ? 0xad8d5e
                  : i === 203
                    ? 0xc3c1ba
                    : 0xd3cabd)
      face(rs, paint, 0)
      const f = oriented(r)
      if (mall) mallWall(i, f, y, top)
      else if (pullman) hotel(f, i, y, top)
      else if (house && y < 29) facade(f, Math.max(f.grade(0), y - 1.45), top, paint)
      else if (!house && f.w > 2) curtain(f, 24.24, 2.34, 2, 1)
    }
    if (mall) faces[i] = ['modelled', rs]
  }
  tier(1)
  if (mall) mallPlant()
  if (pullman) terrace()
  tier(0)
  return !mall
}
