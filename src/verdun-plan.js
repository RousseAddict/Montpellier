// Local metres. Shared junctions keep the stone courses, drains and DEM aligned.
const corner = [77.34, 40.29, 34.55],
  theatre = [132.23, 5.51, 32.91],
  east = [183.25, -26.77, 29.43],
  palms = [129.92, 135.89, 30.68],
  bruyas = [179.65, 67.32, 30.72]
export const avenues = {
  verdun: [
    [65.09, 17.15, 34.77],
    corner,
    [91, 65.72, 33.95],
    [116.19, 112.69, 31.94],
    palms,
    [138.09, 150.45, 30.34],
    [178.9, 205.17, 29.11],
    [197.15, 229.66, 29.19],
    [216.79, 255.99, 29.67],
    [223, 264.35, 30.41],
  ],
  vanneau: [corner, [95, 29.1, 34.22], theatre, [149, -5.06, 31.75], [177.95, -23.29, 29.72], east],
  boussairolles: [[95.08, -42.46, 34.2], [114, -18.26, 33.42], theatre, [157, 37.84, 32.17], bruyas],
  baudin: [[114.11, -54.74, 34.04], [122.34, -48.32, 33.49], east],
  ollivier: [[112, 158.32, 30.79], palms, [149.36, 139.78, 30.25]],
}
export const streets = Object.entries(avenues).flatMap(([key, axis], row) => {
  let chain = 0
  return axis.slice(1).map(([x, z, h], i) => {
    const [a, b, y] = axis[i],
      l = Math.hypot(x - a, z - b),
      c = (x - a) / l,
      s = (z - b) / l
    // The wide southwest footway starts past the mouth of the impasse.
    const halfWidth = row === 0 ? (i > 5 ? 6.84 : 5.37) : row === 1 ? 4.22 : 4.97
    const part = {
      a,
      b,
      y,
      h,
      c,
      s,
      l,
      key,
      chain,
      halfWidth,
      row,
      asphalt: (row === 0 && i >= 4) || row === 3,
    }
    chain += l
    return part
  })
})
export function closest(x, z, road) {
  let d = Infinity,
    out
  for (const q of streets) {
    if (road && q.key !== road) continue
    const u = x - q.a,
      v = z - q.b,
      t = Math.min(q.l, Math.max(0, q.c * u + q.s * v))
    const dist = Math.hypot(u - q.c * t, v - q.s * t)
    if (dist >= d) continue
    d = dist
    out = { q, t, d, x: q.a + q.c * t, z: q.b + q.s * t, v: q.c * v - q.s * u }
  }
  return out
}

// Short shop and street legends occupy a reserved part of the existing atlas.
export const verdunNames = [
  'L’ENTRECÔTE',
  'RESTAURANT L’ENTRECÔTE',
  'DIAGONAL',
  'CINÉMA',
  'PHARMACIE',
  'BANQUE POPULAIRE',
  'LES TROIS GRÂCES',
  'FAME CAFÉ',
  'BURGER & CO',
  'DÉLICES DU LIBAN',
  'SAÏGON',
  'BAGEL & U',
  'LA CIVETTE',
  'LES BERTHOM',
  'BARBEROUSSE',
  'LA ROSE DES SABLES',
  'HÔTEL DE LA COMÉDIE',
  'LE 12',
  'KALLISTE',
  'THAÏ ZONE',
  'SUSHI TIME',
  'ROUGIER & PLÉ',
  'GENERAL MUSIC',
  'GRILLAD’OC',
  'CHEEZY PIZZA',
  'L’ASSIETTE AU BŒUF',
  'SUSHI BOAT',
  'PROXI',
  'LE VIRGINIE',
  'RUE VANNEAU',
  'RUE DE VERDUN',
  'RUE BOUSSAIROLLES',
  'RUE BAUDIN',
  'L’OASIS',
  'PIZZA PAPA',
  'L’ENTRECÔTE',
]
