import sharp from 'sharp'
import { border, center, angle, beds, lake } from './garden-layout.mjs'

// A decimetre per texel. The cut-outs and route widths use the same axes
// as the raised beds, stonework and water in the mesh.
const D = 'd0bc97',
  lawn = '717b42',
  box = '4a612e'
let drawing = ''
const path = (d, fill, stroke, width = 0.2) =>
  (drawing +=
    '<path d="' +
    d +
    '" fill="' +
    (fill ? '#' + fill : 'none') +
    '" stroke="' +
    (stroke ? '#' + stroke : 'none') +
    '" stroke-width="' +
    width +
    '"/>')
const polygon = (p) => 'M' + p.map((v) => v.join(' ')).join('L') + 'Z'
const rect = (x, y, w, h, col, r = 0) =>
  (drawing +=
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="#' +
    col +
    '" rx="' +
    r +
    '"/>')
function walk(d, w = 3.3, tint = D) {
  path(d, null, '786a4e', w + 0.39)
  path(d, null, 'e1cfab', w + 0.17)
  path(d, null, tint, w)
}
function axis() {
  drawing += '<g transform="translate(' + center.join(' ') + ')rotate(' + (angle * 180) / Math.PI + ')">'
}
const outline = polygon(border)
drawing += '<defs><clipPath id="edge"><path d="' + outline + '"/></clipPath></defs>'
drawing += '<g clip-path="url(#edge)">'
path(outline, '62703e')
path('M-698 -719Q-667 -745 -635 -705T-633 -653Q-657 -619 -683 -651Z', lawn)
path('M-670 -795L-534 -797L-554 -739L-665 -725Z', '84894f')
path('M-608 -622Q-591 -650 -557 -662T-502 -619L-526 -577Z', lawn)
walk('M-580 -797L-581 -751Q-583 -711 -581 -683L-580 -641Q-584 -622 -553 -612', 4.44)
walk('M-533 -762C-543 -732 -571 -762 -610 -746L-667 -746Q-702 -750 -716 -715', 3.5)
walk('M-650 -791Q-620 -774 -609 -787C-564 -800 -580 -750 -611 -754Q-633 -752 -650 -764L-699 -739', 2.2)
walk(
  'M-605 -782C-640 -787 -659 -764 -623 -758C-602 -754 -601 -781 -614 -780Q-628 -785 -638 -769Q-631 -760 -617 -767Z',
  1.54,
)
walk('M-640 -746L-640 -696Q-645 -676 -647 -654C-647 -640 -635 -628 -659 -611', 2.7)
walk(
  'M-636 -697L-548 -697Q-529 -687 -538 -664L-559 -650Q-579 -639 -598 -652C-635 -683 -605 -707 -612 -736L-609 -747',
  2.6,
)
walk('M-578 -751L-557 -751L-556 -693M-640 -718L-578 -718M-613 -676L-570 -676Q-544 -682 -523 -677', 2.5)
walk('M-715 -721C-696 -733 -663 -717 -640 -734L-619 -745', 4.1)
rect(-708, -738, 53, 14, 'd9c9a8')
walk(
  'M-671 -725C-692 -707 -692 -681 -683 -669C-676 -655 -680 -644 -665 -642C-646 -637 -627 -656 -646 -679Q-652 -682 -658 -693L-659 -723',
  3.7,
)
walk(
  'M-692 -687Q-679 -668 -671 -687T-645 -681M-684 -671Q-680 -679 -669 -676T-646 -678M-680 -666Q-666 -655 -648 -660',
  2.05,
)
walk('M-683 -667C-686 -645 -667 -646 -644 -651L-621 -657M-660 -690L-649 -699', 1.86)
walk('M-674 -649C-663 -615 -639 -636 -617 -626L-583 -636L-534 -641', 2.85)
path(polygon(lake), '355a49', 'ad9f77', 0.87)
for (let y of [-742, -715])
  for (let j = 0; j < 4; j++) {
    rect(-637 + j * 5.54, y, 4.38, 15.58, 'baa57d')
    for (let k = 0; k < 3; k++)
      rect(
        -636.6 + j * 5.54,
        y + 0.4 + k * 5.08,
        3.54,
        4.56,
        ['626c33', '7c8440', '927b43', '4d703c'][(j + k) % 4],
      )
  }
walk('M-500 -647C-509 -625 -526 -620 -534 -599L-567 -506Q-583 -465 -616 -502L-649 -546L-673 -583', 3.25)
walk('M-573 -466Q-572 -505 -603 -520T-622 -540', 2.7)
walk('M-572 -467L-585 -503L-591 -519', 3.27)
walk('M-497 -631L-520 -637L-534 -641', 4.19)
axis()
rect(-61, -63.8, 161, 24.6, '788043', 4)
rect(-61, -62.7, 159, 4.6, D, 2)
rect(-58, -54.38, 162, 3.35, D, 1)
rect(-58, -48.24, 162, 3.21, 'c7b18c', 1)
rect(-58, -59.3, 157, 1.16, box)
rect(-58, -42.25, 154, 1.07, box)
rect(55, -81, 59, 38, 'd8c7a6', 9)
walk('M-59 -30L-59 -46.7L99 -46.7Q110 -46.7 112 -69M-53 -58L80 -58', 3.65)
for (let z of [-72.9, -62.6]) {
  rect(72, z - 4.54, 14.16, 9.08, box, 3.2)
  rect(72.76, z - 3.73, 12.64, 7.46, '746e55', 2.4)
}
path('M68 -79H84Q92 -79 92 -71V-62Q92 -55 84 -55H68', null, box, 1.4)
rect(-58, -36.5, 81, 67, lawn, 6)
walk('M-60 -32H34Q55 -30 52 -16T38 3L38 25Q34 42 15 46Q-16 49 -37 29L-55 -8', 3.55)
walk('M-26 -44V35L-25 49M-54 -7H-25', 5.6)
rect(-54, -29, 33, 23, 'dcceaf')
for (let u of [-52.7, -41.8]) {
  rect(u, -27.6, 9.66, 17.5, '887758')
  for (let k = 0; k < 2; k++) rect(u + 0.56 + 4.84 * k, -27, 3.7, 16.4, '4d693d')
}
walk('M-24 0L41 0M0 -32L0 44M10.92 0L10.92 35', 3.1)
walk('M-22 -30H22V26H-22ZM-2 32H32L52 -4M-43 -31V-42', 2.86)
rect(-22, -30, 44, 56, 'b9a478')
for (let [i, [u, a, b]] of beds.entries()) {
  rect(u - 1.184, a, 2.34, b - a, '886842', 0.24)
  for (let v = a + 0.23, j = 0; v < b - 0.27; v += 1.76, j++)
    rect(
      u - 1.01,
      v,
      1.98,
      Math.min(b - v - 0.14, 1.49),
      ['808141', '857538', '536736', '6d873d', '6a7636', '496339', '98814e'][(i * 13 + j * 2) % 7],
      0.26,
    )
}
walk('M0.1 -31V30', 0.53)
walk('M-22 0H24', 3.02)
rect(-5.4, -5.4, 10.8, 10.8, 'd9c9a9', 5.4)
rect(7.23, -3.77, 7.54, 7.54, 'd9c9a9', 3.77)
walk('M33 1V-16Q33 -30 41 -28H50Q57 -11 49 -6Q30 -3 27 -16Q24 -23 33 -28', 1.67)
walk('M36 -25V-9M33 -16H39', 2.24)
walk('M37 -59V-51M-18 -59V-51', 2.17)
drawing += '</g></g>'
await sharp(
  Buffer.from(
    '<svg width="3200" height="4000" viewBox="-760 -845 320 400" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">' +
      drawing +
      '</svg>',
  ),
)
  .webp({ quality: 97, alphaQuality: 98 })
  .toFile('assets/garden.webp')
