import { checkVauban } from './vauban.js'
import { checkAntigone } from './antigone.js'
import { checkPertuisanes } from './pertuisanes.js'
import { checkBallon } from './ballon.js'
import { checkSully } from './sully.js'
import { checkBonneNouvelle } from './bonne-nouvelle.js'
import { checkSarrail } from './sarrail.js'
import { checkFabre } from './fabre.js'
import { checkTour } from './tour.js'
import { checkRepublique } from './republique.js'
import { checkWest } from './ledru-rollin.js'
import { checkGarden } from './botanical.js'
import { checkPerimeter } from './perimeter.js'
import { checkMidi } from './midi.js'
import { checkRotonde } from './rotonde.js'
import { checkVerdun } from './verdun.js'
import { checkBabote, checkFochRoofs } from './babote.js'
import { checkMonuments } from './monuments.js'
import { checkSquares } from './squares.js'
import { checkPassage, checkTravel } from './passage.js'
import { checkMistral } from './mistral.js'
import { checkCorum } from './corum.js'
import { checkBoulevards } from './boulevards.js'
import { checkJoffre } from './joffre.js'
import { checkSaintRoch } from './saint-roch.js'
import { checkMaguelone } from './maguelone.js'
import { checkTriangle } from './triangle.js'
import { checkPeyrou } from './peyrou.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { views } from '../src/views.js'
import { modelParts } from '../src/model-parts.js'
import { regions } from '../src/regions.js'
import sharp from 'sharp'
import { photos, atlasHeight } from '../scripts/plates-photo.mjs'
import { g, frame, buildingPalette, rand } from '../scripts/mesh.mjs'
// Replacing a neighbour with a hand-built facade must not alter the choices
// of window spacing or mouldings on the next street.
for (const id of ['B139043', 'B139063', 'future-survey-id']) {
  buildingPalette(id)
  const before = Array.from({ length: 32 }, rand)
  buildingPalette('B140337')
  Array.from({ length: 11 }, rand)
  buildingPalette(id)
  assert.deepEqual(Array.from({ length: 32 }, rand), before)
}
for (const [k, [x, y, w, h]] of Object.entries(photos)) {
  assert.ok(x >= 0 && y >= 0 && x + w <= 4096 && y + h <= atlasHeight, k)
  for (const [name, [u, v, a, b]] of Object.entries(photos)) {
    if (k === name) continue
    assert.ok(x >= u + a || u >= x + w || y >= v + b || v >= y + h, k + ' overlaps ' + name)
  }
}
const mall = frame(363.53, -55.3, 0.193),
  es = frame(129.22, -146, 0.151)
assert.ok(g(...mall.p(-56, 9)) < 30, 'Lower landing must remain open')
for (let i = 12; i <= 364; i++)
  for (let u of [-7, 0, 7]) {
    const h = g(...es.p(u, -i))
    assert.ok(Math.abs(h - g(...es.p(u, -i + 1))) < 0.095, 'Esplanade step at ' + i)
    assert.ok(Math.abs(h - g(...es.p(0, -i))) < 0.22, 'Corum crossfall at ' + i)
  }
const bytes = (f) => fs.readFileSync(f)
const read = (f) => bytes(f).toString()
const meta = JSON.parse(gunzipSync(bytes('assets/places.bin')))
const offline = read('Montpellier.html')
const compact = read('Montpellier-leger.html')
for (let page of [offline, compact]) {
  assert.ok(page.includes('window.embedded='))
  assert.ok(!page.includes('src="app.js"'))
  assert.ok(!page.includes('href="style.css"'))
  assert.ok(page.includes('data:font/woff2;base64,'))
}
assert.equal(meta.stats.buildings, meta.buildings.length)
assert.equal(new Set(meta.buildings.map((b) => b[0])).size, 4465)
assert.equal(meta.stats.addresses, 5563)
checkPerimeter(meta.rings)
assert.equal(meta.stats.survey, 4452)
assert.equal(meta.transit.stations.length, 25)
assert.equal(meta.transit.platforms.length, 52)
assert.equal(meta.transit.lines.length, 5)
assert.ok(meta.transit.platforms.every((p) => p.gtfsDistance < 20))
assert.ok(
  meta.buildings.every(([id, x, z]) =>
    regions.some(([a, b]) => Math.abs(a - x) <= 300 && Math.abs(b - z) <= 300),
  ),
)
assert.equal(gunzipSync(bytes('assets/heights.bin')).length, 3001 * 1426 * 2)
assert.equal(views.length, 388)
const atlas = await sharp('assets/opera.webp').metadata()
assert.equal(atlas.width, 4096)
assert.equal(atlas.height, 8192)
assert.ok(offline.includes('Zairon') && compact.includes('Zairon'))
assert.ok(offline.includes('CC BY-SA 4.0') && read('dist/NOTICES.txt').includes('Zairon'))
assert.equal(views[0].id, 'region')
assert.equal(new Set(views.map((v) => v.id)).size, views.length)
assert.equal(new Set(views.map((v) => v.name)).size, views.length)
assert.ok(views.every((v) => v.cam.length === 7 && v.cam.every(Number.isFinite)))
const small = new Set()
for (let v of views)
  for (let suffix of ['', '-sm']) {
    const f = 'assets/views/' + v.id + suffix + '.webp'
    const meta = await sharp(f).metadata()
    assert.equal(meta.width, suffix ? 360 : 1280)
    assert.ok(!small.has(readHash(f)), f)
    small.add(readHash(f))
  }
function readHash(f) {
  return bytes(f).subarray(20, 720).toString('base64')
}
for (let [x, z, name] of regions) {
  assert.equal((await sharp('assets/' + name).metadata()).width, 3800)
  assert.ok(offline.includes('"' + name + '"' + ':"data:image'))
  assert.ok(!compact.includes('"' + name + '"' + ':"data:image'))
}
const packed = Buffer.concat(modelParts.map((i) => bytes('dist/assets/model' + i + '.bin')))
assert.ok(packed.equals(bytes('assets/model.bin')))
const mesh = gunzipSync(packed),
  start = 4 + mesh.readUInt32LE(0)
const groups = JSON.parse(mesh.subarray(4, start))
let photoVertices = 0
let offset = start,
  triangles = 0
for (let [x, z, l, count, n] of groups) {
  assert.equal(count % 3, 0)
  for (let i = offset; i < offset + n * 14; i += 14) {
    if (mesh[i + 13] !== 22) continue
    const u = mesh.readInt16LE(i + 6),
      v = mesh.readInt16LE(i + 8)
    assert.ok(u > 0 && u < 16384 && v > 0 && v < 16384, 'Photo coordinate outside padded atlas')
    photoVertices++
  }
  offset += n * 14
  const short = n < 65536
  let ref = 0
  for (let i = 0; i < count; i++) {
    ref =
      (ref + (short ? mesh.readUInt16LE(offset) : mesh.readUInt32LE(offset))) % (short ? 65536 : 4294967296)
    if (ref >= n) throw Error('Invalid triangle at ' + x + ' ' + z)
    offset += short ? 2 : 4
  }
  triangles += count / 3
}
assert.equal(offset, mesh.length)
checkSquares(mesh, start, groups)
checkMonuments(mesh, start, groups)
checkBabote(mesh, start, groups)
checkMistral(mesh, start, groups)
checkBallon(mesh, start, groups)
checkVauban(mesh, start, groups)
checkAntigone(mesh, start, groups, meta.transit)
checkPertuisanes(mesh, start, groups)
checkTravel()
checkPassage(mesh, start, groups)
checkCorum(mesh, start, groups)
checkPeyrou(mesh, start, groups)
checkBoulevards(mesh, start, groups, meta.transit)
checkTriangle(mesh, start, groups)
checkJoffre(mesh, start, groups)
checkSaintRoch(mesh, start, groups)
checkMaguelone(mesh, start, groups, meta.transit)
assert.ok(photoVertices > 8000, 'Projected elevations missing')
const rows = read('Montpellier-controles.csv')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((s) => s.split(';'))
assert.equal(rows.length, 4475)
const kept = rows.filter((r) => !r[20])
assert.equal(kept.length, meta.buildings.length)
// Closing the Mercure courtyard at podium height leaves the median
// almost unchanged, but pushes the 90th percentile past four metres.
const mercure = kept.find(([id]) => id === 'B106870')
assert.ok(+mercure[21] > 8000 && Math.abs(+mercure[23]) < 0.5 && +mercure[24] < 2.5, 'Mercure courtyard')
checkFochRoofs(kept)
checkVerdun(mesh, start, groups, kept)
const mirouzeNorth = kept.find(([id]) => id === 'B143505')
assert.ok(
  +mirouzeNorth[15] > 14000 && Math.abs(+mirouzeNorth[23]) <= 0.5 && +mirouzeNorth[24] < 1.8,
  'Pitot north gallery',
)
checkRotonde(mesh, start, groups, kept)
checkMidi(mesh, start, groups, kept)
checkFabre(mesh, start, groups, kept)
await checkSarrail(mesh, start, groups, kept)
checkBonneNouvelle(mesh, start, groups)
checkSully(mesh, start, groups, kept)
checkRepublique(mesh, start, groups, kept)
checkWest(mesh, start, groups, kept)
await checkGarden(kept)
await checkTour()
assert.ok(kept.every((r) => r.slice(15, 19).every((n) => Number(n) > 0)))
assert.deepEqual(kept.map((r) => r[0]).sort(), meta.buildings.map((r) => r[0]).sort())
console.log({
  triangles,
  views: views.length,
  tiles: regions.length,
  buildings: kept.length,
  plates: kept.length * 3,
})

assert.ok(kept.every((r) => r.length === 25 && +r[21] > 0 && Number.isFinite(+r[23]) && +r[24] >= 0))
assert.equal(kept.filter((r) => r[19]).length, 456)
assert.deepEqual(
  kept
    .filter((r) => r[19].includes('Débord ou retrait'))
    .map((r) => r[0])
    .sort(),
  ['B100663', 'B102641', 'B137169', 'B140472', 'B143533'],
)
assert.equal(kept.filter((r) => +r[22] === 0 && Math.abs(+r[23]) <= 1).length, 4182)
for (const [id, faces, p90, median = 0.16] of [
  ['B100663', 34000, 2.3],
  ['B140472', 4000, 0.28],
  ['B143533', 400, 0.35, 0.2],
]) {
  const r = kept.find((row) => row[0] === id)
  assert.equal(r[19], 'Débord ou retrait')
  assert.ok(+r[15] >= faces && Math.abs(+r[23]) < median && +r[24] <= p90, id + ' cantilever or canopy')
}
// The 2020 survey still shows construction at City Roch. Retain its
// original flags alongside the metrics of the replacement geometry.
for (const [id, minFaces, maxP90] of [
  ['B115682', 85000, 9.2],
  ['B115559', 71000, 3.5],
]) {
  const r = kept.find((row) => row[0] === id)
  assert.ok(r && r[19].includes('Altitude') && +r[12] > 10)
  assert.ok(+r[15] >= minFaces && Math.abs(+r[23]) < 0.3 && +r[24] < maxP90, id + ' roof reconstruction')
}
const nSheets = Math.ceil(kept.length / 40)
const report = read('dist/Montpellier-controles.html')
assert.ok(report.includes('index.html#find=') && !report.includes('data:image/webp'))
assert.equal(fs.readdirSync('dist/controles').length, 2 * nSheets)
for (let i = 0; i < 2 * nSheets; i++) {
  const file = 'controles/' + i + '.webp'
  assert.ok(report.includes('"' + file + '"'))
  const { width, height } = await sharp('dist/' + file).metadata()
  assert.equal(width, i < nSheets ? 1920 : 1280)
  assert.equal(height, 1320)
}

// A collapsed courtyard used to cover part of Thessalie. Check roof residuals
// as well as the footprint, since a thin vertical defect may pass either alone.
for (const [id, minFaces, maxP90] of [
  ['B140230', 37000, 1.1],
  ['B140235', 39000, 0.5],
  ['B140255', 15500, 0.45],
  ['B140245', 11800, 0.45],
  ['B140234', 6300, 3.5],
  ['B140240', 13100, 0.3],
  ['B140246', 9700, 0.4],
  ['B140259', 24000, 0.5],
  ['B143503', 7700, 2.4],
  ['B143507', 15000, 0.4],
  ['B145498', 19000, 0.95],
  ['B143433', 700, 0.25],
  ['B143440', 1050, 1.05],
  ['B140081', 60000, 2.2],
  ['B137061', 33000, 2.2],
  ['B106732', 13000, 1.95],
  ['B106729', 3800, 0.5],
  ['B106726', 5800, 0.31],
  ['B106746', 6200, 2],
  ['B106755', 4200, 0.15],
  ['B106774', 5100, 0.2],
  ['B107476', 95000, 0.86],
  ['B107474', 46000, 0.9],
  ['B107472', 34000, 3.2],
  ['B106877', 10000, 0.65],
  ['B106835', 30000, 3.25],
  ['B106858', 200000, 1.75],
  ['B106841', 20000, 0.8],
  ['B106843', 27000, 0.8],
  ['B106836', 18000, 0.7],
  ['B106839', 30000, 0.55],
  ['B106840', 30000, 0.5],
  ['B106842', 26000, 0.78],
  ['B106897', 30000, 0.75],
  ['B106898', 28000, 0.48],
  ['B106903', 18000, 1.35],
  ['B106838', 12000, 0.9],
  ['B106860', 24000, 1.1],
  ['B106864', 35000, 0.65],
  ['B106871', 12000, 0.5],
  ['B106873', 16000, 1.45],
  ['B106874', 22000, 0.5],
  ['B106875', 19000, 1.4],
  ['B106887', 7000, 0.65],
  // Glazing must sit behind the eaves. A second external canopy
  // puts the two market roofs several metres outside the lidar profile.
  ['B106890', 8000, 0.32],
  ['B106900', 6400, 0.42],
  ['B106856', 127000, 1.8],
  // The Pullman pool and the palms above the entrance account for most
  // of the large discrepancies. Check the median as for the other roofs.
  ['B106844', 19000, 7.5],
  ['B107135', 18500, 0.35],
  ['B107139', 25000, 0.35],
  ['B107025', 15500, 0.85],
  ['B107030', 13000, 0.38],
  // Du Guesclin, from the rounded corner to Rue Campan and Rue Baudin.
  ['B140227', 21000, 0.49],
  ['B140192', 7100, 0.5],
  ['B140176', 7600, 0.39],
  ['B140218', 6800, 0.45],
  ['B140175', 7500, 0.63],
  ['B140215', 7500, 0.57],
  ['B140198', 8600, 0.39],
  ['B140212', 1600, 0.8],
  ['B140197', 9300, 0.36],
  ['B140257', 11800, 0.49],
  ['B107188', 2100, 0.34],
  ['B107129', 9600, 1.37],
  ['B106974', 12000, 0.2],
  ['B140306', 50000, 1.5],
  ['B137043', 28000, 0.55],
  ['B107473', 15000, 0.55],
  ['B137060', 2000, 1],
  ['B139043', 70000, 0.75],
  ['B139063', 95000, 1.2],
  ['B142758', 150000, 2.5],
  ['B145523', 26000, 0.75],
  ['B145683', 6300, 3],
  ['B145534', 2200, 0.35],
  ['B106865', 110000, 2.05],
  ['B140272', 24000, 0.35],
  ['B140268', 19000, 0.48],
  ['B140475', 22000, 0.8],
  ['B106734', 28500, 0.35],
  ['B106735', 29000, 0.35],
  ['B106740', 89000, 0.25],
  ['B106725', 23000, 2.8],
  ['B106911', 1000, 0.83],
  ['B140033', 17500, 5.6],
  ['B137086', 40000, 0.95],
  ['B138296', 16500, 0.3],
  ['B138285', 6700, 0.8],
  ['B107491', 8000, 2.7],
  ['B140050', 90000, 0.85],
  ['B140298', 34000, 1.25],
  ['B140277', 25000, 2],
  ['B140293', 5500, 2],
  ['B102808', 10000, 1.62],
  ['B102809', 11000, 2.5],
  ['B102815', 40000, 2.3],
  ['B106899', 5100, 1.7],
  ['B107105', 10000, 0.65],
]) {
  const row = kept.find((r) => r[0] === id)
  assert.ok(row && !row[19], id + ' has unexpected review flags')
  assert.ok(+row[15] >= minFaces, id + ' missing detailed geometry')
  assert.ok(Math.abs(+row[23]) < 0.4 && +row[24] <= maxP90, id + ' upper surface outside reference tolerance')
}
for (const id of [
  'comedie-duo',
  'hotel-midi',
  'midi-fronton',
  'midi-balcons',
  'midi-hugo',
  'midi-portail',
  'midi-retour',
  'monoprix',
  'monoprix-arcades',
  'monoprix-balcons',
  'monoprix-toit',
  'comedie-toits',
  'cafe-rotonde',
  'rotonde-porte',
  'rotonde-marquise',
  'rotonde-tram',
  'rotonde-balcons',
  'rotonde-marechaussee',
  'rotonde-attique',
  'rotonde-toit',
  'verdun-comedie',
  'verdun-pharmacie',
  'verdun-dome',
  'verdun-entree',
  'verdun-terrasses',
  'verdun-vanneau',
  'verdun-entrecote',
  'vanneau-balcons',
  'vanneau-pavage',
  'vanneau-vitrines',
  'vanneau-hotel',
  'vanneau-boussairolles',
  'vanneau-est',
  'vanneau-retour',
  'vanneau-toitures',
  'baudin-angle',
  'baudin-combles',
  'boussairolles',
  'boussairolles-carlier',
  'verdun-diagonal',
  'verdun-sept',
  'verdun-fers',
  'verdun-nord',
  'verdun-toits',
  'verdun-palmiers',
  'verdun-ollivier',
  'verdun-dix-neuf',
  'verdun-impasse',
  'verdun-paisheng',
  'verdun-serane',
  'tour-babote',
  'babote-interieur',
  'hugo-fourche',
  'jardins-medecine',
  'jardins-terrasse',
  'foch-alignement',
  'foch-palais',
  'foch-sol',
  'moliere-opera',
  'opera-etuves',
  'hugo-galerie',
  'prefecture-arriere',
  'prefecture-cambaceres',
  'palais-arriere',
  'palais-vialleton',
  'medecine-parvis',
  'medecine-cour',
  'medecine-saint-pierre',
  'martyrs-haut',
  'prefecture-toit',
  'foch-balcons',
  'martyrs-poste',
  'saint-come',
  'chabaneau',
  'castellane-marche',
  'castellane-loge',
  'gaumont-dome',
  'gaumont-passage',
  'mistral',
  'mistral-pont',
  'monument-aux-morts',
  'esplanade-corum',
  'parvis-jardin',
  'maisons-mermoz',
  'georges-freche',
  'mairie-bassin',
  'corum-entree',
  'corum-auvent',
  'ledru-rollin',
  'quai-peyrou',
  'higher-roch',
  'terrasses-roch',
  'passerelle-comte',
  'entree-joffre',
  'horloge-joffre',
  'passage-joffre',
  'tranchee-joffre',
  'paris-montpellier',
  'enseigne-paris',
  'marquise-paris',
  'paris-soir',
  'maguelone',
  'square-planchon',
  'temple-maguelone',
  'belaroia',
  'gare-saint-roch',
  'nef-saint-roch',
  'tram-saint-roch',
  'quais-saint-roch',
  'portique-gare',
  'pont-sete',
  'gare-sud',
  'office-tourisme',
  'pagezy',
  'passage-milhau',
  'raccord',
  'lycee-joffre',
  'cour-ronde',
  'corum-marches',
  'corum-nord',
  'pavillon-populaire',
  'arc-ouest',
  'arc-est',
  'pont-vialleton',
  'sous-le-pont',
  'grille',
  'louis-xiv',
  'chateau',
  'toits-justice',
  'prefecture',
  'horloge',
  'castellane',
  'toit-castellane',
  'place-castellane',
  'rue-loge',
  'gely',
  'terrasses',
  'martyrs',
  'fleurs',
  'medecine',
  'justice',
  'laissac',
  'licornes',
  'faculte',
  'zinc',
  'sauramps',
  'galerie',
  'sortie-polygone',
  'tremie',
  'milhau',
  'triangle',
  'dalle',
  'allee',
  'bosc',
  'parvis-corum',
  'echelles',
  'pathe',
  'jets-nombre',
  'tram-comedie',
  'porte-eau',
  'ephebes',
  'balcon',
  'rotonde',
  'theatre',
  'rives',
  'facades',
  'guinguettes',
  'juvenal',
  'debouche',
  'oeils',
]) {
  assert.ok(
    views.some((v) => v.id === id),
    id + ' camera missing',
  )
}
