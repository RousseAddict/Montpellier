// The pedestrian slab is below rue Pitot. Keep the drop and stairs in
// the gap between the pool and the eastern building, clear of the square.
export function pitotLevel(x, z, h) {
  const s = x + 708 + 0.094 * (z + 423)
  const t = z + 423 - 0.094 * (x + 708)
  const m = Math.min((x + 776) / 11, (-683 - x) / 11, (z + 498) / 13, (-z - 423 + 0.094 * (x + 708)) / 8)
  if (m > 0) h += (38.96 - h) * Math.min(m, 1)
  const r = Math.max(0, Math.min(1, (10 - Math.abs(s)) / 5, (t + 14) / 4, (14 - t) / 5))
  const y = 38.96 + 4.423 * Math.max(0, Math.min(1, (t + 7.7) / 12.3))
  return h + (y - h) * r
}
