// Survey axes in metres, Lambert-93 relative to (771000, 6279200).
export const angle = 0.642,
  cx = Math.cos(angle),
  sx = Math.sin(angle)
export function hugo(x, z) {
  const a = x + 56.93,
    b = z - 123.5
  return [cx * a + sx * b, cx * b - sx * a]
}
export const rampLength = 61,
  rampRadius = 3.29,
  shift = (v) => -0.893 + 0.017 * v
export const deck = (v) => 30.065 - 0.032 * v + 0.000154 * v * v
const nodes = [
  [0, 25.04],
  [5, 25.37],
  [15, 26.1],
  [30, 27.26],
  [40, 27.927],
  [50, 28.322],
  [55, 28.457],
  [61, deck(61)],
]
export function descent(v) {
  let i = 1
  while (i < nodes.length - 1 && nodes[i][0] < v) i++
  const [x, a] = nodes[i - 1],
    [y, b] = nodes[i]
  return a + ((v - x) * (b - a)) / (y - x)
}
// Public segments only. Keep the underground extensions off the surface map.
export const streets = [
  [
    'Étuves',
    3.54,
    [
      [-33.12, 8.28],
      [-98.64, 71.97],
      [-167.93, 138.78],
      [-203.2, 173.41],
      [-225.5, 197.42],
      [-231.66, 205.96],
    ],
  ],
  [
    'Diderot',
    2.71,
    [
      [-208.22, 107.53],
      [-167.93, 138.78],
      [-122.74, 172.9],
      [-102.38, 186.79],
    ],
  ],
  [
    'Richelieu',
    3.04,
    [
      [-70.39, 98.52],
      [-72.73, 99.78],
      [-122.74, 172.9],
    ],
  ],
  [
    'Molière',
    5.2,
    [
      [-98.64, 71.97],
      [-72.2, 95.19],
      [-66.56, 98.99],
      [-52.2, 110.73],
      [-47.53, 116.77],
    ],
  ],
  [
    'Victor Hugo',
    6.94,
    [
      [-0.95, 46.61],
      [-29.16, 88.25],
      [-47.53, 116.77],
      [-102.38, 186.79],
      [-117.16, 205.73],
      [-130, 218.26],
      [-134.06, 221.43],
    ],
  ],
]
