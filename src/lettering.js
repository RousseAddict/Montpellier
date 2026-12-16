// Canvas coordinates shared by the sign geometry and the runtime atlas.
export const stationRows = 58
export function lettering(i) {
  if (i >= 103) return [1024 + ((i - 103) % 11) * 93, 1953 + Math.floor((i - 103) / 11) * 19, 93, 19]
  if (i >= 79) return [1024 + ((i - 79) % 6) * 170, 1865 + Math.floor((i - 79) / 6) * 22, 170, 22]
  if (i >= 75) return [1024, 1689 + (i - 75) * 44, 1024, 44]
  if (i >= 56) return [1024, 1024 + (i - 56) * 35, 1024, 35]
  if (i < 16) return [1024, i * 64, 1024, 64]
  return [i >= 40 ? 512 : 0, 1024 + ((i - 24) % 16) * 64, 512, 64]
}
