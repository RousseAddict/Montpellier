import assert from 'node:assert/strict'
import { g, frame } from '../scripts/mesh.mjs'
import { hugo, angle, shift, descent, deck, rampLength } from '../src/opera-plan.js'
import { high } from '../scripts/medecine-levels.mjs'

// Inspect the shipping mesh, with the same centimetre quantisation as the renderer.
export function checkMonuments(mesh, start, groups) {
  const boulevard = frame(-56.93, 123.5, angle)
  const street = frame(-405.86, -489.1, 0.237)
  const strips = new Map([
    [0x955244, new Set()],
    [0x3c3d43, new Set()],
  ])
  const bays = {
    moliere: 0,
    etuves: 0,
    hugo: 0,
    cambaceres: 0,
    fleurs: 0,
    vialleton: 0,
    placentin: 0,
    henri: 0,
  }
  const ca = Math.cos(0.707),
    sa = Math.sin(0.707)
  let offset = start
  for (const [ox, oz, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (ox < -840 || ox > 240 || oz < -840 || oz > 480) continue
    for (let i = base; i < base + n * 14; i += 14) {
      const x = ox + mesh.readInt16LE(i) / 100,
        y = mesh.readInt16LE(i + 2) / 100,
        z = oz + mesh.readInt16LE(i + 4) / 100
      if (x > -100 && x < -50 && z > 120 && z < 180) {
        const strip = strips.get(mesh.readUIntBE(i + 10, 3))
        if (strip) {
          const [, v] = hugo(x, z),
            metre = Math.round(v)
          if (v >= -0.01 && v <= rampLength + 0.01) {
            assert.ok(
              Math.abs(v - metre) < 0.01 && Math.abs(y - descent(metre)) < 0.012,
              'Incorrect grade on Victor Hugo',
            )
            strip.add(metre)
          }
        }
      }
      if (x > -461 && x < -447 && z > -541 && z < -536)
        assert.ok(y < 35 || y > 38, 'Floating arcades in the centre of the courtyard')
      if (mesh[i + 13] !== 30) continue
      const a = x + 12.76,
        b = z - 23.4
      const u = ca * a + sa * b,
        v = ca * b - sa * a
      if (y > 35 && y < 48) {
        if (Math.abs(u) < 13 && v > 75.82 && v < 76.5) bays.moliere++
        if (Math.abs(u) > 18 && Math.abs(u) < 22 && v > 11 && v < 63) bays[u < 0 ? 'etuves' : 'hugo']++
      }
      if (x > -234.2 && x < -233 && z > -349 && z < -323) bays.cambaceres++
      if (x > -177 && x < -169 && z > -341 && z < -315) bays.fleurs++
      if (x > -549 && x < -546 && z > -381 && z < -323) bays.vialleton++
      if (x > -488 && x < -480 && z > -381 && z < -323) bays.placentin++
      if (z > -594 && z < -518 && Math.abs(x + 492.06 + ((z + 573.17) * 22.98) / 59.28) < 0.6) bays.henri++
    }
  }
  // Count pane vertices in the surveyed wall strips, including the two
  // distinct wings of each public building.
  for (const [wall, threshold] of Object.entries({
    moliere: 12,
    etuves: 56,
    hugo: 52,
    cambaceres: 32,
    fleurs: 40,
    vialleton: 60,
    placentin: 96,
    henri: 224,
  }))
    assert.ok(bays[wall] >= threshold, 'Missing windows on ' + wall)
  for (const row of strips.values()) assert.equal(row.size, rampLength + 1, 'Interrupted ramp')
  for (let v = 0; v <= rampLength; v++)
    assert.ok(Math.abs(g(...boulevard.p(shift(v), v)) - deck(v)) < 0.035, 'Bad connection to boulevard')
  assert.equal(descent(rampLength), deck(rampLength))
  for (let u = -74; u <= -37; u += 2) {
    const garden = g(...street.p(u, 1)),
      pavement = g(...street.p(u, 10))
    assert.ok(
      pavement - garden > 2.6 && Math.abs(pavement - high(u)) < 0.14,
      'Faculty garden and footway must be at different levels',
    )
  }
}
