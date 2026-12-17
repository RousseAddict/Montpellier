// Local axes of the main building. Heights are NGF metres. Keep the separate
// profiles of the railway cutting, the road over the tram and the two decks.
const c = Math.cos(0.123),
  s = Math.sin(0.123)
export function campus(x, z) {
  return [(x - 378.16) * c - (z + 357.162) * s, (x - 378.16) * s + (z + 357.162) * c]
}
function profile(points) {
  return (v) => {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [x, y] = points[i]
      if (v < x) return b + (y - b) * Math.max(0, (v - a) / (x - a))
    }
    return points.at(-1)[1]
  }
}
// IGN centre lines, sampled in the direction of the Esplanade.
export const trackU = profile([
  [-241, -49.9],
  [-224.5, -55.2],
  [-206.3, -60.5],
  [-189, -64.7],
  [-163.9, -69.3],
  [-139.1, -72.2],
  [-119.7, -74.1],
  [-99.6, -74.8],
  [-76.7, -75.6],
  [-53.7, -75.5],
  [-16.6, -73.9],
  [16.8, -72.3],
  [146.2, -68.1],
  [168.6, -67.7],
  [178, -67.7],
  [236.47, -66.68],
  [251, -66.45],
])
export const trackY = profile([
  [-240, 27.56],
  [-110, 27.32],
  [0, 27.16],
  [149, 26.71],
  [178, 26.71],
  [237, 26.58],
])
export const streetU = profile([
  [-228, -79.9],
  [-199.4, -84.7],
  [-171.8, -87.9],
  [-152.5, -89.3],
  [-126.5, -90.2],
  [-104, -90.2],
  [-82.8, -89.7],
  [-51.7, -88.7],
  [-19, -86.9],
  [4.4, -85.9],
  [45.6, -84.2],
  [79.2, -83],
  [113.2, -82.7],
  [126.6, -83.4],
  [138, -84.9],
  [144.9, -84.1],
])
export const streetY = profile([
  [-230, 26.59],
  [-210, 28.21],
  [-190, 29.1],
  [-163, 29.28],
  [-151, 29.54],
  [-133, 30.69],
  [-109, 33.04],
  [-94, 34.22],
  [-76, 34.31],
  [-62, 34.13],
  [-33, 32.83],
  [-19, 32.25],
  [-2, 32.05],
  [12, 32.13],
  [34, 32.61],
  [68, 33.73],
  [96, 34.55],
  [118, 34.88],
  [144, 34.97],
])
export const tramU = profile([
  [-235, -70],
  [-215, -74.85],
  [-182, -80.22],
  [-150, -83.4],
  [-108, -84.12],
])
export const tramY = profile([
  [-234, 26.5],
  [-216, 27.5],
  [-198, 28.21],
  [-169, 28.66],
  [-148, 28.51],
  [-127, 28.05],
  [-103, 27.11],
])
export const loubatU = profile([
  [-232.4, -61.3],
  [-217.9, -65.5],
  [-203.9, -69.2],
  [-189.5, -72.6],
  [-175.6, -75.5],
  [-162.1, -78.2],
  [-148.1, -80.3],
  [-134.1, -81.5],
  [-101.6, -84],
  [-81.7, -85.9],
  [-57.3, -87.1],
])
export const loubatY = profile([
  [-230, 32.56],
  [-201, 33.03],
  [-162, 33.92],
  [-130, 34.32],
  [-100, 34.54],
  [-80, 34.49],
  [-57.3, 34.01],
])
export const entryY = (u) => 35.76 - 0.0139 * u
export const comteY = (u) => {
  const t = (u + 93) / 31
  return 37.47 - 0.81 * t + 2.32 * t * (1 - t)
}
export const spanV = profile([
  [-102, 152.3],
  [-95, 151.1],
  [-89, 151.6],
  [-77.4, 154.3],
  [-64.5, 158.4],
  [-53.9, 161.1],
  [-41, 163.5],
  [-30.3, 164.3],
  [-20.4, 164.2],
  [-11.7, 163.3],
  [-2.5, 161.4],
  [38, 150.6],
])
export const spanY = profile([
  [-102, 35.12],
  [-86, 34.91],
  [-78, 34.72],
  [-68, 34.45],
  [-56, 34.29],
  [-32, 33.91],
  [-9, 33.68],
  [12, 33.35],
  [38, 32.1],
])
const damp = (t) => Math.min(1, Math.max(0, t))
function blend(a, b, t) {
  t = damp(t)
  return a + (b - a) * t * t * (3 - 2 * t)
}
// LiDAR transect between the gymnasium and Espace, clear of the trees.
const forecourt = profile([
  [-77, 34.75],
  [-56, 34.24],
  [-32, 33.64],
  [-18, 33.32],
  [-6, 33.06],
  [7, 32.68],
  [14, 30.56],
  [20, 29.83],
  [55, 29.71],
  [78, 29.87],
])
export function joffreLevel(x, z, h) {
  if (x < 155 || x > 596 || z < -613 || z > -156) return h
  const [u, v] = campus(x, z),
    av = Math.abs(v)
  // Level the edge of the pond, keeping a shallow depression below the water.
  if (u < -116 && v > 6 && v < 95) {
    let d = Math.hypot((u + 145) / 23, (v - 48) / 33)
    h = blend(h, 35.39, (1.41 - d) * 3.7)
  }
  const t = trackU(v),
    road = streetU(v)
  if (u < -92 && u > -187 && av < 14) {
    h = blend(h, 37.47 + 0.002 * (u + 93), Math.min((u + 187) / 18, (14 - Math.abs(v + 1.16)) / 8))
  }
  if (u > -65 && u < 136 && av < 65) {
    // Two lawns and the covered walk are on a terrace above the old moat.
    const walkWidth = u < -53 ? 11 : Math.min(16, 10 + (-u - 2) * 0.09)
    h = blend(
      h,
      entryY(Math.min(0, u)) - 0.006 * av,
      Math.min((walkWidth - av) / 3, (u + 65) / 2, (12 - u) / 5),
    )
    h = blend(h, 35.62 - 0.0085 * u - 0.0038 * av, Math.min((u - 3) / 9, (136 - u) / 12, (59 - av) / 11))
  }
  if (v < -125 && v > -177 && u > -67 && u < 0)
    h = blend(h, 35.21, Math.min((u + 67) / 6, (-125 - v) / 9, (v + 177) / 10, -u / 23))
  // The return drive is above the rail cutting. Interpolation below the
  // canteen produced a 3 m hollow across the approach from bâtiment H.
  if (v > -166 && v < -44 && u > -53 && u < 167) {
    const drive = 35.36 - 0.0038 * u + 0.0031 * (v + 101)
    h = blend(
      h,
      drive,
      Math.min((u + 53) / 8, (167 - u) / 15, (v + 166) / 12, (-44 - v) / 14, (u + 29) / 12 + (-v - 62) / 8),
    )
  }
  // Continue the central walk into the sports forecourt, then taper to
  // the lower service court south of the Espace building.
  if (u > 112 && u < 207 && v > -78 && v < 78) {
    const terrace = forecourt(v) - 0.0045 * (u - 155)
    const passage = blend(terrace, 31.2, Math.min((u - 180) / 11, (-v + 4) / 8, (v + 69) / 12))
    h = blend(h, passage, Math.min((u - 112) / 32, (207 - u) / 16, (v + 78) / 17, (78 - v) / 14))
  }
  if (v > 133 && v < 181 && u > -105 && u < 44) {
    let k = v - spanV(u)
    if (k > -8 && k < 10)
      h = blend(
        h,
        Math.min(h, spanY(u) - 0.53),
        Math.min((k + 8) / 2, (10 - k) / 3, (u + 105) / 4, (44 - u) / 7),
      )
    if (u > -91 && u < -77 && v > 139 && k < -3) h = blend(h, 34.86, (v - 139) / 5)
    if (v > 145 && Math.abs(u - t) < 8) h = blend(h, trackY(v) - 0.25, (8 - Math.abs(u - t)) / 1.72)
    if (v > 145) return h
  }
  if (v < -228 || v > 155 || u > t + 14 || u < road - 11) return h
  const k = Math.min((v + 228) / 9, (155 - v) / 6)
  const rail = trackY(v),
    r = streetY(v)
  // The upper road has its own mesh. Recess the 2 m grid inside the walls
  // rather than stretching orthophoto pixels across the vertical faces.
  const mid = v < -108 ? Math.min(road + 4.7, tramU(v) - 3.35) : road + 4.65
  const west = road - (v < -105 ? 4.2 : 4.88)
  let cutting = u < t + 6.4 ? rail - 0.22 : h
  if (u < mid - 2.27) cutting = r - 0.56
  if (v < -106 && u > mid - 0.36 && u < t - 4.7) cutting = Math.min(rail, tramY(v)) - 0.35
  if (v >= 144 && u < mid) cutting = blend(cutting, 34.94, (v - 144) / 5)
  if (u > t + 6.4) cutting = blend(h, rail - 0.17, (t + 9 - u) / 2.6)
  return blend(h, cutting, Math.min(k, (u - west + 2.7) / 2))
}
export function inTramCut(x, z) {
  const [u, v] = campus(x, z)
  return v > -226 && v < 164 && u > -120 && u < -55
}
export function clearPath(x, z) {
  const [u, v] = campus(x, z)
  if (u < -204 || u > 150 || v < -220 || v > 146) return false
  return (
    (u > -165 && u < -43 && Math.abs(v + 1.13) < 3.35) ||
    (u > -99 && u < -46 && Math.abs(v + 163.3 - (u + 94.5) * 0.292) < 2.2) ||
    (u > streetU(v) - 5.4 && u < trackU(v) + 4.95 && v < 145)
  )
}
