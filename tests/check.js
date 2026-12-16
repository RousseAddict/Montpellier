export async function check(page, url, options = {}) {
  const errors = []
  const verify = (value, msg) => {
    if (!value) throw Error(msg)
  }
  const ready = () => page.waitForSelector('body[data-ready]', { timeout: 25000 })
  const heading = () => page.locator('h1').innerText()
  const click = (key) => page.locator('#' + key).click({ timeout: 3200 })
  const problem = (e) => errors.push(String(e))
  const log = (msg) => {
    if (msg.type() === 'error') errors.push(msg.text().slice(0, 180))
  }
  page.on('pageerror', problem)
  page.on('console', log)
  try {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(url)
    await ready()
    verify(await page.locator('#city').isVisible(), 'WebGL failed')
    verify((await heading()).includes('Région'), 'Missing arch')
    verify((await page.locator('#grid button').count()) === 388, 'Incomplete gallery')
    verify((await page.locator('#rail button').count()) === 46, 'Incomplete tour')
    if (!options.compact) await page.waitForSelector('#city[data-tile=ready]', { timeout: 8000 })
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll('#rail img')).every((i) => i.naturalWidth > 0),
    )
    await click('next')
    verify((await heading()).includes('Arbre Blanc'), 'Next failed')
    await click('prev')
    await click('browse')
    await page.locator('#filters button').filter({ hasText: 'Comédie' }).click()
    await page.locator('#grid').getByRole('button', { name: 'Place de la Comédie', exact: true }).click()
    verify((await heading()).includes('Place de la Comédie'), 'Place de la Comédie')
    await click('browse')
    await page.locator('#grid button').filter({ hasText: 'Rotonde de la Comédie' }).click()
    verify(page.url().endsWith('#rotonde'), 'Rotunda camera')
    await click('next')
    verify(page.url().endsWith('#theatre'), 'Opera camera')
    await click('minus')
    await click('reset')
    await click('browse')
    await page.locator('#grid button').filter({ hasText: 'Les immeubles du Lez' }).click()
    verify(page.url().endsWith('#rives'), 'Riverfront camera')
    await click('light')
    await page.locator('#lights button').nth(3).click()
    verify((await page.locator('#light').textContent()).includes('Blue hour'), 'lighting')
    await click('labels')
    await click('flat')
    await page.waitForFunction(() => document.querySelector('#flat').textContent === '3D')
    await click('plus')
    await click('minus')
    await click('reset')
    await click('tram')
    await page.locator('#lines button').nth(3).click()
    await page.locator('#stations').selectOption({ label: 'Port Marianne' })
    verify((await heading()) === 'Port Marianne' && page.url().includes('#tram='), 'station selection')
    await click('closeTram')
    await page.keyboard.press('Escape')
    await page.setViewportSize({ width: 390, height: 844 })
    await click('searchBtn')
    await page.locator('#search').fill('12 rue de la loge')
    await page.locator('#search').press('Enter')
    await page.waitForSelector('#pin:not([hidden])', { timeout: 3200 })
    verify((await heading()).startsWith('12 Rue de la Loge'), 'phone search')
    await click('browse')
    await page.locator('#grid button').filter({ hasText: 'Verrière du Polygone' }).click()
    verify((await heading()).includes('Polygone'), 'Polygone')
    await click('browse')
    await page.locator('#filters button').filter({ hasText: 'Antigone' }).click()
    await page.locator('#grid button').filter({ hasText: 'Les Échelles de la Ville' }).click()
    verify((await heading()).includes('Échelles') && page.url().endsWith('#echelles'), 'East entrance')
    await click('next')
    verify((await heading()).includes('Gaumont'), 'Cinema')
    await click('browse')
    for (const [name, count] of [
      ['Gare → Peyrou', 13],
      ['Corum', 16],
      ['Esplanade', 31],
      ['Mairie', 9],
      ['Places', 30],
      ['Monuments', 100],
      ['Jardin des plantes', 6],
      ['Verdun et Vanneau', 30],
    ]) {
      await page.locator('#filters button').filter({ hasText: name }).click()
      verify((await page.locator('#grid button:visible').count()) === count, name + ' gallery collection')
    }
    await page.locator('#filters button').filter({ hasText: 'Saint-Roch' }).click()
    verify((await page.locator('#grid button:visible').count()) === 23, 'Saint-Roch filter')
    await page.locator('#grid button').filter({ hasText: 'Le temple protestant' }).click()
    for (const [query, hash] of [
      ['jardin botanique', 'jardin-des-plantes'],
      ['espace pitot', 'pitot'],
      ['les sept façades de charles amans', 'charles-amans'],
      ['centre rabelais', 'sarrail'],
      ['chez boris', 'sarrail-augustins'],
      ['musée fabre', 'fabre'],
      ['galerie bruyas', 'fabre-galerie'],
      ['cour bourdon', 'fabre-bourdon'],
      ['lucarnes de charles amans', 'amans-lucarnes'],
      ['place jacques mirouze', 'mirouze'],
      ['banque populaire', 'baudin-combles'],
      ['serre Martins', 'serre-martins'],
      ['noria sud', 'noria-sud'],
      ['Paris-Montpellier', 'paris-montpellier'],
      ['gare saint roch', 'gare-saint-roch'],
      ['café de la Rotonde', 'cafe-rotonde'],
      ['grand hotel du midi', 'hotel-midi'],
      ['Monoprix', 'monoprix'],
      ['rue Vano', 'vanneau-pavage'],
      ['cinéma Diagonal', 'verdun-diagonal'],
      ['lycee joffre', 'lycee-joffre'],
    ]) {
      await click('searchBtn')
      await page.locator('#search').fill(query)
      await page.locator('#search').press('Enter')
      verify(page.url().endsWith('#' + hash), query + ' lookup')
    }
    for (const [name, hash] of [
      ['De part et d’autre de la Rotonde', 'comedie-duo'],
      ['Grand Hôtel du Midi', 'hotel-midi'],
      ['La mosaïque du Grand Hôtel du Midi', 'midi-fronton'],
      ['Les balustres du Grand Hôtel', 'midi-balcons'],
      ['L’hôtel sur le boulevard Victor Hugo', 'midi-hugo'],
      ['L’entrée du Grand Hôtel', 'midi-portail'],
      ['Le retour du Midi sur la Maréchaussée', 'midi-retour'],
      ['Monoprix • Place de la Comédie', 'monoprix'],
      ['Les arcades de Maguelone', 'monoprix-arcades'],
      ['Les balcons du Monoprix', 'monoprix-balcons'],
      ['Les toits du Monoprix', 'monoprix-toit'],
      ['Les trois angles de la Comédie', 'comedie-toits'],
      ['L’ancien café de la Rotonde', 'cafe-rotonde'],
      ['La porte de la Rotonde', 'rotonde-porte'],
      ['La marquise du 1 rue de Maguelone', 'rotonde-marquise'],
      ['La façade côté tramway', 'rotonde-tram'],
      ['Les deux balcons de la Rotonde', 'rotonde-balcons'],
      ['Le retour rue de la Maréchaussée', 'rotonde-marechaussee'],
      ['Les frontons et l’attique', 'rotonde-attique'],
      ['La couverture de la Rotonde', 'rotonde-toit'],
      ['Le sud de la Comédie', 'verdun-comedie'],
      ['L’Entrecôte à l’angle des deux rues', 'verdun-entrecote'],
      ['Le pavage de la rue Vanneau', 'vanneau-pavage'],
      ['L’ancien hôtel de la rue Boussairolles', 'vanneau-hotel'],
      ['Les combles de la Banque Populaire', 'baudin-combles'],
      ['Du Peyrou au Jardin des plantes', 'pitot'],
      ['Place Jacques-Mirouze', 'mirouze'],
      ['Les sept façades de Charles-Amans', 'charles-amans'],
      ['Boulevard Sarrail et centre Rabelais', 'sarrail'],
      ['Les balcons de la rue des Augustins', 'sarrail-augustins'],
      ['Musée Fabre', 'fabre'],
      ['La galerie Bruyas côté Esplanade', 'fabre-galerie'],
      ['Le mur de lumière de la cour Bourdon', 'fabre-bourdon'],
      ['Les lucarnes de Charles-Amans', 'amans-lucarnes'],
      ['Le cinéma Diagonal', 'verdun-diagonal'],
      ['De la Comédie aux toits de Verdun', 'verdun-toits'],
      ['Les balcons arrondis du 33 rue de Verdun', 'verdun-paisheng'],
      ['La tour de la Babote', 'tour-babote'],
      ['La tour depuis le square', 'babote-interieur'],
      ['Au débouché de la trémie', 'hugo-fourche'],
      ['Les jardins face à la faculté', 'jardins-medecine'],
      ['La terrasse du Petit Jardin', 'jardins-terrasse'],
      ['Le dôme face au palais', 'foch-palais'],
      ['Le pavage de la rue Foch', 'foch-sol'],
      ['Dans l’axe de l’Arc', 'foch-alignement'],
      ['L’entrée de la faculté de médecine', 'medecine-parvis'],
      ['La cour d’honneur de la faculté', 'medecine-cour'],
      ['Les cyprès du cloître', 'medecine-cypres'],
      ['Le palais et l’ancienne prison', 'palais-arriere'],
      ['Le balcon de la préfecture', 'prefecture-portail'],
      ['L’entrée des artistes', 'opera-artistes'],
      ['Les deux descentes', 'hugo-rampe'],
      ['Le pont Vialleton', 'pont-vialleton'],
      ['Arc de Triomphe · côté Peyrou', 'arc-ouest'],
      ['Le château d’eau du Peyrou', 'chateau'],
      ['Les terrasses du Peyrou', 'terrasses-peyrou'],
      ['Préfecture de l’Hérault', 'prefecture'],
      ['Place Castellane', 'place-castellane'],
      ['Faculté de médecine', 'medecine'],
      ['Palais de justice', 'justice'],
      ['Allée Jules-Milhau', 'milhau'],
      ['Comédie · côté Sauramps', 'sauramps'],
      ['Galerie commerciale du Triangle', 'galerie'],
      ['Office de tourisme de Montpellier', 'office-tourisme'],
      ['Les boutiques de la sortie ouest', 'passage-milhau'],
      ['Les gradins de Pagézy', 'pagezy'],
      ['Du dallage aux pavés', 'raccord'],
      ['Le Pavillon populaire', 'pavillon-populaire'],
      ['Lycée Joffre', 'lycee-joffre'],
      ['La cour circulaire de Joffre', 'cour-ronde'],
      ['L’avenue Frédéric-Mistral', 'mistral'],
      ['L’entrée de la galerie cyclable', 'galerie-cyclable'],
      ['L’hémicycle du Champ de Mars', 'monument-aux-morts'],
      ['De Berlioz à l’Esplanade', 'esplanade-corum'],
      ['Les maisons de l’avenue Jean-Mermoz', 'maisons-mermoz'],
      ['Le parvis côté jardin', 'parvis-jardin'],
      ['Les étals de Castellane', 'castellane-marche'],
      ['Le passage à gauche du Gaumont', 'gaumont-passage'],
      ['Le dôme du Gaumont', 'gaumont-dome'],
      ['Le grand escalier du Corum', 'corum-marches'],
      ['La façade courbe du Corum', 'corum-nord'],
      ['La verrière des quais', 'corum-auvent'],
      ['Les portes de la mairie', 'mairie-entree'],
      ['Le tram de Ledru-Rollin', 'ledru-rollin'],
      ['Peyrou · Arc de Triomphe', 'quai-peyrou'],
      ['Higher Roch', 'higher-roch'],
      ['Parvis du Corum', 'parvis-corum'],
      ['La passerelle Auguste-Comte', 'passerelle-comte'],
      ['Le portail de la cité scolaire', 'entree-joffre'],
      ['Paris-Montpellier', 'paris-montpellier'],
      ['L’enseigne historique', 'enseigne-paris'],
      ['Le square Planchon', 'square-planchon'],
      ['Gare Saint-Roch', 'gare-saint-roch'],
      ['La nef de Saint-Roch', 'nef-saint-roch'],
      ['Les quais de Saint-Roch', 'quais-saint-roch'],
    ]) {
      await click('browse')
      const list = page.locator('#grid button').filter({ hasText: name })
      await list.first().click()
      verify((await heading()) === name && page.url().endsWith('#' + hash), name + ' gallery deep link')
    }
    await click('home')
    if (!options.quick) {
      await click('play')
      await page.waitForFunction(() => location.hash === '#arbre', null, { timeout: 6000 })
      await click('play')
      verify((await page.locator('#play').textContent()).includes('Play tour'), 'tour')
      await page.goto(url + '?mode=photos#arbre')
      await ready()
      await page.waitForFunction(() => document.querySelector('#still').naturalWidth > 0)
      verify((await heading()).includes('Arbre Blanc'), 'image deep link')
      await click('next')
      verify((await heading()) === 'Richter', 'image tour next')
    }
    verify(errors.length === 0, errors.join(' | '))
    return { url, errors }
  } finally {
    page.off('pageerror', problem)
    page.off('console', log)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
  }
}
