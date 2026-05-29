'use client'
import { useMatrixStore } from '@/store/useMatrixStore'

const LABELS_2D = [['a', 'b'], ['c', 'd']]
const LABELS_3D = [['a','b','c'], ['d','e','f'], ['g','h','i']]

export default function SliderPanel() {
  const { targetMatrix, dimension, setMatrixElement } = useMatrixStore()
  const labels = dimension === '2D' ? LABELS_2D : LABELS_3D
  const m = targetMatrix as number[][]

  return (
    <div className="flex flex-col gap-1 px-4 py-2 bg-gray-900 border-b border-gray-800">
      {labels.map((row, r) => (
        <div key={r} className="flex gap-3 items-center">
          {row.map((label, c) => (
            <label key={c} className="flex items-center gap-1 text-xs text-gray-400 flex-1">
              <span className="font-mono text-violet-400 w-4">{label}</span>
              <input
                type="range" min="-4" max="4" step="0.1"
                value={m[r]?.[c] ?? 0}
                onChange={e => setMatrixElement(r, c, parseFloat(e.target.value))}
                className="flex-1 accent-violet-500"
              />
              <span className="font-mono text-gray-300 w-10 text-right">
                {(m[r]?.[c] ?? 0).toFixed(1)}
              </span>
            </label>
          ))}
        </div>
      ))}
    </div>
  )
}
