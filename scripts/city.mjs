import { spawn } from 'node:child_process'
import { createWriteStream } from 'node:fs'
import { once } from 'node:events'
import { contains } from './bounds.mjs'
import { X, Y } from './coords.mjs'
const stream = createWriteStream('.cache/surfaces.ndjson')
const ids = new Set()
let count = 0
for (const file of ['center', 'east', 'south', 'pilot']) {
  const p = spawn('unzip', ['-p', '.cache/' + file + '.zip'])
  const done = once(p, 'close')
  let str = ''
  for await (let data of p.stdout) {
    const blocks = (str + data.toString()).split(/<\/(?:core:)?cityObjectMember>/)
    str = blocks.pop()
    for (let block of blocks) {
      const first = block.match(/<gml:posList[^>]*>([\d.]+) ([\d.]+)/)
      if (!first || first[1] - X < -1020 || first[1] - X > 5250 || Y - first[2] < -990 || Y - first[2] > 2150)
        continue
      const id = block.match(/<bldg:Building gml:id="(.*?)"/)[1]
      if (ids.has(id)) continue
      ids.add(id)
      let faces = [],
        kind = 'G',
        included = false
      for (let match of block.matchAll(/<bldg:(\w+)Surface |<gml:Polygon [^>]*>([\s\S]*?)<\/gml:Polygon>/g)) {
        if (match[1]) {
          kind = match[1][0]
          continue
        }
        const rings = []
        for (let pos of match[2].matchAll(/<gml:posList[^>]*>(.*?)<\/gml:posList>/g)) {
          let nums = pos[1].trim().split(' '),
            v = []
          for (let i = 0; i < nums.length - 3; i += 3) {
            const x = Math.round((nums[i] - X) * 100),
              z = Math.round((Y - nums[i + 1]) * 100)
            if (kind === 'G' && !included && contains(x / 100, z / 100)) included = true
            v.push([x, Math.round(nums[i + 2] * 100), z])
          }
          if (v.length >= 3) rings.push(v)
        }
        if (rings.length) faces.push([kind, rings])
      }
      if (!included && !contains(first[1] - X, Y - first[2])) continue
      count++
      if (!stream.write(JSON.stringify([id, faces]) + '\n')) await once(stream, 'drain')
    }
  }
  if ((await done)[0] !== 0) throw new Error(file + ' failed to unpack')
  console.log(file, count)
}
stream.end()
