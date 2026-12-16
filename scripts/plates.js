import * as T from 'three'
import { renderer, binary } from '../src/render.js'
async function start() {
  let state
  const places = JSON.parse(new TextDecoder().decode(await binary('places')))
  await renderer(
    document.querySelector('canvas'),
    () => {},
    places.transit.stations,
    (s) => (state = s),
  )
  const { gl, tiles, mat, u } = state
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 3000)
  const size = 160,
    H = 132,
    cols = 4,
    rows = 10
  gl.autoClear = false
  gl.setSize(cols * size * 3, rows * H)
  gl.setClearColor(0x152431)
  u.sun.value.set(0.32, 0.88, 0.4).normalize()
  u.fill.value.set(0.705, 0.74, 0.797)
  u.shine.value.set(0.54, 0.465, 0.405)
  u.haze.value.set(0.78, 0.86, 0.92)
  u.stepSize.value = 0
  const entries = Object.entries(window.survey)
  window.sheet = (i) => {
    gl.clear()
    const ids = []
    for (let j = 0; j < cols * rows; j++) {
      let pair = entries[i * cols * rows + j]
      if (!pair) break
      const [id, r] = pair
      ids.push(id)
      const bounds = new T.Box3(),
        v = new T.Vector3(),
        byGroup = new Map()
      for (const [t, s, n] of r.ranges) {
        if (!byGroup.has(t)) byGroup.set(t, [])
        byGroup.get(t).push([s, n])
      }
      for (const [t, ranges] of byGroup) {
        const orig = tiles[t],
          g = orig.geometry,
          geo = new T.BufferGeometry()
        geo.attributes = g.attributes
        const idx = []
        for (const [s, n] of ranges)
          for (let k = s; k < s + n; k++) {
            const index = g.index.array[k]
            idx.push(index)
            v.fromBufferAttribute(g.attributes.position, index).multiplyScalar(0.01).add(orig.position)
            bounds.expandByPoint(v)
          }
        geo.setIndex(idx)
        const mesh = new T.Mesh(geo, mat)
        mesh.frustumCulled = false
        mesh.position.copy(orig.position)
        mesh.scale.setScalar(0.01)
        scene.add(mesh)
      }
      const center = bounds.getCenter(new T.Vector3()),
        dim = bounds.getSize(new T.Vector3())
      const s = Math.hypot(dim.x, dim.y, dim.z) * 0.524
      const x = (j % cols) * 3 * size,
        y = (rows - 1 - Math.floor(j / cols)) * H
      camera.left = (-s * size) / H
      camera.right = -camera.left
      camera.top = s
      camera.bottom = -s
      camera.updateProjectionMatrix()
      for (let a = 0; a < 3; a++) {
        gl.setViewport(x + a * size, y, size, H)
        const direction = [
          [0, 1, 0.001],
          [-0.63, 0.47, 1],
          [1, 0.42, -0.73],
        ][a]
        camera.position
          .set(...direction)
          .normalize()
          .multiplyScalar(Math.max(44, s * 2.1))
          .add(center)
        camera.lookAt(center)
        gl.render(scene, camera)
      }
      for (let o of scene.children) {
        // The position and UV buffers are shared with the city tiles.
        o.geometry.attributes = {}
        o.geometry.dispose()
      }
      scene.clear()
    }
    return ids
  }
  document.body.dataset.ready = 'yes'
}
start()
