'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useMatrixStore } from '@/store/useMatrixStore'
import { interpolateMatrix, IDENTITY_2D, IDENTITY_3D } from '@/lib/matrix'
import { easeInOutCubic } from '@/lib/interpolation'
import { GridRenderer } from './GridRenderer'
import { BasisVectors } from './BasisVectors'
import { DetArea } from './DetArea'
import { EigenVectors } from './EigenVectors'
import { UserVectors } from './UserVectors'

interface SceneManagerProps { className?: string }

export default function SceneManager({ className }: SceneManagerProps) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return
    const el = mountRef.current

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(el.clientWidth || 800, el.clientHeight || 600)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camOrtho = new THREE.OrthographicCamera(-6, 6, 6, -6, 0.1, 100)
    camOrtho.position.set(0, 0, 10)
    camOrtho.lookAt(0, 0, 0)
    const camPersp = new THREE.PerspectiveCamera(45, (el.clientWidth || 800) / (el.clientHeight || 600), 0.1, 100)
    camPersp.position.set(4, 4, 8)
    camPersp.lookAt(0, 0, 0)

    const grid = new GridRenderer(scene)
    const basis = new BasisVectors(scene)
    const det = new DetArea(scene)
    const eigen = new EigenVectors(scene)
    const uv = new UserVectors(scene)

    let rafId: number

    function tick() {
      const store = useMatrixStore.getState()
      const { dimension, targetMatrix, animationProgress, isAnimating, animationSpeed,
              showDeterminant, showEigenvectors, showAPrioriGrid, theme } = store

      const camera = dimension === '2D' ? camOrtho : camPersp
      const identity = dimension === '2D' ? IDENTITY_2D : IDENTITY_3D

      if (isAnimating) {
        const delta = (1 / 60) * animationSpeed
        const next = Math.min(animationProgress + delta, 1)
        store.setAnimationProgress(next)
        if (next >= 1) store.stopAnimation()
      }

      const t = easeInOutCubic(animationProgress)
      const M = interpolateMatrix(identity, targetMatrix, t)

      renderer.setClearColor(theme.background)
      grid.update(M, theme, showAPrioriGrid, dimension)
      basis.update(M, theme, dimension)
      if (showDeterminant) det.update(M, theme, dimension)
      else det.hide()
      if (showEigenvectors) eigen.update(M, theme, dimension)
      else eigen.hide()
      uv.update(M, store.userVectors, dimension)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    const resizeObserver = new ResizeObserver(() => {
      const w = el.clientWidth || 800
      const h = el.clientHeight || 600
      renderer.setSize(w, h)
      camPersp.aspect = w / h
      camPersp.updateProjectionMatrix()
      const hw = (w / h) * 6
      camOrtho.left = -hw
      camOrtho.right = hw
      camOrtho.updateProjectionMatrix()
    })
    resizeObserver.observe(el)

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className={className} style={{ width: '100%', height: '100%' }} />
}
