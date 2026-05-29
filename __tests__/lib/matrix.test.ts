import {
  IDENTITY_2D, IDENTITY_3D,
  det2D, det3D,
  multiply2D, multiply3D,
  applyMatrix2D, applyMatrix3D,
  interpolateMatrix,
  pad2Dto3D, unpad3Dto2D,
  transpose2D,
} from '@/lib/matrix'

describe('det2D', () => {
  it('identity has det 1', () => expect(det2D(IDENTITY_2D)).toBe(1))
  it('rotation 90° has det 1', () => expect(det2D([[0,-1],[1,0]])).toBeCloseTo(1))
  it('shear has det 1', () => expect(det2D([[1,1],[0,1]])).toBe(1))
  it('scaling x2 has det 4', () => expect(det2D([[2,0],[0,2]])).toBe(4))
  it('reflection has det -1', () => expect(det2D([[-1,0],[0,1]])).toBe(-1))
})

describe('interpolateMatrix', () => {
  it('t=0 returns from matrix', () => {
    const result = interpolateMatrix(IDENTITY_2D, [[2,0],[0,2]], 0)
    expect(result).toEqual(IDENTITY_2D)
  })
  it('t=1 returns to matrix', () => {
    const result = interpolateMatrix(IDENTITY_2D, [[2,0],[0,2]], 1)
    expect(result).toEqual([[2,0],[0,2]])
  })
  it('t=0.5 averages', () => {
    const result = interpolateMatrix([[0,0],[0,0]], [[2,2],[2,2]], 0.5) as number[][]
    expect(result[0][0]).toBeCloseTo(1)
  })
})

describe('applyMatrix2D', () => {
  it('identity keeps vector', () => expect(applyMatrix2D(IDENTITY_2D, [3, 4])).toEqual([3, 4]))
  it('rotation 90deg rotates correctly', () => {
    const [x, y] = applyMatrix2D([[0,-1],[1,0]], [1, 0])
    expect(x).toBeCloseTo(0)
    expect(y).toBeCloseTo(1)
  })
})

describe('pad2Dto3D', () => {
  it('pads 2x2 to 3x3 identity in z', () => {
    const result = pad2Dto3D([[2,0],[0,3]])
    expect(result[2]).toEqual([0,0,1])
    expect(result[0][2]).toBe(0)
  })
})

describe('det3D', () => {
  it('identity has det 1', () => expect(det3D(IDENTITY_3D)).toBeCloseTo(1))
})

describe('multiply2D', () => {
  it('identity times identity is identity', () => {
    expect(multiply2D(IDENTITY_2D, IDENTITY_2D)).toEqual(IDENTITY_2D)
  })
  it('rotation 90 twice is rotation 180', () => {
    const rot90: [[number,number],[number,number]] = [[0,-1],[1,0]]
    const rot180 = multiply2D(rot90, rot90)
    expect(rot180[0][0]).toBeCloseTo(-1)
    expect(rot180[1][1]).toBeCloseTo(-1)
  })
})

describe('unpad3Dto2D', () => {
  it('extracts top-left 2x2', () => {
    const m3: [[number,number,number],[number,number,number],[number,number,number]] = [[3,4,0],[5,6,0],[0,0,1]]
    expect(unpad3Dto2D(m3)).toEqual([[3,4],[5,6]])
  })
})

describe('transpose2D', () => {
  it('transposes a 2x2 matrix', () => {
    expect(transpose2D([[1,2],[3,4]])).toEqual([[1,3],[2,4]])
  })
  it('identity transposes to itself', () => {
    expect(transpose2D(IDENTITY_2D)).toEqual(IDENTITY_2D)
  })
})

describe('applyMatrix3D', () => {
  it('identity keeps vector', () => {
    expect(applyMatrix3D(IDENTITY_3D, [1, 2, 3])).toEqual([1, 2, 3])
  })
  it('scaling matrix scales vector', () => {
    const scale2: [[number,number,number],[number,number,number],[number,number,number]] = [[2,0,0],[0,2,0],[0,0,2]]
    expect(applyMatrix3D(scale2, [1, 2, 3])).toEqual([2, 4, 6])
  })
})

describe('multiply3D', () => {
  it('identity times identity is identity', () => {
    expect(multiply3D(IDENTITY_3D, IDENTITY_3D)).toEqual(IDENTITY_3D)
  })
  it('scaling twice gives scale-4 matrix', () => {
    const scale2: [[number,number,number],[number,number,number],[number,number,number]] = [[2,0,0],[0,2,0],[0,0,2]]
    const result = multiply3D(scale2, scale2)
    expect(result[0][0]).toBe(4)
    expect(result[1][1]).toBe(4)
    expect(result[2][2]).toBe(4)
  })
})
