// Extend the lettering canvas downwards so the hotel and the ironwork can
// share the existing sampler on devices with sixteen fragment texture units.
export const ornaments = {
  mosaic: [4, 4, 988, 496],
  roses: [1000, 4, 508, 161],
  flower: [1000, 172, 159, 156],
  banner: [1166, 172, 342, 63],
  theatre: [1166, 243, 342, 82],
  hotel: [1000, 338, 508, 65],

  brasserie: [1000, 413, 508, 57],
  pagezy: [1000, 478, 508, 29],
  palm: [1516, 4, 524, 246],
  lyre: [1516, 260, 524, 246],
}
export const marksHeight = 3072
export function drawMidi(ctx) {
  function area(name, draw) {
    const [x, y, w, h] = ornaments[name]
    ctx.save()
    ctx.translate(x, y + 2048)
    ctx.beginPath()
    ctx.rect(0, 0, w, h)
    ctx.clip()
    draw(w, h)
    ctx.restore()
  }
  function line(d, stroke, width, fill) {
    const path = new Path2D(d)
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill(path)
    }
    if (stroke) {
      ctx.strokeStyle = stroke
      ctx.lineWidth = width
      ctx.stroke(path)
    }
  }
  function text(s, x, y, font, col, width) {
    ctx.font = font
    ctx.textBaseline = 'middle'
    ctx.fillStyle = col
    ctx.fillText(s, x, y, width)
  }
  function reflect(n, fn) {
    ctx.save()
    ctx.translate(n, 0)
    for (let s of [-1, 1]) {
      ctx.save()
      ctx.scale(s, 1)
      fn()
      ctx.restore()
    }
    ctx.restore()
  }
  // Curved blue lettering over a fan of gold and ochre tesserae.
  for (const [name, title] of [
    ['brasserie', 'BRASSERIE DE LA GARE'],
    ['pagezy', 'MAISON DE LA DÉMOCRATIE'],
  ]) {
    area(name, (w, h) => {
      ctx.textAlign = 'center'
      text(title, w / 2, h * 0.55, 'bold ' + Math.floor(h * 0.87) + 'px Georgia', '#fff8e9', w - 6)
    })
  }
  area('mosaic', (w, h) => {
    const border =
      'M32 367 C16 193 233 31 494 30 C755 31 972 193 956 367 Q951 429 810 432 L178 432 Q37 429 32 367 Z'
    line(border, '#a88455', 12, '#cbac77')
    ctx.save()
    ctx.clip(new Path2D(border))
    ctx.translate(494, 441)
    for (let j = 0; j < 106; j++) {
      const a = Math.PI * (j / 106 - 1),
        b = a + 0.0279
      ctx.fillStyle = j % 4 === 0 ? '#f3db9e' : j % 2 ? '#ddbc7c' : '#e8cc9b'
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, 650, a, b)
      ctx.fill()
    }
    ctx.restore()
    // Mortar between staggered tesserae, under the painted letters.
    ctx.save()
    ctx.clip(new Path2D(border))
    for (let j = 0; j < 55; j++) {
      for (let i = 0; i < 109; i++) {
        const shade = Math.sin(281.01 * i + 59.867 * j) * 0.085
        ctx.fillStyle = 'rgba(102,62,31,' + (0.146 + shade) + ')'
        ctx.fillRect(i * 9 + (j % 2) * 4, j * 8, 9, 1.66)
        ctx.fillRect(i * 9 + (j % 2) * 4, j * 8, 1.8, 8)
      }
    }
    ctx.restore()
    line(border, '#674432', 6)
    for (let j = 0; j < 12; j++) {
      const s = 'GRAND  HOTEL'[j],
        a = (j - 5.5) * 0.204
      ctx.save()
      ctx.translate(494 + 408 * Math.sin(a), 358 - 262 * Math.cos(a))
      ctx.rotate(Math.atan2(310 * Math.sin(a), 408 * Math.cos(a)))
      text(s, 0, 5, 'bold 89px Georgia', '#172e51', 78)
      ctx.restore()
    }
    text('DU', 494, 192, 'bold 74px Georgia', '#172e51', 156)
    text('MIDI', 494, 307, 'bold 179px Georgia', '#1c3761', 554)
    reflect(494, () => {
      line(
        'M 12 449 Q64 487 116 440 C153 401 163 471 123 467 Q78 453 42 477 M 85 454 C229 416 417 555 441 411 C460 373 490 430 466 434 Q435 426 448 414',
        '#8b6144',
        14,
      )
      line('M 405 458 Q337 490 296 445 Q345 468 354 447 M 446 167 Q481 237 461 278', '#ead2a6', 15)
    })
  })
  for (let k of ['roses', 'flower'])
    area(k, (w, h) => {
      ctx.fillStyle = '#b9684e'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = '#e6b78e'
      ctx.lineWidth = 9
      ctx.strokeRect(5, 5, w - 10, h - 10)
      for (let j of k === 'roses' ? [-1, 0, 1] : [0]) {
        ctx.save()
        ctx.translate(w / 2 + j * 148, h / 2)
        for (let i = 0; i < 8; i++) {
          ctx.rotate(Math.PI / 4)
          line('M0 8 Q-36 37 0 55 Q36 37 0 8Z', '#753b2b', 4, '#e5bc92')
          line('M0 24 L0 48', '#ae6143', 4)
        }
        ctx.beginPath()
        ctx.arc(0, 0, 17, 0, 2 * Math.PI)
        ctx.fillStyle = '#6a3f34'
        ctx.fill()
        ctx.restore()
      }
    })
  area('hotel', (w, h) =>
    text('GRAND HÔTEL DU MIDI', w / 2, h * 0.55, 'bold 66px Georgia', '#fff7dc', w - 15),
  )
  for (let k of ['banner', 'theatre'])
    area(k, (w, h) => {
      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.rotate(Math.PI / 2)
      ctx.scale(h / 80, w / 330)
      const hotel = k === 'banner'
      text(hotel ? 'HÔTEL' : 'BRASSERIE', 0, -129, 'bold 20px Georgia', '#fff8ee', 73)
      text(hotel ? 'DU MIDI' : 'THÉÂTRE', 0, -109, 'bold 20px Georgia', '#fff8ee', 73)
      text(hotel ? 'M' : 'T', 0, -2, 'italic 84px Georgia', '#fff8ee', 64)
      text(hotel ? 'CAFÉ' : 'DU', 0, 98, '18px Georgia', '#fff8ee', 64)
      text(hotel ? 'BAR' : 'THÉÂTRE', 0, 117, '18px Georgia', '#fff8ee', 62)
      ctx.restore()
    })
  for (let k of ['palm', 'lyre'])
    area(k, (w, h) => {
      const dark = '#494643'
      ctx.fillStyle = dark
      for (let y of [9, 29, h - 29, h - 9]) ctx.fillRect(0, y, w, 6)
      for (let j = 0; j < 2; j++) {
        ctx.save()
        ctx.translate(j * 262, 0)
        reflect(131, () => {
          line(
            'M126 0 L126 246 M0 0 L0 246 M4 97 C64 48 62 11 9 24 Q-7 39 13 47 T34 29 M0 149 C64 198 62 235 9 222 Q-7 207 13 199 T34 217',
            dark,
            7,
          )
          if (k === 'palm') {
            line(
              'M0 128 C44 28 105 16 109 62 C110 85 74 86 76 65 Q80 52 93 64 M2 125 C35 208 105 232 107 180 C108 157 76 150 76 175 Q80 187 94 173',
              dark,
              8,
            )
            line('M28 123 Q60 68 107 123 Q60 178 28 123Z', dark, 6)
            line('M47 123 L66 102 L85 123 L66 144Z', null, 0, dark)
          } else {
            line(
              'M6 208 C107 163 72 91 80 54 Q80 18 107 35 Q123 61 91 61 M37 195 C130 186 90 123 70 112 C35 92 26 114 43 133 Q58 136 55 120',
              dark,
              8,
            )
            line('M2 128 Q52 138 21 178 M72 212 Q99 200 115 221', dark, 7)
          }
        })
        ctx.restore()
      }
    })
}
