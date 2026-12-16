import { frame, g, pi, hyp, sin, cos, beam, post, quad, tri, lathe, tint } from './mesh.mjs'
import { glass } from './heritage.mjs'
import { letters } from './signs.mjs'

// Paths run left to right as seen from the street. The rounded fronts are
// sampled along their actual perimeter, so each jamb follows its own normal.
const fronts = {
  B138293: [
    [
      [
        [-267.12, -289.28],
        [-249.09, -287.91],
      ],
      6,
    ],
    [
      [
        [-249.09, -287.91],
        [-247.58, -288.14],
        [-246.17, -288.72],
        [-244.94, -289.62],
        [-243.96, -290.8],
        [-243.3, -292.17],
        [-242.99, -293.67],
        [-243.04, -295.19],
      ],
      3,
    ],
    [
      [
        [-243.04, -295.19],
        [-242.72, -313.82],
      ],
      6,
    ],
  ],
  B142760: [
    [
      [
        [-165.74, -313.68],
        [-170.83, -287.3],
      ],
      7,
    ],
    [
      [
        [-170.83, -287.3],
        [-170.32, -287.18],
        [-170.37, -285.86],
        [-170.17, -284.88],
        [-169.76, -283.84],
        [-169.15, -282.89],
        [-168.42, -282.12],
        [-167.66, -281.51],
        [-166.7, -281.03],
        [-165.36, -280.62],
        [-165.32, -280.16],
      ],
      3,
    ],
    [
      [
        [-165.32, -280.16],
        [-140.4, -277.81],
      ],
      7,
    ],
    [
      [
        [-131.17, -308.75],
        [-165.74, -313.68],
      ],
      9,
    ],
  ],
  B136807: [
    [
      [
        [-155.89, -265.82],
        [-179.11, -268.03],
      ],
      7,
    ],
    [
      [
        [-179.11, -268.03],
        [-180.26, -268.01],
        [-181.43, -267.71],
        [-182.38, -267.3],
        [-183.51, -266.56],
        [-185.21, -264.81],
      ],
      2,
    ],
  ],
  B136613: [
    [
      [
        [-184.98, -264.51],
        [-191.33, -257.22],
      ],
      3,
    ],
  ],
  B136796: [
    [
      [
        [-191.33, -257.22],
        [-201.15, -245.94],
      ],
      5,
    ],
  ],
  B137074: [
    [
      [
        [-220.11, -243.01],
        [-225.66, -248.37],
        [-234.41, -255.87],
      ],
      6,
    ],
  ],
  B136609: [
    [
      [
        [-234.19, -256.07],
        [-239.08, -260.55],
      ],
      2,
    ],
  ],
  B137159: [
    [
      [
        [-244.59, -263.81],
        [-252.45, -270.81],
        [-255.15, -272.81],
      ],
      4,
    ],
  ],
  B136981: [
    [
      [
        [-255.23, -272.73],
        [-257.5, -274.63],
        [-259.99, -274.88],
      ],
      2,
    ],
  ],
}
const profiles = {
  // continuous lintel levels across each address
  B138293: [52, 54.54, 58.78, 63.02, 67.38],
  B142760: [51.36, 55.41, 59.81, 64.19, 68.95],
  B136807: [50.04, 52.98, 56.83, 60.57, 64.3],
  B136613: [50.23, 54.59, 58.96, 63.47],
  B136796: [50.19, 54.52, 58.91, 63.39],
  B137074: [50.91, 55.37, 59.75, 64.55],
  B136609: [51.52, 55.28, 59.29, 63.39],
  B137159: [51.91, 55.63, 59.3, 62.95],
  B136981: [51.91, 55.83, 59.8, 64.54],
}
const limestone = 0xe4d4bb,
  trim = 0xf0e3ce,
  iron = 0x383738,
  brass = 0xb89b6d
function walk(path) {
  const lengths = [0]
  for (let i = 1; i < path.length; i++)
    lengths.push(lengths[i - 1] + hyp(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]))
  const length = lengths.at(-1)
  function at(s) {
    const j = Math.max(1, lengths.findLastIndex((x) => x < s) + 1)
    const i = Math.min(j, path.length - 1),
      [x, z] = path[i - 1],
      [u, v] = path[i],
      t = (s - lengths[i - 1]) / (lengths[i] - lengths[i - 1])
    return frame(x + (u - x) * t, z + (v - z) * t, Math.atan2(v - z, u - x))
  }
  return { length, at }
}
function rail(f, u, y, v, w, h = 0.87) {
  const p = f.point,
    b = f.box
  quad(
    p(u - w / 2, y, v),
    p(u + w / 2, y, v),
    p(u + w / 2, y + h, v),
    p(u - w / 2, y + h, v),
    iron,
    8,
    0,
    0,
    Math.max(3, Math.round(w / 0.299)),
    1,
  )
  b(u, y + h, v, w + 0.046, 0.052, 0.078, iron)
  b(u, y, v, w + 0.032, 0.064, 0.067, iron)
  for (let side of [-1, 1]) b(u + side * w * 0.5, y, v, 0.042, h, 0.043, iron)
}
export function windowBay(f, y, H, w, style, j, balcony) {
  const p = f.point,
    b = f.box
  const postOffice = style === 2,
    ornate = style === 1,
    h = H * (H < 3.15 ? 0.616 : postOffice ? 0.69 : 0.705)
  const sill = y + (H < 3.15 ? 0.28 : balcony ? 0.117 : H * 0.16),
    l = w / 2
  const wood = postOffice ? 0x504b43 : ornate ? 0x726859 : 0x747773
  b(0, sill - 0.072, 0.126, w + 0.186, h + 0.2, 0.16, 0x504d49)
  const shade = Math.abs(Math.round(19 * y + 5 * j + f.p(0)[0] * 2.711)) % 11
  glass(f, 0, sill, 0.219, w, h, 2, 3, [0x303842, 0x585957, 0x726959, 0x53575a][shade % 4])
  if (shade < 4) {
    const drop = h * [0.276, 0.564, 0.915, 0.144][shade],
      cloth = postOffice ? 0xbdb3a2 : 0xb0a797
    b(0, sill + h - drop, 0.231, w - 0.032, drop, 0.011, cloth)
    const cuts = Math.ceil(drop / 0.098)
    for (let k = 0; k < cuts; k++)
      b(0, sill + h - ((k + 0.88) * drop) / cuts, 0.241, w - 0.043, 0.017, 0.012, 0x7f7b74)
  }
  for (let x of [-l, 0, l]) b(x, sill, 0.241, 0.061, h, 0.073, wood)
  for (let t of [0.34, 0.697]) b(0, sill + h * t, 0.252, w, 0.052, 0.079, wood)
  for (let d of [-1, 1]) {
    b((l + 0.129) * d, sill - 0.09, 0.217, 0.174, h + 0.16, 0.22, limestone)
    b((l + 0.233) * d, sill - 0.096, 0.191, 0.059, h + 0.26, 0.197, trim)
    if (ornate) {
      b((l + 0.174) * d, sill + h - 0.137, 0.279, 0.269, 0.146, 0.251, trim)
      b((l + 0.174) * d, sill, 0.277, 0.26, 0.174, 0.207, trim)
    }
  }
  b(0, sill - 0.157, 0.222, w + 0.59, 0.162, 0.46, trim)
  b(0, sill + h + 0.053, 0.196, w + 0.51, 0.191, 0.319, limestone)
  b(0, sill + h + 0.237, 0.254, w + 0.671, 0.089, 0.438, trim)
  if (!balcony && H > 3.25 && !postOffice) rail(f, 0, sill, 0.384, w + 0.23, 0.594)
  if (ornate && H > 3.35) {
    if (shade > 5)
      for (const d of [-1, 1]) {
        const a = (l + 0.317) * d
        b(a, sill, 0.238, 0.202, h, 0.106, shade === 8 ? 0x767b71 : 0x968f7c, 248)
        for (let k = 1; k < 4; k++) b(a, sill + (h * k) / 4, 0.305, 0.217, 0.051, 0.039, wood)
      }
    for (let k of [-1, 1]) {
      b(k * (l + 0.157), sill + h + 0.303, 0.306, 0.299, 0.163, 0.427, limestone)
      b(k * (l + 0.157), sill + h + 0.433, 0.311, 0.315, 0.053, 0.45, trim)
    }
    b(0, sill + h - 0.076, 0.318, 0.225, 0.39, 0.239, trim)
    for (let d of [-1, 1])
      beam(p(0, sill + h + 0.365, 0.41), p(d * 0.39, sill + h + 0.194, 0.405), 0.075, limestone, 6)
  }
  if (style === 0 && H > 3.66) {
    const col = [0x75827f, 0x787265, 0x979182, 0x867a72][j % 4]
    for (let d of [-1, 1]) {
      const x = (l + 0.43) * d
      b(x, sill, 0.146, 0.433, h, 0.067, col)
      for (let k = 0; k < 12; k++)
        b(x, sill + 0.077 + (h * (k + 0.32)) / 12, 0.203, 0.391, 0.027, 0.075, tint(col, 1.18))
    }
  }
}
function shop(f, w, y, head, id, part, j, n) {
  const b = f.box,
    p = f.point,
    postal = id === 'B142760',
    bank = id === 'B138293'
  const beamY = head - 0.778
  const col = postal
    ? 0x343c4d
    : bank
      ? 0x364644
      : id === 'B136796' || id === 'B136613'
        ? 0x19345a
        : id === 'B137159'
          ? 0x354844
          : 0x554540
  const pitch = w - (postal ? 0.77 : 0.53)
  glass(f, 0, y - 0.24, 0.143, pitch, beamY - y + 0.24, 3, 2, 0x424951)
  for (let k of [-1, 0, 1]) b(k * pitch * 0.49, y - 0.23, 0.198, 0.081, beamY - y + 0.25, 0.142, col)
  b(0, beamY - 0.115, 0.209, pitch + 0.08, 0.738, 0.229, col)
  b(0, y - 0.149, 0.277, pitch, 0.275, 0.206, 0x8a8173)
  b(0, beamY + 0.568, 0.309, w, 0.109, 0.549, trim)
  for (let d of [-1, 1]) {
    b((d * (w - 0.342)) / 2, y - 0.23, 0.173, 0.312, head - y + 0.15, 0.411, limestone, 250)
    b(d * 0.117, y + 0.71, 0.277, 0.045, 0.461, 0.075, brass)
  }
  const sign =
    postal && part === 1 && j === 1
      ? 91
      : bank && part === 1 && j === Math.floor(n / 2)
        ? 92
        : id === 'B136609' && j === 0
          ? 94
          : id === 'B137159' && j === 2
            ? 95
            : -1
  if (sign !== -1)
    letters(f, 0, beamY + 0.012, 0.379, pitch * 0.94, 0.404, sign, postal ? 0xf6cf45 : 0xeee7d5)
  if (id === 'B136796' && j === 0) {
    const w2 = 2.89
    b(0, beamY - 0.067, 0.454, w2, 0.634, 0.261, 0x183b61)
    letters(f, 0, beamY + 0.012, 0.612, w2 * 0.94, 0.456, 93, 0xeee7d5)
  }
  if (bank || postal) {
    b(0, y + 0.257, 0.246, pitch, 0.059, 0.068, brass)
    b(0, beamY - 0.326, 0.238, pitch, 0.098, 0.134, col)
    if (j % 3 === 0 && part !== 1) {
      b(0, y + 1.43, 0.22, pitch * 0.698, 0.795, 0.09, 0x737e7c)
      for (let s of [-1, 1]) b(0, y + 1.803 + s * 0.139, 0.273, pitch * 0.521, 0.047, 0.031, 0xd9d2b5)
    }
  }
  if (postal && part === 1) {
    b(0, head - 0.185, 0.62, w + 0.29, 0.183, 1.24, 0x53585a)
    b(0, head - 0.183, 1.25, w + 0.29, 0.058, 0.055, 0xffce3c)
  }
  if (id === 'B137159' || (id === 'B136807' && j % 3 === 1)) {
    quad(
      p(-pitch / 2, beamY, 0.26),
      p(pitch / 2, beamY, 0.26),
      p(pitch / 2, beamY - 0.41, 1.17),
      p(-pitch / 2, beamY - 0.41, 1.17),
      col,
    )
    b(0, beamY - 0.581, 1.17, pitch, 0.179, 0.056, col)
  }
}
function closeTo(x, z, path) {
  return path.slice(1).some(([u, v], i) => {
    const [a, b] = path[i],
      dx = u - a,
      dz = v - b
    const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz)))
    return hyp(x - a - dx * t, z - b - dz * t) < 0.58
  })
}
export function martyrsFront(id, faces) {
  if (!fronts[id]) return faces
  const levels = profiles[id],
    top = levels.at(-1),
    bank = id === 'B138293',
    postal = id === 'B142760',
    ornate = bank || id === 'B136807'
  const wall = postal ? 0xe3d6c1 : bank ? 0xd7c4a4 : id === 'B137074' ? 0xe9ceb1 : 0xdac8b1
  for (let [part, [path, n]] of fronts[id].entries()) {
    const { length, at } = walk(path)
    const arc = path.length > 4
    const pieces = arc ? 24 : n
    for (let j = 0; j < pieces; j++) {
      const f = at(((j + 0.5) * length) / pieces),
        b = f.box
      const w = length / pieces + (arc ? 0.145 : 0.018),
        ground = g(...f.p(0))
      b(0, ground - 0.95, bank ? -0.475 : -0.077, w, top - ground + 0.95, bank ? 1.163 : 0.28, wall, 250)
      for (const [i, h] of levels.entries()) {
        const wide = i === levels.length - 1
        const gallery = ornate && (i === 1 || i === levels.length - 2)
        const width = gallery ? 0.848 : wide ? 0.537 : 0.278
        const span = w + (arc ? width * 0.14 : 0)
        b(0, h - 0.213, width * 0.5, span, 0.211, width + 0.13, limestone)
        b(0, h - 0.077, width * 0.5, span, 0.09, width + 0.23, trim)
        if (gallery) rail(f, 0, h, width, span)
      }
      if (bank) {
        b(0, top + 0.03, 0.269, w, 0.115, 0.393, trim)
        for (let k = 0; k < Math.max(1, Math.round(w / 0.28)); k++) {
          const l = Math.max(1, Math.round(w / 0.28))
          lathe(
            ...f.point(w * ((k + 0.5) / l - 0.5), top + 0.098, 0.222),
            [
              [0.084, 0],
              [0.063, 0.146],
              [0.098, 0.261],
              [0.045, 0.428],
              [0.092, 0.6],
            ],
            wall,
            7,
          )
        }
        b(0, top + 0.67, 0.23, w, 0.149, 0.426, trim)
      }
    }
    for (let j = 0; j < n; j++) {
      const f = at(((j + 0.5) * length) / n),
        w = length / n
      const offset = arc ? 0.183 : 0.055
      const h = frame(...f.p(0, offset), Math.atan2(f.p(1)[1] - f.p(0)[1], f.p(1)[0] - f.p(0)[0]))
      shop(h, w, g(...h.p(0)), levels[0], id, part, j, n)
      for (let i = 1; i < levels.length; i++) {
        const long = ornate && (i === 2 || i === levels.length - 1)
        const small = ornate && i === 3
        const step = levels[i] - levels[i - 1]
        windowBay(
          h,
          levels[i - 1],
          step,
          Math.min(w * 0.51, postal ? 1.68 : 1.46),
          postal ? 2 : ornate ? 1 : 0,
          j,
          long || small,
        )
        if (small) {
          h.box(0, levels[i - 1] - 0.184, 0.319, 1.96, 0.19, 0.756, trim)
          rail(h, 0, levels[i - 1], 0.697, 1.881)
        }
        if (long || small) {
          for (let d of [-1, 1]) {
            h.box(d * 0.657, levels[i - 1] - 0.471, 0.267, 0.186, 0.282, 0.561, limestone)
            beam(
              h.point(d * 0.657, levels[i - 1] - 0.59, 0.245),
              h.point(d * 0.657, levels[i - 1] - 0.204, 0.67),
              0.089,
              trim,
              6,
            )
          }
        }
      }
      if (bank) {
        for (let y of [levels[1], levels[3], top]) {
          for (let i = -2; i <= 2; i++) {
            const u = i * w * 0.184
            h.box(u, y - 0.329, 0.377, 0.159, 0.189, 0.509, limestone)
            h.box(u, y - 0.376, 0.273, 0.112, 0.131, 0.346, trim)
          }
          if (y === top) continue
          for (let i = -3; i <= 3; i++) {
            const u = i * w * 0.137,
              r = arc ? 0.935 : 0.833
            for (let t = 0; t < 10; t++) {
              const q = (n) => h.point(u + 0.122 * cos((n * pi) / 5), y + 0.42 + 0.293 * sin((n * pi) / 5), r)
              beam(q(t), q(t + 1), 0.016, 0x49423b, 4)
            }
            h.box(u, y + 0.779, r, 0.061, 0.099, 0.084, brass)
          }
        }
      }
      if (ornate && j % 2 === 0) {
        h.box(-w * 0.457, levels[0], 0.118, 0.184, top - levels[0], 0.229, limestone)
        h.box(-w * 0.457, top - 0.43, 0.152, 0.333, 0.28, 0.44, trim)
      }
    }
    if (bank && arc) {
      const f = at(length * 0.46),
        p = f.point
      f.box(0, 67.337, 0.158, 4.648, 0.759, 0.58, wall)
      for (let d of [-1, 1]) {
        f.box(2.53 * d, 67.237, 0.156, 0.279, 1.044, 0.829, trim)
        for (let j = 0; j < 9; j++)
          f.box((j * 0.255 + 0.17) * d, 68.874 - j * 0.177, 0.447, 0.14, 0.178, 0.271, trim)
      }
      tri(p(-2.54, 67.35, 0.5), p(2.54, 67.35, 0.5), p(0, 69.17, 0.5), limestone)
      for (let d of [-1, 1]) {
        beam(p(d * 2.61, 67.403, 0.54), p(0, 69.23, 0.54), 0.128, trim, 8)
        f.box(d * 2.51, 67.21, 0.29, 0.476, 0.96, 0.617, wall)
        post(...p(d * 2.51, 68.16, 0.3), 0.24, 0.497, trim, 9, 0.035)
      }
      for (let j = 0; j < 36; j++) {
        const q = (a) => p(cos(a) * 0.376, 68.149 + sin(a) * 0.44, 0.565)
        beam(q((j * pi) / 18), q(((j + 1) * pi) / 18), 0.088, trim, 6)
      }
    }
  }
  // Keep a continuous wall behind the reveals even where CityGML has tiny
  // returns at the join. Omit all generic shop and balcony decoration there.
  return faces.map(([kind, rings]) =>
    kind === 'W' && rings[0].every(([x, y, z]) => fronts[id].some(([path]) => closeTo(x, z, path)))
      ? ['S', rings]
      : [kind, rings],
  )
}
