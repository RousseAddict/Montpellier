import fs from 'node:fs'
function raster(type) {
  const tiles = []
  for (let row of [0, 1])
    for (let col = 0; col < 4; col++) {
      const x = 769800 + 1600 * col
      if (row === 1 && !col) {
        tiles.push(null)
        continue
      }
      const suffix = row || col >= 2 ? '_' + (6278400 - 2000 * row) : ''
      const buf = fs.readFileSync('.cache/' + type + x + suffix + '.tif')
      const tag = (id) => {
        for (let i = 10; i < 202; i += 12) if (buf.readUInt16LE(i) === id) return buf.readUInt32LE(i + 8)
      }
      if (tag(256) !== 3200 || tag(257) !== 4000 || tag(259) !== 1 || tag(339) !== 3)
        throw Error('Unexpected LiDAR format')
      tiles.push(new Float32Array(new Uint8Array(buf.subarray(tag(273))).buffer))
    }
  return (x, z) => {
    let i = Math.round((x + 1200) * 2),
      j = Math.round((z + 1200) * 2)
    if (i < 3200) j = Math.min(j, 3999)
    let h = tiles[Math.floor(i / 3200) + 4 * Math.floor(j / 4000)]?.[(j % 4000) * 3200 + (i % 3200)]
    return h >= 0 && h < 300 ? h : 0
  }
}
export const ground = raster('MNT'),
  top = raster('MNS')
