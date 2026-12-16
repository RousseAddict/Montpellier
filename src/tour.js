import { views } from './views.js'

// The archive is ordered by survey date. Give the guided circuit its own
// stable sequence so that additional detail views never lengthen the trip.
const stops = [
  'region',
  'arbre',
  'richter',
  'mairie',
  'coeur',
  'charpak',
  'marianne',
  'europe',
  'piscine',
  'thessalie',
  'millenaire',
  'nombre',
  'polygone',
  'sauramps',
  'esplanade',
  'lycee-joffre',
  'corum',
  'fabre',
  'fleurs',
  'martyrs',
  'foch',
  'justice',
  'peyrou',
  'promenade',
  'arceaux',
  'jardin-des-plantes',
  'medecine',
  'pierre',
  'canourgue',
  'anne',
  'castellane',
  'jaures',
  'roch',
  'jeu-paume',
  'laissac',
  'tour-babote',
  'gare-saint-roch',
  'square-planchon',
  'paris-montpellier',
  'comedie-duo',
  'balcon',
  'tram-comedie',
  'gaumont-place',
  'comedie',
  'rue-loge',
  'ecusson',
]
export const tour = stops.map((id) => views.findIndex((v) => v.id === id))
export const archive = views.map((_, i) => i)

// The north side of the school is geographically closer to Le Corum.
// Keep its detail links with the school when returning to the guided tour.
export function nearestStop(x, z, subject) {
  if (
    typeof subject === 'string' &&
    (subject.endsWith('-joffre') ||
      subject === 'citadelle' ||
      subject === 'cour-ronde' ||
      subject === 'passerelle-citadelle')
  )
    return tour[stops.indexOf('lycee-joffre')]
  if (subject === 'parvis-roch' || subject === 'roch') return tour[stops.indexOf('roch')]
  const distance = (i) => Math.hypot(views[i].cam[0] - x, views[i].cam[1] - z)
  return tour.reduce((a, b) => (distance(b) < distance(a) ? b : a))
}

export function adjacent(sequence, current, delta) {
  const i = sequence.indexOf(current)
  return sequence[(i + delta + sequence.length) % sequence.length]
}

const rad = Math.PI / 180
const ease = (t) => t * t * (3 - 2 * t)
const mix = (a, b, t) => a + (b - a) * t
export function eye([x, z, h, d, yaw, pitch]) {
  const horizontal = d * Math.cos(pitch * rad)
  return [
    x + horizontal * Math.sin(yaw * rad),
    z + horizontal * Math.cos(yaw * rad),
    h + d * Math.sin(pitch * rad),
  ]
}

// Interpolate the eye in world space. Rotating a large orbit radius around
// the target can sweep the camera sideways through buildings on arrival.
export function journey(start, end) {
  const a = eye(start),
    b = eye(end)
  const span = Math.hypot(b[0] - a[0], b[1] - a[1])
  const yaw = ((((end[4] - start[4]) % 360) + 540) % 360) - 180
  const height =
    Math.min(1, span / 30) *
    Math.max(0, Math.min(350, span * 0.21 + 37) - Math.min(a[2] - start[2], b[2] - end[2]) * 0.48)
  const duration = Math.min(4950, 2450 + 1.82 * span + 4.2 * Math.abs(yaw) + 1.1 * Math.abs(a[2] - b[2]))
  function at(t) {
    if (t <= 0) return start.slice()
    if (t >= 1) return end.slice()
    const r = ease(t)
    // Rise vertically out of narrow streets before moving across the roofs.
    const s = ease(Math.max(0, Math.min(1, (t - 0.16) / 0.68)))
    const arch = Math.sin(Math.PI * t) ** 2
    const high = mix(a[2], b[2], r) + height * arch
    const x = mix(a[0], b[0], s),
      z = mix(a[1], b[1], s)
    const bearing = start[4] + yaw * r
    const h = mix(start[2], end[2], r)
    const reach =
      mix(start[3] * Math.cos(start[5] * rad), end[3] * Math.cos(end[5] * rad), r) + height * 0.74 * arch
    return [
      x - Math.sin(bearing * rad) * reach,
      z - Math.cos(bearing * rad) * reach,
      h,
      Math.hypot(reach, high - h),
      bearing,
      Math.atan2(high - h, reach) / rad,
      end[6],
    ]
  }
  return { duration, at }
}
