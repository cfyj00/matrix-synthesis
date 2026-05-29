export type Matrix2x2 = [[number, number], [number, number]]
export type Matrix3x3 = [[number,number,number],[number,number,number],[number,number,number]]
export type Matrix = Matrix2x2 | Matrix3x3
export type Vec2 = [number, number]
export type Vec3 = [number, number, number]

export const IDENTITY_2D: Matrix2x2 = [[1, 0], [0, 1]]
export const IDENTITY_3D: Matrix3x3 = [[1,0,0],[0,1,0],[0,0,1]]

export function det2D(m: Matrix2x2): number {
  return m[0][0] * m[1][1] - m[0][1] * m[1][0]
}

export function det3D(m: Matrix3x3): number {
  return (
    m[0][0] * (m[1][1]*m[2][2] - m[1][2]*m[2][1]) -
    m[0][1] * (m[1][0]*m[2][2] - m[1][2]*m[2][0]) +
    m[0][2] * (m[1][0]*m[2][1] - m[1][1]*m[2][0])
  )
}

export function multiply2D(a: Matrix2x2, b: Matrix2x2): Matrix2x2 {
  return [
    [a[0][0]*b[0][0]+a[0][1]*b[1][0], a[0][0]*b[0][1]+a[0][1]*b[1][1]],
    [a[1][0]*b[0][0]+a[1][1]*b[1][0], a[1][0]*b[0][1]+a[1][1]*b[1][1]],
  ]
}

export function multiply3D(a: Matrix3x3, b: Matrix3x3): Matrix3x3 {
  const r: number[][] = [[0,0,0],[0,0,0],[0,0,0]]
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 3; k++)
        r[i][j] += a[i][k] * b[k][j]
  return r as Matrix3x3
}

export function applyMatrix2D(m: Matrix2x2, v: Vec2): Vec2 {
  return [m[0][0]*v[0]+m[0][1]*v[1], m[1][0]*v[0]+m[1][1]*v[1]]
}

export function applyMatrix3D(m: Matrix3x3, v: Vec3): Vec3 {
  return [
    m[0][0]*v[0]+m[0][1]*v[1]+m[0][2]*v[2],
    m[1][0]*v[0]+m[1][1]*v[1]+m[1][2]*v[2],
    m[2][0]*v[0]+m[2][1]*v[1]+m[2][2]*v[2],
  ]
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function interpolateMatrix(from: Matrix, to: Matrix, t: number): Matrix {
  return (from as number[][]).map((row, i) =>
    row.map((val, j) => lerpNum(val, (to as number[][])[i][j], t))
  ) as Matrix
}

export function pad2Dto3D(m: Matrix2x2): Matrix3x3 {
  return [[m[0][0],m[0][1],0],[m[1][0],m[1][1],0],[0,0,1]]
}

export function unpad3Dto2D(m: Matrix3x3): Matrix2x2 {
  return [[m[0][0],m[0][1]],[m[1][0],m[1][1]]]
}

export function transpose2D(m: Matrix2x2): Matrix2x2 {
  return [[m[0][0],m[1][0]],[m[0][1],m[1][1]]]
}
