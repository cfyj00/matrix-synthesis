import { eigen2D, formatEigenValue } from '@/lib/eigenvalues'

describe('eigen2D', () => {
  it('identity has eigenvalues 1,1 with real eigenvectors', () => {
    const { values, realEigenvectors } = eigen2D([[1,0],[0,1]])
    expect(values[0].real).toBeCloseTo(1)
    expect(values[1].real).toBeCloseTo(1)
    expect(realEigenvectors).not.toBeNull()
  })

  it('rotation 90deg has complex eigenvalues', () => {
    const { values, realEigenvectors } = eigen2D([[0,-1],[1,0]])
    expect(realEigenvectors).toBeNull()
    expect(values[0].imaginary).not.toBeCloseTo(0)
  })

  it('scaling x2 has eigenvalues 2,2', () => {
    const { values } = eigen2D([[2,0],[0,2]])
    expect(values[0].real).toBeCloseTo(2)
    expect(values[1].real).toBeCloseTo(2)
  })

  it('shear [[1,1],[0,1]] has eigenvalue 1,1', () => {
    const { values } = eigen2D([[1,1],[0,1]])
    expect(values[0].real).toBeCloseTo(1)
    expect(values[1].real).toBeCloseTo(1)
  })

  it('diagonal [[3,0],[0,5]] has distinct eigenvalues', () => {
    const { values, realEigenvectors } = eigen2D([[3,0],[0,5]])
    const reals = values.map(v => v.real).sort((a,b) => a-b)
    expect(reals[0]).toBeCloseTo(3)
    expect(reals[1]).toBeCloseTo(5)
    expect(realEigenvectors).not.toBeNull()
  })
})

describe('formatEigenValue', () => {
  it('formats real eigenvalue', () => {
    expect(formatEigenValue({ real: 2.5, imaginary: 0 })).toBe('2.50')
  })
  it('formats complex eigenvalue with positive imaginary', () => {
    const result = formatEigenValue({ real: 0, imaginary: 1 })
    expect(result).toContain('i')
  })
})
