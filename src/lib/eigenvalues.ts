import type { Matrix2x2, Vec2 } from './matrix'

export interface EigenValue { real: number; imaginary: number }
export interface EigenResult {
  values: [EigenValue, EigenValue]
  realEigenvectors: [Vec2, Vec2] | null
}

export function eigen2D(m: Matrix2x2): EigenResult {
  const trace = m[0][0] + m[1][1]
  const det = m[0][0] * m[1][1] - m[0][1] * m[1][0]
  const discriminant = trace * trace - 4 * det

  if (discriminant < 0) {
    const real = trace / 2
    const imaginary = Math.sqrt(-discriminant) / 2
    return {
      values: [{ real, imaginary }, { real, imaginary: -imaginary }],
      realEigenvectors: null,
    }
  }

  const sqrtDisc = Math.sqrt(discriminant)
  const lambda1 = (trace + sqrtDisc) / 2
  const lambda2 = (trace - sqrtDisc) / 2

  const ev1 = eigenvectorFor2D(m, lambda1)
  const ev2 = eigenvectorFor2D(m, lambda2)

  return {
    values: [{ real: lambda1, imaginary: 0 }, { real: lambda2, imaginary: 0 }],
    realEigenvectors: [ev1, ev2],
  }
}

function eigenvectorFor2D(m: Matrix2x2, lambda: number): Vec2 {
  const a = m[0][0] - lambda
  const b = m[0][1]
  const c = m[1][0]
  const d = m[1][1] - lambda
  let vx: number, vy: number
  if (Math.abs(a) > 1e-10 || Math.abs(b) > 1e-10) {
    vx = -b; vy = a
  } else {
    vx = -d; vy = c
  }
  const len = Math.sqrt(vx * vx + vy * vy) || 1
  return [vx / len, vy / len]
}

export function formatEigenValue({ real, imaginary }: EigenValue): string {
  if (Math.abs(imaginary) < 1e-10) return real.toFixed(2)
  const sign = imaginary >= 0 ? '+' : '-'
  return `${real.toFixed(2)} ${sign} ${Math.abs(imaginary).toFixed(2)}i`
}
