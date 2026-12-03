'use client'
import { lazy, Suspense, useEffect, useMemo } from 'react'
import { useGame, type Screen } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { Card2D } from '@/components/game/Card2D'
import { HERO_BY_ID, RELIC_BY_ID, artPath } from '@/lib/game/data'
import { boardSynergies } from '@/lib/store'
import { cn } from '@/lib/utils'
import { X, Volume2, VolumeX } from 'lucide-react'

// pantallas ligeras directas
import { MenuScreen } from '@/components/game/MenuScreen'
import { ModeSelectScreen } from '@/components/game/ModeSelectScreen'
import { HeroSelectScreen } from '@/components/game/HeroSelectScreen'

// pantallas pesadas: carga diferida
const ShopScreen = lazy(() => import('@/components/game/ShopScreen'))
const CombatScreen = lazy(() => import('@/components/game/CombatScreen'))
const ResultsScreen = lazy(() => import('@/components/game/ResultsScreen'))
const CodexScreen = lazy(() => import('@/components/game/CodexScreen'))
const SettingsScreen = lazy(() => import('@/components/game/SettingsScreen'))
const LadderScreen = lazy(() => import('@/components/game/LadderScreen'))
const DuelScreen = lazy(() => import('@/components/game/DuelScreen'))
const DirectoScreen = lazy(() => import('@/components/game/DirectoScreen'))
const HuntMapScreen = lazy(() => import('@/components/game/HuntMapScreen'))
const CreditsScreen = lazy(() => import('@/components/game/CreditsScreen'))

export default function Home() {
  const screen = useGame((s) => s.screen)
  const settings = useGame((s) => s.settings)
  const setScreen = useGame((s) => s.setScreen)
  const { t } = useT()

  useEffect(() => {
    // PWA: registrar service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  useEffect(() => {
    // salir de splash con cualquier tecla/toque
    if (screen === 'splash') {
      const go = () => setScreen('menu')
      window.addEventListener('keydown', go, { once: true })
      return () => window.removeEventListener('keydown', go)
    }
  }, [screen, setScreen])

  const content = useMemo(() => {
    switch (screen) {
      case 'splash':
        return <Splash />
      case 'menu':
        return <MenuScreen />
      case 'modes':
        return <ModeSelectScreen />
      case 'heroSelect':
        return <HeroSelectScreen />
      case 'shop':
        return <ShopScreen />
      case 'combat':
        return <CombatScreen />
      case 'results':
        return <ResultsScreen />
      case 'codex':
        return <CodexScreen />
      case 'settings':
        return <SettingsScreen />
      case 'ladder':
        return <LadderScreen />
      case 'duel':
        return <DuelScreen />
      case 'directo':
        return <DirectoScreen />
      case 'huntMap':
        return <HuntMapScreen />
      case 'credits':
        return <CreditsScreen />
      default:
        return <MenuScreen />
    }
  }, [screen])

  return (
    <div
      className="min-h-dvh flex flex-col"
      data-motion={settings.reduceMotion ? '1' : '0'}
      data-textsize={settings.textSize}
      data-contrast={settings.highContrast ? '1' : '0'}
    >
      <main className="flex-1 w-full mx-auto flex flex-col safe-top">{content}</main>
      <GameFooter />
      <Toasts />
    </div>
  )
}

function Splash() {
  const setScreen = useGame((s) => s.setScreen)
  const { t } = useT()
  return (
    <button className="flex-1 flex flex-col items-center justify-center gap-4 safe-bottom" onClick={() => setScreen('menu')} aria-label={t('common.continue')}>
      <div className="relative">
        { }
        <img src={artPath('LOGO_01')} alt="WYRMSAGA" className="w-64 max-w-[70vw] drop-shadow-[0_0_28px_rgba(232,178,60,0.35)] animate-pulse" />
      </div>
      <h1 className="font-display text-4xl font-black tracking-wide text-[var(--gold)]">WYRMSAGA</h1>
      <p className="font-display text-lg text-[var(--crimson)]">{t('menu.subtitle')}</p>
      <p className="text-xs text-muted-foreground mt-6 animate-pulse">{t('common.loading')}</p>
    </button>
  )
}

function GameFooter() {
  const screen = useGame((s) => s.screen)
  const { t } = useT()
  if (screen === 'combat') return null
  return (
    <footer className="mt-auto w-full border-t border-[var(--border)]/60 py-2 text-center text-[10px] text-muted-foreground safe-bottom">
      {t('menu.footer')}
    </footer>
  )
}

function Toasts() {
  const toasts = useGame((s) => s.toasts)
  const clear = useGame((s) => s.clearToast)
  useEffect(() => {
    if (!toasts.length) return
    const timers = toasts.map((tst) => setTimeout(() => clear(tst.id), 2600))
    return () => timers.forEach(clearTimeout)
  }, [toasts, clear])
  if (!toasts.length) return null
  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 items-center px-4 w-full max-w-sm" role="status" aria-live="polite">
      {toasts.map((tst) => (
        <div key={tst.id} className="ws-panel px-4 py-2 text-sm shadow-lg flex items-center gap-2 w-fit">
          {tst.msg}
          <button onClick={() => clear(tst.id)} aria-label="cerrar" className="opacity-60">
            <X className="h-3 w-3" />
          </button>
        </div>
      ))}
    </div>
  )
}
