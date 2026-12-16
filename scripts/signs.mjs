import { lettering, stationRows } from '../src/lettering.js'
import { quad } from './mesh.mjs'
// Each line has its own transparent strip in the lettering canvas.
export function letters(f, u, y, v, w, h, row, color = 0xfff8ed) {
  const p = f.point,
    l = u - w / 2,
    r = u + w / 2
  const [x, top, width, height] = lettering(row),
    t = 1 - top / 2048
  quad(
    p(l, y, v),
    p(r, y, v),
    p(r, y + h, v),
    p(l, y + h, v),
    color,
    41,
    x / 2048 + 0.001,
    t - (height - 2) / 2048,
    (x + width) / 2048 - 0.001,
    t - 0.001,
  )
}

export function stationRow(i) {
  return [1 - (i + 1) / stationRows + 0.001, 1 - i / stationRows - 0.001]
}
