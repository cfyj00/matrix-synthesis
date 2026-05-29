'use client'
import dynamic from 'next/dynamic'
import Toolbar from '@/components/ui/Toolbar'
import PresetGallery from '@/components/ui/PresetGallery'
import Inspector from '@/components/ui/Inspector'
import SliderPanel from '@/components/ui/SliderPanel'
import MobileDrawer from '@/components/ui/MobileDrawer'
import AdSlot from './AdSlot'
import { useMatrixStore } from '@/store/useMatrixStore'
import { useThemePersistence } from '@/hooks/useThemePersistence'

const SceneManager = dynamic(() => import('@/components/canvas/SceneManager'), { ssr: false })

export default function AppShell() {
  const { theme } = useMatrixStore()
  useThemePersistence()

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: theme.background }}
    >
      {/* Desktop-only top chrome */}
      <div className="hidden md:flex flex-col">
        <Toolbar />
        <PresetGallery />
        <SliderPanel />
      </div>

      {/* Canvas + desktop sidebar — single SceneManager for all breakpoints */}
      <div className="flex flex-1 overflow-hidden min-h-0">
        <SceneManager className="flex-1 min-w-0" />
        {/* Desktop only: right panel */}
        <div className="hidden md:flex">
          <Inspector />
        </div>
      </div>

      {/* Desktop-only bottom ad */}
      <div className="hidden md:block">
        <AdSlot slot="banner" className="h-[90px] w-full" />
      </div>

      {/* Mobile-only bottom controls */}
      <div className="flex md:hidden flex-col">
        <MobileDrawer />
        <AdSlot slot="mobile" className="h-[50px] w-full" />
      </div>
    </div>
  )
}
