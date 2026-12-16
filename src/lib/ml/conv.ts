/** A 3 × 3 filter, read row by row. */
export type Kernel = number[]

export const FILTERS: { id: string; name: string; text: string; k: Kernel }[] = [
  { id: 'vert', name: 'Stačios linijos', text: 'Šviečia ten, kur kairėje tamsu, o dešinėje šviesu (arba atvirkščiai).', k: [-1, 0, 1, -2, 0, 2, -1, 0, 1] },
  { id: 'horiz', name: 'Gulsčios linijos', text: 'Šviečia ten, kur viršuje ir apačioje skirtingos spalvos.', k: [-1, -2, -1, 0, 0, 0, 1, 2, 1] },
  { id: 'blur', name: 'Suliejimas', text: 'Kiekvienas taškas tampa savo kaimynų vidurkiu.', k: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
  { id: 'sharp', name: 'Ryškinimas', text: 'Taškas sustiprinamas, o kaimynai atimami.', k: [0, -1, 0, -1, 5, -1, 0, -1, 0] },
  { id: 'edges', name: 'Visi kraštai', text: 'Šviečia ten, kur taškas skiriasi nuo visų kaimynų.', k: [-1, -1, -1, -1, 8, -1, -1, -1, -1] },
]

/** Slides the filter over the picture. Pixels are 0 (white) to 1 (ink). Edges repeat the nearest pixel. */
export function convolve(img: ArrayLike<number>, w: number, h: number, k: Kernel): Float32Array {
  const out = new Float32Array(w * h)
  const sum = k.reduce((a, b) => a + b, 0)
  const norm = sum > 1 ? sum : 1
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let s = 0
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const yy = Math.min(h - 1, Math.max(0, y + dy))
          const xx = Math.min(w - 1, Math.max(0, x + dx))
          s += img[yy * w + xx] * k[(dy + 1) * 3 + dx + 1]
        }
      out[y * w + x] = s / norm
    }
  return out
}

/** The 3 × 3 patch around (x, y), as the filter sees it. */
export function patchAt(img: ArrayLike<number>, w: number, h: number, x: number, y: number): number[] {
  const p: number[] = []
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) p.push(img[Math.min(h - 1, Math.max(0, y + dy)) * w + Math.min(w - 1, Math.max(0, x + dx))])
  return p
}

/** True when a filter answers to vertical edges and ignores flat areas and horizontal edges. */
export function findsVerticalEdges(k: Kernel): boolean {
  const col = (c: number) => k[c] + k[3 + c] + k[6 + c]
  const row = (r: number) => k[r * 3] + k[r * 3 + 1] + k[r * 3 + 2]
  const total = k.reduce((a, b) => a + b, 0)
  const left = col(0)
  const right = col(2)
  return total === 0 && Math.sign(left) === -Math.sign(right) && Math.abs(left - right) >= 4 && row(0) === row(1) && row(1) === row(2)
}
