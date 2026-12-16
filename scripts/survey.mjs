import fs from 'node:fs'
export function source() {
  return ['surfaces', 'infill'].flatMap((n) =>
    fs
      .readFileSync('.cache/' + n + '.ndjson', 'utf8')
      .split('\n')
      .filter(Boolean)
      .map(JSON.parse),
  )
}
export function surfaces() {
  const corrections = new Map(JSON.parse(fs.readFileSync('.cache/pass2.json')).map((r) => [r.id, r]))
  const result = []
  for (let [id, faces] of source()) {
    const review = corrections.get(id)
    if (review.omit) continue
    const { adjust, minimum } = review
    for (let [, rings] of faces)
      for (let r of rings)
        for (let p of r) {
          for (let i = 0; i < 3; i++) p[i] /= 100
          if (adjust && p[1] > minimum + 1.5) p[1] += adjust
        }
    result.push([id, faces, review])
  }
  return result
}
