import { sigmoid } from './nn'

/** A single neuron: one weight per input plus a bias. */
export type Neuron = { w: number[]; b: number }
export type Example = { v: number[]; y: 0 | 1 }

export function trainNeuron(examples: Example[], inputs: number, epochs = 250, lr = 0.08, l2 = 0.001): Neuron {
  const w = Array(inputs).fill(0)
  let b = 0
  for (let ep = 0; ep < epochs; ep++) {
    for (const { v, y } of examples) {
      let z = b
      for (let i = 0; i < inputs; i++) z += w[i] * v[i]
      const d = sigmoid(z) - y
      for (let i = 0; i < inputs; i++) w[i] -= lr * (d * v[i] + l2 * w[i])
      b -= lr * d
    }
  }
  return { w, b }
}

export function neuronProbability(n: Neuron, v: number[]): number {
  let z = n.b
  for (let i = 0; i < v.length; i++) z += n.w[i] * v[i]
  return sigmoid(z)
}
