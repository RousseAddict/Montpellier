import fs from 'node:fs'
import { views } from '../src/views.js'
import { sites } from '../src/square-sites.js'

const cameras = {
  'Martyrs de la Résistance': 'martyrs-haut',
  'Marché aux Fleurs': 'marche-fleurs-haut',
  Chabaneau: 'chabaneau',
  'Jean Jaurès': 'jean-jaures-loge',
  Canourgue: 'canourgue-allees',
  Castellane: 'castellane-marche',
  'Saint-Roch': 'parvis-roch',
  'Saint-Ravy': 'saint-ravy',
  'Saint-Côme': 'saint-come',
  'Sainte-Anne': 'sainte-anne',
  'Petit Scel': 'petit-scel',
  'Chapelle Neuve': 'chapelle-neuve',
  'Notre-Dame': 'notre-dame',
  Pétrarque: 'petrarque',
  'Saint-Pierre': 'saint-pierre',
  Arts: 'place-arts',
  'Colette Richarme': 'colette-richarme',
  Molière: 'moliere-opera',
  Château: 'chateau-palais',
  Babote: 'tour-babote',
  Comédie: 'comedie',
  Giral: 'giral',
  'Royale du Peyrou': 'promenade',
}
const rows = fs
  .readFileSync('Montpellier-places.csv', 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) => line.split(';'))
const issues = new Map(
  fs
    .readFileSync('Montpellier-controles.csv', 'utf8')
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const r = line.split(';')
      return [r[0], r[19]]
    }),
)
const cards = [
  ['comedie-duo', 'Autour de la Rotonde'],
  ['hotel-midi', 'Grand Hôtel du Midi'],
  ['monoprix', 'Monoprix de la Comédie'],
  ['cafe-rotonde', 'L’ancien café de la Rotonde'],
  ['rotonde-marquise', 'La marquise de Maguelone'],
  ['rotonde-toit', 'La couverture en zinc'],
  ['verdun-entrecote', 'L’angle de Vanneau'],
  ['verdun-comedie', 'Le sud de la Comédie'],
  ['vanneau-pavage', 'La rue Vanneau'],
  ['tour-babote', 'La tour de la Babote'],
  ['jardins-medecine', 'Les jardins face à la faculté'],
  ['foch-alignement', 'La rue Foch'],
  ['moliere-opera', 'La place Molière'],
  ['chateau-palais', 'La place du Château'],
  ['medecine-parvis', 'Le parvis de la faculté'],
  ['prefecture-toit', 'Le toit de la préfecture'],
  ['martyrs-parvis', 'La fontaine et le parvis'],
  ['foch-balcons', 'Les angles de la rue Foch'],
]
const html = fs
  .readFileSync('scripts/square-guide.html', 'utf8')
  .replace('__CARDS__', () =>
    cards
      .map(([id, label]) => {
        const image = fs.readFileSync('assets/views/' + id + '.webp').toString('base64')
        return (
          '<a href="Montpellier.html#' +
          id +
          '"><img alt="" width="1280" height="800" src="data:image/webp;base64,' +
          image +
          '"><strong>' +
          label +
          ' ↗</strong></a>'
        )
      })
      .join(''),
  )
  .replace('__PLACES__', () =>
    rows
      .map((row, index) => {
        const [name, , , soil, , , , count, edited, , , , flags] = row
        if (sites[index].name !== name) throw Error(name)
        const id = cameras[name]
        if (id && !views.some((v) => v.id === id)) throw Error('Unrecognized view ' + id)
        const target = id || 'place=' + encodeURIComponent(name)
        const warning = flags
          .split(' ')
          .filter(Boolean)
          .map(
            (code) =>
              '<a href="Montpellier.html#find=' + code + '">' + code + ' · ' + issues.get(code) + '</a>',
          )
          .join(' ')
        return (
          '<tr><th scope="row"><a href="Montpellier.html#' +
          target +
          '">' +
          name +
          ' ↗</a></th><td>' +
          soil +
          '</td><td>' +
          edited +
          ' / ' +
          count +
          '</td><td>' +
          (warning || '—') +
          '</td></tr>'
        )
      })
      .join(''),
  )
fs.writeFileSync('Montpellier-Places.html', html)
