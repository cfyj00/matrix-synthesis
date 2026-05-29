'use client'
interface AdSlotProps { slot: string; className?: string }
export default function AdSlot({ slot, className }: AdSlotProps) {
  return (
    <div
      data-slot={slot}
      className={`bg-gray-950 border-t border-gray-800 flex items-center justify-center text-gray-700 text-xs ${className ?? ''}`}
    >
      AD
    </div>
  )
}
