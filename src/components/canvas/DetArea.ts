import * as THREE from 'three'
import type { Matrix, Matrix2x2 } from '@/lib/matrix'
import { det2D } from '@/lib/matrix'
import type { ColorTheme } from '@/store/useMatrixStore'

export class DetArea {
  private mesh: THREE.Mesh | null = null
  private group: THREE.Group

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group()
    scene.add(this.group)
  }

  update(M: Matrix, theme: ColorTheme, dimension: '2D' | '3D') {
    if (dimension === '3D') { this.hide(); return }
    const m = M as Matrix2x2
    const d = det2D(m)
    const color = d >= 0 ? theme.detPositive : theme.detNegative

    if (this.mesh) {
      this.group.remove(this.mesh)
      this.mesh = null
    }

    const ix = m[0][0], iy = m[1][0]
    const jx = m[0][1], jy = m[1][1]
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.lineTo(ix, iy)
    shape.lineTo(ix + jx, iy + jy)
    shape.lineTo(jx, jy)
    shape.closePath()

    const geo = new THREE.ShapeGeometry(shape)
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    })
    this.mesh = new THREE.Mesh(geo, mat)
    this.group.add(this.mesh)
  }

  hide() {
    if (this.mesh) this.mesh.visible = false
  }
}
