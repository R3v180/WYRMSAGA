'use client'
import { useGame } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { artPath, HERO_BY_ID } from '@/lib/game/data'
import { ChevronRight, Scroll, Trophy, Settings as SettingsIcon, BookOpen, Users, Radio, Info } from 'lucide-react'

export function MenuScreen() {
  const { t } = useT()
  const setScreen = useGame((s) => s.setScreen)
  const profile = useGame((s) => s.profile)
  const run = useGame((s) => s.run)
  const hero = profile && profile.mmr ? null : null
  void hero
  const rankInfo = profile ? `${t('profile.guest')} · ${t('common.rank')} ${profile.rank}` : ''

  return (
    <div className="flex-1 flex flex-col items-center px-4 pb-6 pt-2 max-w-lg w-full mx-auto">
      {/* cabecera */}
      <div className="w-full flex items-center justify-between mb-2">
        <div className="flex flex-col">
          <span className="font-display text-2xl font-black text-[var(--gold)] tracking-wide">WYRMSAGA</span>
          <span className="text-[11px] text-muted-foreground">{rankInfo}</span>
        </div>
        <div className="flex gap-2">
          <button className="ws-btn ws-btn-ghost p-2.5" aria-label={t('settings.title')} onClick={() => setScreen('settings')}>
            <SettingsIcon className="h-5 w-5" />
          </button>
          <button className="ws-btn ws-btn-ghost p-2.5" aria-label={t('menu.credits')} onClick={() => setScreen('credits')}>
            <Info className="h-5 w-5" />
          </button>
        </div>
      </div>
      {/* arte clave */}
      <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] shadow-xl mb-4">
        { }
        <img src={artPath('KEY_01')} alt="El Tomo de las Sagas" className="w-full h-40 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14101b] via-transparent to-transparent" />
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
          <span className="font-display text-lg text-white drop-shadow">{t('menu.subtitle')}</span>
          <span className="text-[11px] text-[var(--gold)]">{t('common.version')} 1.0</span>
        </div>
      </div>
      {/* continuar partida */}
      {run && !run.ended && (
        <button className="ws-btn ws-btn-gold w-full py-3 mb-3 flex items-center justify-center gap-2 text-base" onClick={() => setScreen(run.mode === 'caceria' ? 'huntMap' : 'shop')}>
          <ChevronRight className="h-5 w-5" />
          {t('menu.continueRun')} · {t('common.round')} {run.round}
        </button>
      )}
      {/* botones principales */}
      <div className="w-full grid gap-3">
        <button className="ws-btn ws-btn-primary py-4 text-xl font-display flex items-center justify-center gap-2" onClick={() => setScreen('modes')}>
          <Scroll className="h-6 w-6" />
          {t('menu.play')}
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button className="ws-btn ws-btn-ghost py-3.5 flex flex-col items-center gap-1" onClick={() => setScreen('ladder')}>
            <Trophy className="h-5 w-5 text-[var(--gold)]" />
            <span>{t('menu.ladder')}</span>
          </button>
          <button className="ws-btn ws-btn-ghost py-3.5 flex flex-col items-center gap-1" onClick={() => setScreen('codex')}>
            <BookOpen className="h-5 w-5 text-[var(--gold)]" />
            <span>{t('menu.codex')}</span>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button className="ws-btn ws-btn-ghost py-3.5 flex flex-col items-center gap-1" onClick={() => setScreen('duel')}>
            <Users className="h-5 w-5 text-[var(--gold)]" />
            <span>{t('mode.duelo')}</span>
          </button>
          <button className="ws-btn ws-btn-ghost py-3.5 flex flex-col items-center gap-1" onClick={() => setScreen('directo')}>
            <Radio className="h-5 w-5 text-[var(--gold)]" />
            <span>{t('mode.directo')}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
