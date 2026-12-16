import assert from 'node:assert/strict'
import sharp from 'sharp'
import { tour, archive, journey, eye, nearestStop, adjacent } from '../src/tour.js'
import { views } from '../src/views.js'

export async function checkTour() {
  assert.equal(tour.length, 46)
  assert.deepEqual(
    tour.filter((i) => views[i].area === 'Jardin des plantes').map((i) => views[i].id),
    ['jardin-des-plantes'],
  )
  assert.equal(tour[0], 0)
  assert.equal(new Set(tour).size, tour.length)
  assert.ok(tour.every((i) => archive.includes(i)))
  for (const list of [tour, archive]) {
    let current = 0
    for (const i of list) {
      assert.equal(current, i)
      current = adjacent(list, current, 1)
      assert.equal(adjacent(list, current, -1), i)
    }
    assert.equal(current, 0)
  }
  for (const { cam } of views) assert.ok(tour.includes(nearestStop(...cam)))
  for (const [id, parent, x, z] of [
    ['citadelle', 'lycee-joffre', 332, -503],
    ['cour-joffre', 'lycee-joffre', 526, -404],
    ['roch', 'roch', -269, -53],
  ]) {
    assert.equal(views[nearestStop(x, z, id)].id, parent)
  }
  // This grid stores building tops in half metres on a 1.5 metre lattice.
  const heights = await sharp('assets/heightfield.webp').removeAlpha().raw().toBuffer()
  let duration = 0
  for (const i of tour) {
    const start = views[i].cam
    assert.deepEqual(eye(journey(start, start).at(0.5)).map(Math.round), eye(start).map(Math.round))
    for (const direction of [-1, 1]) {
      const j = adjacent(tour, i, direction)
      const end = views[j].cam,
        flight = journey(start, end)
      if (direction === 1) duration += flight.duration
      assert.deepEqual(flight.at(0), start)
      assert.deepEqual(flight.at(1), end)
      let yaw = start[4]
      for (let k = 0; k <= 200; k++) {
        const pose = flight.at(k / 200)
        assert.ok(pose.every(Number.isFinite))
        assert.ok(Math.abs(Math.sin(((pose[4] - yaw) * Math.PI) / 360)) < 0.02, 'Camera turn discontinuity')
        yaw = pose[4]
        const [x, z, h] = eye(pose)
        const offset = Math.round((x + 900) / 1.5) + 4000 * Math.round((z + 900) / 1.5)
        assert.ok(h > heights[offset * 3] * 0.5 + 1, views[i].id + ' to ' + views[j].id + ' at ' + k)
      }
    }
  }
  assert.ok(duration < 180000)
}
