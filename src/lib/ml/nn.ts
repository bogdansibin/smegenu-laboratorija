import { gauss, type Rng } from './rng'

/** A small fully connected network: tanh hidden layers, sigmoid output. */
export type Net = { sizes: number[]; W: number[][][]; B: number[][] }

export const sigmoid = (z: number) => 1 / (1 + Math.exp(-z))

export function createNet(sizes: number[], rand: Rng): Net {
  const W: number[][][] = []
  const B: number[][] = []
  for (let l = 0; l < sizes.length - 1; l++) {
    const n = sizes[l]
    const m = sizes[l + 1]
    W.push(Array.from({ length: m }, () => Array.from({ length: n }, () => gauss(rand) * Math.sqrt(1 / n) * 1.4)))
    B.push(Array(m).fill(0))
  }
  return { sizes, W, B }
}

export function forward(net: Net, x: number[]): number[][] {
  const a = [x]
  const last = net.W.length - 1
  for (let l = 0; l <= last; l++) {
    const prev = a[l]
    const out: number[] = []
    for (let j = 0; j < net.W[l].length; j++) {
      let z = net.B[l][j]
      const row = net.W[l][j]
      for (let i = 0; i < prev.length; i++) z += row[i] * prev[i]
      out.push(l === last ? sigmoid(z) : Math.tanh(z))
    }
    a.push(out)
  }
  return a
}

export function predict(net: Net, x: number[]): number {
  const a = forward(net, x)
  return a[a.length - 1][0]
}

/** One step of stochastic gradient descent with cross-entropy loss. */
export function trainStep(net: Net, x: number[], y: number, lr: number): void {
  const a = forward(net, x)
  let d = [a[a.length - 1][0] - y]
  for (let l = net.W.length - 1; l >= 0; l--) {
    const prev = a[l]
    const nd = Array(prev.length).fill(0)
    for (let j = 0; j < net.W[l].length; j++) {
      const row = net.W[l][j]
      for (let i = 0; i < prev.length; i++) {
        nd[i] += row[i] * d[j]
        row[i] -= lr * d[j] * prev[i]
      }
      net.B[l][j] -= lr * d[j]
    }
    if (l > 0) d = nd.map((v, i) => v * (1 - prev[i] ** 2))
  }
}
