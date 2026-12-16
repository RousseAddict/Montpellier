import fs from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { old, inside } from './bounds.mjs'

// The address is a nearby landmark for orientation. The source lots and
// addresses need not describe the same building or the same entrance.
const { addr } = JSON.parse(gunzipSync(fs.readFileSync('assets/places.bin')))
const byCell = new Map()
for (const entry of addr) {
  const [, x, z] = entry,
    key = Math.floor(x / 35) + ',' + Math.floor(z / 35)
  if (!byCell.has(key)) byCell.set(key, [])
  byCell.get(key).push(entry)
}
function nearby(x, z) {
  let best = 35,
    label = ''
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      const key = Math.floor(x / 35) + i + ',' + (Math.floor(z / 35) + j)
      for (let [name, u, v] of byCell.get(key) || []) {
        const d = Math.hypot(u - x, v - z)
        if (d < best) {
          best = d
          label = name
        }
      }
    }
  return label
}
const { stats, rows } = JSON.parse(fs.readFileSync('.cache/pass3.json'))
const table = [
  [
    'Identifiant',
    'X_L93_m',
    'Y_L93_m',
    'Surface_m2',
    'Cadastre_pct',
    'BD_TOPO_pct',
    'Source_BD_TOPO',
    'Etages_BD_TOPO',
    'Murs_avec_etages',
    'Toits',
    'Echantillons_LiDAR',
    'Contour_seul',
    'Mediane_LiDAR_moins_releve_m',
    'Ajustement_m',
    'Ecart_apres_ajustement_m',
    'Triangles',
    'Pixels_dessus',
    'Pixels_SO',
    'Pixels_NE',
    'Points_a_verifier',
    'Motif_exclusion',
    'Maillage_points_LiDAR',
    'Maillage_contour_seul',
    'Mediane_LiDAR_moins_maillage_m',
    'Maillage_P90_ecart_absolu_m',
  ],
]
const records = []
for (const o of rows) {
  const {
    id,
    x,
    z,
    area,
    cadastre,
    ign,
    match,
    floors,
    levels,
    roofFaces,
    samples,
    edgeOnly,
    median,
    adjust,
    residual,
    triangles,
    pixels,
    flags,
    omit,
    i,
  } = o
  table.push([
    id,
    (771000 + x).toFixed(2),
    (6279200 - z).toFixed(2),
    area,
    cadastre,
    ign,
    match,
    floors || '',
    levels,
    roofFaces,
    samples,
    edgeOnly ? 1 : 0,
    median,
    adjust,
    residual,
    triangles,
    ...(pixels || ['', '', '']),
    flags?.join(' / '),
    omit,
    o.finalCount,
    omit ? '' : +o.finalEdge,
    o.finalMedian,
    o.finalQ90,
  ])
  if (!omit)
    records.push({
      id,
      i,
      area,
      district: x < 75 && inside(x, z, old),
      nearby: nearby(x, z),
      cadastre,
      ign,
      floors: levels ? floors : 0,
      samples,
      residual,
      adjust,
      flags,
      edgeOnly,
      finalCount: o.finalCount,
      finalMedian: o.finalMedian,
      finalQ90: o.finalQ90,
      finalEdge: o.finalEdge,
    })
}
fs.writeFileSync(
  'Montpellier-controles.csv',
  '\ufeff' + table.map((line) => line.join(';')).join('\r\n') + '\r\n',
)
const loadPlates = (folder) =>
  Array.from(
    { length: Math.ceil(records.length / 40) },
    (_, i) =>
      'data:image/webp;base64,' + fs.readFileSync('.cache/' + folder + '/' + i + '.webp').toString('base64'),
  )
const html = fs
  .readFileSync('scripts/report.html', 'utf8')
  .replace('__RECORDS__', () => JSON.stringify(records).replaceAll('<', '\\u003c'))
  .replace('__STATS__', JSON.stringify(stats))
  .replace('__SHEETS__', () => JSON.stringify(loadPlates('sheets')))
  .replace('__COMPARISONS__', () => JSON.stringify(loadPlates('comparisons')))
fs.writeFileSync('Montpellier-controles.html', html)
