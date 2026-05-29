'use client'
import { useMatrixStore } from '@/store/useMatrixStore'

export default function Toolbar() {
  const { dimension, setDimension, startAnimation, resetToIdentity, isAnimating } = useMatrixStore()

  return (
    <header className="flex items-center gap-3 px-4 py-2 bg-gray-950 border-b border-gray-800 h-12 flex-shrink-0">
      <div className="flex rounded overflow-hidden border border-gray-700">
        {(['2D', '3D'] as const).map(d => (
          <button
            key={d}
            onClick={() => setDimension(d)}
            className={`px-3 py-1 text-xs font-semibold transition-colors ${
              dimension === d
                ? 'bg-violet-600 text-white'
                : 'bg-gray-900 text-gray-400 hover:bg-gray-800'
            }`}
          >
            {d}
          </button>
        ))}
      </div>
      <span className="text-gray-500 text-xs font-medium">Matrix Synthesis</span>
      <div className="flex-1" />
      <button
        onClick={resetToIdentity}
        className="px-3 py-1 text-xs rounded bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
      >
        ↺ 초기화
      </button>
      <button
        onClick={startAnimation}
        disabled={isAnimating}
        className="px-4 py-1 text-xs rounded bg-violet-600 hover:bg-violet-500 text-white disabled:opacity-50"
      >
        ▶ 재생
      </button>
    </header>
  )
}
