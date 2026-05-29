import * as THREE from 'three'
import type { Matrix } from '@/lib/matrix'
import type { ColorTheme } from '@/store/useMatrixStore'

export class BasisVectors {
  private iArrow: THREE.ArrowHelper
  private jArrow: THREE.ArrowHelper
  private kArrow: THREE.ArrowHelper | null = null
  private group: THREE.Group

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group()
    scene.add(this.group)
    this.iArrow = new THREE.ArrowHelper(
      new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 1, 0xef4444, 0.15, 0.08
    )
    this.jArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 1, 0x3b82f6, 0.15, 0.08
    )
    this.group.add(this.iArrow, this.jArrow)
  }

  update(M: Matrix, _theme: ColorTheme, dimension: '2D' | '3D') {
    const m = M as number[][]
    const is3D = m.length === 3

    const iDir = new THREE.Vector3(m[0][0], m[1][0], is3D ? m[2][0] : 0)
    const jDir = new THREE.Vector3(m[0][1], m[1][1], is3D ? m[2][1] : 0)
    const iLen = iDir.length() || 0.001
    const jLen = jDir.length() || 0.001
    this.iArrow.setDirection(iDir.clone().normalize())
    this.iArrow.setLength(iLen, Math.min(0.15, iLen * 0.15), Math.min(0.08, iLen * 0.08))
    this.jArrow.setDirection(jDir.clone().normalize())
    this.jArrow.setLength(jLen, Math.min(0.15, jLen * 0.15), Math.min(0.08, jLen * 0.08))

    if (dimension === '3D' && !this.kArrow) {
      this.kArrow = new THREE.ArrowHelper(
        new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 1, 0x22c55e, 0.15, 0.08
      )
      this.group.add(this.kArrow)
    }
    if (dimension === '2D' && this.kArrow) {
      this.group.remove(this.kArrow)
      this.kArrow = null
    }
    if (this.kArrow && is3D) {
      const kDir = new THREE.Vector3(m[0][2], m[1][2], m[2][2])
      const kLen = kDir.length() || 0.001
      this.kArrow.setDirection(kDir.clone().normalize())
      this.kArrow.setLength(kLen, Math.min(0.15, kLen * 0.15), Math.min(0.08, kLen * 0.08))
    }
  }
}
