import * as THREE from 'three'
import type { Matrix, Vec2, Vec3 } from '@/lib/matrix'
import { applyMatrix2D, applyMatrix3D } from '@/lib/matrix'
import type { UserVector } from '@/store/useMatrixStore'

export class UserVectors {
  private arrows: Map<string, THREE.ArrowHelper> = new Map()
  private group: THREE.Group

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group()
    scene.add(this.group)
  }

  update(M: Matrix, vectors: UserVector[], dimension: '2D' | '3D') {
    // Remove stale arrows
    for (const [id, arrow] of this.arrows) {
      if (!vectors.find(v => v.id === id)) {
        this.group.remove(arrow)
        this.arrows.delete(id)
      }
    }
    // Add or update
    for (const uv of vectors) {
      const transformed = dimension === '2D'
        ? applyMatrix2D(M as any, uv.components as Vec2)
        : applyMatrix3D(M as any, uv.components as Vec3)
      const [tx, ty, tz = 0] = transformed as number[]
      const dir = new THREE.Vector3(tx, ty, tz)
      const len = dir.length() || 0.001
      dir.normalize()

      if (this.arrows.has(uv.id)) {
        const a = this.arrows.get(uv.id)!
        a.setDirection(dir)
        a.setLength(len, 0.15, 0.08)
      } else {
        const color = parseInt(uv.color.replace('#', ''), 16)
        const arrow = new THREE.ArrowHelper(dir, new THREE.Vector3(), len, color, 0.15, 0.08)
        this.group.add(arrow)
        this.arrows.set(uv.id, arrow)
      }
    }
  }
}
