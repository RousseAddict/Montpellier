import { vaubanFurniture, vaubanStreets, vaubanTrees, vaubanTree } from './vauban.mjs'
import { pongeBuilding } from './ponge.mjs'
import { isBofill, millenaireRoof } from './bofill.mjs'
import { antigoneBuilding } from './antigone-blocks.mjs'
import { polygoneSud } from './polygone-sud.mjs'
import { pertuisanes, southTrees } from './pertuisanes.mjs'
import { duGuesclinBlocks } from './du-guesclin.mjs'
import { kaelis } from './kaelis.mjs'
import { campanStreets, campanTrees } from './campan.mjs'
import { antigoneStreets, squareTrees, treeSize } from './antigone.mjs'
import { ballonBuilding, ballonFronts } from './ballon-buildings.mjs'
import { ballonTrees, ballonStreets } from './ballon.mjs'
import { boulevardFronts } from './republique.mjs'
import { westernFronts, westernGardens, westernTrees } from './ledru-rollin.mjs'
import { gardenBuilding } from './garden-buildings.mjs'
import { pitotBuilding, pitotSquare, pitotFronts } from './pitot.mjs'
import { plantGarden, gardenWalks } from './botanical.mjs'
import { sanctuary } from './sanctuary.mjs'
import { midiFronts } from './midi.mjs'
import { rotonde } from './rotonde.mjs'
import { verdunStreet } from './verdun-street.mjs'
import { boulevardTree, onFootway } from './bonne-nouvelle.mjs'
import { sarrailPlane } from './sarrail-access.mjs'
import { sarrailFronts, sarrailStreet } from './sarrail.mjs'
import { sullyTree, sullyGarden } from './sully-garden.mjs'
import { sullyBuilding } from './sully.mjs'
import { fabreBuilding, fabreSquare } from './fabre.mjs'
import { amans, amansFronts } from './charles-amans.mjs'
import { verdunFronts } from './verdun-fronts.mjs'
import { ecussonFronts } from './ecusson-fronts.mjs'
import { oldGardens, courtyardTrees } from './old-gardens.mjs'
import { babote, rempart } from './babote.mjs'
import { roofDetails } from './prefecture-roof.mjs'
import { walkingSurface } from './terrace-levels.mjs'
import { saintCome, frontages } from './square-fronts.mjs'
import { operaStreets, moliereTrees } from './hugo.mjs'
import { moliereFront } from './moliere.mjs'
import { palais } from './palais.mjs'
import { medicine, schoolGround, schoolNeighbours, cathedralReturn } from './medecine.mjs'
import { theatreElevations } from './opera-wings.mjs'
import { prefectureElevations } from './prefecture-wings.mjs'
import { planted } from './martyrs.mjs'
import { martyrsFront } from './martyrs-fronts.mjs'
import { placeCastellane } from './castellane.mjs'
import { mistral } from './mistral.mjs'
import { railwayNorth, villaPlots, villaFences } from './corum-viaduct.mjs'
import { corumLandscape, terraceBuilding, gardenTrees } from './corum-landscape.mjs'
import { corumCourt, glassHall } from './corum.mjs'
import { streetProfile } from './boulevard-levels.mjs'
import { cityHall, civicSquare, parkTrees } from './hotel-ville.mjs'
import { cityRoch } from './city-roch.mjs'
import { parisMontpellier } from './paris-montpellier.mjs'
import { saintRochBuilding, saintRoch } from './saint-roch.mjs'
import { maguelone, magueloneBuilding, magueloneTree } from './maguelone.mjs'
import { clearPath } from './joffre-levels.mjs'
import { cutting, bastionTrees } from './citadelle.mjs'
import { esplanadeBuilding, esplanadeAccess, schoolTrees } from './esplanade.mjs'
import { triangle } from './triangle.mjs'
import { sv } from './peyrou-levels.mjs'
import { porte } from './porte.mjs'
import { chateau } from './chateau.mjs'
import { planeTree, peyrou } from './peyrou.mjs'
import { walks, bosc } from './walks.mjs'
import { squares, laissac } from './squares.mjs'
import { oldWall, neighbourhood } from './ecusson.mjs'
import { stageRoof, covering } from './roofscape.mjs'
import { historic } from './heritage.mjs'
import { riverWall, promenade } from './riverside.mjs'
import { frontage } from './photowalls.mjs'
import fs from 'node:fs'
import { cinema } from './cinema.mjs'
import { streetWall, decor, details } from './streets.mjs'
import { wallRuns, counts } from './walls.mjs'
import { surfaces } from './survey.mjs'
import { network } from './tram.mjs'
import { polygone, oldGlazing, echelles } from './polygone.mjs'
import { marianne } from './marianne.mjs'
import {
  pi,
  tau,
  hyp,
  rand,
  buildingPalette,
  landscapePalette,
  cos,
  sin,
  tint,
  tier,
  tri,
  quad,
  polygon,
  post,
  box,
  g,
  frame,
  beam,
  record,
  pack,
} from './mesh.mjs'
import { local } from './coords.mjs'
import { contains, inExtension, inBoulevards, inGardenExtension } from './bounds.mjs'
import { gzipSync, gunzipSync } from 'node:zlib'
import { landmarks, streetDetails, person } from './landmarks.mjs'
const { tram, trees } = JSON.parse(fs.readFileSync('.cache/features.json'))
const buildings = surfaces(),
  reviews = new Map(buildings.map(([id, , r]) => [id, r]))
const places = JSON.parse(gunzipSync(fs.readFileSync('assets/places.bin')))
places.stats.buildings = buildings.length
places.stats.survey = buildings.filter(([id]) => id.startsWith('B')).length
places.buildings = buildings.map(([id, , r]) => [
  id,
  r.x,
  r.z,
  id === 'B115682' ? 84 : id === 'B115559' ? 52 : Math.round(r.maximum + r.adjust),
  Math.round(Math.sqrt(r.area)),
])
const churches = new Set(['B139045', 'B145689'])
const round = new Map([
  ['B140277', [6.12, -40.38]],
  ['B140298', [52.28, -77.29]],
  ['B140853', [65.6, -4.1]],
])
const white = 0xffffff
const coverage = new Uint8Array(6000 * 2850)
function cover(path) {
  const iz = path.map((p) => p[2])
  for (let z = Math.ceil(Math.min(...iz)); z <= Math.max(...iz); z++) {
    const cuts = []
    for (let i = 0; i < path.length; i++) {
      const [a, , b] = path[i],
        [c, , d] = path[(i + 1) % path.length]
      if (b > z != d > z) cuts.push(a + ((z - b) * (c - a)) / (d - b))
    }
    cuts.sort((a, b) => a - b)
    for (let i = 1; i < cuts.length; i += 2)
      for (let x = Math.ceil(cuts[i - 1]); x < cuts[i]; x++) coverage[(z + 900) * 6000 + x + 900] = 1
  }
}
const covered = (x, z) => coverage[(Math.round(z) + 900) * 6000 + Math.round(x) + 900]
const stone = 0xe4d5bc
let roofs = 0,
  walls = 0,
  relief = 0
for (let [id, faces] of buildings) {
  for (const [type, rings] of faces) {
    if (type === 'G') cover(rings[0])
  }
}
function face(id, rings, style, paint) {
  const path = rings[0]
  let base = Infinity,
    cap = -Infinity,
    d = 0,
    dx,
    dz
  for (let i = 0; i < path.length; i++) {
    let [x, y, z] = path[i],
      [a, , b] = path[(i + 1) % path.length]
    base = Math.min(base, y)
    cap = Math.max(cap, y)
    let l = hyp(x - a, z - b)
    if (l > d) {
      d = l
      dx = (a - x) / l
      dz = (b - z) / l
    }
  }
  if (d < 0.025 || cap - base < 0.025) return
  let origin = path[0]
  const project = ([x, y, z]) => [(x - origin[0]) * dx + (z - origin[2]) * dz, y]
  let us = path.map((p) => project(p)[0]),
    lo = Math.min(...us),
    hi = Math.max(...us),
    mid = (lo + hi) / 2
  let x = origin[0] + mid * dx,
    z = origin[2] + mid * dz,
    w = hi - lo
  const floor = g(x, z)
  let bottom = base < floor + 1.6 ? Math.max(base - 0.25, floor - 0.24) : base,
    height = cap - bottom
  let square = hyp(x - 30, z + 30) < 96,
    anti = x > 560 && x < 1560 && z > -121 && z < 172
  let mat = style,
    col = paint
  if (anti) mat = 20
  if (square && height > 18) mat = 18
  let center = round.get(id),
    rotunda = center && hyp(center[0] - x, center[1] - z) < 5.3
  if (id === 'B140050') mat = 19
  if (
    height < 4 ||
    base > floor + 4.8 ||
    (w < 1.9 && !rotunda && mat !== 20) ||
    churches.has(id) ||
    (id === 'B140050' && x > -31 && Math.abs(z - 34.35 - 0.85 * x) < 3.8)
  ) {
    mat = 0
    col = tint(stone, 0.84 + rand() * 0.15)
  }
  if (id === 'B140475') {
    mat = 25
    col = 0xba725e
  }
  if (id === 'B106856' && height > 4 && cap < 53 && x < 386 && z < 5) {
    mat = 35
    col = 0xc4ad82
  }
  if (id === 'B106856' && cap >= 53 && height > 10) mat = 29
  if (id === 'B102558') {
    mat = 0
    col = 0xfdfdfd
  }
  if (churches.has(id)) {
    mat = 25
    col = white
  } else if (id === 'B140853' && height > 10) mat = 18
  // The cinema lantern has a continuous turned profile above the cupola.
  if (id === 'B140306' && base > 60.3) return
  const bays = mat < 18 ? 3 : mat === 18 ? 5 : mat === 19 ? 6 : 5
  const n = Math.max(1, Math.round(w / (mat < 18 ? 3.05 : 3.6)))
  const sc = mat === 20 && w < 2 ? 1 / 17 : n / bays / w
  const curved = rotunda && height > 7
  const initial = curved ? (Math.atan2(path[0][2] - center[1], path[0][0] - center[0]) * 2.5) / pi + 5 : 0
  const uv = (p) => {
    let u = (project(p)[0] - lo) * sc
    if (curved) {
      u = (Math.atan2(p[2] - center[1], p[0] - center[0]) * 2.5) / pi + 5
      u += Math.round((initial - u) / 5) * 5
    }
    if (mat === 20 && w < 2) u = ((p[0] + p[2]) * 0.058) % 4
    return [u, Math.min(1, Math.max(0, (p[1] - bottom) / Math.max(0.1, height)))]
  }
  // Sink only the foundation edge below the terrain. Preserve the measured eaves.
  if (base < floor + 1.6)
    for (let r of rings) for (let p of r) if (p[1] < base + 0.01) p[1] = Math.min(p[1], g(p[0], p[2]) - 0.65)
  if (riverWall(id, rings, project, lo, x, z, dx, dz, w, base, cap, covered)) {
    walls++
    return
  }
  const row = reviews.get(id)
  const storeys = row.floors
  const reliable =
    row.dominant >= 55 && storeys >= 1 && storeys <= 17 && height / storeys >= 2.3 && height / storeys <= 5.35
  const adaptive = (mat >= 10 && mat < 18) || mat === 21
  const levels = adaptive
    ? reliable
      ? storeys
      : Math.max(1, Math.min(17, Math.round(height / (mat === 21 ? 3.15 : 3.85))))
    : 0
  if (reliable && adaptive) row.surveyLevels = (row.surveyLevels || 0) + 1
  const material = adaptive ? 42 + 12 * (levels - 1) + mat - 10 : mat
  polygon(rings, project, col, material, uv)
  walls++
  if (mat >= 25 || !mat || mat === 9 || height < 7 || w < 3 || base > floor + 2 || id === 'B140050') return
  let sign = covered(x - dz * 1.35, z + dx * 1.35) ? -1 : 1
  if (sign === -1 && covered(x + dz * 1.35, z - dx * 1.35)) return
  const a = Math.atan2(dz, dx),
    f = frame(x, z, a)
  const neo = mat === 20
  tier(2)
  const own =
    !['B137060', 'B139063', 'B142758', 'B139043'].includes(id) &&
    oldWall(x, z, a, w, height, levels, n, mat, cap, sign, id, covered)
  streetWall(f, sign, w, bottom, height, levels, n, mat, x, z, cap, own)
  tier(0)
  // On a gable the ridge is not a continuous support for a cornice.
  const pitched = inExtension(x, z) && path.some(([, y]) => y > base + 1 && y < cap - 1)
  if (w > 4 && !pitched) {
    tier(1)
    f.box(0, cap - 0.28, sign * 0.09, w, 0.24, neo ? 0.95 : 0.47, stone)
    if (neo) f.box(0, cap - 0.76, sign * 0.17, w, 0.34, 0.96, 0xdacbb4)
    tier(0)
  }
  if (w > 95 || height > 45) return
  tier(2)
  let ys = neo
    ? [0.2, 0.39, 0.58, 0.77]
    : mat < 18
      ? [0.256, 0.5, 0.748]
      : mat === 18
        ? [0.31, 0.59, 0.82]
        : [0.33, 0.63]
  if (adaptive) ys = Array.from({ length: levels - 1 }, (_, i) => (i + 1) / levels)
  for (const r of ys) {
    const y = bottom + r * height
    if (neo || r === ys[0] || square) f.box(0, y - 0.12, sign * 0.12, w, 0.15, neo ? 0.46 : 0.36, stone)
    if (neo) continue
    if (mat === 21 && x > 1190 && height > 13 && w > 9 && w < 60) {
      const v = sign * 0.75
      f.box(0, y - 0.15, v, w - 0.29, 0.17, 1.51, 0xefe8df)
      f.box(0, y + 0.04, sign * 1.43, w - 0.29, 0.77, 0.068, 0x93a6a8)
      f.box(0, y + 0.83, sign * 1.43, w - 0.29, 0.052, 0.08, 0x535857)
      continue
    }
    for (let i = 0; i < n; i++) {
      let u = ((i + 0.5) / n - 0.5) * w,
        b = Math.min(2.1, (0.63 * w) / n)
      f.box(u, y - 0.09, sign * 0.13, b, 0.12, 0.35, 0xeddcc8)
      if (square && r < 0.76 && !['B140277', 'B140293', 'B140298'].includes(id)) {
        f.box(u, y + 0.04, sign * 0.29, b, 0.095, 0.7, stone)
        for (let v = 0; v < 2; v++) f.box(u, y + 0.23 + v * 0.78, sign * 0.62, b, 0.046, 0.04, 0x423d37)
        for (let v = 0; v <= 10; v++)
          f.box(u + b * (v / 10 - 0.5), y + 0.1, sign * 0.62, 0.025, 0.94, 0.028, 0x393836)
      }
    }
  }
  if (neo)
    for (let i = 0; i <= n; i += 3) {
      let [u, v] = f.p(w * (i / n - 0.5), sign * 0.12)
      post(u, bottom, v, 0.47, height - 0.62, 0xe2d4bc, 10)
      post(u, cap - 1.34, v, 0.67, 0.45, stone)
    }
  if (!neo && w > 5 && rand() < 0.18 && !square && !own)
    f.box(
      0,
      bottom + 0.232 * height,
      sign * 0.7,
      w * 0.82,
      0.16,
      1.5,
      [0x864031, 0xd7bf90, 0x3a5448][Math.floor(rand() * 3)],
    )
  relief++
  tier(0)
}
const guesclinBuilding = duGuesclinBlocks(buildings)
for (let [id, faces, row] of buildings) {
  buildingPalette(id)
  record(id)
  if (ballonBuilding(id, faces)) continue
  faces = ballonFronts(id, faces)
  if (antigoneBuilding(id, faces) || pongeBuilding(id, faces)) continue
  if (polygoneSud(id, faces)) continue
  if (guesclinBuilding(id, faces)) continue
  if (sullyBuilding(id, faces)) continue
  if (fabreBuilding(id, faces)) continue
  if (gardenBuilding(id, faces)) continue
  if (pitotBuilding(id, faces)) continue
  const first = faces[0][1][0][0],
    style = first[0] > 310 ? 21 : rand() < 0.17 ? 18 + Math.floor(rand() * 2) : 10 + Math.floor(rand() * 8)
  const paint = tint(white, 0.89 + rand() * 0.11)
  if (id === 'B137169' || id === 'B145523') {
    // Retain the V4 sequence of limestone tones.
    const shades = Array.from({ length: id === 'B137169' ? 60 : 127 }, () => 0.939 + 0.102 * rand())
    if (id === 'B137169') porte(shades)
    else chateau(shades)
    continue
  }
  if (id === 'B106865' || id === 'B106911') {
    triangle(
      id,
      faces,
      Array.from({ length: id === 'B106865' ? 191 : 14 }, () => 0.94 + 0.078 * rand()),
    )
    continue
  }
  if (id === 'B145534') {
    bosc()
    continue
  }
  if (id === 'B107473') {
    laissac()
    continue
  }
  if (id === 'B137061') {
    sanctuary(faces)
    continue
  }
  if (id === 'B140076') {
    rotonde(faces)
    continue
  }
  if (id === 'B140033') {
    babote()
    continue
  }
  if (rempart(id, faces)) continue
  if (id === 'B140306') cinema()
  if (id === 'B140050') stageRoof()
  if (id === 'B106835') {
    echelles()
    continue
  }
  if (id === 'B140081') {
    parisMontpellier(faces)
    continue
  }
  if (id === 'B140472') {
    glassHall()
    continue
  }
  if (terraceBuilding(id, faces)) continue
  if (cityHall(id, faces)) continue
  if (cityRoch(id, faces)) continue
  if (saintRochBuilding(id, faces)) continue
  if (magueloneBuilding(id, faces)) continue
  if (esplanadeBuilding(id, faces)) continue
  roofDetails(id)
  if (id === 'B137071') faces = saintCome(faces)
  faces = sarrailFronts(id, martyrsFront(id, historic(id, frontage(id, faces))))
  if (id === 'B139045') cathedralReturn()
  faces = schoolNeighbours(id, faces)
  if (id === 'B139043') faces = medicine(faces)
  if (id === 'B139063') faces = palais(faces)
  faces = moliereFront(id, faces)
  faces = ecussonFronts(id, faces)
  faces = amans[id] ? amansFronts(id, faces) : verdunFronts(id, midiFronts(id, faces))
  if (id === 'B140050') faces = theatreElevations(faces)
  if (id === 'B142758') faces = prefectureElevations(faces)
  faces = westernFronts(id, boulevardFronts(id, faces))
  faces = pitotFronts(id, faces)
  const done = id === 'B102810' || id === 'B102558' || id === 'B106856' ? new Set() : wallRuns(id, faces)
  millenaireRoof(id)
  for (let faceData of faces) {
    if (done.has(faceData) || faceData[0] === 'modelled') continue
    let [type, rings] = faceData
    // The projecting cinema bays cover only part of the long wall.
    // Retain the surveyed wall right up to the bevelled corner.
    if (
      id === 'B140306' &&
      type === 'W' &&
      rings[0].some((p) => p[0] > 63) &&
      Math.max(...rings[0].map((p) => p[1])) < 51 &&
      Math.min(...rings[0].map((p) => p[1])) < 36 &&
      Math.max(...rings[0].map((p) => p[2])) > -100 &&
      Math.min(...rings[0].map((p) => p[0])) < 10
    ) {
      const [a, , b] = rings[0][0]
      const [x, , z] = rings[0].find(([u, , v]) => Math.hypot(u - a, v - b) > 0.02)
      const span = Math.hypot(x - a, z - b)
      for (const r of rings)
        for (const pt of r) if (pt[1] < 36) pt[1] = Math.min(pt[1], g(pt[0], pt[2]) - 0.33)
      polygon(rings, ([u, y, v]) => [((u - a) * (x - a) + (v - b) * (z - b)) / span, y], 0xd3bc9a, 25)
      walls++
      continue
    }
    if (id === 'B140306' && type === 'R' && rings[0].every(([, h]) => h > 60.3)) continue
    if (id === 'B106856' && oldGlazing(type, rings)) continue
    if (
      type === 'G' ||
      id === 'B102810' ||
      (id === 'B102558' && Math.max(...rings[0].map((p) => p[1])) < 63.2)
    )
      continue
    if (type === 'S') {
      const [a, , b] = rings[0][0]
      const [x, , z] = rings[0].reduce((u, v) => (hyp(u[0] - a, u[2] - b) > hyp(v[0] - a, v[2] - b) ? u : v))
      polygon(rings, ([r, y, t]) => [(r - a) * (x - a) + (t - b) * (z - b), y], 0xd9c6aa, 250)
      walls++
    } else if (type === 'W') face(id, rings, style, paint)
    else {
      const slate =
        (id === 'B140306' || id === 'B140050' || ['B140277', 'B140293', 'B140298'].includes(id)) &&
        Math.max(...rings[0].map((q) => q[1])) > 52
      if (isBofill(Number(id.slice(1)) - 106000)) {
        const y = rings[0][0][1]
        polygon(rings, ([x, , z]) => [x, z], y > 41.36 ? 0xc9c0b0 : y > 40.5 ? 0xe0d5bd : 0xb8a997, 86)
      } else if (!covering(id, rings)) polygon(rings, ([x, y, z]) => [x, z], slate ? 0x555c63 : white, slate ? 0 : 1)
      roofs++
    }
  }
}
landscapePalette()
record()
console.log({
  neighbourhood,
  counts,
  details,
  roofs,
  walls,
  relief,
  buildings: buildings.length,
  withLevels: buildings.filter((b) => b[2].surveyLevels).length,
})
fs.writeFileSync(
  '.cache/levels.json',
  JSON.stringify(Object.fromEntries(buildings.map(([id, , r]) => [id, r.surveyLevels || 0]))),
)
vaubanStreets()
let visibleTrees = await plantGarden()
villaPlots(trees)
for (let [x, z, h, name] of [
  ...trees,
  ...ballonTrees,
  ...vaubanTrees,
  ...squareTrees(trees),
  ...southTrees,
  ...campanTrees,
  ...moliereTrees,
  ...courtyardTrees,
  ...westernTrees,
  [-136.7, 180.3, 6.4],
  [-141.5, 186.1, 7.2],
  [-145.1, 193.7, 6.7],
  ...schoolTrees,
  ...bastionTrees,
  ...parkTrees,
  ...gardenTrees,
  ...planted.map(([x, z], i) => [x, z, 5.28 + 0.27 * i]),
]) {
  const variation =
    name === undefined || inBoulevards(x, z) || inExtension(x, z) || inGardenExtension(x, z)
      ? () => 0.5 + 0.42 * sin(x * 72.1 + z)
      : rand
  let y = walkingSurface(x, z, g(x, z)),
    t = Math.floor(variation() * 4),
    width = h * (0.69 + 0.26 * variation())
  if (x > 555 && x < 1080 && z > -87 && z < 106) {
    ;[h, width] = treeSize(x, z, h, width)
  }
  if (x > 629 && x < 885 && Math.abs(z + 110.4 - (x - 692.7) * .084) < 7.4) {
    width = Math.min(width, 7.15 + 0.67 * sin(x))
  }
  // Keep the plane trees on the promenade clear of the gallery's parapet.
  if (hyp(x - 83.3, z + 399.9) < .18) width = Math.min(width, 8.85)
  if (x > 123 && x < 133 && z > -369 && z < -326) width = Math.min(width, z > -341 ? 8.14 : 10.61)
  // The row along Henri-IV is less than five metres from the wall.
  // Preserve each measured trunk and leave daylight below its crown.
  if (z < -506 && z > -615 && Math.abs(x + 520 + (z + 513) * 0.387) < 1.4) width = Math.min(width, 8.36)
  if (x < 153 && x > -5 && z > -100 && z < 34) width = Math.min(width, 3.5)
  if (x > 100 && x < 180 && Math.abs(x - 132.23 - 0.767 * (z - 5.51)) < 5.5) {
    width = Math.min(width, 3.66)
    h = Math.min(7.11, h)
  }
  const onFoch = x > -465 && x < -245 && Math.abs(z + 282 - 0.092 * (x + 252)) < 6.6
  const onSquare = x > -165 && x < -126 && z > 167 && z < 211
  if (onFoch) {
    h = Math.max(4.3, Math.min(h, 6.69))
    width = Math.min(3.153, h * 0.511)
  }
  let u = (t % 2) * 0.5,
    v = Math.floor(t / 2) * 0.5,
    c = tint(0xe4efca, 0.82 + 0.18 * variation())
  // Two inventory points sit in the gate / street furniture. A third
  // coincides with the west wing of the prefecture and measures its roof.
  const [s, cross] = sv(x, z)
  if (
    (name !== undefined && x > -239 && x < -181 && z > -303 && z < -244) ||
    clearPath(x, z) ||
    hyp(s - 50.58, cross - 2.32) < 0.31 ||
    hyp(s + 9.65, cross - 7.45) < 0.31 ||
    hyp(x + 220.6, z + 309.4) < 0.31
  )
    continue
  visibleTrees++
  if (x > -240 && x < -174 && z > -311 && z < -289) width = Math.min(width, 5.82)
  if (magueloneTree(x, z, h, name)) continue
  if (planeTree(x, z) || sarrailPlane(x, z, h)) continue
  if (!name && x > 320 && x < 504 && z < -203 && z > -408) {
    if (x > 335 && x < 357 && z > -224) y = 35.16
    if (x > 410 && z < -330) width *= 0.91
  }
  if (z > -516 && z < -110 && x > 74 && x < 164) {
    ;[y, h, width] = boulevardTree(x, z, y, h, width)
  }
  if (x > 82 && x < 160 && z < -518 && z > -584) {
    ;[y, h, width] = sullyTree(x, z, y, h, width)
  }
  y = vaubanTree(x, z, y)
  if (x > 352 && x < 362 && z < -91 && z > -104) y = 32.97
  if (x > 279 && x < 290 && z < -117 && z > -136) y = 28.76
  if (onFoch || onSquare) {
    const lift = onFoch ? 1.938 : 1.61
    tier(1)
    post(x, y - 0.18, z, 0.123, lift + 0.743, 0x61513d, 8, 0.086)
    for (let k = 0; k < 4; k++) {
      const a = x + 1.57 * k
      beam(
        [x, y + lift - 0.118, z],
        [x + 0.504 * cos(a), y + lift + 0.939, z + 0.504 * sin(a)],
        0.057,
        0x64523f,
      )
    }
    tier(0)
    y += lift
    h -= lift
    width = Math.min(width, h * 0.964)
  }
  for (let i = 0; i < 3; i++) {
    const a = (i * pi) / 3 + x,
      dx = (cos(a) * width) / 2,
      dz = (sin(a) * width) / 2
    quad(
      [x - dx, y - 0.1, z - dz],
      [x + dx, y - 0.1, z + dz],
      [x + dx, y + h, z + dz],
      [x - dx, y + h, z - dz],
      c,
      3,
      u + 0.002,
      v + 0.002,
      u + 0.498,
      v + 0.498,
    )
  }
  // Overlapping, offset sections retain a leafy silhouette from above.
  for (let layer = 0; layer < 3; layer++) {
    const a = x + layer * 2.36,
      tx = cos(a),
      tz = sin(a)
    const R = width * (layer === 2 ? 0.339 : 0.438)
    const point = (u, v) => [
      x + R * (tx * u - tz * v + 0.13 * tx),
      y + (layer * 0.103 + 0.565 - 0.116 * v) * h,
      z + R * (tz * u + tx * v + 0.13 * tz),
    ]
    quad(
      point(-1, -1),
      point(1, -1),
      point(1, 1),
      point(-1, 1),
      c,
      3,
      u + 0.002,
      v + 0.137,
      u + 0.498,
      v + 0.498,
    )
  }
  tier(1)
  post(x, y - 0.35, z, 0.12 + h * 0.007, h * 0.52, 0x635445, 6, 0.07)
  tier(0)
}
places.stats.trees = visibleTrees
fs.writeFileSync('assets/places.bin', gzipSync(JSON.stringify(places)))
network(covered, person)
for (let file of ['bins', 'shelters']) {
  const pts = JSON.parse(fs.readFileSync('.cache/' + file + '.json'))
    .features.filter((f) => f.geometry)
    .map((f) => local(f.geometry.coordinates))
    .filter((p) => contains(...p))
  console.log(file, pts.length)
  tier(file === 'bins' ? 2 : 1)
  for (let [x, z] of pts) {
    if (z > 46 && z < 357 && Math.abs(x - 5.43 - 0.28072 * z) < (file === 'bins' ? 4.3 : 15)) continue
    let y = g(x, z)
    if (file === 'bins') {
      const footway = onFootway(x, z, true)
      if (footway) [x, y, z] = footway
    }
    const [s, v] = sv(x, z)
    if (s < -73 && s > -292 && Math.abs(v + 0.373) < 3.52) continue
    const section = streetProfile(x, z)
    if (section && section.d < (file === 'bins' ? 5.2 : 10)) continue
    if (file === 'bins') {
      post(x, y - 0.1, z, 0.23, 1, 0x3c4543, 8, 0.265)
      post(x, y + 0.92, z, 0.275, 0.1, 0x858377, 8)
    } else if (hyp(x, z) > 110 && !places.transit.platforms.some((p) => hyp(p.x - x, p.z - z) < 26)) {
      let best = Infinity,
        a = 0,
        shift = 0
      for (const [n, line] of tram)
        for (let i = 1; i < line.length; i++) {
          const [u, v] = line[i - 1],
            [r, s] = line[i]
          let len = hyp(r - u, s - v)
          if (!len) continue
          let t = Math.max(0, Math.min(1, ((x - u) * (r - u) + (z - v) * (s - v)) / (len * len)))
          let dx = x - u - t * (r - u),
            dz = z - v - t * (s - v),
            d = hyp(dx, dz)
          if (d >= best) continue
          best = d
          a = Math.atan2(s - v, r - u)
          shift = Math.sign(dz * cos(a) - dx * sin(a)) * Math.max(0, 4.85 - d)
        }
      if (best > 12) {
        let near = pts
          .filter((p) => p[0] !== x || p[1] !== z)
          .sort((p, q) => hyp(p[0] - x, p[1] - z) - hyp(q[0] - x, q[1] - z))[0]
        a = Math.atan2(near[1] - z, near[0] - x)
        shift = 0
      }
      const f = frame(x, z, a)
      f.box(0, y + 2.81, shift, 4.7, 0.19, 1.84, 0xd1d1c9)
      for (let j of [-1.96, 1.96]) f.box(j, y - 0.2, shift, 0.096, 3.08, 0.096, 0x44484c)
      f.box(0, y + 0.52, shift, 3, 0.13, 0.48, 0x79604b)
    }
  }
}
tier(0)
landmarks()
decor()
promenade()
marianne()
record('B106856')
polygone()
record()
streetDetails(places.roads, covered)
squares(covered)
walks()
esplanadeAccess()
cutting(person)
maguelone()
saintRoch(person)
peyrou()
civicSquare(person)
corumCourt(person)
corumLandscape(person)
railwayNorth()
villaFences()
mistral(person)
placeCastellane(person)
operaStreets(person)
schoolGround(person)
oldGardens(person)
westernGardens()
verdunStreet(person, covered)
gardenWalks(person)
pitotSquare(person)
fabreSquare(person)
sarrailStreet(person)
sullyGarden()
ballonStreets(person)
vaubanFurniture(person)
antigoneStreets(person)
pertuisanes(person)
campanStreets(person)
kaelis(person)
pack()

fs.writeFileSync('.cache/frontages.json', JSON.stringify(frontages.map((m) => [...m])))
