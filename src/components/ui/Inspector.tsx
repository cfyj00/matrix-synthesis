'use client'
import { useState } from 'react'
import { useMatrixStore } from '@/store/useMatrixStore'
import { det2D, applyMatrix2D } from '@/lib/matrix'
import { eigen2D, formatEigenValue } from '@/lib/eigenvalues'
import type { Matrix2x2 } from '@/lib/matrix'

export default function Inspector() {
  const {
    targetMatrix, dimension, setMatrixElement, startAnimation,
    userVectors, addVector, removeVector,
    showDeterminant, toggleDeterminant,
    showEigenvectors, toggleEigenvectors,
    showAPrioriGrid, toggleAPrioriGrid,
    composeMatrix,
  } = useMatrixStore()

  const [vecInput, setVecInput] = useState({ x: '1', y: '0' })
  const [vecColor, setVecColor] = useState('#facc15')
  const [showCompose, setShowCompose] = useState(false)
  const [composeInput, setComposeInput] = useState<number[][]>([[1,0],[0,1]])

  const is2D = dimension === '2D'
  const size = is2D ? 2 : 3
  const m = targetMatrix as number[][]

  const det = is2D ? det2D(targetMatrix as Matrix2x2) : null
  const eig = is2D ? eigen2D(targetMatrix as Matrix2x2) : null

  function handleCellChange(row: number, col: number, val: string) {
    const n = parseFloat(val)
    if (!isNaN(n)) setMatrixElement(row, col, n)
  }

  function handleAddVector() {
    const x = parseFloat(vecInput.x)
    const y = parseFloat(vecInput.y)
    if (isNaN(x) || isNaN(y)) return
    addVector({ id: Math.random().toString(36).slice(2), components: [x, y], color: vecColor })
  }

  function handleCompose() {
    composeMatrix(composeInput as any)
  }

  return (
    <aside className="w-64 bg-gray-900 border-l border-gray-800 p-4 overflow-y-auto flex flex-col gap-4 text-sm text-gray-100">
      {/* Matrix input */}
      <section>
        <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-2">행렬</h3>
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
          {Array.from({ length: size }, (_, r) =>
            Array.from({ length: size }, (_, c) => (
              <input
                key={`${r}-${c}`}
                type="number"
                step="0.1"
                value={(m[r]?.[c] ?? 0)}
                onChange={e => handleCellChange(r, c, e.target.value)}
                onBlur={() => startAnimation()}
                className="w-full bg-gray-800 border border-gray-700 rounded px-1 py-0.5 text-center text-violet-300 focus:outline-none focus:border-violet-500"
              />
            ))
          )}
        </div>
      </section>

      {/* Determinant */}
      {is2D && det !== null && (
        <section>
          <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-1">행렬식</h3>
          <p className={`font-mono text-base ${det >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            det = {det.toFixed(3)}
          </p>
        </section>
      )}

      {/* Eigenvalues */}
      {is2D && eig && (
        <section>
          <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-1">고유값</h3>
          <p className="font-mono text-xs text-fuchsia-300">λ₁ = {formatEigenValue(eig.values[0])}</p>
          <p className="font-mono text-xs text-fuchsia-300">λ₂ = {formatEigenValue(eig.values[1])}</p>
        </section>
      )}

      {/* Overlay toggles */}
      <section>
        <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-2">오버레이</h3>
        <label className="flex items-center gap-2 cursor-pointer mb-1">
          <input type="checkbox" checked={showAPrioriGrid} onChange={toggleAPrioriGrid} />
          <span>사전 격자</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer mb-1">
          <input type="checkbox" checked={showDeterminant} onChange={toggleDeterminant} />
          <span>행렬식 면적</span>
        </label>
        {is2D && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={showEigenvectors} onChange={toggleEigenvectors} />
            <span>고유벡터</span>
          </label>
        )}
      </section>

      {/* Vector A·v */}
      {is2D && (
        <section>
          <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-2">벡터 A·v</h3>
          <div className="flex gap-1 mb-2">
            <input
              type="number" step="0.5" placeholder="x"
              value={vecInput.x}
              onChange={e => setVecInput(p => ({ ...p, x: e.target.value }))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-1 py-0.5 text-center"
            />
            <input
              type="number" step="0.5" placeholder="y"
              value={vecInput.y}
              onChange={e => setVecInput(p => ({ ...p, y: e.target.value }))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-1 py-0.5 text-center"
            />
            <input
              type="color" value={vecColor}
              onChange={e => setVecColor(e.target.value)}
              className="w-8 h-8 rounded border-0 cursor-pointer"
            />
          </div>
          <button
            onClick={handleAddVector}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white rounded py-1 text-xs"
          >
            추가
          </button>
          <ul className="mt-2 flex flex-col gap-1">
            {userVectors.map(uv => {
              const [tx, ty] = applyMatrix2D(targetMatrix as Matrix2x2, uv.components as [number, number])
              return (
                <li key={uv.id} className="flex items-center justify-between text-xs font-mono">
                  <span style={{ color: uv.color }}>
                    [{(uv.components[0] as number).toFixed(1)}, {(uv.components[1] as number).toFixed(1)}]
                    → [{tx.toFixed(1)}, {ty.toFixed(1)}]
                  </span>
                  <button onClick={() => removeVector(uv.id)} className="text-gray-500 hover:text-red-400 ml-2">×</button>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* Matrix composition B·A */}
      <section>
        <button
          onClick={() => setShowCompose(o => !o)}
          className="text-xs text-gray-400 hover:text-gray-200 flex items-center gap-1"
        >
          {showCompose ? '▾' : '▸'} 행렬 합성 (B·A)
        </button>
        {showCompose && (
          <div className="mt-2">
            <div className="grid gap-1 mb-2" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
              {Array.from({ length: size }, (_, r) =>
                Array.from({ length: size }, (_, c) => (
                  <input
                    key={`compose-${r}-${c}`}
                    type="number"
                    step="0.1"
                    value={composeInput[r]?.[c] ?? (r === c ? 1 : 0)}
                    onChange={e => {
                      const n = parseFloat(e.target.value)
                      if (!isNaN(n)) {
                        setComposeInput(prev => {
                          const next = prev.map(row => [...row])
                          next[r][c] = n
                          return next
                        })
                      }
                    }}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-1 py-0.5 text-center text-amber-300 focus:outline-none focus:border-amber-500"
                  />
                ))
              )}
            </div>
            <button
              onClick={handleCompose}
              className="w-full bg-amber-600 hover:bg-amber-500 text-white rounded py-1 text-xs"
            >
              B·A 적용
            </button>
          </div>
        )}
      </section>
    </aside>
  )
}
