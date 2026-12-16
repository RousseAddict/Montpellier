import fs from 'node:fs'
import sharp from 'sharp'
import { local } from './coords.mjs'

// Keep the original elevation lookup in red. The other two channels hold
// distances to the motor and pedestrian networks, on the historic centre and Lez grids.
const W = 4000,
  H = 1900,
  N = W / 2
const rgb = await sharp('assets/heightfield.webp').removeAlpha().raw().toBuffer()
for (let i = 0; i < W * H; i++) rgb[i * 3 + 1] = rgb[i * 3 + 2] = 0
for (let [prefix, x0, z0, off, step] of [
  ['', -900, -858, 0, 0.66],
  ['port_', 1040, -162, N, 0.38],
]) {
  let n = 0
  for (let { geometry, properties: p } of JSON.parse(
    fs.readFileSync('.cache/' + prefix + 'troncon_de_route.json'),
  ).features) {
    if (+p.position_par_rapport_au_sol !== 0 || p.fictif || p.etat_de_l_objet !== 'En service') continue
    const path = geometry.coordinates.map(local)
    const pedestrian =
      p.acces_vehicule_leger !== 'Libre' || ['Escalier', 'Sentier', 'Chemin'].includes(p.nature)
    const r = Math.max(1.05, Math.min(8.2, Number(p.largeur_de_chaussee || (pedestrian ? 2.8 : 5.9)) / 2))
    const channel = pedestrian ? 2 : 1
    for (let j = 1; j < path.length; j++) {
      let [a, b] = path[j - 1],
        [c, d] = path[j]
      const dx = c - a,
        dz = d - b,
        l2 = dx * dx + dz * dz
      if (!l2) continue
      const R = r + 8
      const x1 = Math.max(0, Math.floor((Math.min(a, c) - x0 - R) / step)),
        x2 = Math.min(N - 1, Math.ceil((Math.max(a, c) - x0 + R) / step))
      const z1 = Math.max(0, Math.floor((Math.min(b, d) - z0 - R) / step)),
        z2 = Math.min(H - 1, Math.ceil((Math.max(b, d) - z0 + R) / step))
      if (x1 > x2 || z1 > z2) continue
      n++
      for (let z = z1; z <= z2; z++) {
        const v = z * step + z0 - b
        for (let x = x1; x <= x2; x++) {
          const u = x * step + x0 - a,
            t = Math.min(1, Math.max(0, (u * dx + v * dz) / l2))
          const dist = Math.sqrt((u - dx * t) ** 2 + (v - dz * t) ** 2) - r
          const k = 3 * (x + off + z * W) + channel
          rgb[k] = Math.max(rgb[k], Math.min(255, Math.round(128 - 16 * dist)))
        }
      }
    }
  }
  console.log(prefix || 'comedie', n, 'segments')
}
await sharp(rgb, { raw: { width: W, height: H, channels: 3 } })
  .webp({ lossless: true })
  .toFile('assets/heightfield.webp')
