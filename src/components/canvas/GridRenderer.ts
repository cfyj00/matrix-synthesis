import * as THREE from 'three'
import type { Matrix } from '@/lib/matrix'
import type { ColorTheme } from '@/store/useMatrixStore'

const GRID_RANGE = 6

export class GridRenderer {
  private aPrioriLines: THREE.Line[] = []
  private phenomenonLines: THREE.Line[] = []
  private group: THREE.Group

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group()
    scene.add(this.group)
    this.buildAPriori()
  }

  private buildAPriori() {
    const mat = new THREE.LineBasicMaterial({ color: '#334155', transparent: true, opacity: 0.6 })
    for (let i = -GRID_RANGE; i <= GRID_RANGE; i++) {
      const hGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-GRID_RANGE, i, 0),
        new THREE.Vector3(GRID_RANGE, i, 0),
      ])
      const vGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(i, -GRID_RANGE, 0),
        new THREE.Vector3(i, GRID_RANGE, 0),
      ])
      const hl = new THREE.Line(hGeo, mat)
      const vl = new THREE.Line(vGeo, mat)
      this.group.add(hl, vl)
      this.aPrioriLines.push(hl, vl)
    }
  }

  update(M: Matrix, theme: ColorTheme, showAPriori: boolean, _dimension: '2D' | '3D') {
    this.aPrioriLines.forEach(l => { l.visible = showAPriori })

    this.phenomenonLines.forEach(l => this.group.remove(l))
    this.phenomenonLines = []

    const mat = new THREE.LineBasicMaterial({ color: theme.grid })
    const m = M as number[][]

    for (let i = -GRID_RANGE; i <= GRID_RANGE; i++) {
      const hPts = [-GRID_RANGE, GRID_RANGE].map(x => {
        const tx = m[0][0]*x + m[0][1]*i
        const ty = m[1][0]*x + m[1][1]*i
        return new THREE.Vector3(tx, ty, 0)
      })
      const hLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(hPts), mat)
      this.group.add(hLine)
      this.phenomenonLines.push(hLine)

      const vPts = [-GRID_RANGE, GRID_RANGE].map(y => {
        const tx = m[0][0]*i + m[0][1]*y
        const ty = m[1][0]*i + m[1][1]*y
        return new THREE.Vector3(tx, ty, 0)
      })
      const vLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(vPts), mat)
      this.group.add(vLine)
      this.phenomenonLines.push(vLine)
    }
  }
}
