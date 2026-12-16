import { parvisHeight } from '../scripts/sanctuary.mjs'
import { closeups } from '../src/closeups.js'
import { views } from '../src/views.js'
import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import { campus, trackU, trackY, entryY, comteY } from '../scripts/joffre-levels.mjs'

export function checkJoffre(mesh, start, groups) {
  const f = frame(378.16, -357.162, -0.123)
  for (let u = -58; u <= 0; u++) {
    assert.ok(Math.abs(g(...f.p(u, 0)) - entryY(u)) < 0.035, 'Entrance grade at ' + u)
  }
  for (let v = -95; v <= 113; v++) {
    for (let x of [-2.6, 0, 2.6])
      assert.ok(g(...f.p(trackU(v) + x, v)) < trackY(v) + 0.02, 'Ground above tracks at ' + v)
  }
  for (let i = 0; i < 13; i++) {
    const [x, z] = frame(-268.46, -26.18, -0.00595).p(-6.3, 1.61 + 0.386 * i)
    assert.ok(Math.abs(parvisHeight(x, z, 34) - 36.65 + 0.155 * i) < 0.001, 'Parvis tread ' + i)
  }
  for (let u = 17; u <= 33; u++)
    for (let v = -130; v < -80; v++) {
      const h = g(...f.p(u, v))
      assert.ok(h > 34.93 && h < 35.55, 'Sunken canteen approach at ' + [u, v])
    }
  for (const [v, target] of [
    [-52, 34.17],
    [-32, 33.64],
    [0, 32.89],
    [24, 29.82],
  ]) {
    assert.ok(Math.abs(g(...f.p(155, v)) - target) < 0.12, 'Rear court relief at ' + v)
  }
  const ids = new Set(views.map((v) => v.id))
  for (const [id, parent, , cam] of closeups) {
    assert.ok(!ids.has(id) && views.some((v) => v.id === parent))
    assert.ok(cam.length === 7 && cam.every(Number.isFinite))
    ids.add(id)
  }
  let lip = -Infinity,
    roses = 0,
    doors = 0
  const rails = new Set(),
    deck = new Set(),
    letters = new Set(),
    letterTop = new Set()
  let at = start,
    arch = 0
  for (const [x, z, , count, n] of groups) {
    const base = at
    at += n * 14 + count * (n < 65536 ? 2 : 4)
    if (Math.abs(x + 269) < 122 && Math.abs(z + 26) < 122) {
      for (let k = base; k < base + n * 14; k += 14) {
        const dx = x + mesh.readInt16LE(k) / 100 + 268.46,
          dz = z + mesh.readInt16LE(k + 4) / 100 + 26.18
        const y = mesh.readInt16LE(k + 2) / 100,
          mat = mesh[k + 13]
        if (Math.abs(dx) > 10.5 || Math.abs(dz) > 1.46 || y < 36.65) continue
        assert.ok(mat !== 26 && mat !== 27, 'Generic church panel in front of Saint-Roch')
        if (Math.hypot(dx, y - 52.1) < 2.96) roses++
        if (y <= 40.24 && Math.abs(dx) < 1.6) doors++
      }
    }
    if (x < -100 || x > 520 || z < -580 || z > 260) continue
    for (let k = base; k < base + n * 14; k += 14) {
      const X = x + mesh.readInt16LE(k) / 100,
        Z = z + mesh.readInt16LE(k + 4) / 100
      const y = mesh.readInt16LE(k + 2) / 100,
        color = mesh.readUIntBE(k + 10, 3)
      if (X > 20 && X < 50 && Z > 125 && Z < 160 && color === 0xffedc2 && mesh[k + 13] === 41) {
        const key = X + ',' + Z
        if (Math.abs(y - 48.09) < 0.01) letters.add(key)
        if (Math.abs(y - 49.47) < 0.01) letterTop.add(key)
      }
      if (X > 309 && X < 356 && Z < -486 && Z > -522) {
        const [u, v] = campus(X, Z)
        if (u < -28.5 && v > -164 && v < -140) {
          if (mesh[k + 13] === 7) {
            assert.ok(y > g(X, Z) + 0.08 && y < g(X, Z) + 0.34, 'Pool water outside coping')
            lip = Math.max(lip, u)
          }
          assert.ok(Math.abs(y - 36.27) > 0.009, 'Solid lid left on pool')
        }
      }
      if (X < 262 || X > 420 || Z < -480 || Z > -223) continue
      const [u, v] = campus(X, Z)
      if (color === 0xc8c6b9 && v > -95 && v < 113) {
        const d = u - trackU(v)
        if (Math.abs(d) > 3) continue
        assert.ok(Math.abs(y - trackY(v) - 0.183) < 0.011, 'Rail grade at ' + v)
        assert.ok(Math.abs(Math.abs(Math.abs(d) - 1.88) - 0.718) < 0.06)
        rails.add(Math.sign(d) * (Math.abs(d) > 1.88 ? 2 : 1))
      }
      if (
        color === 0xdbd2c3 &&
        mesh[k + 13] === 36 &&
        u >= -93.01 &&
        u <= -61.99 &&
        Math.abs(Math.abs(v + 1.13) - 2.96) < 0.01
      ) {
        assert.ok(Math.abs(y - comteY(u)) < 0.01)
        deck.add(Math.round(((u + 93) * 32) / 31))
      }
      if (u > 0.5 && u < 15 && Math.abs(v) < 1 && y > 36.1 && y < 42) {
        assert.ok(y >= 39, 'Obstruction under entrance arch at ' + [X, y, Z])
        arch++
      }
    }
  }
  assert.ok(lip > -33.2 && lip < -32.81, 'Paved gap between the water and the west wall')
  assert.ok(roses > 1200 && doors > 55, 'Missing rose or entrance on the parvis')
  assert.equal(rails.size, 4, 'Two railway tracks beneath the pedestrian bridge')
  assert.equal(deck.size, 33, 'Continuous Auguste-Comte bridge profile')
  assert.ok(arch > 0, 'Entrance arch absent')
  assert.equal(letters.size, 55, 'Paris-Montpellier rooftop sign')
  assert.deepEqual(letterTop, letters, 'Sign must follow the full arc of the cornice')
}
