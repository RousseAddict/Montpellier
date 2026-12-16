// Axes of the west face of the Corum. Distances and NGF elevations in metres.
const c = Math.cos(0.151),
  s = Math.sin(0.151)
export const courtUV = (x, z) => [(x - 188.55) * c + (z + 457.02) * s, (z + 457.02) * c - (x - 188.55) * s]
const clamp = (t) => Math.max(0, Math.min(1, t))
const fade = (a, b, t) => a + (b - a) * clamp(t)
export const belvedere = 39.045,
  berlioz = 35.014
export const promenade = (v) => (v < 0 ? belvedere : fade(belvedere, 38.983 - 0.0173 * v - 0.0184, v / 5))
export const garden = (v) => fade(40.46, 42.47, (v + 38) / 32)
export const lowerWalk = (v) => fade(26.68, 27.24, (v + 163) / 37)
export const boulevard = [
  [-50.2, 140, 37.11],
  [-50.6, 118, 37.39],
  [-51, 102, 37.49],
  [-51, 80, 37.73],
  [-51, 62, 37.75],
  [-51, 35, 37.25],
  [-51, 0, 36.02],
  [-51, -43, 33.96],
  [-51, -85.9, 31.8],
  [-51, -97, 31.24],
  [-51.48, -100.5, 31.06],
  [-52.91, -103.41, 30.92],
  [-55.1, -105.83, 30.76],
  [-58.86, -107.64, 30.52],
  [-84, -116.71, 29.24],
  [-102.48, -123.52, 28.33],
  [-110, -126.94, 27.97],
  [-116, -130.4, 27.66],
]
export const bendStart = boulevard.findIndex(([, v]) => v === -85.9)
export const tunnel = [
  [-104, -159, 26.43],
  [-98.7, -147.36, 26.96],
  [-93.5, -139.45, 27.12],
  [-87.67, -132.7, 27.18],
  [-81, -127.36, 26.98],
  [-74.78, -123.53, 26.48],
  [-68, -120.55, 25.89],
  [-58, -116.76, 25.02],
  [-44, -111.75, 23.84],
  [-34, -108.38, 23.04],
]
// Project onto the closest section, including the bends around the garden.
function section(path, u, v) {
  let best = Infinity,
    h = 0
  for (let i = 1; i < path.length; i++) {
    const [x, z, y] = path[i - 1],
      [a, b, k] = path[i],
      dx = a - x,
      dz = b - z
    const t = clamp(((u - x) * dx + (v - z) * dz) / (dx * dx + dz * dz))
    const d = (u - x - t * dx) ** 2 + (v - z - t * dz) ** 2
    if (d < best) {
      best = d
      h = fade(y, k, t)
    }
  }
  return [Math.sqrt(best), h]
}
export function corumGrade(x, z, h) {
  const [u, v] = courtUV(x, z)
  // The eastern landing sits between the foot of the grand stair and the
  // tree-lined edge of the railway cutting.
  if (u > 33 && u < 99 && v > -21 && v < 45) {
    const east = 83 + 0.292 * v
    const y = 40.23 + 0.012 * v - 0.028 * Math.max(0, v - 10)
    if (u > east - 1.7) return Math.min(h, 33.1 + 0.018 * v)
    const target = u < 37.4 ? 38.958 - 0.0173 * v : y
    return fade(h, target - 0.13, Math.min((u - 33) / 4, (45 - v) / 11, (v + 21) / 2))
  }
  if (v < -182 || v > 149 || u > 4 || u < -129) return h
  if (v > -113 && v < 72 && u < -56) {
    const d = Math.min(u + 112, -u - 55, v + 110 + (Math.min(-u, 96) - 87) * 0.326, 70 - v)
    h = fade(h, garden(v) - 0.14, d / 9)
  }
  if (u > -46 && v > -55 && v < 36 && (u < -2.68 || v >= -0.6)) {
    h = fade(h, promenade(v) - 0.079, Math.min(1, (36 - v) / 12, (2 - u) / 4))
  }
  if (u > -47 && u < -34 && v < -53 && v > -86) h = 38.69
  if (u > -4 && v < -1 && v > -55 && u >= -2.68) h = Math.min(h, 34.72)
  if (v < -52 && u > -36 && v > -100 && u < 3) h = Math.min(h, 34.68)
  if (u > -49 && u < -22 && v < -83 && v > -123) h = Math.min(h, 29.91 + 0.08 * Math.min(0, v + 94))
  if (u > -36 && u < -24 && v > -89 && v < -68) h = Math.min(h, 29.77)
  if (u > -27 && v < -96 && v > -128) h = Math.min(h, 26.79)
  if (u > -34 && u < -8 && v <= -123 && v > -168)
    h = fade(h, lowerWalk(v) - 0.19, Math.min((u + 34) / 10, (v + 168) / 7))
  if (u > -27 && u < -7 && v < -161 && v > -176) h = 21.56
  if (v < -121 && v > -181 && u > -12 && u < 3) h = fade(h, 20.41, Math.min((v + 181) / 7, (-121 - v) / 4))
  if (u < -41 && v > -143) {
    const [d, y] = section(boulevard, u, v)
    h = fade(h, y - 0.135, Math.min((10 - d) / 2.4, (148 - v) / 8, (u + 126) / 10))
  }
  if (u < -29 && v < -97) {
    const [d, y] = section(tunnel, u, v)
    h = fade(h, y - 0.16, Math.min((7.26 - d) / 1.94, (-v - 98) / 5, (v + 162) / 5))
  }
  if (u > -48 && u < -23.5 && v > -116 && v < -83.6) h = Math.min(h, v > -99 ? 29.95 : 22.46)
  if (v > -175 && v < -107 && u > -11.5 && u < 1.9) h = Math.min(h, 20.2)
  if (u > -67 && u < -57 && v > -18 && v < 62) h = Math.min(h, 40.88)
  return h
}
// Where the slabs overlap, keep the lookup height on the public promenade
// and recess only the underlying two-metre terrain triangles.
export function courtSubgrade(x, z, h) {
  if (x >= 86 && x <= 100 && z > -612 && z <= -600) return Math.min(h, 27.39)
  if (x > 78 && x < 152 && z < -521 && z > -586) {
    const [u, v] = courtUV(x, z)
    if (u > -117 && u < -55 && v < -56 && v > -107) h = Math.min(h,40.35)
  }
  if (x > 211 && x < 300 && z > -490 && z < -385) {
    const [u, v] = courtUV(x, z)
    if (v > -20 && v < 29 && u > 34 && u < 85 + v * 0.29) return Math.min(h, u < 40 ? 38.12 : 39.54)
  }
  if (x < 122 || x > 240 || z < -630 || z > -414) return h
  const [u, v] = courtUV(x, z)
  if (v < -104 && v > -129 && u > -10.95 && u < 1) return Math.min(h, 20.24)
  if (v < -0.9 && v > -56 && u > -5.88 && u < 2.5) return Math.min(h, 34.66)
  if (v < -52 && v > -85 && u > -36.8 && u < 1) return Math.min(h, 34.55)
  if (u < -42.43 && u > -48 && v < 26 && v > -87) return Math.min(h, 35.49 + 0.05 * v)
  return h
}

// Main-line railway from the surveyed joint at Joffre across the two
// openings in the embankment. IGN z at a bridge can describe the street.
export const line = [
  [-360, 150.91, 26.87],
  [-331.8, 137.8, 26.98],
  [-312.7, 129.5, 27.06],
  [-299.4, 123.9, 27.12],
  [-279.2, 116.5, 27.18],
  [-265.1, 111.8, 27.23],
  [-248.5, 106.3, 27.29],
  [-227.1, 100.7, 27.35],
  [-206, 96.3, 27.41],
  [-188.3, 93.1, 27.45],
  [-161.2, 90.1, 27.49],
  [-148.3, 89.3, 27.51],
  [-132.564171, 88.644719, 27.534154],
]
export function railSection(v) {
  let i = 1
  while (i < line.length - 1 && line[i][0] < v) i++
  const [a, u, h] = line[i - 1],
    [d, r, k] = line[i]
  const t = clamp((v - a) / (d - a))
  return [mixRail(u, r, t), mixRail(h, k, t), (u - r) / (d - a)]
}
const mixRail = (a, b, t) => a + (b - a) * t
export function viaductGrade(x, z, h) {
  const [u, v] = courtUV(x, z)
  if (v < -360 || v > -128 || u < 73 || u > 172) return h
  const [axis, y] = railSection(v),
    t = u - axis
  const ground = 21.11 - 0.0019 * (v + 252)
  let l = ground
  if (v >= -191) l = 21.64 + 0.05 * (v + 191)
  if (v > -188 && t < -5.3) l = 22.73 + 0.03 * (v + 188)
  const fadeOut = Math.min((v + 360) / 12, (-128 - v) / 8, (t + 16) / 4, (14 - t) / 4)
  return fade(h, Math.min(h, l), fadeOut)
}
