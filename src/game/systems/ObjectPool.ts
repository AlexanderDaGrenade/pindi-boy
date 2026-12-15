/**
 * Simple object pool — recycle instead of destroy/create.
 * Used for NPCs, coins, and particles on mid-range Android.
 */
export class ObjectPool<T extends { active: boolean }> {
  private available: T[] = []
  private all: T[] = []
  private factory: () => T
  private activate: (obj: T) => void
  private deactivate: (obj: T) => void

  constructor(
    factory: () => T,
    activate: (obj: T) => void,
    deactivate: (obj: T) => void,
    initial = 8,
  ) {
    this.factory = factory
    this.activate = activate
    this.deactivate = deactivate
    for (let i = 0; i < initial; i++) {
      const obj = factory()
      deactivate(obj)
      this.available.push(obj)
      this.all.push(obj)
    }
  }

  acquire(): T {
    let obj = this.available.pop()
    if (!obj) {
      obj = this.factory()
      this.all.push(obj)
    }
    this.activate(obj)
    return obj
  }

  release(obj: T) {
    this.deactivate(obj)
    if (!this.available.includes(obj)) {
      this.available.push(obj)
    }
  }

  releaseAll() {
    for (const obj of this.all) {
      if (obj.active) this.release(obj)
    }
  }

  getActive(): T[] {
    return this.all.filter((o) => o.active)
  }

  forEachActive(fn: (obj: T) => void) {
    for (const obj of this.all) {
      if (obj.active) fn(obj)
    }
  }
}
