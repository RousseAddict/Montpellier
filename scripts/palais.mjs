import { beam, g, tier } from './mesh.mjs'
import { elevation, course, windowBay, ivory, buff, iron, both } from './dressed-stone.mjs'

function tribunal(f, count, cap) {
  const b = f.box,
    p = f.point
  b(0, 49.66, 0.014, f.w, 2.329, 0.158, 0xb9ab96, 250)
  for (let i = 0; i < 9; i++)
    b(0, 52.009 + i * 0.405, 0.027, f.w, 0.364, 0.173, i % 3 ? 0xe0cdae : 0xd7c2a3, 250)
  for (let y of [51.71, 55.699, 56.796, 63.814]) b(0, y, 0.133, f.w + 0.14, 0.186, 0.34, ivory)
  course(f, cap - 0.704, f.w, 0, 0, true)
  for (let j = 0; j < count; j++) {
    const x = ((j + 0.5) / count - 0.5) * (f.w - 1.48)
    windowBay(f, x, 52.326, 0.146, 1.454, 2.754, 'bars', 0x40433e)
    windowBay(
      f,
      x,
      57.695,
      0.099,
      1.747,
      4.116,
      j === 0 || j === count - 1 || j * 2 + 1 === count ? 'gable' : 'cap',
      0x47525a,
      0x9d9989,
    )
    b(x, 57.15, 0.097, 2.024, 0.293, 0.225, buff)
    for (let d of both) {
      const u = x + d * 1.1
      b(u, 57.332, 0.104, 0.142, 4.594, 0.255, ivory)
      b(u, 57.134, 0.167, 0.28, 0.237, 0.352, buff)
    }
    if (j % 4 === 2) {
      const u = x + (0.5 * (f.w - 1.48)) / count
      beam(p(u, 51.16, 0.267), p(u, cap - 0.612, 0.267), 0.078, 0x9e988c, 8)
      for (let k = 0; k < 6; k++) b(u, 52.6 + 2.02 * k, 0.177, 0.209, 0.071, 0.307, iron)
    }
  }
  for (let s of both) {
    const x = s * (f.w * 0.5 - 0.578)
    b(x, 52, 0.129, 1.048, 11.941, 0.194, buff, 250)
    for (let y of [52.09, 55.704, 56.761, 62.935, 63.575]) b(x, y, 0.178, 1.163, 0.269, 0.306, ivory)
  }
}
// The old prison in the northern part of the same municipal mesh has
// quite different façades. Keep the radial wings and small courts distinct.
function back(f, n, h, base, cell = false) {
  const b = f.box,
    pitch = f.w / n,
    levels = h - base > 13 ? 3 : 2
  b(0, base - 0.98, 0.041, f.w, 1.435, 0.156, 0xb8ab96, 250)
  course(f, h - 0.639)
  for (let i = 0; i < levels; i++) {
    const y = base + (i * (h - base - 0.74)) / levels
    if (i) b(0, y, 0.089, f.w, 0.136, 0.269, ivory)
    for (let j = 0; j < n; j++) {
      let x = pitch * (j - (n - 1) * 0.5)
      windowBay(
        f,
        x,
        y + (cell ? 1.871 : 0.893),
        0.112,
        cell ? 0.952 : 1.482,
        cell ? 1.433 : 2.688,
        cell || !i ? 'bars' : 'cap',
        0x494a43,
      )
    }
  }
  for (let s of both) b(s * (f.w / 2 - 0.338), base, 0.067, 0.537, h - base - 0.502, 0.222, buff, 250)
}
export function palais(faces) {
  tier(1)
  // Looking out over Vialleton, then towards rue Placentin.
  tribunal(elevation([-543.67, -389.66], [-549.79, -322.68]), 17, 65.46)
  tribunal(elevation([-487.32, -317.12], [-481.45, -383.87]), 17, 65.42)
  for (let [a, b, n, h, base, cell] of [
    [[-531.48, -388.54], [-543.67, -389.66], 3, 65.46, 51.62],
    [[-495.98, -384.68], [-531.53, -388.04], 9, 67.83, 51.51],
    [[-481.72, -383.89], [-489.89, -384.61], 2, 65.4, 51.18],
    [[-484.5, -397.55], [-494.58, -398.43], 3, 63.21, 51.624],
    [[-480.94, -390.67], [-484.5, -397.55], 2, 63.21, 51.361],
    [[-481.72, -383.89], [-480.94, -390.67], 2, 63.21, 51],
    [[-494.58, -398.43], [-495.98, -384.68], 4, 63.21, 51.07],
    [[-499.2, -398.81], [-498.33, -411.6], 3, 64.77, 51.72],
    [[-499.47, -411.68], [-507.38, -412.22], 2, 64.77, 51.76],
    [[-508.92, -389.61], [-499.06, -388.94], 3, 64.77, 51.68],
    [[-507.9, -404.57], [-508.92, -389.61], 4, 64.77, 51.68],
    [[-509.91, -412.26], [-516.94, -412.71], 2, 64.64, 51.82, true],
    [[-518.25, -422.91], [-530.29, -423.67], 4, 64.64, 52.04, true],
    [[-518.89, -413.18], [-518.25, -422.91], 3, 64.61, 52.08, true],
    [[-530.29, -423.67], [-530.75, -416.29], 2, 64.61, 52.06, true],
    [[-545.64, -414.53], [-546.44, -401.95], 4, 64.64, 52.09, true],
    [[-533.7, -413.77], [-545.64, -414.53], 4, 64.64, 52.09, true],
    [[-546.44, -401.95], [-533.3, -401.11], 4, 64.64, 52.09, true],
    [[-531.77, -400.38], [-532.36, -391.04], 3, 64.64, 51.84, true],
    [[-532.36, -391.04], [-520.32, -390.28], 4, 64.64, 51.84, true],
    [[-520.32, -390.28], [-519.8, -400.15], 3, 64.64, 51.84, true],
  ])
    back(elevation(a, b), n, h, base, cell)
  for (const [k, rings] of faces)
    if (k === 'G')
      for (const r of rings.slice(1)) {
        for (let j = 0; j < r.length; j++) {
          const [x, , z] = r[j],
            [a, , b] = r[(j + 1) % r.length]
          back(elevation([a, b], [x, z]), 3, 63.81, 51.13)
        }
      }
  // Short returns of the north pavilion meet the polygonal street.
  const corner = elevation([-499.83, -413.19], [-506.71, -418.18])
  course(corner, 59.256)
  for (let u of [-2.03, 2.03]) windowBay(corner, u, 53.27, 0.139, 1.611, 3.135, 'bars')
  // Substructure and stepped coping along the old gaol above the lower avenue.
  const f = elevation([-545.64, -414.53], [-546.44, -401.95])
  f.box(0, 44.62, -0.16, 12.615, 7.433, 0.491, 0xb3a289, 250)
  for (let i = -2; i <= 2; i++) f.box(i * 2.854, 44.713, 0.076, 0.487, 7.336, 0.426, buff, 250)
  const wall = elevation([-543.67, -389.66], [-546.44, -401.95])
  wall.box(0, 45.84, -0.097, wall.w, 6.63, 0.579, buff, 250)
  wall.box(0, 52.432, -0.097, wall.w, 0.245, 0.741, ivory)
  tier(0)
  return faces.map(([k, r]) => {
    if (k !== 'W') return [k, r]
    for (const ring of r) for (const p of ring) if (p[1] < 51) p[1] = Math.min(p[1], g(p[0], p[2]) - 0.52)
    return ['S', r]
  })
}
