import fs from 'node:fs'
import sharp from 'sharp'
import { views } from '../src/views.js'
import { closeups } from '../src/closeups.js'

// Same eye, lens, lighting and viewport in both versions. The original renders
// are stored by stable ID to keep the comparison independent of gallery order.
const references = {
  14: 'https://panoramax.ign.fr/#focus=pic&pid=cc66ffd4-c3a5-402b-bd51-5131b108f08d&yaw=279&pitch=15&fov=100',
  37: 'https://panoramax.ign.fr/#focus=pic&pid=d154c87c-4d9e-40b5-a1a5-73d7771523e1&yaw=279&pitch=15&fov=100',
  52: 'https://panoramax.ign.fr/#focus=pic&pid=a3b0f8ae-ddb1-4787-997e-b8c229c445f9&yaw=279&pitch=15&fov=100',
  65: 'https://panoramax.ign.fr/#focus=pic&pid=e20721a8-48b7-4a52-ba44-8b394244640d&yaw=279&pitch=15&fov=100',
  86: 'https://panoramax.ign.fr/#focus=pic&pid=d57df2d6-0c89-46ff-a548-72b686c30610&yaw=279&pitch=15&fov=100',
  103: 'https://panoramax.ign.fr/#focus=pic&pid=a85b7c7d-d612-484e-b92f-235c1ea9908d&yaw=279&pitch=15&fov=100',
  127: 'https://panoramax.ign.fr/#focus=pic&pid=1eccaae0-9d1a-40bd-9cd7-6231086a576d&yaw=279&pitch=15&fov=100',
  path: 'https://commons.wikimedia.org/wiki/File:Centre_Rabelais_-_Montpellier_(FR34)_-_2021-07-12_-_3.jpg',
  coq: 'https://commons.wikimedia.org/wiki/File:Centre_Rabelais_-_Montpellier_(FR34)_-_2021-07-12_-_1.jpg',
  hotel: 'https://commons.wikimedia.org/wiki/File:Montpellier_Boulevard_Sarrail_3.jpg',
  granier:
    'https://www.culture.gouv.fr/Media/Regions/Drac-Occitanie/Files/Doc-Ressources-documentaires/Doc-Publications/Doc-collection-DUO/Patrimoine-protege/Eglise-Saint-Roch-de-Montpellier#page=30',
}
const pairs = [
  [
    'sarrail',
    'Du tabac aux balcons du 31, les deux parcelles du cinématographe Pathé partagent une seule façade Art nouveau.',
    'path',
  ],
  [
    'sarrail-augustins',
    'Les balcons tournent au-dessus de la rue des Augustins. Au 17, un bow-window s’inscrit entre deux travées étroites.',
    86,
  ],
  [
    'sarrail-hotel',
    'Six colonnes cannelées encadrent les cinq baies centrales de la loggia de l’hôtel de Cabrières-Sabatier d’Espeyran.',
    'hotel',
  ],
  [
    'sarrail-montpellieret',
    'La loggia s’ouvre aussi du côté du musée. Les soupiraux et les bandeaux de pierre tournent à l’angle.',
    14,
  ],
  [
    'sarrail-granier',
    'Quatre travées, une porte cochère, des pilastres cannelés et un comble à la Mansart reprennent l’élévation de Cassan.',
    'granier',
  ],
  [
    'sarrail-consoles',
    'Les consoles soutiennent trois balcons filants. Les ouvertures plus petites du dernier étage suivent le rythme des garde-corps.',
    37,
  ],
  [
    'sarrail-coq',
    'Le coq, les volutes et les guirlandes sont interprétés en relief au-dessus des trois portes du centre Rabelais.',
    'coq',
  ],
  [
    'sarrail-commerces',
    'Les deux petites devantures en décalage précèdent les deux grands balcons aux angles arrondis du 23.',
    52,
  ],
  [
    'sarrail-cafe',
    'La couverture en saillie protège les baies du café. Le trottoir se prolonge jusqu’à la traversée des Augustins.',
    65,
  ],
  [
    'sarrail-boris',
    'La vitrine sous store rouge, le balcon bombé et les deux grandes portes-fenêtres latérales reprennent la composition du 17.',
    86,
  ],
  [
    'sarrail-moderne',
    'La profondeur des loggias contraste avec la trame verticale de la façade vitrée voisine.',
    103,
  ],
  [
    'sarrail-gaumont',
    'Au 7, trois grandes arcades surmontent le rez-de-chaussée. Les deux balcons longent la façade côté Esplanade.',
    127,
  ],
]
const names = new Map([
  ...views.map(({ id, name }) => [id, name]),
  ...closeups.map(([id, , name]) => [id, name]),
])
const source = (id) => '.cache/sarrail/v24/' + id + '.jpg'
const before = ([id]) => '.cache/sarrail/v23/' + id + '.jpg'
const embed = async (path) =>
  'data:image/webp;base64,' +
  (await sharp(path).resize(1440).webp({ quality: 87 }).toBuffer()).toString('base64')
const data = []
for (const pair of pairs) {
  const [i, note, ref] = pair,
    id = i,
    name = names.get(id)
  data.push({
    name,
    id,
    note,
    reference: references[ref],
    old: await embed(before(pair)),
    new: await embed(source(i)),
    bareOld: await embed('.cache/sarrail/winter23/' + i + '.jpg'),
    bareNew: await embed('.cache/sarrail/winter24/' + i + '.jpg'),
  })
}
const html = fs.readFileSync('scripts/compare.html', 'utf8').replace('__PAIRS__', () => JSON.stringify(data))

fs.writeFileSync('Montpellier-comparaison.html', html)
const label = (txt, w, h, size, col = '#faf2dd') =>
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
      w +
      '" height="' +
      h +
      '"><text x="0" y="' +
      (h - 7) +
      '" font-family="Helvetica, Arial, sans-serif" font-size="' +
      size +
      '" fill="' +
      col +
      '">' +
      txt +
      '</text></svg>',
  )
const bg = (width, height) => sharp({ create: { width, height, channels: 3, background: '#12232b' } })
const top = []
const W = 1080,
  H = 675
for (let i of [0, 1]) {
  top.push({
    input: label(
      i
        ? 'APRÈS   /   MONTPELLIER  24    ·    SANS FEUILLAGE'
        : 'AVANT   /   MONTPELLIER  23    ·    SANS FEUILLAGE',
      W,
      52,
      29,
      '#ffe3ae',
    ),
    top: 11,
    left: 32 + i * (W + 16),
  })
}
const rows = [0, 2, 4, 8, 9, 10]
for (let [k, t] of rows.entries()) {
  const pair = pairs[t],
    i = pair[0],
    y = 74 + k * (H + 72)
  top.push({ input: label(names.get(i), W, 43, 33), top: y, left: 32 })
  for (let [j, file] of [
    '.cache/sarrail/winter23/' + i + '.jpg',
    '.cache/sarrail/winter24/' + i + '.jpg',
  ].entries())
    top.push({
      input: await sharp(file).resize(W, H).jpeg({ quality: 97 }).toBuffer(),
      left: 32 + j * (W + 16),
      top: y + 54,
    })
}
await bg(W * 2 + 80, 95 + rows.length * (H + 72))
  .composite(top)
  .jpeg({ quality: 93 })
  .toFile('Montpellier-comparaison.jpg')
const grid = []
for (let [k, [i]] of pairs.entries()) {
  const x = 18 + (k % 3) * 822,
    y = 18 + Math.floor(k / 3) * 562
  grid.push({ input: await sharp(source(i)).resize(804).jpeg({ quality: 97 }).toBuffer(), left: x, top: y })
  grid.push({ input: label(names.get(i), 800, 37, 26), left: x, top: y + 505 })
}
await bg(2484, 18 + Math.ceil(pairs.length / 3) * 562)
  .composite(grid)
  .jpeg({ quality: 93 })
  .toFile('Montpellier-vues.jpg')
