import { lettering } from '../src/lettering.js'
import { frame, quad, beam, post, lathe, tier, cos, sin, pi, tint } from './mesh.mjs'
import {
  elevation,
  windowBay,
  pediment,
  panelDoor,
  course,
  wallLight,
  balcony,
  buff,
  ivory,
  iron,
  both,
} from './dressed-stone.mjs'
import { dress, streetLevel, segment, railing } from './ecusson-fronts.mjs'
import { glass } from './heritage.mjs'
import { letters } from './signs.mjs'
import { closest } from '../src/verdun-plan.js'
import { southRoof, roofInfill } from './verdun-roofs.mjs'

// CityGML WallSurface index, bays, storeys, elevation type, shop legend.
// Each side of an intersection has its own origin and outward normal.
const verdun = {
  B140853: [[26, 4, 4, 'pharmacy', 126]],
  B140103: [[109, 8, 3, 'brasserie']],
  B140124: [],
  B140149: [[5, 3, 2, 'entrecote']],
  B140072: [[83, 8, 1, 'arcade', 147]],
  B140135: [[36, 5, 2, 'diagonal']],
  B140089: [[28, 4, 4, 'cafe']],
  B140074: [[36, 6, 4, 'shop', 146]],
  B140114: [[25, 5, 5, 'chiseled', 143]],
  B140092: [[33, 4, 4, 'shop']],
  B140142: [[44, 5, 4, 'cafe', 155]],
  B140097: [[8, 2, 3, 'shop']],
  B140071: [[28, 4, 3, 'shop', 148]],
  B140108: [[2, 5, 4, 'shop', 145]],
  B140129: [[5, 2, 4, 'shop']],
  B140088: [[8, 4, 3, 'shop', 149]],
  B107482: [
    [26, 4, 5, 'chiseled'],
    [97, 1, 4, 'shop'],
  ],
  B107572: [[7, 2, 2, 'cafe']],
  B107350: [[3, 3, 3, 'shop']],
  B107279: [
    [24, 7, 5, 'hotel'],
    [70, 2, 5, 'hotel'],
  ],
  B107506: [[10, 7, 5, 'pilasters']],
  B107329: [[22, 5, 4, 'shop']],
  B107369: [[55, 10, 5, 'screens']],
  B107531: [[19, 4, 3, 'shop']],
  B107311: [
    [29, 2, 2, 'arch'],
    [25, 2, 4, 'shutters'],
  ],
  B107289: [[27, 4, 4, 'hotel']],
  B107264: [[8, 2, 5, 'shop']],
  B105447: [[21, 6, 4, 'chiseled']],
  B107520: [[7, 3, 4, 'shop']],
  B107374: [[29, 9, 4, 'shutters']],
  B107396: [[24, 4, 5, 'paisheng']],
  B107494: [[15, 3, 4, 'shutters']],
  B107533: [
    [21, 4, 4, 'shop'],
    [19, 2, 2, 'cafe'],
    [15, 1, 2, 'shop'],
  ],
}
const vanneau = {
  B140125: [
    [62, 7, 5, 'hotel'],
    [64, 1, 5, 'hotel'],
  ],
  B140149: [[27, 3, 3, 'shop', 130]],
  B140107: [[5, 3, 4, 'shop']],
  B140130: [[9, 3, 4, 'shutters']],
  B140147: [
    [45, 1, 4, 'shutters'],
    [57, 1, 4, 'shop', 132],
    [46, 2, 4, 'shop', 131],
  ],
  B140141: [
    [17, 2, 4, 'cafe'],
    [24, 3, 5, 'hotel'],
  ],
  B140140: [[41, 3, 4, 'shop']],
  B140199: [
    [13, 2, 3, 'cafe'],
    [20, 5, 3, 'shutters'],
  ],
  B140226: [[40, 5, 5, 'puech']],
  B140165: [[12, 5, 5, 'shutters']],
  B140207: [[41, 6, 4, 'concrete']],
  B140229: [
    [36, 4, 5, 'hotel'],
    [40, 3, 5, 'hotel'],
  ],
}
const boussairolles = {
  B140144: [[6, 5, 4, 'cafe', 156]],
  B140230: [[10, 7, 5, 'bank']],
  B140116: [[5, 4, 5, 'hotel', 136]],
  B140164: [[32, 5, 5, 'chiseled']],
  B140141: [[23, 8, 5, 'hotel', 137]],
  B140199: [[14, 5, 3, 'cafe', 135]],
  B140140: [[38, 5, 5, 'shop', 134]],
  B140226: [[8, 5, 5, 'puech']],
  B140191: [[8, 3, 4, 'shop']],
  B140120: [[14, 5, 3, 'cafe']],
  B140222: [[45, 4, 4, 'shop', 142]],
  B140151: [
    [62, 1, 3, 'drapier'],
    [37, 1, 3, 'drapier'],
    [40, 1, 3, 'drapier'],
  ],
  B140156: [[1, 7, 4, 'concrete']],
  B140131: [[10, 3, 4, 'shop', 141]],
  B140148: [[12, 5, 4, 'hotel', 140]],
}
const baudin = {
  B140230: [[15, 8, 5, 'bank']],
  B140235: [[65, 6, 4, 'shutters']],
  B140179: [[28, 6, 5, 'hotel']],
  B140247: [[26, 4, 4, 'shop']],
  B140233: [[28, 5, 4, 'hotel', 138]],
  B140207: [[39, 2, 4, 'concrete']],
  B140242: [[21, 4, 4, 'shutters']],
}
const comedie = {
  B140853: [[12, 7, 4, 'pharmacy', 128]],
  B140113: [[32, 4, 4, 'chiseled']],
  B140144: [[5, 2, 4, 'cafe']],
  B140230: [[11, 3, 5, 'bank', 127]],
}
const ollivier = { B140123: [[49, 5, 5, 'hotel', 150]] }
export const southernFronts = new Map()
for (const [road, group] of Object.entries({ verdun, vanneau, boussairolles, baudin, comedie, ollivier }))
  for (const [id, sections] of Object.entries(group)) {
    if (!southernFronts.has(id)) southernFronts.set(id, [])
    for (const section of sections) southernFronts.get(id).push([road, ...section])
  }

const claret = 0x61262a,
  tobacco = 0x563829,
  ochre = 0xd7af57,
  blue = 0x223854,
  smoke = 0x405058
function label(f, x, y, v, width, h, id, bg, ink = ivory) {
  f.box(x, y, v, width, h, 0.095, bg)
  for (const k of [0, h - 0.038]) f.box(x, y + k, v + 0.049, width, 0.038, 0.042, tint(bg, 1.49))
  letters(f, x, y + h * 0.161, v + 0.074, width * 0.91, h * 0.668, id, ink)
}
function awning(f, u, y, width, color, extension = 0.98) {
  const p = (x, d) => f.point(u + x * width * 0.5, y - d * 0.43, 0.312 + d * extension)
  quad(p(-1, 0), p(1, 0), p(1, 1), p(-1, 1), color)
  f.box(u, y - 0.614, extension + 0.31, width, 0.196, 0.039, tint(color, 0.87))
  for (let s of both) beam(f.point(u + s * width * 0.465, y - 0.89, 0.224), p(s, 1), 0.023, iron, 5)
}
function terraceRail(f, y, w) {
  const b = f.box
  b(0, y - 0.197, 0.492, w, 0.214, 1.103, ivory)
  b(0, y + 0.768, 0.935, w, 0.111, 0.231, ivory)
  b(0, y + 0.028, 0.935, w, 0.108, 0.171, buff)
  const count = Math.ceil(w / 0.364)
  for (let i = 0; i < count; i++) {
    const x = w * ((i + 0.5) / count - 0.5)
    if (i % 8 === 0) b(x, y, 0.924, 0.263, 0.814, 0.239, buff)
    else
      lathe(
        ...f.point(x, y + 0.116, 0.93),
        [
          [0.081, 0],
          [0.102, 0.078],
          [0.056, 0.229],
          [0.101, 0.398],
          [0.059, 0.547],
          [0.098, 0.659],
        ],
        ivory,
        6,
      )
  }
}
function entrecote(f, side) {
  const w = f.w,
    b = f.box,
    n = side ? 2 : 3
  b(0, 34, 0.026, w, 6.965, 0.116, 0xe1cfaa, 250)
  for (let i = 0; i < n; i++) {
    const pitch = w / n,
      x = ((i + 0.5) / n - 0.5) * w,
      y = f.grade(x) - 0.14
    streetLevel(f, x, y, pitch, 37.604, tobacco, false)
    glass(f, x, 37.921, 0.162, pitch - 0.77, 2.015, 2, 2, 0x34363a)
    for (let s of both) {
      b(x + s * (pitch / 2 - 0.298), 37.696, 0.163, 0.162, 2.439, 0.247, tobacco)
      b(x + s * (pitch / 2 - 0.303), y, 0.246, 0.209, 37.615 - y, 0.23, claret)
    }
    b(x, 39.943, 0.238, pitch - 0.326, 0.167, 0.307, tobacco)
    awning(f, x, 37.439, pitch - 0.335, 0x722c26, 1.284)
    label(f, x, 37.468, 0.317, pitch - 0.436, 0.373, 122, tobacco, ochre)
  }
  label(f, 0, 40.245, 0.153, w * 0.84, 0.608, side ? 122 : 123, claret, 0xffd56b)
  b(0, 40.905, 0.125, w + 0.122, 0.16, 0.391, ivory)
  b(0, 41.07, 0.093, w + 0.213, 0.095, 0.484, buff)
  if (!side) {
    const corner = frame(84.17, 40.523, 1.486)
    corner.box(0, 34.356, 0.067, 0.591, 6.44, 0.466, claret)
    const p = corner.point
    verticalSign(p, 0, 37.46, 0.323, 0.422, 3.204, 157, ochre)
    wallLight(f, w * 0.44, 38.316, 0.43)
  }
}
function verticalSign(p, x, y, v, w, h, id, ink) {
  const [start, top, width, height] = lettering(id)
  quad(
    p(x + w / 2, y, v),
    p(x + w / 2, y + h, v),
    p(x - w / 2, y + h, v),
    p(x - w / 2, y, v),
    ink,
    41,
    (start + 1) / 2048,
    1 - (top + height - 1) / 2048,
    (start + width - 1) / 2048,
    1 - (top + 1) / 2048,
  )
}
function diagonal(f) {
  const b = f.box,
    w = f.w
  b(0, 33.43, 0.044, w, 12.113, 0.172, 0xe6d6b4, 250)
  // Narrow ventilation lights and the folded canopy run the length of the hall.
  for (let i = -4; i <= 4; i++) {
    b(i * 1.218, 41.124, 0.166, 0.294, 1.655, 0.132, 0x423f37)
    b(i * 1.218 - 0.148, 41.103, 0.248, 0.055, 1.737, 0.093, ivory)
    b(i * 1.218, 41.066, 0.226, 0.392, 0.074, 0.189, buff)
  }
  for (let s of both) b(s * (w * 0.5 - 0.319), 37.41, 0.208, 0.413, 7.906, 0.389, buff)
  b(0, 45.258, 0.473, w + 0.205, 0.307, 1.186, ivory)
  b(0, 45.209, 0.806, w + 0.18, 0.086, 0.649, 0xa98647)
  b(0, 37.423, 0.235, w, 0.57, 0.466, blue)
  b(0, 37.834, 0.617, w, 0.187, 1.378, ivory)
  b(0, 37.37, 1.268, w, 0.471, 0.154, blue)
  label(f, 0, 37.414, 1.366, 5.63, 0.373, 124, blue, 0xf5cf60)
  for (let s of both) {
    const x = s * (w / 2 - 0.841)
    post(...f.point(x, 33.62, 1.13), 0.071, 3.871, iron)
    for (let j = 0; j < 3; j++) {
      const u = s * (2.583 + j * 1.371)
      b(u, 34.245, 0.119, 1.357, 3.105, 0.252, blue)
      b(u, 34.735, 0.252, 1.153, 2.131, 0.066, ivory)
      b(u, 34.797, 0.303, 1.043, 2.015, 0.05, [0x9f4431, 0x36546b, 0xab8241][j])
      for (let i = 0; i < 4; i++) b(u, 35.052 + 0.088 * i, 0.342, 0.876 - i * 0.05, 0.035, 0.017, ivory)
      b(u, 36.163, 0.345, 0.616, 0.394, 0.018, s < 0 ? 0x6a5045 : 0x878671)
    }
  }
  for (let j = -1; j <= 1; j++) streetLevel(f, j * 1.212, 33.528, 1.212, 37.418, blue, false)
  const x = -w / 2 + 0.693
  b(x, 37.915, 0.615, 0.22, 6.72, 1.179, blue)
  b(x, 44.627, 0.655, 0.333, 0.288, 1.385, ochre)
  for (let s of both) {
    const side = frame(
      ...f.p(x + 0.128 * s, 0.616),
      Math.atan2(f.p(1)[1] - f.p(0)[1], f.p(1)[0] - f.p(0)[0]) - (s * pi) / 2,
    )
    verticalSign(side.point, 0, 38.16, 0.029, 0.884, 6.188, 125, 0xffc74f)
  }
}

function roundedBalcony(f, u, y) {
  const p = (a, h) => f.point(u + 0.762 * cos(a), y + h, 0.166 + 0.704 * sin(a))
  for (let j = 0; j < 14; j++) {
    let a = (j * pi) / 14,
      d = ((j + 1) * pi) / 14
    quad(p(a, -0.124), p(d, -0.124), p(d, 0), p(a, 0), ivory)
    quad(p(a, 0), p(d, 0), f.point(u, y, 0.166), f.point(u, y, 0.165), buff)
    for (let h of [0.223, 0.487, 0.834]) beam(p(a, h), p(d, h), 0.027, iron, 5)
    if (j % 2 === 0) post(...p(a, 0), 0.022, 0.85, iron, 5)
  }
}
function stucco(f, n, cap, type, sign) {
  const b = f.box,
    w = f.w,
    step = w / n,
    local = f.grade(0),
    base = f.grade(0) - 0.814
  const drapier = type === 'drapier',
    paisheng = type === 'paisheng'
  const first = paisheng ? 33.082 : drapier ? 35.71 : local + 3.698
  const count = paisheng ? 4 : drapier ? 2 : Math.max(1, Math.round((cap - first) / 3.25)),
    gap = (cap - first - 0.392) / count
  b(0, base, 0.041, w, cap - base, 0.142, 0xe1d7bf)
  if (paisheng) {
    b(0, first + gap, 0.142, w - 0.116, 2 * gap, 0.093, 0xcf866a)
    b(0, first + gap, 0.165, 0.481 * w, 2 * gap, 0.194, 0xd08970)
    railing(f, 0, first + 0.052, w - 0.16, true)
    railing(f, 0, first + gap + 0.012, w - 0.25, true)
  }
  for (let i = 0; i < n; i++) {
    const x = step * (i + 0.5 - n / 2)
    if (drapier && f.w < 4) panelDoor(f, x, f.grade(x) - 0.068, 0.199, 1.329, 2.963, 0x36423a)
    else streetLevel(f, x, f.grade(x) - 0.159, step, first - 0.327, paisheng ? claret : smoke, false)
    for (let j = 0; j < count; j++) {
      const y = first + j * gap,
        top = paisheng && j === 3,
        h = gap * (top ? 0.422 : 0.73),
        width = Math.min(step * 0.657, 2.279)
      const v = paisheng ? 0.323 : 0.204
      const sill = y + (top ? 0.776 : 0.297)
      glass(f, x, sill, v, width, h, 3, 2, 0x44535d)
      if (drapier) b(x, sill + h * 0.49, v + 0.042, width, 0.522 * h, 0.099, 0xb67564, 248)
      if (!top && !(paisheng && j < 2)) {
        if (paisheng && (i === 0 || i === n - 1)) roundedBalcony(f, x, sill)
        else balcony(f, x, sill, 0.441, width + 0.172)
      }
      b(x, sill + h, v, width + 0.293, 0.128, 0.353, ivory)
    }
  }
  for (let j = 0; j <= count; j++) b(0, first + j * gap - 0.147, 0.214, w + 0.041, 0.183, 0.574, ivory)
  if (sign) label(f, 0, first - 0.853, 0.391, Math.min(w * 0.861, 4.77), 0.483, sign, claret)
}
function rich(f, n, levels, cap, type, legend, road) {
  const b = f.box,
    w = f.w,
    step = (w - 0.276) / n
  const pharmacy = type === 'pharmacy',
    puech = type === 'puech',
    arches = type === 'vaults',
    bank = type === 'bank',
    pilasters = type === 'pilasters'
  const base = Math.min(f.grade(-w * 0.5), f.grade(w * 0.5)) - 0.324
  const first = puech
    ? 36.345
    : pharmacy
      ? 39.448
      : bank
        ? 38.393
        : arches
          ? 38.682
          : pilasters
            ? 34.219
            : type === 'return'
              ? 39.121
              : f.grade(0) + 4.122
  const extra = puech ? 1.386 : 0,
    gap = (cap - first - 0.546 - extra) / (levels - 1)
  b(
    0,
    base,
    0.023,
    w - 0.019,
    cap - base - 0.071,
    0.132,
    puech ? 0xe0d3b3 : pilasters ? 0xe3d7c6 : 0xd8c7ac,
    250,
  )
  const shade = bank ? 0x243b59 : pharmacy ? 0x293e38 : pilasters ? 0x533e38 : 0x3f484c
  for (let i = 0; i < n; i++) {
    const x = step * (i + 0.5 - n / 2),
      foot = f.grade(x) - 0.128
    if (arches) {
      windowBay(f, x, foot + 0.095, 0.153, step - 0.822, first - foot - 0.828, 'arch', 0x343537, 0x544538)
      for (let s of both)
        b(x + s * (step / 2 - 0.146), foot, 0.25, 0.243, first - foot - 0.425, 0.529, buff, 250)
    } else if (puech) {
      if (road === 'boussairolles' && i === 2) {
        panelDoor(f, x, foot, 0.193, 1.656, first - foot - 0.568, 0x512924)
        pediment(f, x, first - 0.73, 0.264, 2.026, 0.413)
      } else windowBay(f, x, foot + 0.62, 0.185, step * 0.485, first - foot - 1.396, 'bars', 0x3d474b)
    } else streetLevel(f, x, foot, step, first - 0.448, shade, false)
    if (type === 'brasserie' && i % 2 === 0) awning(f, x, first - 1.019, step - 0.186, 0x844d41, 1.316)
    for (let j = 0; j < levels - 1; j++) {
      const last = j === levels - 2,
        y = first + gap * j - Math.max(j - 2, 0) * extra
      const h = gap - (last ? 1.115 : 1.283),
        width = Math.min(step - 0.996, j === 0 ? 1.672 : 1.466)
      const style = puech
        ? 'plain'
        : (pilasters && j === 0 && i % 2 === 1) || (pharmacy && j === 1)
          ? 'gable'
          : last
            ? 'plain'
            : 'cap'
      windowBay(f, x, y + 0.221, 0.157, width, h, style, 0x445768, puech ? 0xbfb9a4 : 0x928b7e)
      if (!last && (!arches || j > 0) && (!puech || j < 2) && !(j === 0 && !puech))
        railing(f, x, y + 0.091, width + 0.374, false)
      if (puech && last) {
        const top = y + h + 0.295
        for (let s of both) b(x + s * (width * 0.5 + 0.235), y + 0.086, 0.191, 0.137, h + 0.19, 0.225, ivory)
        pediment(f, x, top, 0.261, width + 0.548, 0.387)
      }
      if (pilasters || arches || pharmacy) {
        for (const s of both) {
          b(x + s * (width * 0.5 + 0.267), y + 0.031, 0.172, 0.179, h + 0.275, 0.296, buff)
          b(x + s * (width * 0.5 + 0.267), y + h + 0.18, 0.232, 0.306, 0.234, 0.349, ivory)
        }
        b(x, y + h + 0.215, 0.315, 0.248, 0.381, 0.295, ivory)
      }
    }
    if ((pilasters || puech) && i < n - 1 && i % 2 === 0) {
      b(x + 0.5 * step, first, 0.148, 0.381, 2 * gap, 0.277, buff, 250)
      for (let j = -2; j <= 2; j++)
        b(x + 0.5 * step + 0.064 * j, first + 0.141, 0.292, 0.029, 2 * gap - 0.328, 0.052, ivory)
      for (let j of [0, 1, 2]) b(x + 0.5 * step, first + gap * j - 0.11, 0.201, 0.478, 0.247, 0.431, ivory)
    }
  }
  if (arches) terraceRail(f, first + 0.118, w - 0.067)
  else if (!puech) railing(f, 0, first + 0.096, w - 0.092, true)
  for (let j = 0; j < levels - 1; j++) {
    const y = first + j * gap
    if (j === levels - 2) railing(f, 0, y + 0.082, w - 0.177, true)
    b(0, y - 0.237, 0.121, w + 0.081, 0.201, 0.421, ivory)
  }
  if (arches || bank || pilasters) {
    const count = Math.floor(w / 0.418)
    for (let j = 0; j < count; j++)
      b(((j + 0.5) / count - 0.5) * w, first + gap * (levels - 2) - 0.423, 0.284, 0.182, 0.209, 0.429, buff)
  }
  course(f, cap - 0.584, w, 0, 0, true)
  if (legend) label(f, 0, first - 1.042, 0.381, Math.min(6.49, w * 0.79), 0.541, legend, shade)
  if (pharmacy && road === 'verdun') {
    const x = -w / 2 + 0.751
    b(x, 38.76, 0.741, 0.088, 0.108, 1.514, iron)
    b(x, 38.162, 1.26, 0.231, 0.459, 1.449, 0x189453)
    b(x, 37.673, 1.26, 0.24, 1.448, 0.469, 0x189453)
  }
}
function roundedCorner(faces, indices, centre, rows, top, handled) {
  const [cx, cz] = centre
  for (let i of indices) {
    let r = faces[i][1][0],
      x = r[0][0],
      z = r[0][2]
    let [a, , c] = r.reduce((u, v) =>
      Math.hypot(u[0] - x, u[2] - z) > Math.hypot(v[0] - x, v[2] - z) ? u : v,
    )
    const w = segment(r, x + a - cx, z + c - cz)
    handled.add(i)
    const bottom = w.grade(0) - 0.248
    w.box(0, bottom, 0.014, w.w + 0.063, rows[0] - bottom, 0.196, 0x394541)
    w.box(0, rows[0] - 0.139, 0.028, w.w + 0.061, top - rows[0] + 0.11, 0.163, 0xd6c6ac, 250)
    for (let y of rows) {
      const span = w.w + 0.41
      w.box(0, y - 0.176, 0.407, span, 0.229, 0.984, ivory)
      for (let h of [0, 0.926]) w.box(0, y + h, 0.862, span, 0.068, 0.077, iron)
      quad(
        w.point(-span / 2, y, 0.859),
        w.point(span / 2, y, 0.859),
        w.point(span / 2, y + 0.935, 0.859),
        w.point(-span / 2, y + 0.935, 0.859),
        iron,
        8,
        0,
        0,
        Math.round(span / 0.409),
        1,
      )
    }
    w.box(0, top - 0.487, 0.244, w.w + 0.291, 0.226, 0.582, buff)
    w.box(0, top - 0.267, 0.247, w.w + 0.355, 0.264, 0.829, ivory)
  }
}
function angleBay(x, z, angle, foot, first, top) {
  const f = frame(x, z, angle)
  streetLevel(f, 0, foot - 0.176, 2.16, first - 0.482, 0x32403e, false)
  const n = top > 54 ? 4 : 3,
    dy = (top - first - 0.592) / n
  for (let j = 0; j < n; j++) {
    windowBay(f, 0, first + dy * j + 0.184, 0.145, 1.332, dy - 1.217, j === 1 ? 'gable' : 'cap', smoke)
    if (j === 1) railing(f, 0, first + dy * j + 0.11, 1.673, false)
  }
}
function wallAt(a, b, road) {
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2,
    p = closest(x, z, road)
  return segment(
    [
      [a[0], 0, a[1]],
      [b[0], 0, b[1]],
    ],
    p.x,
    p.z,
  )
}
function gableEnd(a, b, peak, done, index) {
  const f = elevation(a, b)
  const cx = f.w * 0.5 - Math.hypot(peak[0] - b[0], peak[1] - b[1])
  const y = 59.472
  done.add(index)
  for (let s of both) {
    beam(f.point((s * f.w) / 2, 58.907, 0.042), f.point(cx, 64.294, 0.097), 0.137, 0xbe7959, 7)
  }
  // The blind party gables were receiving stretched shop windows.
  f.box(cx, y + 0.649, 0.089, 1.37, 1.816, 0.136, buff, 250)
  windowBay(f, cx, y + 0.831, 0.187, 0.864, 1.177, 'arch', 0x3f4a50, 0xc2b095)
  f.box(cx, 59.075, 0.085, 3.742, 0.178, 0.247, ivory)
}
function landmarks(id, F, done) {
  if (id === 'B140230') {
    const first = 38.393,
      gap = (54.43 - first - 0.546) / 4
    roundedCorner(F, [12, 13, 14], [110.74, -44.42], [first + 0.096, first + 3 * gap + 0.082], 54.405, done)
    const f = elevation([111.77, -47.94], [109.63, -47.85])
    streetLevel(f, 0, f.grade(0) - 0.137, 1.84, first - 0.467, 0x243b59, false)
    for (let j = 0; j < 4; j++) {
      const y = first + gap * j
      windowBay(
        f,
        0,
        y + 0.221,
        0.247,
        1.438,
        gap - (j === 3 ? 1.115 : 1.283),
        j === 1 ? 'gable' : 'cap',
        0x445768,
        0x928b7e,
      )
      if (j === 1 || j === 2) railing(f, 0, y + 0.091, 1.718, false)
    }
    for (let s of both)
      for (let j = 0; j < 4; j++) {
        f.box(s * 1.197, first + j * gap + 0.245, 0.076, 0.206, gap - 0.43, 0.277, buff)
        f.box(s * 1.197, first + (j + 1) * gap - 0.35, 0.109, 0.334, 0.192, 0.334, ivory)
      }
  }
  if (id === 'B140072') {
    const gallery = wallAt([72.55, 52.82], [75.44, 57.95], 'verdun')
    const long = wallAt([74.83, 58.31], [80.88, 69.35], 'verdun')
    for (let i of [132, 133, 135]) done.add(i)
    for (let f of [gallery, long]) {
      const n = Math.round(f.w / 2.18)
      for (let j = 0; j < 5; j++) {
        let y = 38.68 + j * 2.99
        f.box(0, y, 0.159, f.w, 0.468, 0.455, 0xd6cebb)
        glass(f, 0, y + 0.46, 0.276, f.w - 0.076, 2.508, n, 2, 0x384859)
        for (let i = 0; i <= n; i++)
          f.box((i / n - 0.5) * f.w, y + 0.249, 0.362, 0.121, 2.739, 0.24, 0xd3cbbd)
        f.box(0, y + 0.984, 0.494, f.w, 0.045, 0.067, iron)
      }
    }
  }

  if (id === 'B140103') {
    // The lower band juts forward at the corner of the square. Build it
    // independently of the receding wall so the projecting plinth stays clear.
    for (let i of [101, 102, 103, 104, 105, 106, 107, 108, 113, 114, 115, 116, 117, 118, 119, 120, 121])
      done.add(i)
    const f = elevation([57.3, 20.33], [40.72, 28.7])
    rich(f, 5, 3, 46.97, 'brasserie', null, 'comedie')
    const ground = elevation([54.68, 20.31], [41.04, 27.35])
    for (let j = -2; j <= 2; j++)
      streetLevel(ground, (j * ground.w) / 5, 34.44, ground.w / 5, 37.77, 0x4b453a, false)
    ground.box(0, 37.69, -0.386, ground.w + 0.179, 0.194, 1.256, ivory)
    for (let i of [102, 103, 104, 105, 106, 107, 108, 113, 114, 115, 116, 117, 118]) {
      const r = F[i][1][0],
        w = segment(r, 60.1, 14)
      if (i >= 113) {
        w.box(0, 34.429, 0.103, w.w + 0.15, 4.428, 0.204, 0x473d39)
        glass(w, 0, 34.972, 0.225, w.w - 0.041, 3.046, 1, 2, 0x34404a)
        w.box(0, 38.2, 0.147, w.w + 0.232, 0.241, 0.49, buff)
      } else {
        for (let h of [38.89, 42.726, 46.6]) w.box(0, h, 0.33, w.w + 0.265, 0.213, 0.822, ivory)
      }
    }
    const corner = frame(59.92, 20.524, -2.788)
    for (let h of [39.24, 43.059]) {
      windowBay(corner, 0, h, 0.137, 1.56, 2.482, 'cap', smoke)
      railing(corner, 0, h - 0.092, 2.051, false)
    }
    const e = elevation([73.67, 44.28], [61.32, 22.24])
    for (let j = 0; j < 8; j++)
      windowBay(e, e.w * ((j + 0.5) / 8 - 0.5), 47.356, 0.083, 0.868, 0.944, 'plain')
    done.add(80)
    const low = elevation([57.1, 21.09], [41.03, 29.31])
    for (let j = -2; j <= 2; j++) windowBay(low, (low.w * j) / 5, 47.289, 0.092, 0.918, 0.933, 'plain')
    done.add(131)
    course(ground, 37.765, ground.w)
    wallLight(ground, ground.w / 2 - 0.412, 37.106, 0.526)
  }
  if (id === 'B140149') {
    entrecote(wallAt([84.35, 40.34], [90.26, 36.97], 'vanneau'), true)
    for (let i = 6; i <= 10; i++) done.add(i)
  }
  if (id === 'B140853') {
    const fr = wallAt([71.58, 10.55], [66.03, -0.82], 'verdun')
    for (let u of [-4.47, -1.543, 1.384, 4.311]) {
      windowBay(fr, u, 53.222, 0.147, 1.05, 1.172, 'plain', smoke)
    }
    fr.box(0, 54.725, 0.113, fr.w, 0.16, 0.471, ivory)
    roundedCorner(F, [18, 19, 20, 21, 22, 23, 24, 27], [65.7, -4.33], [39.544, 47.761], 52.32, done)
    for (let a of [2.102, 2.969, 3.752]) {
      angleBay(65.913 + 3.981 * cos(a), -4.239 + 3.981 * sin(a), a - pi / 2, 34.88, 39.448, 52.32)
    }
    for (let a of [1.845, 2.32, 2.796, 3.272, 3.748, 4.217]) {
      const f = frame(65.7, -4.3, a - pi / 2)
      f.box(0, 52.649, 3.953, 1.131, 0.979, 0.155, ivory)
      f.box(0, 52.733, 4.045, 0.896, 0.818, 0.043, 0xb4a080, 250)
      f.box(0, 52.786, 4.077, 0.778, 0.706, 0.041, 0xe1d4ba)
      for (const side of both) f.box(side * 0.691, 52.48, 3.966, 0.147, 1.342, 0.214, ivory)
      for (let y of [52.546, 53.689]) f.box(0, y, 4.037, 1.707, 0.121, 0.176, buff)
    }
    // Set the drum on a solid cornice, below the existing zinc cap.
    lathe(
      65.7,
      52.247,
      -4.3,
      [
        [4.209, 0],
        [4.179, 0.159],
        [3.973, 0.207],
        [3.957, 1.549],
        [4.16, 1.722],
        [4.14, 1.842],
      ],
      buff,
      36,
    )
  }
  if (id === 'B140125') {
    gableEnd([81.66, 4.12], [70.78, 11.06], [76.96, 7.12], done, 90)
    gableEnd([103.85, 17.96], [96.97, 7.01], [99.98, 11.79], done, 97)
    for (let i = 65; i <= 81; i++) done.add(i)
    done.add(88)
    done.add(98)
    done.add(99)
    const attic = (a, b, n, road) => {
      const f = wallAt(a, b, road)
      for (let j = 0; j < n; j++) {
        const u = ((j + 0.5) / n - 0.5) * f.w
        windowBay(f, u, 56.051, 0.166, 1.033, 1.742, 'cap', 0x364652)
        balcony(f, u, 56.045, 0.422, 1.438)
      }
      course(f, 58.193, f.w)
    }
    attic([80.62, 31.12], [70.78, 11.06], 7, 'verdun')
    attic([103.85, 17.96], [82.15, 31.59], 8, 'vanneau')
    const front = wallAt([69.84, 11.623], [79.349, 32.012], 'verdun')
    rich(front, 7, 5, 55.64, 'return', 129, 'verdun')
    roundedCorner(F, [65, 66, 67, 68, 69], [81.51, 30.942], [39.217, 51.193], 55.64, done)
    angleBay(80.636, 33.116, 0.365, 34.55, 39.121, 55.64)
  }
  if (id === 'B140124') {
    for (let i = 40; i <= 54; i++) done.add(i)
    done.add(77)
    const front = wallAt([96.56, 66.323], [104.05, 81.57], 'verdun')
    rich(front, 5, 5, 53.817, 'vaults', 144, 'verdun')
  }
}
function plaque(f, idx) {
  const u = -(f.w * 0.5 - 0.911)
  f.box(u, f.grade(u) + 3.162, 0.48, 1.281, 0.379, 0.054, ivory)
  label(f, u, f.grade(u) + 3.18, 0.55, 1.233, 0.337, idx, blue)
}
export function verdunFronts(id, faces) {
  const sections = southernFronts.get(id)
  if (!sections) return roofInfill.has(id) ? southRoof(id, faces) : faces
  const done = new Set()
  tier(1)
  for (let [road, i, n, floors, style, sign] of sections || []) {
    const [k, [r]] = faces[i]
    if (k !== 'W') throw new Error('Missing street wall ' + id + '/' + i)
    const x = r.reduce((s, p) => s + p[0] / r.length, 0),
      z = r.reduce((s, p) => s + p[2] / r.length, 0)
    const target = road === 'comedie' ? { x: x - 14, z: z - 18 } : closest(x, z, road)
    const f = segment(r, target.x, target.z)
    const cap = Math.max(...r.map((p) => p[1]))
    done.add(i)
    if (style === 'entrecote') entrecote(f, false)
    else if (style === 'diagonal') diagonal(f)
    else if (['pharmacy', 'bank', 'pilasters', 'puech', 'brasserie', 'chiseled', 'hotel'].includes(style))
      rich(f, n, floors, cap, style, sign, road)
    else if (['drapier', 'paisheng', 'concrete', 'screens'].includes(style)) stucco(f, n, cap, style, sign)
    else if (style === 'arcade') {
      for (let j = 0; j < n; j++) {
        const u = ((j + 0.5 - n / 2) * f.w) / n,
          y = f.grade(u) - 0.156
        streetLevel(f, u, y, f.w / n, cap - 0.302, j < 4 ? 0x503d37 : 0x4a5a55, false)
        if (j < 4) awning(f, u, cap - 1.023, f.w / n - 0.027, claret)
      }
      label(f, -f.w * 0.24, cap - 0.824, 0.396, 6.8, 0.43, sign, claret)
      course(f, cap - 0.265, f.w)
    } else {
      f.low = Math.min(f.low, f.grade(0) - 0.212)
      dress(f, n, floors, cap, style, sign, Number(id.slice(1)) + i, false)
    }
    if (road === 'vanneau' && f.w > 8 && i % 2 === 1) wallLight(f, 0.389 * f.w, f.grade(0) + 3.548, 0.301)
    if (
      id === 'B140226' ||
      (id === 'B140230' && road === 'baudin') ||
      (id === 'B140125' && road === 'vanneau' && i === 62) ||
      (id === 'B140103' && road === 'verdun')
    )
      plaque(f, 151 + ['vanneau', 'verdun', 'boussairolles', 'baudin'].indexOf(road))
  }
  landmarks(id, faces, done)
  tier(0)
  return southRoof(
    id,
    faces.map(([k, r], i) => (done.has(i) ? ['S', r] : [k, r])),
  )
}
