import { closeups } from './closeups.js'
import { tour, archive, adjacent, nearestStop, journey } from './tour.js'
import { sites } from './square-sites.js'
import { travelHeight } from './travel.js'
import { navigationTarget } from './navigation.js'
import {
  createIcons,
  createElement,
  Search,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  X,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  CircleHelp,
  Maximize,
  Minimize,
  Play,
  Pause,
  LayoutGrid,
  Eye,
  EyeOff,
  MapPin,
  RotateCcw,
  Plus,
  Minus,
  Landmark,
  Signpost,
  House,
} from 'lucide'
import { asset, binary, renderer } from './render.js'
import { TramFront, tramLayer } from './transit.js'
import { views } from './views.js'
const $ = (id) => document.getElementById(id)
const icon = (n) => createElement(n, { class: 'lucide' })
const button = (name, fn) => {
  const b = document.createElement('button')
  b.textContent = name
  b.onclick = fn
  return b
}
const click = (id, fn) => ($(id).onclick = fn)
const cards = []
const clamp = (a, l, h) => Math.min(h, Math.max(l, a))
const ang = (a) => ((((a + 540) % 360) + 360) % 360) - 180
const rad = Math.PI / 180,
  motion = matchMedia('(prefers-reduced-motion: reduce)')
const pretty = (n) => String(n).padStart(2, '0')
const fold = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const city = $('city'),
  rail = $('rail'),
  grid = $('grid'),
  search = $('search'),
  gallery = $('gallery'),
  guide = $('guide'),
  results = $('results')
const lightNames = ['Daylight', 'Morning', 'Golden hour', 'Blue hour'],
  lightIcons = [Sun, Sunrise, Sunset, Moon]
let cam = [...views[0].cam],
  index = 0,
  engine,
  meta,
  lockedLight = null,
  destination = null,
  lookup = [],
  labels = false,
  photos = false
const initialHold = 2300,
  sceneHold = 4350
let flying = null,
  playing = false,
  paused = false,
  sequence,
  remaining = initialHold,
  travelTime = 0,
  hold = initialHold,
  previousTime = null,
  raf = 0,
  dirty = true,
  fastUntil = 0,
  still = false
let transit
let active = 0,
  found = [],
  filter = 'All',
  selectedLight = -1
function initUI() {
  createIcons({
    icons: {
      TramFront,
      Search,
      ChevronLeft,
      ChevronRight,
      ChevronDown,
      X,
      Sun,
      CircleHelp,
      Maximize,
      Play,
      LayoutGrid,
      Eye,
      EyeOff,
      MapPin,
      RotateCcw,
      Plus,
      Minus,
    },
  })
  $('rays').innerHTML = Array.from(
    { length: 24 },
    (_, i) => '<path transform="rotate(' + 15 * i + ')" d="M0 -13V-' + (i % 2 ? 16 : 20) + '"/>',
  ).join('')
  for (const [i, v] of views.entries()) {
    for (const list of [rail, grid]) {
      const card = button(v.name, () =>
        visit(i, { sequence: list === rail ? sequence : filter === 'Tour' ? tour : archive }),
      )
      card.dataset.view = v.id
      card.className = 'card'
      const img = new Image()
      img.src = asset('views/' + v.id + '-sm.webp')
      img.alt = ''
      img.draggable = false
      card.prepend(img)
      if (list === rail) cards.push(card)
      else grid.append(card)
    }
  }
  showSequence(tour)
  for (let n of [
    'All',
    'Tour',
    'Port Marianne',
    'Comédie',
    'Écusson',
    'Places',
    'Monuments',
    'Verdun et Vanneau',
    'Antigone',
    'Saint-Roch',
    'Gare → Peyrou',
    'Corum',
    'Esplanade',
    'Mairie',
    'Jardin des plantes',
  ]) {
    $('filters').append(button(n, () => setFilter(n)))
  }
  for (const [i, name] of lightNames.entries()) {
    let b = button(name, () => {
      lockedLight = i
      cam[6] = i
      if (flying) flying.fromLight = flying.end[6] = i
      lightUI()
      $('lights').hidden = true
      redraw()
    })
    b.prepend(icon(lightIcons[i]))
    $('lights').append(b)
  }
  click('light', () => {
    $('lights').hidden = !$('lights').hidden
  })
  $('play').title = 'Play tour · ' + tour.length + ' highlights'
  click('play', () => toggleTour(!playing))
  click('home', () => visit(0))
  click('next', () => step(1))
  click('prev', () => step(-1))
  click('reset', () => (destination ? locate(destination) : visit(index, { sequence })))
  click('help', () => {
    pauseTour()
    guide.showModal()
  })
  click('browse', () => {
    pauseTour()
    setFilter('All')
    gallery.showModal()
    grid.children[index].scrollIntoView({ block: 'center' })
  })
  click('labels', () => {
    labels = !labels
    $('labels').classList.toggle('active', labels)
    redraw()
  })
  click('flat', () => {
    interrupt()
    moveTo([cam[0], cam[1], cam[2], cam[3], cam[4], cam[5] > 88 ? 36 : 89.99, cam[6]], 550)
  })
  click('plus', () => zoom(0.72))
  click('minus', () => zoom(1.39))
  click('hide', () => {
    guide.close()
    clean(true)
  })
  click('reveal', () => clean(false))
  click('full', async () => {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (document.fullscreenEnabled) await document.documentElement.requestFullscreen()
  })
  if (!document.fullscreenEnabled) $('full').hidden = true
  document.onfullscreenchange = () =>
    $('full').replaceChildren(icon(document.fullscreenElement ? Minimize : Maximize))
  for (const d of [gallery, guide]) {
    d.querySelector('.close').onclick = () => d.close()
    d.onclick = (e) => {
      if (
        e.target === d &&
        !(e.offsetX > 0 && e.offsetX < d.clientWidth && e.offsetY > 0 && e.offsetY < d.clientHeight)
      )
        d.close()
    }
  }
  railControls()
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('#finder')) closeSearch()
    if (!e.target.closest('#lights,#light')) $('lights').hidden = true
  })
  click('searchBtn', () => {
    document.body.classList.add('searching')
    search.focus()
  })
  click('closeSearch', closeSearch)
  search.onfocus = () => {
    pauseTour()
    document.body.classList.add('searching')
    showResults()
  }
  $('searchBtn').onpointerdown = (e) => {
    e.preventDefault()
    document.body.classList.add('searching')
    search.focus()
  }
  search.oninput = showResults
  search.onkeydown = (e) => {
    if (e.key === 'Escape') {
      closeSearch()
      return
    }
    if (e.key === 'Enter' && found[active]) {
      select(found[active])
      return
    }
    if (['ArrowUp', 'ArrowDown'].includes(e.key) && found.length) {
      e.preventDefault()
      active = (active + (e.key === 'ArrowUp' ? -1 : 1) + found.length) % found.length
      Array.from(results.children).forEach((b, i) => b.classList.toggle('selected', i === active))
      results.children[active].scrollIntoView({ block: 'nearest' })
    }
  }
}
function railControls() {
  // Touch and trackpads use the browser's inertial scrolling. Capture a
  // mouse drag only once it has moved far enough to distinguish a click.
  let drag,
    dragged = false
  // Losing capture on blur can leave the release over the original button.
  rail.addEventListener(
    'click',
    (e) => {
      if (dragged && e.detail > 0) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true,
  )
  function release() {
    if (!drag) return
    if (rail.hasPointerCapture(drag.id)) rail.releasePointerCapture(drag.id)
    rail.classList.remove('scrolling')
    drag = null
  }
  rail.onpointerdown = (e) => {
    dragged = false
    pauseTour()
    release()
    if (e.pointerType === 'mouse' && e.button === 0)
      drag = { id: e.pointerId, x: e.clientX, left: rail.scrollLeft }
  }
  rail.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return
    if (!(e.buttons & 1)) return release()
    const dx = e.clientX - drag.x
    if (!rail.hasPointerCapture(drag.id)) {
      if (Math.abs(dx) < 5) return
      try {
        rail.setPointerCapture(drag.id)
      } catch (error) {
        if (error.name === 'NotFoundError') return release()
        throw error
      }
      dragged = true
      rail.classList.add('scrolling')
    }
    rail.scrollLeft = drag.left - dx
  }
  rail.onpointerleave = (e) => {
    if (!rail.hasPointerCapture(e.pointerId)) release()
  }
  rail.onlostpointercapture = rail.onpointerup = rail.onpointercancel = release
  window.addEventListener('blur', release)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') release()
  })
  rail.onwheel = (e) => {
    if (e.ctrlKey) return
    pauseTour()
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault()
      rail.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? rail.clientWidth : 1)
    }
  }
}

function setFilter(name) {
  filter = name
  for (let el of $('filters').children) el.classList.toggle('active', el.textContent === filter)
  for (let [i, v] of views.entries()) {
    const item = grid.children[i]
    item.hidden =
      filter === 'Tour' ? !tour.includes(i) : filter !== 'All' && filter !== v.area && filter !== v.collection
    item.style.order = filter === 'Tour' ? tour.indexOf(i) : ''
  }
  gallery.scrollTop = 0
}
function clean(value) {
  document.body.classList.toggle('clean', value)
  if (!value) centerCard(true)
  $('reveal').hidden = !value
}
function closeSearch() {
  search.blur()
  search.value = ''
  document.body.classList.remove('searching')
  results.hidden = true
}
function showResults() {
  let q = fold(search.value)
    .replace(/\bmontpellier\b|\b34000\b/g, '')
    .trim()
    .replace(/^bd /, 'boulevard ')
    .replace(/^av /, 'avenue ')
  const terms = q.split(' ')
  const score = (v) =>
    v.key === q || v.titleKey === q
      ? 0
      : v.key.startsWith(q + ' ')
        ? 1
        : v.key.startsWith(q)
          ? 2
          : v.key.includes(' ' + q)
            ? 3
            : 4
  found = q
    ? lookup
        .filter((v) => terms.every((t) => v.key.includes(t)))
        .sort((a, b) => score(a) - score(b) || a.rank - b.rank || a.name.length - b.name.length)
        .slice(0, 16)
    : lookup.slice(0, 7)
  results.replaceChildren()
  active = 0
  found.forEach((v, i) => {
    const b = button('', () => select(v))
    const name = document.createElement('span'),
      area = document.createElement('small')
    name.textContent = v.name
    area.textContent = v.type
    b.append(icon([Landmark, Signpost, House, TramFront, Landmark][v.rank]), name, area)
    if (!i) b.className = 'selected'
    results.append(b)
  })
  if (!found.length) results.innerHTML = '<p>No matches in the modelled area.</p>'
  results.hidden = false
  results.scrollTop = 0
}
function select(v) {
  closeSearch()
  v.rank ? locate(v) : visit(v.index)
}
function locate(v, instant = false) {
  interrupt()
  destination = v
  caption()
  if (v.pose) {
    const end = [...v.pose]
    if (lockedLight !== null) end[6] = lockedLight
    moveTo(end, instant ? 0 : 1450, journey(cam, end))
    setHash(v.id)
    return
  }
  const height = engine.ground(v.x, v.z)
  if (v.rank === 3 && $('transit').hidden) transit.toggle(true)
  const end =
    v.rank === 4
      ? [
          v.x,
          v.z,
          (v.high + height) / 2,
          Math.max(45, v.width * 2.38, (v.high - height) * 2.23),
          -32,
          37,
          cam[6],
        ]
      : [
          v.x,
          v.z,
          height + 1,
          v.rank === 3 ? 114 : Math.max(68, 91 - v.rank * 10),
          0,
          v.rank === 3 ? 53 : 68,
          cam[6],
        ]
  moveTo(end, instant ? 0 : 1450, journey(cam, end))
  setHash((v.rank === 3 ? 'tram=' : 'find=') + encodeURIComponent(v.name))
}
function lightUI() {
  if (selectedLight === cam[6]) return
  selectedLight = cam[6]
  $('light').replaceChildren(
    icon(lightIcons[cam[6]]),
    Object.assign(document.createElement('span'), { textContent: lightNames[cam[6]] }),
    icon(ChevronDown),
  )
  Array.from($('lights').children).forEach((b, i) => b.classList.toggle('active', i === cam[6]))
}
function setHash(str) {
  try {
    history.replaceState(null, '', '#' + str)
  } catch {}
}
function openHash() {
  const value = location.hash === '#gaumont' ? 'pathe' : location.hash.slice(1)
  const closeup = closeups.find(([id]) => id === value)
  if (closeup) {
    const [id, parent, name, pose] = closeup
    const i = views.findIndex((view) => view.id === parent)
    if (i >= 0) {
      visit(i, { instant: true })
      if (!photos) {
        const [x, z] = pose
        locate({ id, parent, pose, name, type: views[i].area, x, z, rank: 1 }, true)
      }
      return
    }
  }
  if (value.startsWith('place=') && !photos) {
    const name = new URLSearchParams(value).get('place')
    const site = sites.find((q) => q.name === name)
    if (site) {
      interrupt()
      destination = { name, type: 'Écusson', x: site.x, z: site.z, rank: 1 }
      caption()
      moveTo(
        [
          site.x,
          site.z,
          engine.ground(site.x, site.z) + 2,
          Math.max(28, site.w * 2.75, site.d * 2.75),
          (-site.a * 180) / Math.PI,
          78,
          0,
        ],
        0,
      )
      return
    }
  }
  if (value.startsWith('tram=') && !photos) {
    const v = transit.options.find((p) => p.name === new URLSearchParams(value).get('tram'))
    if (v) return locate(v, true)
  }
  if (value.startsWith('find=') && !photos) {
    const q = new URLSearchParams(value).get('find'),
      v = lookup.find((r) => r.rank && r.name === q)
    if (v) return locate(v, true)
  }
  visit(
    Math.max(
      0,
      views.findIndex((v) => v.id === value),
    ),
    { instant: true },
  )
}
function centerCard(instant = false) {
  if (destination || !rail.clientWidth) return
  const item = cards[index]
  const left =
    rail.scrollLeft +
    item.getBoundingClientRect().left -
    rail.getBoundingClientRect().left -
    (rail.clientWidth - item.offsetWidth) / 2
  const jump = instant || motion.matches || Math.abs(left - rail.scrollLeft) > rail.clientWidth
  rail.scrollTo({ left, behavior: jump ? 'instant' : 'smooth' })
}
function caption(instant = false) {
  const v = views[index]
  $('district').textContent = photos ? 'Image tour' : destination ? destination.type : v.area
  $('count').textContent = destination
    ? 'Montpellier'
    : pretty(sequence.indexOf(index) + 1) + ' / ' + sequence.length
  document.querySelector('h1').textContent = destination?.name || v.name
  for (const old of document.querySelectorAll('.card.active')) {
    old.classList.remove('active')
    old.removeAttribute('aria-current')
  }
  if (!destination) {
    for (const item of [cards[index], grid.children[index]]) {
      item.classList.add('active')
      item.setAttribute('aria-current', 'step')
    }
    centerCard(instant)
  }
}

function showSequence(next) {
  if (sequence === next) return
  sequence = next
  rail.replaceChildren(...sequence.map((i) => cards[i]))
  rail.setAttribute('aria-label', sequence === tour ? 'Tour highlights' : 'All views')
}

function step(delta) {
  visit(adjacent(sequence, index, delta), { sequence, auto: playing })
}

function visit(
  i,
  { instant = false, auto = false, sequence: next = tour.includes(i) ? tour : archive } = {},
) {
  if (!auto) interrupt()
  transit?.toggle(false)
  gallery.close()
  closeSearch()
  destination = null
  index = i
  const v = views[index],
    end = [...v.cam]
  if (lockedLight !== null) end[6] = lockedLight
  const changed = sequence !== next
  showSequence(next)
  caption(instant || changed)
  if (photos) {
    $('still').src = asset('views/' + v.id + '.webp')
    $('still').alt = v.name
    cam = end
  } else {
    const path = journey(cam, end)
    const duration = auto
      ? path.duration
      : Math.min(2250, 1100 + Math.hypot(cam[0] - end[0], cam[1] - end[1]) * 1.7)
    moveTo(end, instant ? 0 : duration, path)
  }
  setHash(v.id)
  hold = auto ? sceneHold : initialHold
  remaining = hold
  travelTime = flying?.duration ?? 0
  previousTime = null
  redraw()
}
function moveTo(end, duration, path) {
  if (!duration || motion.matches || cam.every((v, i) => v === end[i])) {
    flying = null
    cam = end
  } else {
    const start = cam.slice()
    // Local adjustments (north, overhead, focus) keep the pivot fixed.
    const at =
      path?.at ??
      ((t) => {
        const r = t * t * (3 - 2 * t)
        const pose = start.map((v, i) => v + (end[i] - v) * r)
        pose[4] = start[4] + ang(end[4] - start[4]) * r
        return pose
      })
    flying = { at, end, fromLight: start[6], duration, elapsed: 0 }
  }
  previousTime = null
  lightUI()
  redraw()
}
function toggleTour(on) {
  if (playing === on) return
  playing = on
  const play = $('play')
  play.replaceChildren(icon(on ? Pause : Play), on ? 'Pause' : 'Play tour')
  play.setAttribute('aria-pressed', String(on))
  play.title = on ? 'Pause tour' : 'Play tour · ' + tour.length + ' highlights'
  previousTime = null
  if (on) {
    paused = false
    if (flying) travelTime = flying.duration
    transit?.toggle(false)
    if (destination || !tour.includes(index)) {
      const [x, z] = destination ? [destination.x, destination.z] : views[index].cam
      visit(nearestStop(x, z, destination ? destination.parent : views[index].id), { auto: true })
      return
    }
    const changed = sequence !== tour
    showSequence(tour)
    caption(changed)
  } else {
    paused = true
  }
  redraw()
}
function pauseTour() {
  if (playing) toggleTour(false)
}
function interrupt() {
  pauseTour()
  paused = false
  flying = null
  hold = remaining = initialHold
  travelTime = 0
  previousTime = null
}
function redraw(fast = false) {
  dirty = true
  if (fast) fastUntil = performance.now() + 145
  if (!raf) raf = requestAnimationFrame(frame)
}
function frame(t) {
  raf = 0
  if (document.hidden) return
  // Only count visible time. A stalled frame must not skip the following
  // stop or finish a long camera move in one jump.
  const delta = previousTime === null ? 0 : Math.max(0, Math.min(120, t - previousTime))
  previousTime = t
  if (flying && !paused) {
    const f = flying
    f.elapsed = motion.matches ? f.duration : Math.min(f.duration, f.elapsed + delta)
    cam = f.at(f.elapsed / f.duration)
    cam[6] = f.end[6]
    if (f.elapsed >= f.duration) {
      cam = f.end
      flying = null
    }
    lightUI()
    dirty = true
  } else if (playing && (!photos || $('still').complete)) {
    remaining -= delta
    if (remaining <= 0) step(1)
  }
  const fast = !!(flying && !paused) || fastUntil > t
  if (!photos && engine && (dirty || still !== !fast)) {
    still = !fast
    engine.draw(cam, fast, flying?.fromLight, flying ? flying.elapsed / flying.duration : 1)
    overlays()
    dirty = false
  }
  if (playing && !motion.matches) {
    const elapsed = flying ? flying.elapsed : travelTime + hold - remaining
    const progress = elapsed / (travelTime + hold)
    $('play').style.setProperty('--progress', progress)
  }
  if ((fast || playing) && !raf) raf = requestAnimationFrame(frame)
}

function overlays() {
  const [x, z, , range, yaw, pitch] = cam
  $('north').firstElementChild.style.transform = 'rotate(' + yaw + 'deg)'
  $('flat').textContent = pitch > 88 ? '3D' : '2D'
  let meters = (2 * range * Math.tan((innerWidth < 700 ? 27.5 : 21.5) * rad)) / innerHeight
  const length = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].filter((n) => n / meters < 100).at(-1) || 1
  $('scale').style.width = length / meters + 'px'
  $('scale').textContent = length + ' m'
  const show = ([a, b]) => {
    const v = engine.project(a, engine.ground(a, b) + 2, b)
    return [(0.5 + 0.5 * v.x) * innerWidth, (0.5 - 0.5 * v.y) * innerHeight, v.z]
  }
  const pin = $('pin')
  pin.hidden = !destination
  if (destination) {
    let [i, j, d] = show([destination.x, destination.z])
    pin.textContent = destination.name
    pin.style.left = i + 'px'
    pin.style.top = j + 'px'
    pin.hidden = d > 1 || d < -1
  }
  transit?.render()
  const parent = $('names')
  parent.replaceChildren()
  if (!labels) return
  const placed = []
  for (const [n, a, b] of meta.roads
    .slice()
    .sort((a, b) => Math.hypot(a[1] - x, a[2] - z) - Math.hypot(b[1] - x, b[2] - z))) {
    if (Math.hypot(a - x, b - z) > range * 0.9) continue
    let [i, j, d] = show([a, b])
    if (
      d > 1 ||
      d < -1 ||
      i < 75 ||
      j < 90 ||
      i > innerWidth - 90 ||
      j > innerHeight - (innerWidth < 740 ? 176 : 252) ||
      placed.some((p) => Math.abs(i - p[0]) < 165 && Math.abs(j - p[1]) < 43)
    )
      continue
    const s = document.createElement('span')
    s.textContent = n
    s.style.left = i + 'px'
    s.style.top = j + 'px'
    parent.append(s)
    placed.push([i, j])
    if (placed.length === 22) break
  }
}
function constrain() {
  const [x, z] = navigationTarget(meta.rings, cam[0], cam[1])
  cam[0] = x
  cam[1] = z
}
function pan(dx, dy) {
  const a = cam[4] * rad,
    k = (cam[3] * 0.82) / innerHeight,
    v = dy / Math.max(0.38, Math.sin(cam[5] * rad))
  const previous = travelHeight(engine.ground, cam[0], cam[1])
  cam[0] -= k * (dx * Math.cos(a) + v * Math.sin(a))
  cam[1] -= k * (v * Math.cos(a) - dx * Math.sin(a))
  constrain()
  cam[2] += travelHeight(engine.ground, cam[0], cam[1]) - previous
}
// A low viewpoint looking up at the theatre may orbit or pull back.
// Keep the eye above the pavement as its range increases.
function minimumPitch() {
  if (cam[5] >= 4 || !engine) return 4
  const clearance = Math.max(0, cam[2] - travelHeight(engine.ground, cam[0], cam[1]) - 1.5)
  return Math.max(-14, -Math.asin(Math.min(1, clearance / cam[3])) / rad)
}
function turn(dx, dy) {
  cam[4] = ang(cam[4] - dx * 0.35)
  cam[5] = clamp(cam[5] + dy * 0.26, minimumPitch(), 89.99)
}
function zoom(f, x = innerWidth / 2, y = innerHeight / 2) {
  interrupt()
  let prev = cam[3]
  cam[3] = clamp(prev * f, 5, 1740)
  if (cam[5] < 0) cam[5] = Math.max(cam[5], minimumPitch())
  let ratio = cam[3] / prev
  if (ratio < 1)
    pan(((x - innerWidth / 2) * (ratio - 1)) / ratio, ((y - innerHeight / 2) * (ratio - 1)) / ratio)
  redraw(true)
}
function controls() {
  const compass = $('north')
  const points = new Map()
  let lastTap
  function release(id) {
    const point = points.get(id)
    if (!point) return
    points.delete(id)
    if (!points.size) point.target.classList.remove('dragging')
    if (point.target.hasPointerCapture(id)) point.target.releasePointerCapture(id)
    return point
  }
  function cancel() {
    lastTap = null
    for (const id of points.keys()) release(id)
  }
  function begin(e) {
    if (photos || e.button < 0 || e.button > 2) return
    const target = e.currentTarget
    // A new primary pointer starts fresh, even if the previous release
    // happened in another application.
    if (points.size && (e.isPrimary || points.has(e.pointerId))) cancel()
    const first = points.values().next().value
    if (first && (first.target !== target || target === compass || points.size >= 2)) return
    interrupt()
    e.preventDefault()
    try {
      target.setPointerCapture(e.pointerId)
    } catch (err) {
      // The pointer can already be up when a slow frame delivers the press.
      if (err.name === 'NotFoundError') return
      throw err
    }
    const tap = !first && e.button === 0 && !e.shiftKey && !e.ctrlKey
    if (first) first.tap = false
    if (!tap || target === compass) lastTap = null
    points.set(e.pointerId, {
      target,
      tap,
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      button: [1, 4, 2][e.button],
    })
    target.classList.add('dragging')
  }
  const pair = () => {
    const [a, b] = points.values()
    const dx = a.x - b.x,
      dy = a.y - b.y
    return [(a.x + b.x) / 2, (a.y + b.y) / 2, Math.hypot(dx, dy), Math.atan2(dy, dx)]
  }
  function move(e) {
    const q = points.get(e.pointerId)
    if (!q) return
    // Recover a missed pointerup before applying any hover delta.
    if (e.pointerType !== 'touch' && !(e.buttons & q.button)) {
      cancel()
      return
    }
    const dx = e.clientX - q.x,
      dy = e.clientY - q.y
    if (!dx && !dy) return
    const before = points.size === 2 && pair()
    q.x = e.clientX
    q.y = e.clientY
    if (Math.hypot(q.x - q.startX, q.y - q.startY) > 4) q.tap = false
    if (before) {
      const after = pair()
      cam[3] = clamp((cam[3] * before[2]) / Math.max(1, after[2]), 5, 1740)
      cam[4] = ang(cam[4] + (after[3] - before[3]) / rad)
      turn(0, after[1] - before[1])
      pan(after[0] - before[0], 0)
    } else if (q.target === compass || q.button === 2 || e.shiftKey || e.ctrlKey) turn(dx, dy)
    else pan(dx, dy)
    redraw(true)
  }
  function end(e) {
    const q = release(e.pointerId)
    if (!q) return
    if (e.type !== 'pointerup' || !q.tap || Math.hypot(e.clientX - q.startX, e.clientY - q.startY) > 4) {
      lastTap = null
      return
    }
    if (q.target === compass) return north()
    const now = performance.now()
    if (
      lastTap &&
      now - lastTap[0] < 350 &&
      Math.hypot(e.clientX - lastTap[1], e.clientY - lastTap[2]) < 28
    ) {
      const p = engine.pick(e.clientX, e.clientY)
      if (p) {
        const [x, z] = navigationTarget(meta.rings, p.x, p.z)
        const y = x === p.x && z === p.z ? p.y : travelHeight(engine.ground, x, z)
        const end = [x, z, y, Math.max(9, cam[3] * 0.55), cam[4], Math.max(21, cam[5]), cam[6]]
        moveTo(end, 620)
      }
      lastTap = null
    } else lastTap = [now, e.clientX, e.clientY]
  }
  for (const target of [city, compass]) {
    target.oncontextmenu = (e) => e.preventDefault()
    target.onpointerdown = begin
    target.onlostpointercapture = end
  }
  addEventListener('pointermove', move, true)
  addEventListener('pointerup', end, true)
  addEventListener('pointercancel', end, true)
  addEventListener('blur', cancel)
  addEventListener('pagehide', cancel)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancel()
  })
  document.addEventListener('pointerleave', end)
  city.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 0.045 : 0.00145), -0.45, 0.45)), e.clientX, e.clientY)
  }
  compass.onclick = (e) => {
    if (e.detail === 0) north()
  }
  function north() {
    interrupt()
    let v = cam.slice()
    v[4] = 0
    moveTo(v, 610)
  }
  addEventListener('resize', () => {
    centerCard(true)
    redraw()
  })
  motion.addEventListener('change', () => redraw())
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cancel()
    if (e.target === search || e.target.tagName === 'SELECT' || gallery.open || guide.open) return
    const k = e.key.toLowerCase()
    if (k === 'escape') {
      if (playing) pauseTour()
      else if (!paused) interrupt()
      transit?.toggle(false)
      clean(false)
      $('lights').hidden = true
      if (destination) visit(index, { sequence })
      return
    }
    if (!photos && (k === '/' || (k === 'k' && (e.metaKey || e.ctrlKey)))) {
      e.preventDefault()
      document.body.classList.add('searching')
      search.focus()
      return
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const strip = $('strip').contains(e.target)
    if (k === 'pageup' || k === 'pagedown' || (strip && (k === 'arrowleft' || k === 'arrowright'))) {
      e.preventDefault()
      const railFocus = rail.contains(e.target)
      step(k === 'pageup' || k === 'arrowleft' ? -1 : 1)
      if (railFocus) cards[index].focus({ preventScroll: true })
      return
    }
    if (k === ' ' && (!e.target.closest('button') || e.target === $('play'))) {
      e.preventDefault()
      if (!e.repeat) toggleTour(!playing)
      return
    }
    if (k === 'v') {
      clean($('reveal').hidden)
      return
    }
    if (k === 'g' || k === 'h' || k === 'f' || k === 'home') {
      $({ g: 'browse', h: 'help', f: 'full', home: 'home' }[k]).click()
      return
    }
    if (photos) return
    const cmd = {
      t: 'tram',
      l: 'labels',
      r: 'reset',
      m: 'flat',
      '+': 'plus',
      '=': 'plus',
      '-': 'minus',
      n: 'north',
    }[k]
    if (cmd) {
      $(cmd).click()
      return
    }
    const delta = { arrowleft: [38, 0], arrowright: [-38, 0], arrowup: [0, 38], arrowdown: [0, -38] }[k]
    if (delta || k === 'q' || k === 'e') {
      e.preventDefault()
      interrupt()
      if (delta) pan(...delta)
      else turn(k === 'q' ? 12 : -12, 0)
      redraw(true)
    }
  })
}
function fallback() {
  transit?.toggle(false)
  interrupt()
  photos = true
  document.body.classList.add('photos')
  $('still').hidden = false
  city.hidden = true
  $('pin').hidden = true
  $('names').hidden = true
  openHash()
}
async function boot() {
  initUI()
  const load = binary('places').then((buf) => {
    meta = JSON.parse(new TextDecoder().decode(buf))
    lookup = views.map((v, i) => ({
      index: i,
      rank: 0,
      name: v.name,
      titleKey: fold(v.name),
      key: fold(v.name + ' ' + v.alias + ' ' + v.area),
      type: v.area,
    }))
    for (const [rank, rows] of [
      [1, meta.roads],
      [2, meta.addr],
    ])
      for (let [name, x, z] of rows)
        lookup.push({ name, key: fold(name), rank, x, z, type: rank === 1 ? 'Street' : 'Address' })
    const { buildings, trees, addresses } = meta.stats
    $('stats').textContent =
      buildings.toLocaleString('en') +
      ' buildings, ' +
      trees.toLocaleString('en') +
      ' mapped trees and ' +
      addresses.toLocaleString('en') +
      ' searchable addresses in Port Marianne, the Écusson, Comédie, Antigone and Saint-Roch.'
  })
  try {
    if (new URLSearchParams(location.search).get('mode') === 'photos') fallback()
    else {
      await load
      engine = await renderer(
        city,
        (n) => {
          $('progress').firstElementChild.style.width = n * 100 + '%'
        },
        meta.transit.stations,
        null,
        redraw,
      )
      transit = tramLayer(meta.transit, engine, select)
      $('tram').addEventListener('click', pauseTour)
      for (let p of transit.options) lookup.push({ ...p, key: fold(p.name + ' ' + p.type) })
      for (let [name, x, z, high, width] of meta.buildings)
        lookup.push({ name, x, z, high, width, rank: 4, key: fold(name), type: 'Building' })
      city.addEventListener('webglcontextlost', fallback)
    }
    await load
    openHash()
    if (!photos) {
      engine.draw(cam)
      overlays()
    }
  } catch (e) {
    console.error(e)
    fallback()
  }
  controls()
  addEventListener('hashchange', openHash)
  document.addEventListener('visibilitychange', () => {
    previousTime = null
    if (!document.hidden) redraw()
  })
  $('progress').firstElementChild.style.width = '100%'
  requestAnimationFrame(() => {
    $('loading').style.opacity = '0'
    $('loading').style.pointerEvents = 'none'
    setTimeout(() => ($('loading').hidden = true), 380)
    document.body.dataset.ready = 'yes'
  })
}
boot()
