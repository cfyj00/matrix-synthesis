'use client'
import { useMatrixStore, DEFAULT_THEME } from '@/store/useMatrixStore'
import type { ColorTheme } from '@/store/useMatrixStore'

const THEME_PRESETS: Record<string, ColorTheme> = {
  '3B1B 다크': DEFAULT_THEME,
  '화이트보드': {
    background: '#ffffff', aPrioriGrid: '#d1d5db', grid: '#4f46e5',
    iHat: '#dc2626', jHat: '#2563eb', kHat: '#16a34a',
    detPositive: '#16a34a', detNegative: '#dc2626',
    vector: '#ca8a04', eigen: '#9333ea',
  },
  '고대비': {
    background: '#000000', aPrioriGrid: '#555555', grid: '#ffff00',
    iHat: '#ff0000', jHat: '#00ffff', kHat: '#00ff00',
    detPositive: '#00ff00', detNegative: '#ff0000',
    vector: '#ff8800', eigen: '#ff00ff',
  },
}

const COLOR_KEYS: [keyof ColorTheme, string][] = [
  ['background', '배경'],
  ['aPrioriGrid', '사전 격자'],
  ['grid', '격자'],
  ['iHat', 'i 벡터'],
  ['jHat', 'j 벡터'],
  ['kHat', 'k 벡터'],
  ['detPositive', '행렬식(+)'],
  ['detNegative', '행렬식(−)'],
  ['vector', '사용자 벡터'],
  ['eigen', '고유벡터'],
]

export default function ColorSettings() {
  const { theme, setTheme } = useMatrixStore()

  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-xs uppercase tracking-widest text-gray-400">색상 테마</h3>
      <div className="flex gap-2 flex-wrap">
        {Object.entries(THEME_PRESETS).map(([name, t]) => (
          <button
            key={name}
            onClick={() => setTheme(t)}
            className="px-2 py-1 text-xs rounded bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700"
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-1">
        {COLOR_KEYS.map(([key, label]) => (
          <label key={key} className="flex items-center justify-between text-xs text-gray-400">
            <span>{label}</span>
            <input
              type="color"
              value={theme[key]}
              onChange={e => setTheme({ [key]: e.target.value })}
              className="w-8 h-6 rounded border-0 cursor-pointer"
            />
          </label>
        ))}
      </div>
    </section>
  )
}
