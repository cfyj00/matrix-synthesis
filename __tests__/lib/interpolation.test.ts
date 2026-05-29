import { easeInOutCubic, lerp } from '@/lib/interpolation'

describe('easeInOutCubic', () => {
  it('t=0 returns 0', () => expect(easeInOutCubic(0)).toBe(0))
  it('t=1 returns 1', () => expect(easeInOutCubic(1)).toBe(1))
  it('t=0.5 returns 0.5 (symmetry)', () => expect(easeInOutCubic(0.5)).toBeCloseTo(0.5))
  it('accelerates in first half (below linear)', () => expect(easeInOutCubic(0.25)).toBeLessThan(0.25))
  it('decelerates in second half (above linear)', () => expect(easeInOutCubic(0.75)).toBeGreaterThan(0.75))
})

describe('lerp', () => {
  it('t=0 returns a', () => expect(lerp(0, 10, 0)).toBe(0))
  it('t=1 returns b', () => expect(lerp(0, 10, 1)).toBe(10))
  it('t=0.5 returns midpoint', () => expect(lerp(0, 10, 0.5)).toBeCloseTo(5))
})
