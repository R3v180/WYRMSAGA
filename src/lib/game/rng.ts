// WYRMSAGA — RNG determinista (doc 02 §6: misma semilla + mismos estados → mismo resultado)
export function hashSeed(str: string): number {
  let h = 2166136261 >>> 0
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export class Rng {
  private s: number
  constructor(seed: string | number) {
    this.s = typeof seed === 'number' ? seed >>> 0 : hashSeed(seed)
    if (this.s === 0) this.s = 0x9e3779b9
  }
  next(): number {
    // mulberry32
    this.s = (this.s + 0x6d2b79f5) >>> 0
    let t = this.s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  int(maxExclusive: number): number {
    return Math.floor(this.next() * maxExclusive)
  }
  range(min: number, maxInclusive: number): number {
    return min + this.int(maxInclusive - min + 1)
  }
  chance(pct: number): boolean {
    return this.next() * 100 < pct
  }
  pick<T>(arr: T[]): T {
    return arr[this.int(arr.length)]
  }
  shuffle<T>(arr: T[]): T[] {
    const a = arr.slice()
    for (let i = a.length - 1; i > 0; i--) {
      const j = this.int(i + 1)
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }
  /** estado serializable para persistir runs a mitad */
  get state(): number {
    return this.s
  }
  set state(v: number) {
    this.s = v >>> 0
  }
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10)
}

export function dailySeed(date = new Date()): string {
  return 'daily-' + date.toISOString().slice(0, 10)
}
