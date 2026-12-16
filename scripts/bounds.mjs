import fs from 'node:fs'
import { local } from './coords.mjs'
const districts = JSON.parse(fs.readFileSync('.cache/districts.json')).features
export const limits = ['Centre Historique', 'Comédie', 'Antigone', 'Port Marianne'].map((n) =>
  districts.find((f) => f.properties.name === n).geometry.coordinates[0].map((p) => local(p).map(Math.round)),
)
export function inside(x, z, ring) {
  let hit = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, az] = ring[i],
      [bx, bz] = ring[j]
    if (az > z != bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) hit = !hit
  }
  return hit
}
// Follow the boulevards around the medieval centre. The municipal Centre
// Historique polygon cuts through the Écusson along the retail streets.
export const old = [
  [-894, -240],
  [-883, -407],
  [-596, -410],
  [-516, -615],
  [-431, -806],
  [-292, -768],
  [37, -723],
  [164, -664],
  [226, -701],
  [296, -711],
  [316, -296],
  [341, -206],
  [435, -208],
  [542, -142],
  [541, 97],
  [442, 96],
  [374, 52],
  [336, 145],
  [273, 178],
  [155, 145],
  [65, 202],
  [-103, 204],
  [-148, 246],
  [-162, 301],
  [-239, 306],
  [-276, 235],
  [-277, 195],
  [-411, 109],
  [-535, -70],
  [-579, -208],
  [-572, -235],
]
const mairie = [
  [1190, 936],
  [1260, 1045],
  [1350, 1168],
  [1393, 1252],
  [1497, 1297],
  [1612, 1212],
  [1550, 965],
  [1368, 875],
]
// Include both ends of the station platforms, the south entrance and the
// complete blocks along the walk from the Comédie to the square Planchon.
const saintRoch = [
  [-144, 162],
  [305, 143],
  [378, 242],
  [397, 355],
  [66, 611],
  [-223, 456],
  [-208, 369],
  [-141, 312],
]
// Keep the streets backing the first continuous row of façades in view.
const boulevards = [
  [-153, 329],
  [-277, 312],
  [-392, 229],
  [-483, 140],
  [-569, 39],
  [-615, -62],
  [-635, -164],
  [-643, -255],
  [-530, -258],
  [-458, -74],
  [-347, 35],
  [-166, 143],
]
const beauxArts = [
  [31, -684],
  [122, -737],
  [197, -773],
  [312, -783],
  [356, -688],
  [311, -576],
  [136, -553],
]
// Outer frontages visible from the belvedere and across the tram cutting.
// Keep the blocks closing the view down to the Verdanson and Les Beaux-Arts.
const esplanadeEdges = [
  [2, -705],
  [99, -789],
  [181, -835],
  [274, -826],
  [359, -787],
  [398, -731],
  [447, -695],
  [469, -619],
  [476, -532],
  [391, -507],
  [354, -337],
  [400, -242],
  [428, -153],
  [368, -113],
  [283, -204],
  [248, -547],
  [146, -667],
]
const previous = [old, limits[2], limits[3], mairie]
// Garden, botanical institute and the frontages across the surrounding streets.
export const jardin = [
  [-793, -721],
  [-693, -888],
  [-636, -888],
  [-456, -812],
  [-423, -781],
  [-488, -439],
  [-581, -450],
  [-695, -518],
]
// Rue Pitot to the garden, including the Carré du Roi frontage, the
// Jardin de la Reine and the blocks backing onto Magnol and Paul-Martin.
export const pitot = [
  [-893, -384],
  [-893, -487],
  [-870, -534],
  [-794, -662],
  [-736, -685],
  [-638, -555],
  [-556, -453],
  [-574, -378],
]
const city = [...previous, saintRoch, boulevards, beauxArts, esplanadeEdges]
export const rings = [...city, jardin, pitot]
export const inGardenExtension = (x, z) =>
  (inside(x, z, jardin) || inside(x, z, pitot)) && !city.some((r) => inside(x, z, r))
export const inBoulevards = (x, z) =>
  (inside(x, z, boulevards) || inside(x, z, beauxArts) || inside(x, z, esplanadeEdges)) &&
  ![...previous, saintRoch].some((r) => inside(x, z, r))
export const inExtension = (x, z) => inside(x, z, saintRoch) && !previous.some((r) => inside(x, z, r))
export const contains = (x, z) => rings.some((r) => inside(x, z, r))
