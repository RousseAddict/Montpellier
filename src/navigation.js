// Metres of travel beyond the survey. Project onto the round offset
// of the nearest edge so a tangential drag keeps moving at a vertex.
export const margin = 110
export function navigationTarget(rings, x, z) {
  let best = Infinity,
    px,
    pz
  for (const ring of rings) {
    let inside = false
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [a, b] = ring[j],
        dx = ring[i][0] - a,
        dz = ring[i][1] - b
      if (b > z !== ring[i][1] > z && x < a + (dx * (z - b)) / dz) inside = !inside
      const t = Math.min(1, Math.max(0, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)))
      const u = a + t * dx,
        v = b + t * dz
      const d2 = (x - u) ** 2 + (z - v) ** 2
      if (d2 <= margin ** 2) return [x, z]
      if (d2 < best) {
        best = d2
        px = u
        pz = v
      }
    }
    if (inside) return [x, z]
  }
  const scale = margin / Math.sqrt(best)
  return [px + (x - px) * scale, pz + (z - pz) * scale]
}
