import type { Matrix2x2, Matrix3x3 } from './matrix'

export interface Preset2D { id: string; label: string; matrix: Matrix2x2 }
export interface Preset3D { id: string; label: string; matrix: Matrix3x3 }

const deg = (d: number) => (d * Math.PI) / 180
const cos = (d: number) => Math.cos(deg(d))
const sin = (d: number) => Math.sin(deg(d))

export const PRESETS_2D: Preset2D[] = [
  { id: 'identity',    label: '단위행렬',     matrix: [[1,0],[0,1]] },
  { id: 'rot30',       label: '회전 30°',    matrix: [[cos(30),-sin(30)],[sin(30),cos(30)]] },
  { id: 'rot45',       label: '회전 45°',    matrix: [[cos(45),-sin(45)],[sin(45),cos(45)]] },
  { id: 'rot90',       label: '회전 90°',    matrix: [[0,-1],[1,0]] },
  { id: 'rot180',      label: '회전 180°',   matrix: [[-1,0],[0,-1]] },
  { id: 'scaleX2',     label: 'x축 ×2',     matrix: [[2,0],[0,1]] },
  { id: 'scaleY2',     label: 'y축 ×2',     matrix: [[1,0],[0,2]] },
  { id: 'scaleHalf',   label: '×0.5',        matrix: [[0.5,0],[0,0.5]] },
  { id: 'scaleNonuni', label: '비균등 크기',  matrix: [[2,0],[0,0.5]] },
  { id: 'reflectX',    label: 'x축 반사',    matrix: [[1,0],[0,-1]] },
  { id: 'reflectY',    label: 'y축 반사',    matrix: [[-1,0],[0,1]] },
  { id: 'reflectO',    label: '원점 반사',   matrix: [[-1,0],[0,-1]] },
  { id: 'reflectYX',   label: 'y=x 반사',   matrix: [[0,1],[1,0]] },
  { id: 'shearX',      label: 'x 전단',     matrix: [[1,1],[0,1]] },
  { id: 'shearY',      label: 'y 전단',     matrix: [[1,0],[1,1]] },
]

export const PRESETS_3D: Preset3D[] = [
  { id: 'identity3',   label: '단위행렬',    matrix: [[1,0,0],[0,1,0],[0,0,1]] },
  { id: 'rotX90',      label: 'x축 90°',    matrix: [[1,0,0],[0,0,-1],[0,1,0]] },
  { id: 'rotY90',      label: 'y축 90°',    matrix: [[0,0,1],[0,1,0],[-1,0,0]] },
  { id: 'rotZ90',      label: 'z축 90°',    matrix: [[0,-1,0],[1,0,0],[0,0,1]] },
  { id: 'reflectX3',   label: 'x축 반사',   matrix: [[-1,0,0],[0,1,0],[0,0,1]] },
  { id: 'projXY',      label: 'xy 투영',    matrix: [[1,0,0],[0,1,0],[0,0,0]] },
  { id: 'projXZ',      label: 'xz 투영',    matrix: [[1,0,0],[0,0,0],[0,0,1]] },
  { id: 'scale2_3',    label: '균등 ×2',    matrix: [[2,0,0],[0,2,0],[0,0,2]] },
  { id: 'shearX3',     label: 'x 전단',     matrix: [[1,1,0],[0,1,0],[0,0,1]] },
]
