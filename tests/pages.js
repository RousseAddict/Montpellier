import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { closeups } from '../src/closeups.js'
import { views } from '../src/views.js'

// Resolve URLs as a project site. An absolute asset path works at localhost
// but skips the repository name on GitHub Pages.
const base = new URL('https://rousseaddict.github.io/Montpellier/')
const files = new Set(readdirSync('dist', { recursive: true }))
function asset(path) {
  const url = new URL(path, base)
  assert.ok(url.href.startsWith(base.href), 'Path outside the project site: ' + path)
  const file = url.pathname.slice(base.pathname.length)
  assert.ok(files.has(file) && statSync('dist/' + file).size > 0, 'Missing asset: ' + file)
}
const read = (file) => readFileSync('dist/' + file, 'utf8')
for (const [, path] of read('index.html').matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (!path.startsWith('https://')) asset(path)
}
for (const [, path] of read('style.css').matchAll(/url\(([^)]+)\)/g)) asset(path)

const gallery = new Set(views.map(({ id }) => id))
const targets = new Set(gallery)
for (const [id, parent] of closeups) {
  assert.ok(gallery.has(parent), 'Unknown parent: ' + parent)
  assert.ok(!targets.has(id), 'Duplicate view: ' + id)
  targets.add(id)
}
let comparisons = 0
for (const file of files) {
  if (file.startsWith('Montpellier-comparaison') && file.endsWith('.html')) {
    const report = read(file)
    const images = new Set(report.match(/comparaisons\/\w+\/\d+\.webp/g))
    assert.ok(images.size > 0 && !report.includes('data:image/webp'), file)
    for (const path of images) asset(path)
    comparisons++
  }
}
assert.ok(comparisons >= 20)
for (const [, file] of read('README.md').matchAll(/\]\((Montpellier-[^)]+)\)/g)) asset(file)
console.log('Pages:', comparisons, 'comparisons and', targets.size, 'unique camera targets')
