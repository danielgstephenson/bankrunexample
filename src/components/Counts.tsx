import { range, sample } from "../math"

export type Counts = {
  n1: number
  n2: number
  n3: number
}

export const chooseOtherCounts = (n: number): Counts => {
  const n1 = sample(range(n))
  const n2 = sample(range(n-n1))
  const n3 = n - n1 - n2 - 1
  return { n1, n2, n3}
}