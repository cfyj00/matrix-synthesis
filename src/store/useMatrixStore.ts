import { create } from 'zustand'
import type { Matrix, Matrix2x2, Matrix3x3, Vec2, Vec3 } from '@/lib/matrix'
import { IDENTITY_2D, IDENTITY_3D, multiply2D, multiply3D } from '@/lib/matrix'

export interface ColorTheme {
  background: string
  aPrioriGrid: string
  grid: string
  iHat: string
  jHat: string
  kHat: string
  detPositive: string
  detNegative: string
  vector: string
  eigen: string
}

export interface UserVector {
  id: string
  components: Vec2 | Vec3
  color: string
}

export const DEFAULT_THEME: ColorTheme = {
  background:  '#0f172a',
  aPrioriGrid: '#334155',
  grid:        '#6366f1',
  iHat:        '#ef4444',
  jHat:        '#3b82f6',
  kHat:        '#22c55e',
  detPositive: '#4ade80',
  detNegative: '#f87171',
  vector:      '#facc15',
  eigen:       '#e879f9',
}

interface MatrixState {
  dimension: '2D' | '3D'
  targetMatrix: Matrix
  animationProgress: number
  isAnimating: boolean
  animationSpeed: number
  userVectors: UserVector[]
  showDeterminant: boolean
  showEigenvectors: boolean
  showAPrioriGrid: boolean
  theme: ColorTheme

  setMatrix: (m: Matrix) => void
  setMatrixElement: (row: number, col: number, value: number) => void
  startAnimation: () => void
  setAnimationProgress: (p: number) => void
  stopAnimation: () => void
  resetToIdentity: () => void
  setDimension: (d: '2D' | '3D') => void
  addVector: (v: UserVector) => void
  removeVector: (id: string) => void
  setTheme: (t: Partial<ColorTheme>) => void
  toggleDeterminant: () => void
  toggleEigenvectors: () => void
  toggleAPrioriGrid: () => void
  setAnimationSpeed: (s: number) => void
  composeMatrix: (second: Matrix) => void
}

const INITIAL_STATE = {
  dimension: '2D' as const,
  targetMatrix: IDENTITY_2D as Matrix,
  animationProgress: 1,
  isAnimating: false,
  animationSpeed: 1,
  userVectors: [] as UserVector[],
  showDeterminant: true,
  showEigenvectors: false,
  showAPrioriGrid: true,
  theme: DEFAULT_THEME,
}

export const useMatrixStore = create<MatrixState>()((set, get) => ({
  ...INITIAL_STATE,

  setMatrix: (m) => set({ targetMatrix: m }),

  setMatrixElement: (row, col, value) => {
    const m = get().targetMatrix as number[][]
    const next = m.map((r, i) => r.map((v, j) => (i === row && j === col ? value : v)))
    set({ targetMatrix: next as Matrix })
  },

  startAnimation: () => set({ isAnimating: true, animationProgress: 0 }),

  setAnimationProgress: (p) => set({ animationProgress: p }),

  stopAnimation: () => set({ isAnimating: false, animationProgress: 1 }),

  resetToIdentity: () => {
    const identity = get().dimension === '2D' ? IDENTITY_2D : IDENTITY_3D
    set({ targetMatrix: identity, isAnimating: true, animationProgress: 0 })
  },

  setDimension: (d) => {
    const { targetMatrix } = get()
    let next: Matrix
    if (d === '3D' && targetMatrix.length === 2) {
      const m = targetMatrix as Matrix2x2
      next = [[m[0][0],m[0][1],0],[m[1][0],m[1][1],0],[0,0,1]] as Matrix3x3
    } else if (d === '2D' && targetMatrix.length === 3) {
      const m = targetMatrix as Matrix3x3
      next = [[m[0][0],m[0][1]],[m[1][0],m[1][1]]] as Matrix2x2
    } else {
      next = targetMatrix
    }
    set({ dimension: d, targetMatrix: next })
  },

  addVector: (v) => set((s) => ({ userVectors: [...s.userVectors, v] })),

  removeVector: (id) => set((s) => ({ userVectors: s.userVectors.filter(v => v.id !== id) })),

  setTheme: (t) => set((s) => ({ theme: { ...s.theme, ...t } })),

  toggleDeterminant: () => set((s) => ({ showDeterminant: !s.showDeterminant })),

  toggleEigenvectors: () => set((s) => ({ showEigenvectors: !s.showEigenvectors })),

  toggleAPrioriGrid: () => set((s) => ({ showAPrioriGrid: !s.showAPrioriGrid })),

  setAnimationSpeed: (s) => set({ animationSpeed: s }),

  composeMatrix: (second) => {
    const { targetMatrix, dimension } = get()
    const composed = dimension === '2D'
      ? multiply2D(second as Matrix2x2, targetMatrix as Matrix2x2)
      : multiply3D(second as Matrix3x3, targetMatrix as Matrix3x3)
    set({ targetMatrix: composed, isAnimating: true, animationProgress: 0 })
  },
}))

;(useMatrixStore as any).getInitialState = () => ({ ...INITIAL_STATE })
