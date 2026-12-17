import {
  readFileSync as read,
  writeFileSync as write,
  cpSync,
  mkdirSync,
  readdirSync,
  existsSync,
  unlinkSync,
} from 'node:fs'
import { build } from 'esbuild'
import { modelParts } from './src/model-parts.js'
const html = read('index.html', 'utf8'),
  css = read('src/style.css', 'utf8')
mkdirSync('dist', { recursive: true })
cpSync('assets', 'dist/assets', { recursive: true, filter: (f) => f !== 'assets/model.bin' })
// Keep each web asset under 25 MiB, including when hosted on a static CDN.
const model = read('assets/model.bin'),
  split = Math.ceil(model.length / modelParts.length)
for (const i of modelParts) {
  const part = model.subarray(i * split, (i + 1) * split)
  if (part.length > 25 * 1024 ** 2) throw Error('Model segment exceeds 25 MiB')
  write('dist/assets/model' + i + '.bin', part)
}
if (existsSync('dist/assets/model.bin')) unlinkSync('dist/assets/model.bin')
const notices =
  read('scripts/photos-credit.txt', 'utf8') +
  '\n' +
  ['three', 'fflate', 'lucide'].map((n) => read('node_modules/' + n + '/LICENSE', 'utf8')).join('\n') +
  ['dm-sans', 'source-serif-4'].map((n) => read('assets/fonts/' + n + '.txt', 'utf8')).join('\n')
write('dist/NOTICES.txt', notices)
const js = (
  await build({
    entryPoints: ['src/main.js'],
    bundle: true,
    write: false,
    format: 'iife',
    minify: true,
    target: 'es2020',
  })
).outputFiles[0].text
write('dist/app.js', js)
write('dist/style.css', css)
write('dist/index.html', html)
if (existsSync('README.md'))
  write(
    'dist/README.md',
    read('README.md', 'utf8')
      .replaceAll('](scripts/', '](derivation/')
      .replaceAll('](Montpellier.html)', '](index.html)'),
  )
for (let file of [
  'Montpellier-controles.csv',
  'Montpellier-places.csv',
  'Montpellier-Gaumont-Avant-Apres.jpg',
  'Montpellier-Fabre-Avant-Apres.jpg',
  'Montpellier-Sully-Avant-Apres.jpg',
  'Montpellier-Ballon-Avant-Apres.jpg',
  'Montpellier-Polygone-Nord-Avant-Apres.jpg',
  'Montpellier-Antigone-Avant-Apres.jpg',
  'Montpellier-Polygone-Sud-Avant-Apres.jpg',
  'Montpellier-Du-Guesclin-Avant-Apres.jpg',
])
  if (existsSync(file)) cpSync(file, 'dist/' + file)
// Keep the offline reports self-contained. On Pages the images are fetched
// independently, including in older comparisons larger than 25 MiB.
function publishReport(file, directory) {
  mkdirSync('dist/' + directory, { recursive: true })
  let index = 0
  const report = read(file, 'utf8')
    .replaceAll('Montpellier.html#', 'index.html#')
    .replace(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g, (_, data) => {
      const path = directory + '/' + index++ + '.webp'
      write('dist/' + path, Buffer.from(data, 'base64'))
      return path
    })
  write('dist/' + file, report)
}
if (existsSync('Montpellier-controles.html')) publishReport('Montpellier-controles.html', 'controles')
if (existsSync('Montpellier-Places.html'))
  write(
    'dist/Montpellier-Places.html',
    read('Montpellier-Places.html', 'utf8').replaceAll('Montpellier.html#', 'index.html#'),
  )
for (const file of readdirSync('.')) {
  const match = /^Montpellier-comparaison(?:-v(\d+))?\.html$/.exec(file)
  if (match) publishReport(file, 'comparaisons/' + (match[1] || 'actuelle'))
}
cpSync('scripts', 'dist/derivation', { recursive: true })
mkdirSync('dist/tests', { recursive: true })
for (const file of [
  'squares.js',
  'mistral.js',
  'ballon.js',
  'vauban.js',
  'pertuisanes.js',
  'corum.js',
  'passage.js',
  'navigation.js',
  'joffre.js',
  'tour.js',
  'playback.js',
  'verdun.js',
  'rotonde.js',
  'fabre.js',
  'sarrail.js',
  'bonne-nouvelle.js',
  'sully.js',
  'republique.js',
  'ledru-rollin.js',
  'botanical.js',
  'perimeter.js',
])
  cpSync('tests/' + file, 'dist/tests/' + file)
cpSync('src', 'dist/src', {
  recursive: true,
  filter: (f) => !f.endsWith('main.js') && !f.endsWith('style.css'),
})
if (!process.argv.includes('--quick')) {
  const encoded = {}
  const encode = (file) => {
    const type =
      { webp: 'image/webp', woff2: 'font/woff2', jpg: 'image/jpeg' }[file.split('.').at(-1)] ||
      'application/octet-stream'
    return 'data:' + type + ';base64,' + read('assets/' + file).toString('base64')
  }
  const offline = html.replace(
    '<link rel="stylesheet" href="style.css">',
    () => '<style>' + css.replace(/assets\/([\w/.\-]+\.(woff2|webp|jpg))/g, (_, f) => encode(f)) + '</style>',
  )
  const emit = (name, compact) =>
    write(
      name,
      offline.replace(
        '<script src="app.js"></script>',
        () =>
          '<script>window.compact=' +
          compact +
          ';window.embedded=' +
          JSON.stringify(encoded) +
          ';' +
          js.replace(/<\/script/gi, '<\\/script') +
          '</script><template>' +
          notices.replaceAll('<', '&lt;') +
          '</template>',
      ),
    )
  for (const f of readdirSync('assets', { recursive: true }))
    if (/\.(webp|jpg|bin)$/.test(f) && !f.startsWith('details/')) encoded[f] = encode(f)
  emit('Montpellier-leger.html', true)
  for (const f of readdirSync('assets/details')) encoded['details/' + f] = encode('details/' + f)
  emit('Montpellier.html', false)
}
// Small entry points for sharing a view locally, without copying the scene.
for (const [name, id, title] of [
  ['Du-Guesclin', 'du-guesclin', 'La station Du Guesclin et Kaelis Comédie'],
  ['Pointe-Boussairolles', 'pointe-boussairolles', 'Le carrefour de Boussairolles et la pointe de la rue Du Guesclin'],
  ['Facades-Du-Guesclin', 'facades-du-guesclin', 'Les balcons et les portails de la rue Du Guesclin'],
  ['Campan', 'campan', 'Les jardins et la petite maison à l’angle de la rue Campan'],
  ['Pont-Juvenal', 'pont-juvenal', 'Le passage sous le viaduc de l’avenue du Pont Juvénal'],
  ['Cite-Benoit-Sud', 'cite-benoit-sud', 'Les maisons de la rue Cité-Benoît face au quai'],
  ['Quai-Du-Guesclin', 'quai-du-guesclin', 'Le quai de la station Du Guesclin'],
  ['Polygone-Sud', 'polygone-sud', 'Le Polygone côté tour'],
  ['Tour-Polygone', 'tour-polygone', 'La tour du Polygone et la Banque Populaire'],
  ['Pullman', 'pullman', 'La façade vitrée du Pullman et sa terrasse'],
  ['Pertuisanes', 'pertuisanes', 'La rue des Pertuisanes et le parking du Polygone'],
  ['Cite-Benoit', 'cite-benoit', 'Les maisons de la rue Cité-Benoît'],
  ['Viaduc-Polygone', 'viaduc-polygone', 'Les voies sous le viaduc du Polygone'],
  ['Antigone-Ouest', 'antigone-ouest', 'Du Polygone au Millénaire'],
  ['Paul-Bec', 'paul-bec', 'La place Paul-Bec et les Échelles de la Ville'],
  ['Nombre-Corniches', 'nombre-corniches', 'Les corniches du Nombre d’Or'],
  ['Nombre-Fontaine', 'nombre-fontaine', 'Les jets et les terrasses du Nombre d’Or'],
  ['Millenaire-Passage', 'millenaire-passage', 'Du Millénaire au Nombre d’Or'],
  ['Quai-Antigone', 'quai-antigone', 'La station Antigone et le parvis des Échelles'],
  ['Boulevard-Antigone', 'boulevard-antigone', 'Le boulevard d’Antigone et sa contre-allée'],
  ['Antigone-Bureaux', 'antigone-bureaux', 'Les bureaux entre le boulevard et Montmorency'],
  ['Halles-Antigone', 'halles-antigone', 'Les halles du côté de Léon-Blum'],
  ['Quai-Blum', 'quai-blum', 'Le tram à Léon-Blum'],
  ['Polygone-Nord', 'polygone-nord', 'Le côté nord du Polygone'],
  ['Place-Vauban', 'place-vauban', 'La place Vauban et le jardin en contrebas'],
  ['Valencay', 'valencay', 'La façade de l’hôtel et la rue de Valençay'],
  ['Aguesseau', 'aguesseau', 'La place d’Aguesseau et les coupoles'],
  ['Francis-Ponge', 'francis-ponge', 'La tour de l’ancienne mairie, place Francis-Ponge'],
  ['Spirale', 'spirale', 'Le Mercure et la rue de la Spirale'],
  ['Mercure-Cour', 'mercure-cour', 'La cour intérieure du Mercure'],
  ['Vauban-Rue', 'vauban-rue', 'La traversée de Vauban depuis le boulevard'],
  ['Montmorency', 'montmorency', 'Le giratoire de Montmorency et la descente de Valençay'],
  ['Jeu-de-Ballon', 'jeu-de-ballon', 'La rue du Jeu de Ballon derrière Sauramps'],
  ['Ballon-Cour', 'ballon-cour', 'La cour et les façades arrière de Mistral'],
  ['Ballon-Pont', 'ballon-pont', 'Le pont au droit des Galeries'],
  ['Ballon-Chaussee', 'ballon-chaussee', 'La montée de la rue du Jeu de Ballon'],
  ['Quai-Palladium', 'quai-palladium', 'Le passage sous la terrasse de Sauramps'],
  ['Ballon-Voies', 'ballon-voies', 'La façade sur les voies ferrées'],
  ['Maison-Mandela', 'maison-mandela', 'La Maison Nelson-Mandela'],
  ['Sully', 'sully', 'Le jardin de l’hôtel de Sully'],
  ['Sully-Passerelle', 'boulet', 'De l’allée Paul-Boulet au jardin'],
  ['Sully-Fontaine', 'sully-fontaine', 'La fontaine du jardin de Sully'],
  ['Sully-Colonnade', 'sully-colonnade', 'La colonnade du jardin'],
  ['Sully-Mansarde', 'sully-mansarde', 'Les ardoises de l’hôtel de Sully'],
  ['Sully-Terrasse', 'sully-terrasse', 'La terrasse et le rempart'],
  ['Fabre-Route', 'montpellieret-chaussee', 'Le raccord de Sarrail à Bonne-Nouvelle'],
  ['Fabre-Chaussee', 'bonne-parvis', 'La chaussée devant le musée Fabre'],
  ['Corum-Virage', 'bonne-virage', 'Le virage du Corum'],
  ['Gaumont-Parvis', 'gaumont-parvis', 'Du boulevard Sarrail à la Comédie'],
  ['Gaumont-Platane', 'gaumont-platane', 'Le platane du boulevard Sarrail'],
  ['Gaumont-Acces', 'gaumont-acces', 'L’accès des deux-roues'],
  ['Sarrail', 'sarrail', 'Boulevard Sarrail et centre Rabelais'],
  ['Sarrail-Augustins', 'sarrail-augustins', 'Les balcons de la rue des Augustins'],
  ['Sarrail-Cabrieres', 'sarrail-hotel', 'La loggia de l’hôtel de Cabrières'],
  ['Sarrail-Granier', 'sarrail-granier', 'L’immeuble Granier'],
  ['Sarrail-Coq', 'sarrail-coq', 'Le coq du cinématographe'],
  ['Sarrail-Boris', 'sarrail-boris', 'La façade de Chez Boris'],
  ['Sarrail-Loggias', 'sarrail-moderne', 'Les loggias et le mur-rideau'],
  ['Fabre', 'fabre', 'Musée Fabre'],
  ['Fabre-Bruyas', 'fabre-galerie', 'La galerie Bruyas côté Esplanade'],
  ['Fabre-Bourdon', 'fabre-bourdon', 'Le mur de lumière de la cour Bourdon'],
  ['Fabre-Toits', 'fabre-plan', 'Les toits et les cours du musée'],
  ['Fabre-Portail', 'fabre-portail', 'Le portail de la cour Soulages'],
  ['Fabre-Parvis', 'fabre-buren', 'La Portée de Daniel Buren'],
  ['Charles-Amans', 'charles-amans', 'Les sept façades de Charles-Amans'],
  ['Amans-Lucarnes', 'amans-lucarnes', 'Les lucarnes de Charles-Amans'],
  ['Amans-Baudin', 'amans-baudin', 'Le balcon de l’angle Baudin'],
  ['Amans-Huit', 'amans-huit', 'La façade du 8 rue Charles-Amans'],
  ['Amans-Retour', 'amans-retour', 'Le retour vers le Triangle'],
  ['Pitot', 'pitot', 'Du Peyrou au Jardin des plantes'],
  ['Mirouze', 'mirouze', 'Place Jacques-Mirouze'],
  ['Banque-Populaire', 'banque-populaire', 'Banque Populaire · Place de la Comédie'],
  ['Jardin-des-Plantes', 'jardin-des-plantes', 'Jardin des plantes'],
  ['Orangerie', 'orangerie', 'L’Orangerie'],
  ['Noria', 'noria-sud', 'La noria sud'],
  ['Lotus', 'lotus', 'Le bassin aux nélombos'],
  ['Serre-Martins', 'serre-martins', 'La serre Martins'],
  ['Portail-Sud', 'portail-sud', 'Le portail d’honneur'],
  ['Poitevine', 'poitevine', 'L’entrée de la rue Poitevine'],
  ['Lunas', 'lunas-jardin', 'Le jardin de l’hôtel de Lunas'],
  ['Babote-Carrefour', 'babote-carrefour', 'Le carrefour de la Babote'],
  ['Rue-Pagezy', 'pagezy-rue', 'La rue Pagézy'],
  ['Belaroia-Levat', 'pagezy-levat', 'Face au Belaroïa'],
  ['Ferry-Pagezy', 'ferry-pagezy', 'Rue Jules-Ferry et Belaroïa'],
  ['Poitevine-Valfere', 'poitevine-valfere', 'Le 9 rue Poitevine'],
  ['Vialleton-Pont', 'vialleton-pont', 'Le pont du Peyrou depuis Vialleton'],
  ['Jules-Ferry-Courbe', 'ferry-courbe', 'Le tournant de la rue Jules-Ferry'],
  ['Republique-Trottoir', 'republique-trottoir', 'Le trottoir de la République'],
  ['Ledru-Rollin', 'ledru-perspective', 'Le boulevard Ledru-Rollin'],
  ['Vialleton-Facades', 'vialleton-jardins', 'Les maisons de Vialleton'],
  ['Pagezy', 'rotonde-pagezy', 'La rotonde du 16 rue de la République'],
  ['Republique', 'republique-alignement', 'Rue de la République'],
  ['Republique-Gare', 'republique-gare', 'La brasserie face à la gare'],
  ['Republique-Laissac', 'republique-laissac', 'L’angle des Halles Laissac'],
  ['Jeu-de-Paume', 'paume-persiennes', 'Boulevard du Jeu de Paume'],
  ['Jeu-de-Paume-28', 'paume-fronton', '28 boulevard du Jeu de Paume'],
  ['Eglise-Saint-Roch', 'roch', 'Église Saint-Roch'],
  ['Saint-Roch-Parvis', 'parvis-roch', 'Place Saint-Roch'],
  ['Joffre', 'lycee-joffre', 'Lycée Joffre'],
  ['Joffre-Nord', 'citadelle', 'Les annexes nord du lycée Joffre'],
  ['Joffre-Cour', 'cour-joffre', 'La cour d’honneur du lycée Joffre'],
  ['Joffre-Bassin', 'joffre-bassin', 'Le bassin en demi-lune'],
  ['Joffre-Arriere', 'joffre-sport', 'Le parvis du gymnase'],
  ['Comedie-Duo', 'comedie-duo', 'De part et d’autre de la Rotonde'],
  ['Grand-Hotel', 'hotel-midi', 'Grand Hôtel du Midi'],
  ['Midi-Fronton', 'midi-fronton', 'La mosaïque du Grand Hôtel du Midi'],
  ['Midi-Balcons', 'midi-balcons', 'Les balustres du Grand Hôtel'],
  ['Midi-Hugo', 'midi-hugo', 'L’hôtel sur le boulevard Victor Hugo'],
  ['Midi-Entree', 'midi-portail', 'L’entrée du Grand Hôtel'],
  ['Midi-Retour', 'midi-retour', 'Le retour du Midi sur la Maréchaussée'],
  ['Monoprix', 'monoprix', 'Monoprix • Place de la Comédie'],
  ['Monoprix-Arcades', 'monoprix-arcades', 'Les arcades de Maguelone'],
  ['Monoprix-Balcons', 'monoprix-balcons', 'Les balcons du Monoprix'],
  ['Monoprix-Toit', 'monoprix-toit', 'Les toits du Monoprix'],
  ['Comedie-Toits', 'comedie-toits', 'Les trois angles de la Comédie'],
  ['Cafe-Rotonde', 'cafe-rotonde', 'L’ancien café de la Rotonde'],
  ['Rotonde-Entree', 'rotonde-porte', 'La porte de la Rotonde'],
  ['Rotonde-Marquise', 'rotonde-marquise', 'La marquise du 1 rue de Maguelone'],
  ['Rotonde-Tram', 'rotonde-tram', 'La façade côté tramway'],
  ['Rotonde-Balcons', 'rotonde-balcons', 'Les deux balcons de la Rotonde'],
  ['Rotonde-Marechaussee', 'rotonde-marechaussee', 'Le retour rue de la Maréchaussée'],
  ['Rotonde-Attique', 'rotonde-attique', 'Les frontons et l’attique'],
  ['Rotonde-Toit', 'rotonde-toit', 'La couverture de la Rotonde'],
  ['Verdun', 'verdun-comedie', 'Le sud de la Comédie'],
  ['Verdun-Pharmacie', 'verdun-pharmacie', 'La rotonde de la pharmacie'],
  ['Entrecote', 'verdun-entrecote', 'L’Entrecôte à l’angle des deux rues'],
  ['Vanneau', 'vanneau-pavage', 'Le pavage de la rue Vanneau'],
  ['Vanneau-Hotel', 'vanneau-hotel', 'L’ancien hôtel de la rue Boussairolles'],
  ['Vanneau-Toits', 'vanneau-toitures', 'Les toitures de la rue Vanneau'],
  ['Baudin-Toits', 'baudin-combles', 'Les combles du côté de Baudin'],
  ['Diagonal', 'verdun-diagonal', 'Le cinéma Diagonal'],
  ['Verdun-Sept', 'verdun-sept', 'Les arcades du 7 rue de Verdun'],
  ['Verdun-Toits', 'verdun-toits', 'De la Comédie aux toits de Verdun'],
  ['Verdun-Ollivier', 'verdun-ollivier', 'La rencontre des rues Ollivier et du Clos René'],
  ['Verdun-33', 'verdun-paisheng', 'Les balcons arrondis du 33 rue de Verdun'],
  ['Babote', 'tour-babote', 'La tour de la Babote'],
  ['Babote-Square', 'babote-interieur', 'La tour depuis le square'],
  ['Hugo-Diderot', 'hugo-fourche', 'Au débouché de la trémie'],
  ['Jardins', 'jardins-medecine', 'Les jardins face à la faculté'],
  ['Petit-Jardin', 'jardins-terrasse', 'La terrasse du Petit Jardin'],
  ['Rue-Foch', 'foch-alignement', 'Dans l’axe de l’Arc'],
  ['Foch-Dome', 'foch-palais', 'Le dôme face au palais'],
  ['Foch-Sol', 'foch-sol', 'Le pavage de la rue Foch'],
  ['Opera', 'moliere-opera', 'Place Molière et Opéra Comédie'],
  ['Etuves', 'opera-etuves', 'Opéra côté rue des Étuves'],
  ['Hugo', 'hugo-galerie', 'Boulevard Victor Hugo'],
  ['Prefecture-Arriere', 'prefecture-arriere', 'Rue Bonnier-d’Alco'],
  ['Prefecture-Portail', 'prefecture-cambaceres', 'Hôtel de Ganges'],
  ['Tribunal', 'palais-arriere', 'Le palais de justice et l’ancienne prison'],
  ['Vialleton', 'palais-vialleton', 'Le palais de justice depuis Vialleton'],
  ['Medecine', 'medecine-parvis', 'Le parvis de la faculté de médecine'],
  ['Cloitre', 'medecine-cour', 'La cour d’honneur de la faculté de médecine'],
  ['Saint-Pierre', 'medecine-saint-pierre', 'Les deux niveaux du parvis Saint-Pierre'],
  ['Martyrs', 'martyrs-haut', 'Place des Martyrs de la Résistance'],
  ['Prefecture', 'prefecture-toit', 'Pavillon de la préfecture'],
  ['Foch', 'foch-balcons', 'Les balcons de la rue Foch'],
  ['Chabaneau', 'chabaneau', 'Fontaine de la préfecture'],
  ['Saint-Come', 'saint-come', 'Place Saint-Côme'],
  ['Castellane', 'castellane-marche', 'Place Castellane'],
  ['Gaumont', 'gaumont-passage', 'Passage du Gaumont'],
  ['Mistral', 'mistral', 'Avenue Frédéric-Mistral'],
  ['Esplanade', 'esplanade-corum', 'Esplanade et Corum'],
  ['Mermoz', 'maisons-mermoz', 'Maisons de l’avenue Jean-Mermoz'],
]) {
  const link = (base) => `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${title}</title>
  <meta http-equiv="refresh" content="0;url=${base}#${id}"><a href="${base}#${id}">${title} en 3D</a></html>`
  const filename = 'Montpellier-' + name + '.html'
  if (!process.argv.includes('--quick')) write(filename, link('Montpellier.html'))
  write('dist/' + filename, link('index.html'))
}
