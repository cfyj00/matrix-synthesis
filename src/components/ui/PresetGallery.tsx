'use client'
import { useMatrixStore } from '@/store/useMatrixStore'
import { PRESETS_2D, PRESETS_3D } from '@/lib/presets'

export default function PresetGallery() {
  const { dimension, setMatrix, startAnimation } = useMatrixStore()
  const presets = dimension === '2D' ? PRESETS_2D : PRESETS_3D

  function apply(matrix: number[][]) {
    setMatrix(matrix as any)
    startAnimation()
  }

  return (
    <div className="flex gap-2 overflow-x-auto px-4 py-2 bg-gray-950 border-b border-gray-800 scrollbar-none flex-shrink-0">
      {presets.map(p => (
        <button
          key={p.id}
          onClick={() => apply(p.matrix as number[][])}
          className="flex-shrink-0 px-3 py-1 text-xs rounded-full bg-gray-800 hover:bg-violet-800 border border-gray-700 hover:border-violet-500 text-gray-300 hover:text-white transition-colors whitespace-nowrap"
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}
