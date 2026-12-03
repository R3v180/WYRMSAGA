'use client'
// Créditos (doc 18 §5): arte + GLB usados con licencias
import { useT } from '@/hooks/useT'
import { useGame } from '@/lib/store'
import { ChevronLeft } from 'lucide-react'

export default function CreditsScreen() {
  const { t } = useT()
  const setScreen = useGame((s) => s.setScreen)
  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('credits.title')}</h1>
      </header>
      <div className="flex-1 overflow-y-auto ws-scroll grid gap-3 content-start text-sm">
        <section className="ws-panel p-4">
          <h2 className="font-bold mb-1">WYRMSAGA</h2>
          <p className="text-xs text-muted-foreground">{t('credits.art')}.</p>
          <p className="text-xs text-muted-foreground mt-1">
            Marcos, sigilos, iconos e interfaz dibujados por código (SVG/Canvas). Contenido 100% original.
          </p>
        </section>
        <section className="ws-panel p-4">
          <h2 className="font-bold mb-2">Assets 3D</h2>
          <div className="text-[11px] leading-relaxed text-muted-foreground space-y-2">
            <p>
              <strong>Modelos y kits de Quaternius</strong> (licencia Quaternius Asset License v1.0): props de fantasía incluido el cofre animado
              (cofre.glb, animaciones Chest_Open/Close). Uso comercial permitido sin atribución. Fuente: quaternius.com
            </p>
            <p>
              <strong>Kits de Kenney</strong> (CC0 1.0): piezas de fantasía. Fuente: kenney.nl
            </p>
            <p>
              <strong>Packs de KayKit por Kay Lousberg</strong> (CC0 1.0): cofres y dados. Fuente: kaylousberg.com
            </p>
            <p className="text-[10px]">Créditos 3D completos en public/props/CREDITS.md</p>
          </div>
        </section>
        <section className="ws-panel p-4">
          <h2 className="font-bold mb-1">Tecnología</h2>
          <p className="text-xs text-muted-foreground">Next.js 16 · React 19 · Three.js (r3f) · Tailwind 4 · Prisma + Neon Postgres · Socket.IO.</p>
        </section>
      </div>
    </div>
  )
}
