// Lambert 93, MNT (street) and MNS (tram deck) sections. The two surfaces
// are several metres apart over the railway and the lower access roads.
const c = Math.cos(0.752),
  s = Math.sin(0.752)
export const railUV = (x, z) => [(x - 122) * c - (z - 387) * s, (z - 387) * c + (x - 122) * s]
const avenue = [
  [24, 34.13],
  [40, 33.63],
  [70, 32.64],
  [90, 32.06],
  [150, 30.46],
  [180, 29.69],
  [200, 29.1],
  [220, 28.42],
  [230, 28.16],
  [245, 27.91],
  [280, 27.3],
  [312, 26.72],
  [320, 26.63],
  [335, 26.62],
]
const republic = [
  [-130, 26.82],
  [-80, 26.35],
  [-37, 25.99],
  [0, 25.76],
  [14, 25.73],
  [46, 25.94],
  [77, 26.33],
  [96, 26.62],
]
const station = [
  [-241, 26.7],
  [-155, 26.56],
  [-127, 26.22],
  [-93, 25.86],
  [-75, 26.05],
  [-47, 26.25],
  [-20, 26.6],
  [46, 26.62],
  [88, 27.04],
  [109, 27.05],
  [129, 26.8],
  [139, 31.8],
  [149, 32.07],
]
const ramp = [
  [-20, 26.62],
  [44, 26.62],
  [54, 26.71],
  [64, 27.08],
  [84, 28.23],
  [98, 29.17],
  [115, 30.41],
  [121, 30.83],
  [130, 31.34],
  [139, 31.67],
  [149, 31.98],
  [158, 32.24],
]
const crossing = [
  [-14, 31.9],
  [2, 32.32],
  [11, 32.42],
  [22, 32.28],
  [32, 31.91],
  [45, 31.09],
  [62, 29.81],
  [79, 29.11],
]
const east = [
  [148, 31.94],
  [158, 32.27],
  [165, 32.49],
  [174, 32.95],
  [183, 33.23],
  [190, 33.43],
  [201, 33.57],
  [218, 33.68],
  [231, 33.74],
]
const downhill = [
  [371, 33.73],
  [381, 33.56],
  [395, 33.34],
  [410, 32.89],
  [425, 32.22],
  [442, 31.27],
  [453, 30.55],
  [468, 29.54],
  [483, 28.57],
  [496, 27.81],
]
export function profile(data, t) {
  for (let i = 1; i < data.length; i++)
    if (t <= data[i][0]) {
      const [a, h] = data[i - 1],
        [b, k] = data[i]
      return h + (k - h) * Math.max(0, (t - a) / (b - a))
    }
  return data.at(-1)[1]
}
const blend = (h, k, w) => h + (k - h) * Math.min(1, Math.max(0, w))
export const rampHeight = (u) => profile(ramp, u)
export const quayHeight = (u) => profile(station, u)
export const bridgeHeight = (v) => profile(crossing, v)
export function magueloneLevel(x, z, h) {
  if (z < 24 || z > 575 || x < -130 || x > 310) return h
  const dx = Math.abs(x - 5.43 - 0.28072 * z)
  if (dx < 17 && z < 346)
    h = blend(h, profile(avenue, z), Math.min((17 - dx) / 6, (z - 24) / 12, (346 - z) / 13))
  const dy = Math.abs(z - 316.85 - 0.512 * x)
  if (dy < 16 && x < 97)
    h = blend(h, profile(republic, x), Math.min((16 - dy) / 7, (97 - x) / 8, (x + 130) / 10))
  // The basin and its coping sit level in the falling square.
  if (x > 35 && x < 81 && z > 294 && z < 332)
    h = blend(h, 26.53, (15.8 - Math.hypot(x - 57.04, z - 313.7)) / 4.7)
  const [u, v] = railUV(x, z)
  if (u < 150 && v < 0 && v > -53) {
    const street = quayHeight(u)
    if (u < 54) {
      const axis = Math.max(-5, -15.95 - u * 0.028)
      h = blend(h, street, Math.min((22 - Math.abs(v - axis)) / 8, -v / 9, (242 + u) / 9))
      if (u > -15) h = blend(h, 26.62, Math.min((v + 53) / 10, (u + 15) / 11, -v / 9))
    }
    if (u >= 44) {
      // Drop the grid behind the retaining wall. The exposed ramp right
      // edge is built as a separate slab above this cut.
      const end = v + 11.45 - 0.001 * Math.max(0, u - 112) ** 2
      h = blend(h, street, Math.min(-v / 9, (u - 44) / 10, (v + 16.1) / 2.8))
      h = blend(h, rampHeight(u), Math.min((-end - 1.3) / 2.4, (v + 29) / 5, (u - 44) / 9))
    }
  }
  if (u > 130 && u < 211 && v < 85 && v > -25) {
    const width = u - 155.3 + Math.max(v - 9, 0) * 0.129
    h = blend(h, bridgeHeight(v), Math.min((10.2 - Math.abs(width)) / 4.9, (85 - v) / 13, (v + 14) / 13))
    if (v < 27 && v > -17) {
      let t = v - Math.min(10, -1 + (u - 153) * 0.84)
      h = blend(h, profile(east, u), Math.min((11 - Math.abs(t)) / 4.3, (u - 151) / 7, (194 - u) / 9))
    }
  }
  if (u > 133 && u < 154 && v > -22 && v < -3) {
    const edge = magueloneRail(x, z, h)
    h = Math.min(h, edge - 0.128)
  }
  return h
}
export function magueloneRail(x, z, h) {
  if (z < 1 || z > 348 || x < 140 || x > 492) return h
  if (x > 370 && z < 103) return blend(h, profile(downhill, x), (492 - x) / 18)
  if (z < 229 && x > 262) return 33.74
  const [u, v] = railUV(x, z)
  if (u > 147 && Math.abs(v) < 19) {
    const entry = blend(rampHeight(u), bridgeHeight(v), (v + 11) / 16)
    return blend(entry, profile(east, u), (u - 155) / 9)
  }
  if (u > 143 && v > -8 && v < 86) return blend(h, bridgeHeight(v), (83 - v) / 15)
  if (u >= 43 && u <= 155 && v > -28 && v < -7) return rampHeight(u)
  return h
}
