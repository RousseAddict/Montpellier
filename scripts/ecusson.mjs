import { facingSquare, reveals } from './square-fronts.mjs'
import { frame, g, quad, pi, cos, sin, hyp, tint, beam } from './mesh.mjs'
import { letters } from './signs.mjs'
import { glass } from './heritage.mjs'
import { old, inside } from './bounds.mjs'
import { local } from './coords.mjs'
import fs from 'node:fs'

// Candidate retail elevations must face a named street, not an internal
// courtyard on the other side of the same lot.
const streets = []
for (const { geometry, properties: p } of JSON.parse(fs.readFileSync('.cache/troncon_de_route.json'))
  .features) {
  let name = p.nom_voie_ban_gauche || p.nom_voie_ban_droite || ''
  if (
    !/rue de la loge|rue foch|grand.rue jean moulin|rue saint.guilhem|rue de l.aiguillerie|rue de la barri[ch]|rue des étuves|rue de l.argenterie|rue de la croix|rue du faubourg du courreau/i.test(
      name,
    )
  )
    continue
  const path = geometry.coordinates.map(local)
  for (let i = 1; i < path.length; i++) {
    const [x, z] = path[i - 1],
      [u, v] = path[i]
    streets.push([x, z, u - x, v - z, name])
  }
}
import { streets as paths } from '../src/opera-plan.js'
const upgraded = []
for (const [name, r, path] of [
  ...paths,
  [
    'École de Médecine',
    8,
    [
      [-527, -511],
      [-461, -495],
      [-371, -473],
    ],
  ],
  [
    'Cardinal de Cabrières',
    6,
    [
      [-385, -514],
      [-404, -570],
      [-417, -617],
    ],
  ],
  [
    'Béchamp',
    5,
    [
      [-494, -502],
      [-502, -475],
      [-514, -452],
    ],
  ],
  [
    'Placentin',
    5,
    [
      [-478, -392],
      [-485, -305],
    ],
  ],
  [
    'Bonnier',
    5,
    [
      [-235, -389],
      [-219, -387],
      [-160, -371],
    ],
  ],
  [
    'Cambacérès',
    5,
    [
      [-235, -389],
      [-237, -313],
    ],
  ],
  [
    'Château',
    5,
    [
      [-499, -414],
      [-478, -392],
    ],
  ],
]) {
  for (let i = 1; i < path.length; i++) {
    const [x, z] = path[i - 1],
      [u, v] = path[i]
    upgraded.push([x, z, u - x, v - z, name, r + 3.82])
  }
}
const squares = [
  [-208, -279, 36],
  [-147, -336, 33],
  [-108, -187, 33],
  [-346, -395, 38],
  [-218, -194, 23],
  [-283, -45, 28],
  [-313, -64, 23],
]
const noise = (n) => {
  const h = sin(n * 371.483) * 791.27
  return h - Math.floor(h)
}
const shopColours = [0x263939, 0x674134, 0x404941, 0x2b3036, 0x772e35, 0x414252, 0x616552, 0x966547]
const shutters = [0x676f63, 0x83857b, 0x789293, 0x506a66, 0x626b7d, 0x747679, 0x565a53, 0x937261]
const counts = { shutters: 0, shops: 0, loge: 0, elevations: 0 }
export const neighbourhood = counts
function address(x, z, a) {
  for (let [u, v, dx, dz, name] of streets) {
    const l = hyp(dx, dz)
    if (!l || Math.abs(cos(a) * dx + sin(a) * dz) < 0.73 * l) continue
    const t = Math.max(0, Math.min(1, ((x - u) * dx + (z - v) * dz) / (l * l)))
    const rx = u + t * dx - x,
      rz = v + t * dz - z
    if (hyp(rx, rz) < (/foch/i.test(name) ? 12.6 : 7.55) && rz * cos(a) - rx * sin(a) > 0.34) return name
  }
  for (let [u, v, r] of squares)
    if (hyp(x - u, z - v) < r && (v - z) * cos(a) - (u - x) * sin(a) > 6) return 'place'
  return ''
}
function storefront(f, w, y, h, seed, loge, signed) {
  const b = f.box,
    p = f.point
  const col = shopColours[Math.floor(noise(seed + 17) * shopColours.length)]
  const n = Math.max(2, Math.round(w / 2.38))
  for (let j = 0; j < n; j++) {
    const u = w * ((j + 0.5) / n - 0.5),
      pitch = w / n
    glass(f, u, y - 0.16, 0.135, pitch, h * 0.83, 2, 1, 0x604e43)
    for (let x of [u - pitch * 0.5, u, u + pitch * 0.5]) b(x, y - 0.16, 0.18, 0.083, 0.829 * h, 0.171, col)
    b(u, y - 0.12, 0.194, pitch, 0.34, 0.214, col)
    b(u, y + 0.601 * h, 0.197, pitch, 0.09, 0.139, col)
    b(u, y + 0.29 * h, 0.29, 0.062, 0.49, 0.097, 0xbd964a)
    b(u, y + 0.68 * h, 0.211, 0.26, 0.063, 0.097, 0xfed893, 24)
  }
  b(0, y + 0.71 * h, 0.22, w, 0.215 * h, 0.36, col)
  b(0, y + 0.925 * h, 0.25, w + 0.067, 0.083, 0.52, 0xc9ad85)
  const row = [36, 28, 26, 8, 27, 25, 36, 28][Math.floor(seed * 8)]
  if (signed && ((!loge && seed < 0.6) || (loge && seed < 0.17)))
    letters(f, 0, y + 0.734 * h, 0.415, Math.min(w * 0.71, 5.78), 0.171 * h, row)
  else {
    for (let s of [-1, 1]) {
      b(s * 0.23 * w, y + 0.814 * h, 0.42, w * 0.31, 0.026, 0.05, 0xdac398)
      b(s * 0.23 * w, y + 0.785 * h, 0.42, w * 0.31, 0.022, 0.05, 0xdac398)
    }
    const q = (i, r) => p(r * cos((pi * i) / 4), y + 0.817 * h + r * sin((pi * i) / 4), 0.422)
    for (let j = 0; j < 8; j++) quad(q(j, 0.115), q(j + 1, 0.115), q(j + 1, 0.19), q(j, 0.19), 0xdfbd74)
  }
  if (seed < 0.62) {
    const d = 0.88 + seed * 0.92
    const n = seed < 0.17 ? 21 : 1
    for (let j = 0; j < n; j++) {
      const x = w * (j / n - 0.5),
        r = x + w / n,
        c = j % 2 ? 0xe2cdae : tint(col, 1.15)
      quad(
        p(x, y + h * 0.716, 0.163),
        p(r, y + h * 0.716, 0.163),
        p(r, y + h * 0.637, d),
        p(x, y + h * 0.637, d),
        c,
      )
      quad(
        p(x, y + h * 0.637, d),
        p(r, y + h * 0.637, d),
        p(r, y + h * 0.637 - 0.156, d),
        p(x, y + h * 0.637 - 0.156, d),
        c,
      )
    }
    for (let s of [-1, 1])
      beam(p(s * w * 0.46, y + 1.95, 0.14), p(s * w * 0.46, y + h * 0.636, d), 0.037, 0x41413c, 5)
  }
  counts.shops++
}
export function oldWall(x, z, angle, w, height, levels, n, mat, cap, sign, id, covered) {
  if (
    x > 75 ||
    z > 212 ||
    w < 2.9 ||
    w > 68 ||
    height < 6.3 ||
    height > 29 ||
    mat < 10 ||
    mat > 19 ||
    !inside(x, z, old) ||
    hyp(x - 24, z + 22) < 68
  )
    return false
  const a = angle + (sign < 0 ? pi : 0)
  const site = facingSquare(id, x, z, a, covered)
  const street = address(x, z, a)
  const surrounding = upgraded.find(([l, r, dx, dz, name, radius]) => {
    let len = hyp(dx, dz)
    const t = Math.max(0, Math.min(1, ((x - l) * dx + (z - r) * dz) / (len * len)))
    let u = l + dx * t - x,
      v = r + dz * t - z
    return (
      hyp(u, v) < radius &&
      v * cos(a) - u * sin(a) > 1.1 &&
      Math.abs(cos(a) * dx + sin(a) * dz) > 0.7 * len &&
      !covered(x - sin(a) * 2.108, z + cos(a) * 2.108)
    )
  })
  const name = street || site?.name || surrounding?.[4],
    loge = /rue de la loge/i.test(name)
  const seed = noise(x + z * 3.75),
    f = frame(x, z, a),
    b = f.box
  const floors = levels || (mat === 18 ? 4 : 3),
    floor = cap - height,
    dy = height / floors,
    pitch = w / n
  if (dy < 2.22 || pitch < 1.78) return false
  counts.elevations++
  if (loge) counts.loge++
  // Thin edges and a second fascia just below the line of tiles.
  const p = f.point,
    l = w / 2
  for (let [y, d, h, c] of [
    [cap - 0.49, 0.23, 0.113, 0xb4a38c],
    [cap - 0.35, 0.337, 0.093, 0xe4d5bf],
  ]) {
    quad(p(-l, y, d), p(l, y, d), p(l, y + h, d), p(-l, y + h, d), c)
    quad(p(-l, y, d), p(l, y, d), p(l, y, 0.009), p(-l, y, 0.009), 0xa09789)
  }
  if ((site || surrounding) && dy > 2.4 && dy < 5.4 && w < 39 && mat < 18)
    reveals(f, w, dy, n, floors, floor, seed)
  if (name) {
    if (
      (street ||
        (surrounding && ['Victor Hugo', 'Étuves', 'Molière', 'Richelieu'].includes(surrounding[4])) ||
        [
          'Saint-Ravy',
          'Saint-Côme',
          'Chapelle Neuve',
          'Petit Scel',
          'Sainte-Anne',
          'Chabaneau',
          'Molière',
        ].includes(name)) &&
      w > 4.38 &&
      w < 38 &&
      dy > 2.92
    ) {
      const nc = Math.max(1, Math.round(w / 8.76))
      for (let j = 0; j < nc; j++) {
        const u = w * ((j + 0.5) / nc - 0.5),
          xy = f.p(u)
        storefront(
          frame(...xy, a),
          w / nc - 0.25,
          g(...xy) - 0.17,
          Math.min(4.38, dy),
          noise(x + z + j),
          loge,
          !site && !surrounding,
        )
      }
    }
    if (loge && w > 6 && seed < 0.28) {
      const u = l - 1.16,
        h = g(...f.p(u)) + 4.25
      b(u, h, 0.179, 1.67, 0.472, 0.12, 0x1f465f)
      letters(f, u, h + 0.051, 0.249, 1.49, 0.346, 39)
    }
    for (let k = 1; k < floors; k++) {
      const y = floor + k * dy
      b(0, y - 0.178, 0.096, w, 0.112, 0.311, 0xd5c5ac)
      if (k !== floors - 1 || seed > 0.51) continue
      b(0, y - 0.08, 0.229, w - 0.21, 0.107, 0.66, 0xe7d5ba)
      quad(
        p(-l + 0.145, y, 0.516),
        p(l - 0.145, y, 0.516),
        p(l - 0.145, y + 0.816, 0.516),
        p(-l + 0.145, y + 0.816, 0.516),
        0x34393c,
        8,
        0,
        0,
        Math.min(61, w * 2.79),
        1,
      )
      b(0, y + 0.796, 0.516, w - 0.23, 0.061, 0.071, 0x34393c)
    }
  }
  if (mat >= 18 || w > 39 || dy > 5.4) return !!name
  const c = shutters[Math.floor(seed * 8)]
  for (let k = 1; k < floors; k++) {
    const y = floor + k * dy
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5 - n / 2) * pitch,
        width = 0.225 * pitch
      if (!name && seed > 0.47) continue
      for (let s of [-1, 1]) {
        const a = u + s * (width + 0.064),
          t = noise(i + x + k)
        const right = a + s * pitch * (t < 0.15 ? 0.126 : 0.166)
        const depth = 0.077 + 0.37 * t * t
        if (t > 0.24) {
          quad(
            p(a, y + 0.123, 0.045),
            p(right, y + 0.123, depth),
            p(right, y + dy * 0.827, depth),
            p(a, y + dy * 0.827, 0.045),
            c,
            248,
          )
          quad(
            p(right, y + 0.123, depth),
            p(right, y + 0.123, depth - 0.053),
            p(right, y + dy * 0.827, depth - 0.053),
            p(right, y + dy * 0.827, depth),
            tint(c, 0.64),
          )
          counts.shutters++
        }
      }
      if (name) {
        b(u, y + 0.86 * dy, 0.128, width * 2 + 0.62, 0.144, 0.34, 0xe2cfb1)
        if (k === 1 && seed < 0.5) {
          const q = (a, b) => p(u + a, y + 0.88 * dy + b, 0.29)
          for (let s of [-1, 1]) beam(q(s * (width + 0.32), 0.019), q(0, 0.472), 0.081, 0xf3e6cd, 5)
        }
      }
    }
  }
  return !!name
}
