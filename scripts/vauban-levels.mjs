import { alignment, section } from './ballon-levels.mjs'
import { spanY, spanV } from './joffre-levels.mjs'

// Same section as the east abutment in citadelle.mjs. The centre of
// the deck and the road below it differ by more than five metres.
const c = Math.cos(0.123),
  s = Math.sin(0.123)
export function bridgeEnd(d, h = 0, u = 38) {
  const v = spanV(u) + d
  return [378.16 + u * c + v * s, spanY(u) + h, -357.162 - u * s + v * c]
}
const [bx, by, bz] = bridgeEnd(0)
// Station widths here are the two edges of the carriageway, excluding
// pavements. The forecourts below share these edges and kerb heights.
export const boulevard = alignment([
  [bx, bz, by, 3.6, 3.53],
  [439.2, -214.16, 31.96, 3.42, 3.16],
  [444.4, -215.32, 31.71, 3.34, 2.54],
  [450.1, -215.58, 31.42, 3.24, 2.01],
  [457.4, -213.14, 31.09, 2.74, 1.82],
  [461.3, -209.32, 30.86, 1.99, 1.82],
  [466.4, -204.1, 30.6, 1.82, 1.82],
  [476.9, -193.6, 30.3, 1.8, 1.8],
  [493.1, -177.1, 30.02, 1.81, 1.81],
  [504.6, -165.3, 29.87, 1.82, 1.81],
  [518.5, -151.1, 29.34, 1.85, 1.85],
  [532.3, -137.6, 28.43, 1.87, 1.89],
  [538.5, -132.6, 28.12, 2, 2.02],
  [544.32, -128.9, 27.85, 2, 2],
  [551.9, -125.18, 27.48, 2, 2],
  [557.1, -123.2, 27.28, 2, 2],
  [566.8, -120.6, 26.8, 2, 2],
  [578.1, -118.9, 26.2, 2, 2],
  [601.84, -117.38, 25.1, 2, 2],
  [622, -115.7, 24.21, 2, 2],
  [647.4, -114.4, 23.1, 2.01, 2.02],
  [664.4, -112.9, 22.3, 2.01, 2.04],
  [690.45, -110.6, 20.98, 2.21, 2.03],
  [696.5, -110.1, 20.71, 2.06, 2.05],
  [719.9, -108.1, 20.18, 2.15, 2.14],
  [754, -105.1, 19.63, 2.11, 2.11],
  [785.8, -102.26, 19.25, 2.13, 2.12],
  [797.2, -101.34, 19.08, 2.2, 2.18],
  [802.66, -100.87, 18.99, 2.22, 2.19],
  [806.5, -100.5, 18.93, 2.23, 2.21],
  [853.1, -96.6, 18.6, 2.11, 2.15],
  [885.1, -93.9, 18.16, 2.32, 2.21],
])
export const junction = (path, k) => path.find((p) => p[7] === k)
export const laneWidth = (a, s) => (s < 0 ? a[3] : a[4])
export function edge(a, side, out = 0, h = 0) {
  const d = side * (laneWidth(a, side) + out)
  if (a === boulevard[0]) return bridgeEnd(d, h)
  return section(a, d, h)
}
function mouth(k, s) {
  const [x, y, z] = edge(junction(boulevard, k), s)
  const [u, v, w] = edge(junction(boulevard, k + 1), s)
  return [(x + u) / 2, (z + w) / 2, (y + v) / 2]
}
// Frontage lane on the north side, from Sankara to the market hall.
export const frontage = alignment([
  [...mouth(22, -1), 1.88, 1.88],
  [694.28, -115.69, 21.04, 1.89, 1.89],
  [696.77, -119.45, 21.17, 1.9, 1.9],
  [702.3, -121, 21.15, 1.92, 1.92],
  [706.3, -121.4, 21.01, 1.95, 1.95],
  [744.6, -118.37, 20.37, 1.96, 1.96],
  [790.5, -114.7, 19.61, 1.93, 1.93],
  [795.3, -113.9, 19.48, 1.92, 1.92],
  [797.5, -112.5, 19.56, 1.9, 1.9],
  [799.1, -110.2, 19.48, 1.92, 1.92],
  [799.7, -107.3, 19.35, 1.93, 1.93],
  [...mouth(27, -1), 1.88, 1.88],
])
export const montmorency = alignment([
  [...mouth(3, -1), 2.69, 2.69],
  [456.9, -221.8, 31.05, 2.81, 2.63],
  [462.1, -225, 30.87, 2.76, 2.63],
  [469.8, -226.3, 30.43, 2.65, 2.64],
  [485, -227.96, 29.9, 2.61, 2.61],
  [502, -229.75, 29.16, 2.6, 2.6],
  [511, -230.78, 28.84, 2.52, 2.52],
  [513, -231.05, 28.73, 2.62, 2.62],
])
export const spirale = alignment([
  [...mouth(12, 1), 1.8, 1.8],
  [537.9, -126, 27.79, 1.84, 1.84],
  [534.9, -118, 27.22, 1.83, 1.83],
  [531.6, -107.8, 27.1, 1.85, 1.85],
  [529.7, -99.3, 27, 1.87, 1.87],
  [529.2, -95.5, 26.98, 1.89, 1.89],
  [529.6, -92, 27.01, 1.91, 1.91],
  [530.9, -88.2, 26.97, 1.9, 1.9],
  [533.4, -84.4, 26.82, 1.87, 1.87],
  [537.1, -81.1, 26.66, 1.84, 1.84],
  [541.7, -78.3, 26.46, 1.8, 1.8],
  [551.5, -74.2, 25.8, 1.8, 1.8],
  [561.3, -70.7, 25.1, 1.8, 1.8],
  [565.9, -70.2, 24.75, 1.81, 1.81],
  [570.3, -71.6, 24.42, 1.83, 1.83],
  [574.3, -74, 24.16, 1.83, 1.83],
  [579, -79.39, 23.96, 1.82, 1.82],
  [591, -95.4, 24.1, 1.8, 1.8],
])
export const valencay = alignment([
  [522.1, -224.2, 28.35, 1.86, 1.86],
  [522.15, -217.4, 27.8, 2.44, 2.44],
  [519, -210.2, 27.3, 2.58, 2.58],
  [517.83, -205.08, 27.06, 2.46, 2.52],
  [518.32, -181.6, 25.88, 2.46, 2.48],
  [518.28, -173.7, 25.44, 2.33, 2.46],
  [517.6, -162, 24.82, 2.31, 2.33],
  [518.3, -154.4, 24.58, 2.31, 2.31],
  [522.4, -148.1, 24.46, 2.29, 2.29],
  [534.3, -145.61, 24.47, 2.26, 2.26],
  [565, -145.3, 24.63, 2.28, 2.28],
  [577.5, -145.78, 24.84, 2.3, 2.3],
])
// The service road bends under the outer arm of rue de la Spirale.
export const ventadour = alignment([
  [604.9, -108.9, 24.7, 1.8, 1.8],
  [588.8, -107.8, 24.3, 1.8, 1.8],
  [576.5, -106.5, 23.5, 1.8, 1.8],
  [568.9, -105, 23, 1.8, 1.8],
  [562.5, -102.5, 22.4, 1.8, 1.8],
  [559, -99.8, 22.2, 1.8, 1.8],
  [555.9, -95.6, 21.7, 1.8, 1.8],
  [554, -90.1, 21.3, 1.8, 1.8],
  [552.6, -80.4, 20.6, 1.8, 1.8],
  [552.25, -74.6, 20.42, 1.8, 1.8],
  [551.96, -69.2, 20.32, 1.8, 1.8],
])
// Four other mouths of the roundabout along the divided avenue.
// Keep the two planted medians separate from the carriageways.
export const towardsJoffre = alignment([
  [514, -248.54, 28.74, 2.44, 2.44],
  [507.2, -249.7, 28.65, 2.42, 2.42],
  [493, -248.18, 28.51, 2.42, 2.42],
  [480, -245.1, 28.26, 2.4, 2.4],
  [460, -239.6, 28.05, 2.37, 2.37],
])
export const towardsAntigone = alignment([
  [545.7, -229.73, 28.23, 1.61, 1.61],
  [552.1, -229.7, 28, 1.61, 1.61],
  [558.9, -229.4, 27.9, 1.61, 1.61],
  [566.3, -229.2, 27.7, 1.61, 1.61],
  [581, -228, 27.4, 1.61, 1.61],
  [596.3, -227.2, 27, 1.61, 1.61],
  [610, -226.2, 26.65, 1.61, 1.61],
  [626.3, -225.1, 26.34, 1.61, 1.61],
  [653.1, -223.6, 25.8, 1.61, 1.61],
  [679.2, -221.9, 25.13, 1.61, 1.61],
  [705, -220.3, 24.2, 1.63, 1.63],
  [719.1, -219.8, 23.7, 1.65, 1.65],
  [758.4, -222.2, 22.2, 1.66, 1.66],
  [792.7, -222.8, 21, 1.64, 1.64],
  [827.3, -224, 19.7, 1.65, 1.65],
  [856, -225.3, 18.6, 1.69, 1.69],
  [876.8, -223.7, 17.96, 1.69, 1.69],
])
export const fromAntigone = alignment([
  [545.6, -239.6, 28.25, 2.28, 2.28],
  [550.3, -237.9, 28.1, 2.28, 2.28],
  [556.6, -236.8, 28, 2.28, 2.28],
  [571, -236, 27.7, 2.28, 2.28],
  [585.6, -235.1, 27.3, 2.28, 2.28],
  [601.5, -234.1, 26.9, 2.28, 2.28],
  [610, -233.6, 26.69, 2.28, 2.28],
  [626, -232.7, 26.39, 2.27, 2.27],
  [654.2, -230.9, 25.8, 2.27, 2.27],
  [680.6, -229.6, 25.2, 2.27, 2.27],
  [706.9, -227.8, 24.3, 2.24, 2.24],
  [719.5, -228.3, 23.8, 2.24, 2.24],
  [758.4, -231.6, 22.2, 2.24, 2.24],
  [792.1, -233.1, 21, 2.22, 2.22],
  [827.3, -233.4, 19.6, 2.22, 2.22],
  [856.7, -235.2, 18.5, 2.23, 2.23],
  [877.1, -235.74, 17.71, 2.24, 2.24],
])
export const roads = [
  boulevard,
  montmorency,
  spirale,
  valencay,
  ventadour,
  towardsJoffre,
  towardsAntigone,
  fromAntigone,
  frontage,
]
export const circle = (a, r, h = 0) => {
  const x = 529.8 + Math.cos(a) * r,
    z = -236.8 + Math.sin(a) * r
  return [x, 28.46 - (x - 529.8) * 0.013 - (z + 236.8) * 0.006 + h, z]
}
export const forks = [
  [3, -1, montmorency],
  [12, 1, spirale],
  [22, -1, frontage],
  [27, -1, frontage, true],
]
export const walkway = (p, s) => (p === boulevard[0] ? (s === 1 ? 4.14 : 3.09) : 1.41)
// Where routes overlap, keep the lower clearance. Use the ground model
// again at the outgoing tangents, beyond the last supported sections.
const cells = new Map()
for (const path of roads)
  for (const [i, p] of path.entries()) {
    const [x, z, h] = p
    for (let u = Math.floor((x - 8) / 8); u <= Math.floor((x + 8) / 8); u++)
      for (let v = Math.floor((z - 8) / 8); v <= Math.floor((z + 8) / 8); v++) {
        const k = u * 1000 + v
        if (!cells.has(k)) cells.set(k, [])
        cells.get(k).push([x, z, h, Math.max(p[3], p[4]), path === spirale && p[7] >= 10 && p[7] <= 16])
      }
  }
export function vaubanLevel(x, z, h) {
  if (x < 385 || x > 897 || z < -264 || z > -50) return h
  const cap = (top, d) => {
    if (d > 0) h += Math.min(0, top - h) * Math.min(1, d / 3)
  }
  // Lower the surface under the angled parking bays and planted medians.
  if (x > 607) {
    cap(26.48 - 0.033 * (x - 610), Math.min(x - 607, 879 - x, z + 236, -215 - z))
    const offset = z + 110.4 - (x - 692.7) * 0.084
    cap(20.19 - 0.014 * (x - 700), Math.min(x - 691, 804 - x, offset + 16, -offset - 1.7))
    cap(23.6 - 0.041 * (x - 621), Math.min(x - 607, 694 - x, offset + 11, -offset - 1.9))
    cap(18.54 - 0.012 * (x - 802), Math.min(x - 798, 884 - x, offset + 10, -offset - 1.92))
  }
  // Keep the median and the two grass banks clear of the aerial base.
  cap(27.3, Math.min(x - 459, 525 - x, z + 250, -230 - z))
  cap(21.7, Math.min(x - 563, 601 - x, z + 108, -83 - z))
  cap(25.7, Math.min(x - 494, 548 - x, z + 80, -56 - z))
  cap(27.66, 18.87 - Math.hypot(x - 529.8, z + 236.8))
  cap(27.17, Math.min(x - 523, 588 - x, z + 229, -197 - z))
  cap(27.71, Math.min(x - 497, 530 - x, z + 237, -220 - z))
  cap(25.44, Math.min(x - 556, 616 - x, z + 239, -216 - z))
  cap(29.49, Math.min(x - 379, 440 - x, z + 100, -68 - z))
  cap(26.81, Math.min(x - 464, 525 - x, z + 140, -68 - z))
  cap(22.27, Math.min(x - 554, 582 - x, z + 102, -66 - z))
  cap(32.06, Math.min(x - 386, 439 - x, z + 105, -67 - z))
  cap(30.86, Math.min(x - 460, 521 - x, z + 158, -61 - z))
  cap(27.1, Math.min(x - 483, 541 - x, z + 148, -58 - z))
  cap(25.9, Math.min(x - 534, 573 - x, z + 198, -150 - z))
  cap(25.11, Math.min(x - 387, 433 - x, z + 184, -118 - z))
  cap(23.17, Math.min(x - 528, 605 - x, z + 152, -99 - z))
  cap(21.05, Math.min(x - 534, 582 - x, z + 116, -79 - z))
  cap(20, Math.min(x - 543, 558 - x, z + 97, -66 - z))
  cap(29.37, Math.min(x - 431, 520 - x, z + 228, -149 - z))
  cap(26.58, Math.min(x - 482, 539 - x, z + 156, -72 - z))
  cap(25.04, Math.min(x - 509, 586 - x, z + 204, -130 - z))
  cap(24.77, Math.min(x - 509, 572 - x, z + 169, -141 - z))
  cap(25.61, Math.min(x - 396, 434 - x, z + 187, -134 - z))
  cap(27.09, Math.min(x - 438, 486 - x, z + 115, -75 - z))
  cap(24.12, Math.min(x - 519, 542 - x, z + 166, -141 - z))
  cap(24.44, Math.min(x - 524, 581 - x, z + 156, -136 - z))
  for (const [u, v, y, w, deck] of cells.get(Math.floor(x / 8) * 1000 + Math.floor(z / 8)) || []) {
    const d = Math.hypot(u - x, v - z)
    cap(y - (deck ? 0.91 : 0.42), w + 5.51 - d)
  }
  return h
}

// Keep the original crowd distribution, but seat walkers who fell into
// the cutting on the appropriate pavement, not on the overpass.
export function vaubanFootway(x, z) {
  if (x < 429 || x > 897 || z < -260 || z > -63) return
  let best = 5,
    result
  for (const path of roads)
    for (const a of path) {
      const d = Math.hypot(x - a[0], z - a[1])
      if (d < best) {
        best = d
        const s = (z - a[1]) * a[5] - (x - a[0]) * a[6] < 0 ? -1 : 1
        result = edge(a, s, 0.79, 0.13)
      }
    }
  return result
}
