'use client'
import { useMemo, useState } from 'react'
import { useGame } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { HEROES, HERO_BY_ID, RELICS, RELIC_BY_ID, SAGAS, artPath } from '@/lib/game/data'
import { Rng } from '@/lib/game/rng'
import { ChevronLeft, Sparkles, Shield } from 'lucide-react'
import type { GameMode } from '@/lib/game/types'

export function HeroSelectScreen() {
  const { t } = useT()
  const setScreen = useGame((s) => s.setScreen)
  const startRun = useGame((s) => s.startRun)
  const pendingMode = useGame((s) => s.pendingMode) as GameMode
  const [hero, setHero] = useState<string>('BRA_H1')
  const [relic, setRelic] = useState<string | null>(null)
  const [phase, setPhase] = useState<'hero' | 'relic'>('hero')

  const relicChoices = useMemo(() => {
    const rng = new Rng('relics' + Date.now().toString(36))
    return rng.shuffle(RELICS.map((r) => r.id)).slice(0, 3)
  }, [])

  const h = HERO_BY_ID[hero]
  const lang = useGame((s) => s.profile.lang)

  const begin = (withRelic: string | null) => {
    startRun(pendingMode, hero, withRelic, { caceriaFailures: 3 })
    if (pendingMode === 'caceria') setScreen('huntMap')
  }

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button
          className="ws-btn ws-btn-ghost p-2.5"
          aria-label={t('common.back')}
          onClick={() => (phase === 'relic' ? setPhase('hero') : setScreen('modes'))}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{phase === 'hero' ? t('hero.title') : t('relic.title')}</h1>
      </header>

      {phase === 'hero' ? (
        <>
          <div className="ws-panel p-3 mb-3 flex gap-3 items-center">
            { }
            <img src={artPath(hero)} alt={h.nameEs} className="w-20 h-20 rounded-lg object-cover border border-[var(--gold)]/40" />
            <div className="flex-1 min-w-0 text-sm">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display font-bold text-base">{lang === 'es' ? h.nameEs : h.nameEn}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: SAGAS[h.saga].hex + '33', color: SAGAS[h.saga].hex }}>
                  {lang === 'es' ? SAGAS[h.saga].nameEs : SAGAS[h.saga].nameEn}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <Sparkles className="h-3 w-3 text-[var(--gold)]" aria-hidden /> {lang === 'es' ? h.passive.descEs : h.passive.descEn}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <Shield className="h-3 w-3 text-[var(--crimson)]" aria-hidden /> {lang === 'es' ? h.active.descEs : h.active.descEn}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5 max-h-[46vh] overflow-y-auto ws-scroll pb-2">
            {HEROES.map((hd) => (
              <button
                key={hd.id}
                className={('relative rounded-xl overflow-hidden border transition-all ' + (hero === hd.id ? 'border-[var(--gold)] scale-[1.04] shadow-[0_0_16px_rgba(232,178,60,0.3)]' : 'border-[var(--border)] opacity-90'))}
                onClick={() => setHero(hd.id)}
                aria-pressed={hero === hd.id}
              >
                { }
                <img src={artPath(hd.id)} alt={lang === 'es' ? hd.nameEs : hd.nameEn} className="w-full aspect-square object-cover" loading="lazy" />
                <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[10px] leading-tight py-0.5 px-1 text-center text-white">
                  {lang === 'es' ? hd.nameEs : hd.nameEn}
                </span>
                <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full border border-black/40" style={{ background: SAGAS[hd.saga].hex }} aria-hidden />
              </button>
            ))}
          </div>
          <button className="ws-btn ws-btn-primary w-full py-3.5 mt-4 text-lg font-display" onClick={() => setPhase('relic')}>
            {t('common.continue')}
          </button>
        </>
      ) : (
        <>
          <div className="grid gap-2.5 max-h-[62vh] overflow-y-auto ws-scroll pb-2">
            {relicChoices.map((rid) => {
              const r = RELIC_BY_ID[rid]
              const sel = relic === rid
              return (
                <button
                  key={rid}
                  className={'ws-panel p-3 flex items-center gap-3 text-left transition-all ' + (sel ? 'border-[var(--gold)] scale-[1.01]' : 'border-[var(--border)]')}
                  onClick={() => setRelic(sel ? null : rid)}
                  aria-pressed={sel}
                >
                  { }
                  <img src={artPath(rid)} alt={lang === 'es' ? r.nameEs : r.nameEn} className="w-14 h-14 rounded-lg object-cover border border-[var(--gold)]/30" loading="lazy" />
                  <div className="flex-1">
                    <div className="font-display font-bold">{lang === 'es' ? r.nameEs : r.nameEn}</div>
                    <p className="text-xs text-muted-foreground">{lang === 'es' ? r.descEs : r.descEn}</p>
                  </div>
                </button>
              )
            })}
            <button className={'ws-panel p-3 flex items-center gap-3 text-left ' + (relic === null ? 'border-[var(--gold)]' : '')} onClick={() => setRelic(null)} aria-pressed={relic === null}>
              <div className="w-14 h-14 rounded-lg border border-dashed border-[var(--border)] flex items-center justify-center text-muted-foreground">
                <Sparkles className="h-6 w-6 opacity-50" />
              </div>
              <div>
                <div className="font-display font-bold">{t('relic.none')}</div>
                <p className="text-xs text-muted-foreground">{t('relic.none.desc')}</p>
              </div>
            </button>
          </div>
          <button className="ws-btn ws-btn-gold w-full py-3.5 mt-4 text-lg font-display" onClick={() => begin(relic)}>
            {t('shop.toBattle')}
          </button>
        </>
      )}
    </div>
  )
}
