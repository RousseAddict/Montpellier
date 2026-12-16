// A drag follows the surrounding street grade. The nearest terrain vertex
// can be on the lower road under a bridge, several metres below the view.
// A triangular filter on the fixed two-metre lattice has constant total
// weight, so each sample fades continuously in and out during motion.
export function travelHeight(ground, x, z) {
  const i = 2 * Math.floor(x / 2),
    j = 2 * Math.floor(z / 2)
  let height = 0
  for (let a = i - 8; a <= i + 10; a += 2) {
    const weight = 10 - Math.abs(a - x)
    for (let b = j - 8; b <= j + 10; b += 2) height += weight * (10 - Math.abs(b - z)) * ground(a, b)
  }
  return height / 2500
}
