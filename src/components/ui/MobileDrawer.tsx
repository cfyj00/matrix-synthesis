'use client'
import { useState } from 'react'
import { useMatrixStore } from '@/store/useMatrixStore'
import PresetGallery from './PresetGallery'
import Inspector from './Inspector'

export default function MobileDrawer() {
  const [open, setOpen] = useState(false)
  const { startAnimation, resetToIdentity } = useMatrixStore()

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-gray-950 border-t border-gray-800 z-30">
        <div className="overflow-x-auto">
          <PresetGallery />
        </div>
        <div className="flex gap-2 px-4 pb-3 pt-1">
          <button
            onClick={resetToIdentity}
            className="flex-1 py-2 text-sm rounded bg-gray-800 text-gray-300 border border-gray-700"
          >
            ↺ 초기화
          </button>
          <button
            onClick={startAnimation}
            className="flex-1 py-2 text-sm rounded bg-violet-600 text-white"
          >
            ▶ 재생
          </button>
          <button
            onClick={() => setOpen(o => !o)}
            className="px-4 py-2 text-sm rounded bg-gray-800 text-gray-300 border border-gray-700"
          >
            ⋯
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative bg-gray-900 rounded-t-2xl max-h-[80vh] overflow-y-auto p-4">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-4 text-gray-400 text-xl"
            >
              ×
            </button>
            <Inspector />
          </div>
        </div>
      )}
    </>
  )
}
