// Lambert-93. Local X is east and local Z points south, in metres.
export const X = 771000,
  Y = 6279200
export function local([lon, lat]) {
  const rad = Math.PI / 180,
    n = 0.725607765053267,
    e = 0.081819191042816,
    phi = lat * rad
  const iso = Math.asinh(Math.tan(phi)) - e * Math.atanh(e * Math.sin(phi))
  const R = 11754255.426096 * Math.exp(-n * iso),
    a = n * (lon - 3) * rad
  return [700000 + R * Math.sin(a) - X, Y - 12655612.049876 + R * Math.cos(a)]
}
