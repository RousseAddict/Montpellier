import { frame, tri, quad, polygon, beam, post, tier, tint, pi, cos, sin, g } from './mesh.mjs'
import { house, wall, tones, guard, roof, screen } from './republique.mjs'
import { segment, streetLevel } from './ecusson-fronts.mjs'
import { windowBay, course, panelDoor, elevation, pediment, wallLight } from './dressed-stone.mjs'
import { glass } from './heritage.mjs'
import { rosette } from './midi.mjs'
import { lantern } from './squares.mjs'

// CityGML face, bays, upper levels, wall finish, use, balcony levels,
// street-facing point and optional cornice elevation (NGF metres).
const lr = [-539, -120],
  po = [-505, -188],
  garden = [-523, -194],
  via = [-565, -253]
export const ledru = {
  B136844: [[17, 5, 3, 'miel', 'boutique', '1', [-503, -35]]],
  B137081: [[60, 7, 3, 'pierre', 'arcade', '13', [-514, -56]]],
  B136450: [[53, 7, 3, 'craie', 'boutique', '2', [-522, -76]]],
  B136811: [[19, 3, 3, 'blond', 'arcade', '12', [-533, -94]]],
  B137092: [[18, 4, 3, 'cendre', 'porte', '1', [-533, -103]]],
  B136825: [[6, 5, 2, 'chaux', 'atelier', '', lr]],
  B137085: [
    [24, 8, 4, 'ivoire', 'hotel', '13', [-547, -148]],
    [47, 5, 4, 'ivoire', 'hotel', '13', [-535, -173]],
    [25, 3, 4, 'ivoire', 'demeure', '', [-522, -124]],
  ],
  B142843: [
    [46, 7, 2, 'craie', 'retrait', '', [-496, -44], 49.59],
    [39, 6, 1, 'pierre', 'vitrines', '', [-496, -44]],
    [31, 3, 1, 'pierre', 'vitrines', '', [-511, -12]],
  ],
  B142951: [
    [21, 10, 3, 'pierre', 'galerie', '', [-511, -68]],
    [23, 14, 3, 'pierre', 'galerie', '', [-517, -99]],
    [24, 4, 3, 'pierre', 'demeure', '', [-550, -118]],
  ],
  B142954: [
    [53, 2, 3, 'sable', 'porte', '1', lr],
    [13, 2, 3, 'sable', 'grille', '1', lr],
    [23, 1, 1, 'chaux', 'remise', '', lr],
    [14, 7, 3, 'sable', 'demeure', '', [-551, -118]],
  ],
  B142993: [[0, 1, 0, 'blond', 'remise', '', [-545, -153]]],
  B142953: [
    [97, 2, 2, 'pierre', 'demeure', '', [-552, -181]],
    [19, 2, 2, 'pierre', 'demeure', '', [-552, -181]],
    [96, 3, 2, 'pierre', 'demeure', '', [-556, -188]],
    [23, 1, 2, 'pierre', 'demeure', '', [-561, -195]],
    [82, 2, 2, 'pierre', 'demeure', '', [-561, -201]],
    [77, 6, 2, 'pierre', 'grille', '', [-582, -158]],
    [86, 7, 2, 'pierre', 'demeure', '', [-592, -223]],
  ],
  B137044: [
    [50, 3, 1, 'pierre', 'haut', '', via],
    [68, 4, 1, 'ivoire', 'haut', '', via],
    [111, 4, 1, 'ivoire', 'demeure', '', [-551, -218]],
    [115, 2, 1, 'ivoire', 'remise', '', via],
    [114, 1, 0, 'ivoire', 'portail', '', via],
    [110, 2, 1, 'ivoire', 'remise', '', via],
    [116, 5, 1, 'craie', 'jardin', '', garden],
    [90, 2, 3, 'ivoire', 'jardin', '', garden],
    [54, 3, 3, 'ivoire', 'jardin', '', garden],
    [86, 1, 3, 'ivoire', 'jardin', '', garden],
    [105, 6, 3, 'ivoire', 'jardin', '', garden],
    [106, 4, 3, 'pierre', 'lunas', '', [-489, -190]],
    [107, 5, 3, 'pierre', 'lunas', '', [-487, -211]],
  ],
  B136768: [
    [105, 2, 3, 'pierre', 'haut', '', via],
    [196, 2, 3, 'pierre', 'haut', '', via],
    [74, 4, 0, 'sable', 'portail', '', via],
    [109, 2, 2, 'craie', 'demeure', '', via],
    [66, 3, 2, 'pierre', 'demeure', '', [-550, -242]],
    [43, 2, 3, 'chaux', 'demeure', '', via],
  ],
  B137059: [
    [58, 2, 1, 'sable', 'remise', '', [-553, -269]],
    [77, 3, 1, 'ivoire', 'remise', '', [-553, -272]],
    [60, 1, 1, 'chaux', 'remise', '', via],
    [59, 2, 1, 'sable', 'remise', '', [-553, -291]],
    [78, 2, 1, 'chaux', 'remise', '', via],
    [35, 4, 3, 'pierre', 'demeure', '', via],
    [62, 2, 4, 'chaux', 'demeure', '', via],
    [51, 1, 4, 'chaux', 'demeure', '', via],
  ],
  B142984: [
    [11, 1, 1, 'pierre', 'portail', '', via],
    [12, 1, 1, 'pierre', 'remise', '', via],
    [10, 1, 1, 'pierre', 'remise', '', via],
  ],
}
export const poitevine = {
  B136931: [[10, 3, 2, 'sable', 'demeure', '', [-523, -182]]],
  B136726: [[8, 2, 2, 'chaux', 'demeure', '', [-512, -184]]],
  B136898: [[2, 3, 3, 'craie', 'demeure', '', po]],
  B145701: [[32, 4, 3, 'miel', 'demeure', '', [-497, -195]]],
  B136913: [
    [5, 1, 3, 'sable', 'demeure', '', [-491, -199]],
    [14, 1, 3, 'sable', 'demeure', '', [-491, -199]],
  ],
  B136887: [[7, 2, 3, 'chaux', 'demeure', '', [-481, -204]]],
  B136581: [
    [49, 3, 3, 'pierre', 'valfere', '', [-471, -210]],
    [17, 2, 3, 'pierre', 'valfere', '', [-457, -208], 56.1],
    [4, 2, 3, 'pierre', 'lunas', '', [-457, -200], 56.1],
  ],
  B136863: [[9, 2, 3, 'cendre', 'demeure', '', [-468, -213]]],
  B136718: [[5, 2, 3, 'chaux', 'demeure', '', [-462, -218]]],
  B136934: [
    [5, 2, 3, 'sable', 'demeure', '', [-456, -222]],
    [3, 1, 3, 'sable', 'demeure', '', [-454, -226], 59.6],
  ],
  B137213: [[3, 1, 3, 'craie', 'demeure', '', [-451, -226]]],
  B136960: [[5, 2, 3, 'ivoire', 'demeure', '', [-479, -198]]],
  B137293: [[1, 1, 3, 'pierre', 'demeure', '', [-474, -202]]],
  B137004: [[7, 1, 2, 'sable', 'demeure', '', [-475, -204]]],
  B137282: [[6, 1, 2, 'craie', 'demeure', '', [-467, -205]]],
  B136813: [
    [19, 2, 3, 'pierre', 'demeure', '', [-464, -206]],
    [12, 3, 3, 'chaux', 'demeure', '', [-456, -212]],
  ],
  B136980: [
    [6, 1, 2, 'miel', 'demeure', '', [-449, -229]],
    [7, 2, 3, 'miel', 'demeure', '', [-438, -218]],
  ],
}
export const pagezy = {
  B105450: [
    [10, 8, 3, 'ivoire', 'porte', '13', [-6, 381]],
    [11, 3, 3, 'ivoire', 'boutique', '13', [-8, 400]],
    [12, 4, 3, 'ivoire', 'boutique', '13', [4, 412]],
    [9, 3, 3, 'craie', 'demeure', '', [12, 354]],
    [18, 3, 3, 'sable', 'demeure', '', [25, 383]],
  ],
  B107283: [
    [11, 6, 4, 'blond', 'hotel', '13', [16, 424]],
    [18, 4, 4, 'sable', 'demeure', '', [27, 382]],
  ],
  B107382: [
    [38, 1, 4, 'pierre', 'boutique', '13', [30, 428]],
    [36, 1, 4, 'pierre', 'boutique', '13', [66, 416]],
  ],
  B107502: [
    [37, 5, 3, 'blond', 'hotel', '13', [-14, 425]],
    [38, 3, 3, 'blond', 'hotel', '13', [-17, 402]],
    [39, 5, 3, 'blond', 'arcade', '13', [-36, 405]],
    [41, 2, 3, 'sable', 'demeure', '', [-43, 439]],
    [45, 2, 3, 'blond', 'demeure', '', [-35, 438]],
    [43, 2, 3, 'sable', 'demeure', '', [-38, 439]],
  ],
  B107413: [[14, 6, 2, 'argile', 'boutique', '1', [-54, 411]]],
  B107280: [[27, 9, 3, 'chaux', 'boutique', '1', [-55, 417]]],
  B107529: [
    [10, 5, 3, 'sable', 'arcade', '1', [-30, 410]],
    [11, 1, 3, 'sable', 'boutique', '1', [-12, 397]],
    [12, 5, 3, 'sable', 'grille', '1', [-26, 384]],
  ],
  B107521: [
    [2, 5, 0, 'blond', 'atelier', '', [-25, 391]],
    [3, 2, 0, 'blond', 'atelier', '', [-12, 394]],
    [4, 1, 0, 'blond', 'remise', '', [1, 385]],
  ],
  B107370: [
    [763, 3, 1, 'pierre', 'remise', '', [3, 377]],
    [765, 1, 1, 'pierre', 'remise', '', [-12, 387]],
    [757, 3, 1, 'pierre', 'jardin', '', [-22, 381]],
    [756, 3, 1, 'pierre', 'jardin', '', [-12, 359]],
  ],
  B107489: [[26, 1, 1, 'chaux', 'remise', '', [4, 355]]],
  B107486: [
    [489, 2, 2, 'craie', 'demeure', '', [23, 302]],
    [515, 3, 2, 'craie', 'demeure', '', [9, 286]],
  ],
}
const stone = 0xd3c0a2,
  ivory = 0xede0c7,
  iron = 0x373b3a,
  brass = 0xb5965c
const both = [-1, 1]

// Small openings in thick limestone walls. Some bays at the Lunas
// corner are sealed, with the original stone surrounds still visible.
function recess(f, x, y, w, h, blind, glazed = true) {
  const b = f.box
  b(x, y, 0.041, w + 0.26, h + 0.23, 0.088, 0xb9a78e)
  if (blind) b(x, y + 0.13, 0.101, w, h - 0.11, 0.046, 0xd7c6ad)
  else if (glazed) glass(f, x, y + 0.111, 0.104, w, h - 0.11, 2, 3, 0x5a6468)
  else b(x, y + 0.11, 0.09, w, h - 0.11, 0.072, 0x4b4a42)
  for (let s of both) {
    b(x + s * (w * 0.5 + 0.046), y, 0.119, 0.119, h + 0.19, 0.195, stone)
    b(x + s * (w * 0.5 + 0.067), y, 0.205, 0.09, h + 0.187, 0.061, ivory)
  }
  b(x, y + 0.013, 0.143, w + 0.38, 0.106, 0.273, ivory)
  b(x, y + h, 0.144, w + 0.317, 0.153, 0.231, stone)
  if (blind || !glazed) return
  b(x, y + 0.101, 0.134, 0.049, h - 0.11, 0.045, 0xc3bcac)
  for (let t of [0.387, 0.71]) b(x, y + h * t, 0.131, w, 0.047, 0.05, 0xaaa99c)
}
function manor(f, n, levels, finish, use, cap, seed) {
  const [paint, , shutters, wood] = tones[finish],
    b = f.box
  const old = use === 'valfere',
    lunas = use === 'lunas',
    yard = use === 'jardin',
    shop = use === 'atelier'
  const width = f.w,
    base = f.grade(0),
    pitch = (width - 0.177) / n
  const floor = Math.min(4.61, ((cap - 0.44 - base) / (levels + 1)) * 1.148),
    deck = base + floor
  tier(1)
  f.glassMaterial = 183
  b(0, base - 0.54, 0.028, width, 0.953, 0.112, tint(paint, 0.797))
  b(0, base + 0.402, 0.068, width, 0.093, 0.166, stone)
  for (let s of both) {
    b(s * (width / 2 - 0.099), base - 0.3, 0.037, 0.194, cap - base - 0.08, 0.122, stone)
    b(s * (width / 2 - 0.124), deck - 0.24, 0.103, 0.214, 0.127, 0.211, ivory)
  }
  course(f, cap - 0.578, width - 0.153, 0, 0, old || lunas || yard)
  for (let k = 0; k < levels; k++) {
    const y = deck + (k * (cap - 0.481 - deck)) / levels
    b(0, y - 0.237, 0.039, width, 0.085, 0.153, 0xbba98e)
    b(0, y - 0.154, 0.084, width + 0.038, 0.116, 0.205, ivory)
  }
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * pitch,
      ground = f.grade(x) - 0.123
    const door = i === (seed % 2 ? 0 : n - 1)
    const gateTop = levels ? deck - 0.517 : cap - 0.799
    if (old || (door && lunas) || (yard && levels === 1)) {
      const w = Math.min(pitch - 0.77, 1.934),
        h = gateTop - ground - 0.217
      windowBay(f, x, ground, 0.083, w, h, 'arch', 0x33312b, 0x635547)
      if (old) {
        b(x, ground, 0.192, w - 0.07, h - w / 2, 0.099, 0x38352f)
        for (let j = 0; j < 12; j++)
          b(x + w * ((j + 0.5) / 12 - 0.5), ground, 0.279, 0.042, h - w / 2, 0.042, iron)
        b(x, ground + h - w / 2 - 0.637, 0.262, w, 0.08, 0.161, iron)
      } else panelDoor(f, x, ground, 0.217, w - 0.039, h - w * 0.5, wood)
    } else if (shop || use === 'vitrines') {
      f.glassMaterial = 184
      streetLevel(f, x, ground, pitch, gateTop, wood, false)
      f.glassMaterial = 183
    } else if (door || use === 'remise' || (use === 'portail' && i === 1)) {
      const w = Math.min(pitch - 0.528, use === 'portail' ? 3.48 : use === 'remise' ? 2.38 : 1.573),
        h = Math.min(4.19, gateTop - ground - 0.289)
      b(x, ground, 0.132, w + 0.375, h + 0.19, 0.27, stone)
      panelDoor(f, x, ground, 0.274, w, h, wood)
      b(x, ground + h + 0.121, 0.17, w + 0.577, 0.111, 0.384, ivory)
      if (lunas) pediment(f, x, ground + h + 0.247, 0.126, w + 0.423, 0.305)
    } else {
      const w = Math.min(pitch * 0.416, 1.22),
        h = Math.min(1.771, gateTop - ground - 1.368)
      recess(f, x, ground + 1.013, w, h, false)
      for (let j = 1; j < 8; j++)
        b(x + w * (j / 8 - 0.5), ground + 1.117, 0.201, 0.032, h - 0.102, 0.034, iron)
    }
    for (let k = 0; k < levels; k++) {
      const height = (cap - 0.481 - deck) / levels,
        top = k === levels - 1
      const y = deck + k * height + (top ? 0.464 : 0.28)
      const h = Math.min(height - (top ? 1.082 : 0.736), top && lunas ? 0.92 : top ? 1.872 : 2.583)
      const w = Math.min(old || lunas ? 1.141 : 1.241, pitch * 0.418)
      const closed = lunas && (i + k * 2) % 4 !== 1 && !top
      recess(f, x, y, w, h, closed)
      if (!old && !lunas) {
        if (shutters && pitch > w * 2 + 0.14)
          screen(f, x, y + 0.112, w, h - 0.112, shutters, (seed + i + 2 * k) % 8)
        if ((yard || i % 2 === 0) && !top) guard(f, x, y + 0.021, w + 0.274, false, yard)
      }
    }
  }
  if (old || lunas || width > 6.5) {
    const u = -width * 0.5 + 0.192
    beam(f.point(u, base - 0.23, 0.235), f.point(u, cap - 0.299, 0.235), 0.055, 0x777570, 7)
    for (let y = base + 1.24; y < cap - 1; y += 2.78) b(u, y, 0.221, 0.16, 0.064, 0.187, iron)
    if (width > 5.5) wallLight(f, -width * 0.5 + 0.562, base + 4.35, 0.183)
    if (old) {
      b(u + 0.585, base + 3.11, 0.16, 0.65, 0.334, 0.082, 0x43382f)
      for (let i = 0; i < 9; i++) b(u + 0.39 + i * 0.051, base + 3.236, 0.21, 0.026, 0.092, 0.02, brass)
    }
  }
  tier(0)
}
// The long west side has narrow vertical windows above shallow arched
// shopfronts, with two upper bays for each opening on the street.
function arcade(f, n, cap, recessed) {
  const b = f.box,
    pitch = (f.w - 0.35) / n,
    base = f.grade(0),
    deck = recessed ? 40.25 : base + (cap - base) * 0.318
  tier(1)
  f.glassMaterial = 183
  const levels = recessed ? 2 : 3,
    rise = (cap - deck - 0.459) / levels
  course(f, cap - 0.545, f.w - 0.16)
  for (let j = 0; j < levels; j++) {
    const y = deck + j * rise
    b(0, y - 0.233, 0.065, f.w, 0.184, 0.213, stone)
    b(0, y - 0.08, 0.132, f.w, 0.098, 0.312, ivory)
    for (let i = 0; i < n; i++) {
      const x = pitch * (i - (n - 1) * 0.5),
        w = pitch * 0.481,
        h = rise - (j === levels - 1 ? 1.16 : 0.672)
      recess(f, x, y + 0.23, w, h, false)
      b(x, y + 0.407, 0.273, w + 0.151, 0.052, 0.077, iron)
      b(x, y + 0.924, 0.273, w + 0.151, 0.048, 0.065, iron)
      for (let s of both) b(x + s * (w + 0.1) * 0.5, y + 0.302, 0.271, 0.043, 0.675, 0.072, iron)
    }
  }
  if (!recessed) {
    f.glassMaterial = 184
    for (let i = 0; i < n; i += 2) {
      const x = pitch * (i + 1 - n * 0.5),
        ground = f.grade(x) - 0.12,
        w = 2 * pitch - 0.636,
        head = deck - 0.952,
        h = head - ground
      glass(f, x, ground, 0.092, w, h, 3, 2, 0x3e4249)
      for (let j = -2; j <= 2; j++) b(x + j * w * 0.225, ground, 0.144, 0.074, h, 0.072, iron)
      b(x, head - 0.361, 0.197, w, 0.386, 0.16, i % 4 ? 0x413b36 : 0x405353)
      for (let j = 0; j < 14; j++) {
        const q = (k, d) =>
          f.point(x + w * (k / 14 - 0.5), head + 0.471 * sin((pi * k) / 14) + d, 0.168 + d * 0.128)
        quad(q(j, 0), q(j + 1, 0), q(j + 1, 0.232), q(j, 0.232), j % 2 ? stone : ivory)
        tri(f.point(x, head - 0.018, 0.12), q(j, 0), q(j + 1, 0), iron)
      }
      for (let s of both) b(x + s * (w * 0.5 + 0.113), ground, 0.092, 0.238, h + 0.049, 0.174, stone)
    }
  }
  tier(0)
}

// Preserve the measured 65-segment arc on Jules Ferry. Its two straight
// returns and the bend share the same sill and balcony heights.
function ferryAttic(faces, done) {
  // The street wall steps back twice above the fourth-floor cornice.
  // The lower of the two terraces retains the circular bow.
  for (const [i, n] of [
    [33, 5],
    [42, 1],
    [44, 3],
    [46, 3],
    [78, 5],
  ]) {
    const paths = faces[i][1],
      f = segment(paths[0], 46, 437)
    const bottom = f.low,
      upper = bottom > 45,
      h = upper ? 3.04 : 2.75
    wall(f, paths, upper ? tones.sable : tones.ivoire)
    done.add(i)
    tier(1)
    f.glassMaterial = 183
    f.box(0, bottom + h - 0.185, 0.097, f.w + 0.052, 0.181, 0.254, ivory)
    f.box(0, bottom + h - 0.217, 0.071, f.w, 0.053, 0.187, stone)
    const step = (f.w - 0.19) / n
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) * 0.5) * step
      recess(f, x, bottom + 0.123, 1.422, h - 0.582, false)
      f.box(x, bottom + 0.201, 0.176, 0.058, h - 0.689, 0.158, ivory)
    }
    guard(f, 0, bottom + 0.112, f.w - 0.039, true, false)
    tier(0)
  }
  for (let i = 47; i <= 77; i++) {
    const paths = faces[i][1],
      f = segment(paths[0], 41, 433)
    wall(f, paths, tones.ivoire)
    done.add(i)
    tier(1)
    f.box(0, 45.715, 0.097, f.w + 0.039, 0.181, 0.254, ivory)
    f.box(0, 43.221, 0.412, f.w * 1.34, 0.116, 0.941, ivory)
    for (let y of [43.334, 43.956, 44.201]) f.box(0, y, 0.843, f.w * 1.43, 0.046, 0.041, iron)
    f.box(0, 43.301, 0.843, 0.042, 0.947, 0.042, iron)
    if (i === 54 || i === 70) {
      f.glassMaterial = 183
      recess(f, 0, 43.273, 1.31, 2.168, false)
    }
    tier(0)
  }
}
function ferryCorner(paths) {
  const r = paths[0].filter((p) => p[1] > 42),
    cap = 43.15
  const arc = r.slice(1, -1),
    lengths = [0]
  for (let i = 1; i < arc.length; i++)
    lengths.push(lengths.at(-1) + Math.hypot(arc[i][0] - arc[i - 1][0], arc[i][2] - arc[i - 1][2]))
  const length = lengths.at(-1)
  const floor = 30.0,
    rise = (cap - 0.457 - floor) / 4
  for (let [i, j, n] of [
    [0, 1, 4],
    [r.length - 2, r.length - 1, 2],
  ]) {
    const pts = [r[i], r[j], [r[j][0], 25.73, r[j][2]], [r[i][0], 25.73, r[i][2]]]
    const f = segment(pts, 46, 436)
    wall(f, [pts], tones.pierre)
    house(f, n, 4, 'pierre', 'boutique', '13', cap, 107382, floor)
  }
  let edges = []
  for (let i = 0; i < arc.length; i++) {
    const a = arc[Math.max(0, i - 1)],
      b = arc[Math.min(arc.length - 1, i + 1)]
    const ang = Math.atan2(b[2] - a[2], b[0] - a[0]) - pi
    edges.push(frame(arc[i][0], arc[i][2], ang))
  }
  for (let i = 1; i < edges.length; i++) {
    const p = (k, y, d) => edges[k].point(0, y, d)
    const band = (y, Y, d, D, col, m = 0) =>
      quad(
        p(i - 1, y, d),
        p(i, y, d),
        p(i, Y, D),
        p(i - 1, Y, D),
        col,
        m,
        lengths[i - 1] / 0.55,
        0,
        lengths[i] / 0.55,
        1,
      )
    const lip = (y, h, d, col) => {
      band(y, y, -0.036, d, tint(col, 0.851))
      band(y, y + h, d, d, col)
      band(y + h, y + h, d, -0.036, col)
    }
    band(25.06, cap, 0, 0, 0xd8c9b0)
    lip(cap - 0.495, 0.267, 0.215, stone)
    lip(cap - 0.228, 0.196, 0.419, ivory)
    for (let j = 0; j < 4; j++) {
      const y = floor + rise * j
      lip(y - 0.211, 0.19, j % 2 ? 0.19 : 0.868, stone)
      if (j % 2 === 0) {
        lip(y - 0.053, 0.071, 0.92, ivory)
        band(y, y + 0.933, 0.83, 0.83, iron, 182)
        band(y + 0.923, y + 0.991, 0.849, 0.849, iron)
      }
    }
  }
  for (let i = 0; i < 2; i++) {
    const f = edges[lengths.findIndex((v) => v >= (length * (i + 0.5)) / 2)]
    f.glassMaterial = 184
    streetLevel(f, 0, 25.561, 2.98, 29.488, 0x465653, false)
    f.glassMaterial = 183
    for (let j = 0; j < 4; j++) {
      windowBay(f, 0, floor + rise * j + 0.181, 0.097, 1.255, 2.236, j < 2 ? 'cap' : 'plain', 0x575e67)
      if (j % 2) guard(f, 0, floor + rise * j, 1.689, false, true)
    }
  }
  tier(0)
}

// Railings and iron door at the curved belvedere of the Hôtel de Lunas.
function belvedere(faces) {
  const ring = faces[18][1][0]
  for (let i = 1; i <= 6; i++) {
    const a = ring[i - 1],
      b = ring[i],
      f = segment([a, b], -548, -160)
    const w = f.w
    f.box(0, 44.286, 0.079, w + 0.139, 0.217, 0.35, stone)
    f.box(0, 44.477, 0.117, w + 0.148, 0.119, 0.476, ivory)
    f.box(0, 45.586, 0.041, w + 0.074, 0.077, 0.087, iron)
    f.box(w / 2, 44.517, 0.062, 0.074, 1.136, 0.086, iron)
    quad(
      f.point(-w / 2, 44.56, 0.059),
      f.point(w / 2, 44.56, 0.059),
      f.point(w / 2, 45.61, 0.059),
      f.point(-w / 2, 45.61, 0.059),
      0x475251,
      182,
      0,
      0,
      w / 0.53,
      1,
    )
    if (w > 2.8) {
      for (let s of both) {
        f.box(s * (w / 2 - 0.132), 40.055, 0.09, 0.292, 4.188, 0.302, stone)
        f.box(s * (w / 2 - 0.132), 43.884, 0.224, 0.395, 0.216, 0.35, ivory)
      }
    }
  }
  const f = frame(-541.62, -166.755, 0.773)
  f.glassMaterial = 183
  windowBay(f, 0, 40.241, 0.125, 1.723, 3.485, 'arch', 0x4b463b, 0x433c36)
  for (let i = -7; i <= 7; i++) f.box(i * 0.106, 40.263, 0.244, 0.04, 2.68, 0.054, iron)
}
export const westernTrees = [
  [-544.4, -181.1, 13],
  [-541.9, -175.8, 16.4],
  [-536.4, -176.4, 15.4],
  [-530.8, -177.6, 12.8],
  [-526.1, -181.1, 9.2],
  [-539.6, -185.1, 10.7],
  [-544.7, -190.7, 7.6],
  [-536, -189, 5.1],
  [-529.9, -182.4, 9.1],
  [-520.2, -188.9, 8.7],
  [-514.9, -191.3, 8],
  [-515.4, -199.4, 7.3],
  [-509.1, -200.1, 7.8],
  [-548, -219, 7.1],
  [-540.6, -221.1, 7],
  [-545.6, -232.2, 6.7],
  [-560.2, -147, 9.2],
  [-563.8, -142.5, 10.4],
  [-562.4, -150.1, 8.1],
  [-32.45, 437.21, 9.67],
  [-42.95, 432.81, 8.65],
  [-42.11, 441.13, 12.71],
  [-47.84, 446.39, 10.32],
  [-36.06, 445.48, 12.62],
  [-39.03, 453.36, 11.38],
  [-48.11, 454.77, 9.88],
  [-4.2, 363.8, 8.51],
  [-8.4, 361.4, 7.43],
  [-1.6, 359.5, 7.3],
  [15.12, 362.5, 7.06],
  [-147.8, 219.7, 6.5],
  [-152.6, 218.2, 5.26],
]
function enclosure(points, h, ironwork = false) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      f = elevation(a, b),
      count = Math.ceil(f.w / 3.89)
    for (let j = 0; j < count; j++) {
      const w = f.w / count,
        u = (j - (count - 1) / 2) * w
      const lo = Math.min(f.grade(u - w / 2), f.grade(u + w / 2)) - 0.43
      const top = h ?? f.grade(u) + 1.107
      const block = (y, v) => [f.point(u - w / 2, y, v), f.point(u + w / 2, y, v)]
      for (let s of both) {
        const [l, r] = block(lo, s * 0.229),
          [L, R] = block(top, s * 0.229)
        quad(l, r, R, L, 0xcaba9d, 194, 0, 0, w, top - lo)
      }
      f.box(u, top - 0.049, 0, w + 0.045, 0.175, 0.572, ivory)
      f.box(u + w / 2, lo, 0, 0.268, top - lo + 0.217, 0.55, stone)
      if (ironwork) {
        f.box(u, top + 1.373, 0, w + 0.048, 0.073, 0.068, iron)
        f.box(u + w / 2, top, 0, 0.102, 1.46, 0.106, iron)
        quad(
          f.point(u - w / 2, top, 0),
          f.point(u + w / 2, top, 0),
          f.point(u + w / 2, top + 1.36, 0),
          f.point(u - w / 2, top + 1.36, 0),
          iron,
          182,
          0,
          0,
          Math.round(w / 0.659),
          1,
        )
      }
    }
  }
}
export function westernGardens() {
  enclosure(
    [
      [-26.92, 432.46],
      [-31.08, 442.81],
      [-37.87, 461.64],
    ],
    null,
    true,
  )
  enclosure(
    [
      [-42.47, 426.89],
      [-48.85, 436.13],
    ],
    null,
    false,
  )
  enclosure(
    [
      [-549.53, -202.9],
      [-543.37, -171.36],
    ],
    44.52,
    true,
  )
  enclosure(
    [
      [-535.07, -168.46],
      [-498.86, -191.82],
    ],
    44.49,
    true,
  )
  enclosure(
    [
      [-551, -215.8],
      [-552.1, -225.86],
    ],
    46.01,
  )
  enclosure(
    [
      [-556, -263.56],
      [-556.65, -277.31],
    ],
    47.66,
  )
  enclosure(
    [
      [-545.55, -123.8],
      [-549.8, -134.47],
    ],
    40.31,
    true,
  )
  // Break the enclosure at the gatehouse rather than crossing its door.
  enclosure(
    [
      [-554.4, -145.28],
      [-556.28, -149.97],
    ],
    null,
    true,
  )
  enclosure(
    [
      [-558.01, -154.4],
      [-559.8, -162.8],
      [-564.7, -172.8],
    ],
    null,
    true,
  )
  enclosure(
    [
      [3.52, 353.99],
      [-4.04, 372.08],
    ],
    null,
    true,
  )
  enclosure(
    [
      [10.8, 358.1],
      [7.85, 366.39],
    ],
    null,
    true,
  )
  tier(1)
  for (let [x, z] of [
    [-546.1, -167.2],
    [-531.2, -172.17],
    [-513.3, -182.41],
    [-160.4, 246.2],
    [-146.42, 253.72],
    [-4.6, 391.6],
    [4.21, 366.1],
    [-18.7, 410.3],
    [10.63, 410.21],
    [-35.5, 409.17],
  ])
    lantern(x, z, 4.032)
  for (let [a, b] of [
    [
      [-4.91, 392.45],
      [13.18, 342.89],
    ],
    [
      [-13.64, 418.87],
      [-24.07, 447.13],
    ],
    [
      [-24.2, 401.88],
      [-43.53, 409.61],
    ],
    [
      [-126.2, 262.64],
      [-90.1, 280.81],
    ],
    [
      [-90.1, 280.81],
      [-36.6, 307.39],
    ],
  ]) {
    const f = elevation(a, b),
      m = Math.floor(f.w / 3.42)
    for (let i = 0; i < m; i++) {
      const u = f.w * ((i + 0.5) / m - 0.5),
        [x, z] = f.p(u),
        y = g(x, z)
      post(x, y - 0.118, z, 0.069, 0.966, iron, 8)
      post(x, y + 0.778, z, 0.073, 0.053, ivory, 8)
    }
  }
  tier(0)
}
// Floor lines stay horizontal around a street corner even on sloping streets.
const firstFloor = { B137085: 44.21, B107502: 30.91, B107529: 30.85, B105450: 30.69, B107382: 30 }
const all = { ...ledru, ...poitevine, ...pagezy }
export function westernFronts(id, faces) {
  if (id === 'B137284') {
    belvedere(faces)
    return faces.map(([kind, paths]) => {
      if (kind === 'W') wall(segment(paths[0], -550, -160), paths, tones.pierre)
      else if (kind === 'R') polygon(paths, ([x, , z]) => [x, z], 0xaea494, 250)
      else return [kind, paths]
      return ['modelled', paths]
    })
  }
  if (!all[id]) return faces
  const seed = Number(id.slice(1)),
    done = new Set()
  for (let [i, n, levels, finish, use, balconies, to, limit] of all[id]) {
    const [k, paths] = faces[i]
    if (k !== 'W') throw Error('Western elevation missing ' + id + ' / ' + i)
    const f = segment(paths[0], ...to)
    const cap = limit ?? Math.max(...paths[0].map((p) => p[1]))
    wall(f, paths, tones[finish])
    if (use === 'haut') {
      const rise = (cap - f.low) / levels
      f.glassMaterial = 183
      tier(1)
      course(f, cap - 0.489, f.w - 0.12, 0, 0, false)
      for (let j = 0; j < n; j++) {
        const u = ((j - (n - 1) / 2) * f.w) / n
        for (let k = 0; k < levels; k++) {
          const y = f.low + rise * k + 0.48,
            h = Math.min(rise - 1.33, 2.08)
          recess(f, u, y, 1.132, h, false)
          screen(
            f,
            u,
            y + 0.117,
            1.132,
            h - 0.117,
            tones[finish][2] || (id === 'B137044' ? 0x87918b : 0x617069),
            (seed + j + k) % 7,
          )
        }
      }
      tier(0)
    } else if (use === 'galerie' || use === 'retrait') arcade(f, n, cap, use === 'retrait')
    else if (['hotel', 'boutique', 'porte', 'arcade', 'grille'].includes(use)) {
      house(f, n, levels, finish, use === 'hotel' ? 'arcade' : use, balconies, cap, seed, firstFloor[id])
      if (use === 'hotel') {
        tier(2)
        const pitch = (f.w - 0.34) / n,
          deck = firstFloor[id] ?? f.grade(0) + Math.min(5.08, ((cap - f.grade(0)) / (levels + 1)) * 1.154)
        for (let j = 0; j < n; j++) {
          const u = pitch * (j - (n - 1) * 0.5)
          for (let s of both) {
            f.box(u + s * 0.745, deck - 0.592, 0.27, 0.196, 0.43, 0.485, stone)
            f.box(u + s * 0.745, deck - 0.381, 0.358, 0.252, 0.216, 0.637, ivory)
            rosette(f, u + s * 0.745, deck - 0.331, 0.691, 0.108)
          }
        }
        tier(0)
      }
    } else manor(f, n, levels, finish, use, cap, seed)
    done.add(i)
  }
  if (id === 'B107502') {
    // The slanted glazed rooflight has its own measured outline above
    // the flat curb. Project the ribs down the fall of the roof.
    const rings = faces[15][1]
    const [r] = rings
    polygon(
      rings,
      ([x, , z]) => [x, z],
      0x72909d,
      183,
      ([x, , z]) => [(x + 33) / 4, (z - 419) / 4],
    )
    tier(1)
    const p = ([x, y, z]) => [x, y + 0.028, z]
    for (let j = 0; j < r.length; j++) beam(p(r[j]), p(r[(j + 1) % r.length]), 0.043, 0xb6b7b2, 7)
    for (let j = 0; j < r.length; j++)
      if (j !== 5 && j !== 6) beam(p(r[j]), [-32.84, 44.92, 418.74], 0.028, 0xb6b7b2, 6)
    tier(0)
    done.add(15)
  }
  if (id === 'B107382') {
    ferryCorner(faces[34][1])
    ferryAttic(faces, done)
    done.add(34)
  }
  if (id === 'B137085') {
    for (let i of [28, 41, 48, 49]) {
      wall(segment(faces[i][1][0], -550, -165), faces[i][1], tones.ivoire)
      done.add(i)
    }
  }
  const clay = [0xc7815c, 0xcd8968, 0xba795b, 0xd69674][seed % 4]
  return faces.map(([kind, paths], i) => {
    if (!done.has(i)) {
      if (kind !== 'R') return [kind, paths]
      roof(paths, id, clay)
    }
    return ['modelled', paths]
  })
}
