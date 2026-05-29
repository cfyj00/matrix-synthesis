export const WebGLRenderer = jest.fn().mockImplementation(() => ({
  setSize: jest.fn(),
  setPixelRatio: jest.fn(),
  render: jest.fn(),
  dispose: jest.fn(),
  domElement: document.createElement('canvas'),
}))
export const Scene = jest.fn().mockImplementation(() => ({ add: jest.fn(), remove: jest.fn() }))
export const OrthographicCamera = jest.fn().mockImplementation(() => ({ position: { set: jest.fn() }, lookAt: jest.fn() }))
export const PerspectiveCamera = jest.fn().mockImplementation(() => ({ position: { set: jest.fn() }, lookAt: jest.fn() }))
export const BufferGeometry = jest.fn().mockImplementation(() => ({ setAttribute: jest.fn(), setFromPoints: jest.fn().mockReturnThis(), dispose: jest.fn() }))
export const LineBasicMaterial = jest.fn().mockImplementation(() => ({ dispose: jest.fn() }))
export const MeshBasicMaterial = jest.fn().mockImplementation(() => ({ dispose: jest.fn() }))
export const Line = jest.fn().mockImplementation(() => ({ geometry: { setFromPoints: jest.fn() }, visible: true }))
export const Mesh = jest.fn().mockImplementation(() => ({ visible: true }))
export const ArrowHelper = jest.fn().mockImplementation(() => ({ setDirection: jest.fn(), setLength: jest.fn(), position: { set: jest.fn() }, visible: true }))
export const Vector2 = jest.fn().mockImplementation((x = 0, y = 0) => ({ x, y }))
export const Vector3 = jest.fn().mockImplementation((x = 0, y = 0, z = 0) => ({ x, y, z, normalize: jest.fn().mockReturnThis(), clone: jest.fn().mockReturnThis(), length: jest.fn().mockReturnValue(1), set: jest.fn() }))
export const Color = jest.fn()
export const Float32BufferAttribute = jest.fn()
export const Shape = jest.fn().mockImplementation(() => ({ moveTo: jest.fn(), lineTo: jest.fn(), closePath: jest.fn() }))
export const ShapeGeometry = jest.fn().mockImplementation(() => ({ dispose: jest.fn() }))
export const Group = jest.fn().mockImplementation(() => ({ add: jest.fn(), remove: jest.fn(), children: [] }))
export const DoubleSide = 2
