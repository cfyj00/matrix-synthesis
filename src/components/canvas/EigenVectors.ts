import * as THREE from 'three'
import type { Matrix, Matrix2x2 } from '@/lib/matrix'
import { eigen2D } from '@/lib/eigenvalues'
import type { ColorTheme } from '@/store/useMatrixStore'

export class EigenVectors {
  private arrows: THREE.ArrowHelper[] = []
  private group: THREE.Group

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group()
    scene.add(this.group)
  }

  update(M: Matrix, theme: ColorTheme, dimension: '2D' | '3D') {
    this.arrows.forEach(a => this.group.remove(a))
    this.arrows = []
    if (dimension === '3D') return

    const { realEigenvectors } = eigen2D(M as Matrix2x2)
    if (!realEigenvectors) return

    for (const [ex, ey] of realEigenvectors) {
      const dir = new THREE.Vector3(ex, ey, 0).normalize()
      const arrow = new THREE.ArrowHelper(dir, new THREE.Vector3(), 3, theme.eigen, 0.2, 0.1)
      this.group.add(arrow)
      this.arrows.push(arrow)
    }
  }

  hide() {
    this.arrows.forEach(a => { a.visible = false })
  }
}
