export function sample<T>(arr: T[]): T {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

export function range(a: number, b?: number): number[] {
  if (b == null) return [...Array(a).keys()]
  return [...Array(b - a + 1).keys()].map(i => a + i)
}