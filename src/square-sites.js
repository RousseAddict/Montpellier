// Survey points in Lambert-93 local coordinates. The oriented envelopes are
// search and grading limits, not cadastral boundaries. Modes 0 and 1 keep
// the dedicated paving of earlier landmarks. Mode 0 only audits the site.
export const sites = [
  // name, x, z, radius along street, across, heading, paving
  ['Martyrs de la Résistance', -208, -275, 40, 31, 0.096, 4],
  ['Marché aux Fleurs', -144, -344, 23, 26, 0.159, 3],
  ['Chabaneau', -249, -332, 15, 17, -0.69, 2],
  ['Jean Jaurès', -117, -186, 31, 18, 0.55, 2],
  ['Canourgue', -372, -394, 18, 43, 0.511, 5],
  ['Castellane', -199, -202, 40, 25, 0.72, 1],
  ['Saint-Roch', -270, -16, 21, 14, -0.23, 3],
  ['Saint-Ravy', -176, -109, 10, 7, 0.7, 2],
  ['Saint-Côme', -197, 16, 20, 11, -0.06, 3],
  ['Sainte-Anne', -379, -198, 27, 18, -0.7, 2],
  ['Petit Scel', -386, -237, 11, 13, 0.21, 3],
  ['Chapelle Neuve', -29, -552, 14, 14, 0.2, 2],
  ['Notre-Dame', -4, -421, 10, 12, 0.43, 2],
  ['Pétrarque', -75, -270, 15, 11, 0.66, 3],
  ['Château', -494, -406, 8, 8, 0.09, 2],
  ['Saint-Pierre', -404, -500, 25, 15, 0.14, 2],
  ['Compostelle', -19, -78, 10, 9, 0.728, 3],
  ['Arts', -118, -105, 9, 9, -0.76, 2],
  ['Musées', -16, -312, 12, 8, -0.23, 2],
  ['Colette Richarme', -235, -63, 14, 11, -0.5, 3],
  ['Or', -233, 187, 11, 9, -0.24, 2],
  ['Molière', -78, 94, 15, 14, 0.47, 2],
  ['Plan Duché', -264, -224, 8, 7, 0.725, 2],
  ['Plan du Sauvage', -255, -162, 8, 7, -0.53, 2],
  ['Plan Pastourel', -162, -42, 7, 6, 0.149, 2],
  ['Plan de l’Om', -329, -489, 10, 13, 0.014, 2],
  ['Babote', -140, 189, 11, 18, 0.113, 3],
  ['Plan de l’Olivier', -89, -561, 13, 12, -0.25, 2],
  ['Plan du Palais', -454, -343, 15, 12, 0.094, 2],
  ['Plan d’Agde', -265, 22, 11, 11, -0.184, 2],
  ['Plan Cavaillé-Coll', -66, -579, 13, 11, 0.19, 2],
  ['Parvis Yves Larbiou', -406, -200, 13, 11, -0.7, 3],
  ['Comédie', 23, -19, 115, 32, -0.687, 0],
  ['Giral', -550, -309, 27, 21, 0.094, 0],
  ['Royale du Peyrou', -701, -323, 112, 60, 0.094, 0],
  ['Alexandre Laissac', -204, 248, 32, 25, 0, 0],
  ['Édouard Adam', -269, 209, 19, 20, 0, 0],
].map(([name, x, z, w, d, a, mode]) => ({
  name,
  x,
  z,
  w,
  d,
  a,
  mode,
  c: Math.cos(a),
  s: Math.sin(a),
}))
export function uv(q, x, z) {
  return [(x - q.x) * q.c + (z - q.z) * q.s, (z - q.z) * q.c - (x - q.x) * q.s]
}
export function margin(q, x, z) {
  const [u, v] = uv(q, x, z)
  return Math.min(q.w - Math.abs(u), q.d - Math.abs(v))
}
