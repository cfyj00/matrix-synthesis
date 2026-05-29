import { act } from '@testing-library/react'
import { useMatrixStore } from '@/store/useMatrixStore'
import { IDENTITY_2D } from '@/lib/matrix'

beforeEach(() => {
  useMatrixStore.setState((useMatrixStore as any).getInitialState())
})

describe('setMatrix', () => {
  it('updates targetMatrix', () => {
    act(() => useMatrixStore.getState().setMatrix([[2,0],[0,2]]))
    expect(useMatrixStore.getState().targetMatrix).toEqual([[2,0],[0,2]])
  })
})

describe('setMatrixElement', () => {
  it('updates single element immutably', () => {
    act(() => useMatrixStore.getState().setMatrixElement(0, 0, 5))
    expect(useMatrixStore.getState().targetMatrix[0][0]).toBe(5)
    expect(useMatrixStore.getState().targetMatrix[0][1]).toBe(0)
  })
})

describe('startAnimation', () => {
  it('sets isAnimating to true and resets progress', () => {
    act(() => useMatrixStore.getState().startAnimation())
    const { isAnimating, animationProgress } = useMatrixStore.getState()
    expect(isAnimating).toBe(true)
    expect(animationProgress).toBe(0)
  })
})

describe('resetToIdentity', () => {
  it('resets matrix to identity and triggers animation', () => {
    act(() => {
      useMatrixStore.getState().setMatrix([[2,0],[0,3]])
      useMatrixStore.getState().resetToIdentity()
    })
    expect(useMatrixStore.getState().targetMatrix).toEqual(IDENTITY_2D)
    expect(useMatrixStore.getState().isAnimating).toBe(true)
  })
})

describe('addVector / removeVector', () => {
  it('adds and removes user vectors', () => {
    act(() => useMatrixStore.getState().addVector({ id: 'v1', components: [1, 0], color: '#fff' }))
    expect(useMatrixStore.getState().userVectors).toHaveLength(1)
    act(() => useMatrixStore.getState().removeVector('v1'))
    expect(useMatrixStore.getState().userVectors).toHaveLength(0)
  })
})

describe('setDimension', () => {
  it('pads 2x2 to 3x3 when switching to 3D', () => {
    act(() => useMatrixStore.getState().setMatrix([[2,0],[0,3]]))
    act(() => useMatrixStore.getState().setDimension('3D'))
    const m = useMatrixStore.getState().targetMatrix as number[][]
    expect(m.length).toBe(3)
    expect(m[0][0]).toBe(2)
    expect(m[2][2]).toBe(1)
  })
})

describe('toggleDeterminant', () => {
  it('toggles showDeterminant', () => {
    const before = useMatrixStore.getState().showDeterminant
    act(() => useMatrixStore.getState().toggleDeterminant())
    expect(useMatrixStore.getState().showDeterminant).toBe(!before)
  })
})

describe('stopAnimation', () => {
  it('sets isAnimating false and progress to 1', () => {
    act(() => useMatrixStore.getState().startAnimation())
    act(() => useMatrixStore.getState().stopAnimation())
    const { isAnimating, animationProgress } = useMatrixStore.getState()
    expect(isAnimating).toBe(false)
    expect(animationProgress).toBe(1)
  })
})

describe('setAnimationProgress', () => {
  it('updates animationProgress', () => {
    act(() => useMatrixStore.getState().setAnimationProgress(0.5))
    expect(useMatrixStore.getState().animationProgress).toBe(0.5)
  })
})

describe('setAnimationSpeed', () => {
  it('updates animationSpeed', () => {
    act(() => useMatrixStore.getState().setAnimationSpeed(2))
    expect(useMatrixStore.getState().animationSpeed).toBe(2)
  })
})

describe('setTheme', () => {
  it('merges partial theme update', () => {
    act(() => useMatrixStore.getState().setTheme({ grid: '#ffffff' }))
    expect(useMatrixStore.getState().theme.grid).toBe('#ffffff')
    expect(useMatrixStore.getState().theme.background).toBe('#0f172a')
  })
})

describe('toggleEigenvectors', () => {
  it('toggles showEigenvectors', () => {
    const before = useMatrixStore.getState().showEigenvectors
    act(() => useMatrixStore.getState().toggleEigenvectors())
    expect(useMatrixStore.getState().showEigenvectors).toBe(!before)
  })
})

describe('toggleAPrioriGrid', () => {
  it('toggles showAPrioriGrid', () => {
    const before = useMatrixStore.getState().showAPrioriGrid
    act(() => useMatrixStore.getState().toggleAPrioriGrid())
    expect(useMatrixStore.getState().showAPrioriGrid).toBe(!before)
  })
})

describe('composeMatrix', () => {
  it('multiplies second matrix onto current and triggers animation', () => {
    act(() => useMatrixStore.getState().setMatrix([[2, 0], [0, 2]]))
    act(() => useMatrixStore.getState().composeMatrix([[3, 0], [0, 3]]))
    const m = useMatrixStore.getState().targetMatrix as number[][]
    expect(m[0][0]).toBeCloseTo(6)
    expect(m[1][1]).toBeCloseTo(6)
    expect(useMatrixStore.getState().isAnimating).toBe(true)
  })
})

describe('setDimension 3D to 2D', () => {
  it('extracts top-left 2x2 when switching from 3D to 2D', () => {
    act(() => useMatrixStore.getState().setDimension('3D'))
    act(() => useMatrixStore.getState().setDimension('2D'))
    const m = useMatrixStore.getState().targetMatrix as number[][]
    expect(m.length).toBe(2)
  })
})

describe('resetToIdentity in 3D', () => {
  it('resets to 3x3 identity when dimension is 3D', () => {
    act(() => useMatrixStore.getState().setDimension('3D'))
    act(() => useMatrixStore.getState().resetToIdentity())
    const m = useMatrixStore.getState().targetMatrix as number[][]
    expect(m.length).toBe(3)
    expect(m[0][0]).toBe(1)
    expect(m[2][2]).toBe(1)
  })
})
