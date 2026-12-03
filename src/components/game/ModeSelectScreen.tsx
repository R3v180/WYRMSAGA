'use client'
import { useGame } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { ChevronLeft } from 'lucide-react'

export function ModeSelectScreen() {
  const { t } = useT()
  const setScreen = useGame((s) => s.setScreen)
  const setPendingMode = useGame((s) => s.setPendingMode)
  const profile = useGame((s) => s.profile)
  const online = useGame((s) => s.online)
  const setScreenMode = useGame((s) => s.setScreen)

  interface ModeDef {
    id: 'liga' | 'caceria' | 'diario' | 'locura' | 'entrenamiento' | 'duelo' | 'directo' | 'tutorial'
    icon: string
    desc: string
    badge?: string
    disabled?: boolean
    action?: () => void
  }

  const modes: ModeDef[] = [
    { id: 'liga', icon: 'liga', desc: t('mode.liga.desc') },
    { id: 'caceria', icon: 'caceria', desc: t('mode.caceria.desc') },
    { id: 'diario', icon: 'diario', desc: t('mode.diario.desc') },
    { id: 'locura', icon: 'locura', desc: t('mode.locura.desc') },
    { id: 'entrenamiento', icon: 'entrenamiento', desc: t('mode.entrenamiento.desc') },
    { id: 'duelo', icon: 'duelo', desc: t('mode.duelo.desc'), action: () => setScreen('duel') },
    { id: 'directo', icon: 'directo', desc: t('mode.directo.desc'), badge: t('mode.directo.badge'), action: () => setScreen('directo') },
    { id: 'tutorial', icon: 'tutorial', desc: t('mode.tutorial.desc') },
  ]

  const choose = (m: ModeDef) => {
    if (m.action) return m.action()
    setPendingMode(m.id)
    setScreenMode('heroSelect')
  }

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('mode.title')}</h1>
      </header>
      <div className="grid gap-3 mt-2">
        {modes.map((m) => (
          <button
            key={m.id}
            className="ws-panel p-4 flex items-center gap-3 text-left active:scale-[0.99] transition-transform"
            onClick={() => choose(m)}
          >
            <ModeIcon id={m.id} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display font-bold text-base">{t(`mode.${m.id}`)}</span>
                {m.badge && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--gold)]/20 text-[var(--gold)] border border-[var(--gold)]/40">{m.badge}</span>}
              </div>
              <p className="text-xs text-muted-foreground leading-snug">{m.desc}</p>
              {m.id === 'diario' && profile.tutorialDone === false && null}
            </div>
          </button>
        ))}
      </div>
      {!online && <p className="mt-3 text-xs text-center text-muted-foreground">{t('liga.needsOnline')}</p>}
    </div>
  )
}

function ModeIcon({ id }: { id: string }) {
  const cls = 'h-9 w-9 shrink-0 text-[var(--gold)]'
  switch (id) {
    case 'liga':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z" />
          <path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" />
        </svg>
      )
    case 'caceria':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <path d="M12 2c1 4-2 5-2 8s2 3 2 6M4 12c3 0 4-2 8-2s5 2 8 2M7 20c2-1 3-3 5-3s3 2 5 3" />
        </svg>
      )
    case 'diario':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 9h18M8 3v4M16 3v4" />
        </svg>
      )
    case 'locura':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      )
    case 'entrenamiento':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <path d="M6 9v11h12V9M4 9l8-6 8 6M10 20v-6h4v6" />
        </svg>
      )
    case 'duelo':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <path d="M3 4l5 5-2 2 7 7 2-2 5 5M21 4l-5 5 2 2-7 7-2-2L4 21" />
        </svg>
      )
    case 'directo':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <circle cx="12" cy="12" r="2" />
          <path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 19.1a10 10 0 0 1 0-14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden>
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1.1 2.1h4.8c.1-.8.5-1.6 1.1-2.1A6 6 0 0 0 12 3Z" />
        </svg>
      )
  }
}
