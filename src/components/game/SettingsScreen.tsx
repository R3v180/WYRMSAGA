'use client'
// Ajustes (doc 16): idioma, combate, accesibilidad, audio, cuenta, PWA
import { useState } from 'react'
import { useGame } from '@/lib/store'
import { useT, useLang } from '@/hooks/useT'
import { ChevronLeft, Globe, Swords, Accessibility, Volume2, User, Download, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function SettingsScreen() {
  const { t } = useT()
  const lang = useLang()
  const setScreen = useGame((s) => s.setScreen)
  const settings = useGame((s) => s.settings)
  const setSettings = useGame((s) => s.setSettings)
  const profile = useGame((s) => s.profile)
  const setProfile = useGame((s) => s.setProfile)
  const resetAll = useGame((s) => s.resetAll)
  const [confirmReset, setConfirmReset] = useState(false)
  const [copied, setCopied] = useState(false)

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('settings.title')}</h1>
      </header>
      <div className="flex-1 overflow-y-auto ws-scroll grid gap-3 content-start">
        {/* idioma */}
        <section className="ws-panel p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold mb-2">
            <Globe className="h-4 w-4 text-[var(--gold)]" aria-hidden /> {t('settings.lang')}
          </h2>
          <div className="flex gap-2">
            <button className={cn('ws-btn py-2 px-4 text-sm', lang === 'es' ? 'ws-btn-gold' : 'ws-btn-ghost')} onClick={() => setProfile({ lang: 'es' })}>
              Español
            </button>
            <button className={cn('ws-btn py-2 px-4 text-sm', lang === 'en' ? 'ws-btn-gold' : 'ws-btn-ghost')} onClick={() => setProfile({ lang: 'en' })}>
              English
            </button>
          </div>
        </section>
        {/* modo de combate */}
        <section className="ws-panel p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold mb-2">
            <Swords className="h-4 w-4 text-[var(--gold)]" aria-hidden /> {t('settings.combatMode')}
          </h2>
          <div className="grid gap-2">
            {(['auto', 'tactico', 'intervencion'] as const).map((m) => (
              <button
                key={m}
                className={cn('ws-btn py-2.5 text-sm text-left px-3', settings.combatMode === m ? 'ws-btn-gold' : 'ws-btn-ghost')}
                onClick={() => setSettings({ combatMode: m })}
              >
                {t(`settings.combatMode.${m}`)}
              </button>
            ))}
          </div>
        </section>
        {/* accesibilidad */}
        <section className="ws-panel p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold mb-2">
            <Accessibility className="h-4 w-4 text-[var(--gold)]" aria-hidden /> {t('settings.combatMode.auto')}
            <span className="sr-only">accesibilidad</span>
          </h2>
          <div className="grid gap-2.5">
            <Toggle label={t('settings.reduceMotion')} on={settings.reduceMotion} onChange={(v) => setSettings({ reduceMotion: v, slowmo: v ? false : settings.slowmo })} />
            <Toggle label={t('settings.slowmo')} on={settings.slowmo} onChange={(v) => setSettings({ slowmo: v })} />
            <Toggle label={t('settings.highContrast')} on={settings.highContrast} onChange={(v) => setSettings({ highContrast: v })} />
            <Toggle label={t('settings.daltonic')} on={settings.daltonic} onChange={(v) => setSettings({ daltonic: v })} />
            <div>
              <p className="text-xs mb-1.5">{t('settings.textSize')}</p>
              <div className="flex gap-2">
                {(['s', 'm', 'l'] as const).map((s) => (
                  <button key={s} className={cn('ws-btn py-1.5 px-4 text-sm', settings.textSize === s ? 'ws-btn-gold' : 'ws-btn-ghost')} onClick={() => setSettings({ textSize: s })}>
                    {t(`settings.textSize.${s}`)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs mb-1.5">{t('settings.quality')}</p>
              <div className="flex gap-2 flex-wrap">
                {(['auto', 'low', 'med', 'high'] as const).map((s) => (
                  <button key={s} className={cn('ws-btn py-1.5 px-3 text-sm', settings.quality === s ? 'ws-btn-gold' : 'ws-btn-ghost')} onClick={() => setSettings({ quality: s })}>
                    {t(`settings.quality.${s}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* audio */}
        <section className="ws-panel p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold mb-2">
            <Volume2 className="h-4 w-4 text-[var(--gold)]" aria-hidden /> {t('settings.sfx')}
          </h2>
          <div className="grid gap-2.5">
            <Toggle label={t('settings.music')} on={settings.music} onChange={(v) => setSettings({ music: v })} />
            <Toggle label={t('settings.sfx')} on={settings.sfx} onChange={(v) => setSettings({ sfx: v })} />
          </div>
        </section>
        {/* online */}
        <section className="ws-panel p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold mb-2">
            <User className="h-4 w-4 text-[var(--gold)]" aria-hidden /> {t('settings.account')}
          </h2>
          <Toggle label={t('settings.ghostOptOut')} on={settings.ghostOptOut} onChange={(v) => setSettings({ ghostOptOut: v })} />
          {profile.accountCode && (
            <div className="mt-3">
              <p className="text-[11px] text-muted-foreground">{t('settings.account.recoveryTip')}</p>
              <div className="flex items-center gap-2 mt-1">
                <code className="ws-panel px-3 py-2 text-sm font-bold tracking-wider flex-1">{profile.accountCode}</code>
                <button
                  className="ws-btn ws-btn-ghost px-3 py-2 text-xs"
                  onClick={() => {
                    navigator.clipboard?.writeText(profile.accountCode!)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 1500)
                  }}
                >
                  {copied ? t('common.copied') : t('common.copy')}
                </button>
              </div>
            </div>
          )}
        </section>
        {/* PWA */}
        <section className="ws-panel p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold mb-2">
            <Download className="h-4 w-4 text-[var(--gold)]" aria-hidden /> {t('settings.install')}
          </h2>
          <p className="text-xs text-muted-foreground">{t('settings.installTip')}</p>
        </section>
        {/* reset */}
        <section className="ws-panel p-4">
          <button className="ws-btn ws-btn-ghost w-full py-2.5 text-sm flex items-center justify-center gap-2 text-[var(--crimson)]" onClick={() => (confirmReset ? resetAll() : setConfirmReset(true))}>
            <Trash2 className="h-4 w-4" aria-hidden />
            {confirmReset ? t('common.yes') + ' — ' + t('settings.reset') : t('settings.reset')}
          </button>
          {confirmReset && <p className="text-[11px] text-muted-foreground mt-2">{t('settings.resetTip')}</p>}
        </section>
      </div>
    </div>
  )
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  const { t } = useT()
  return (
    <div className="flex items-center justify-between min-h-[44px]">
      <span className="text-sm pr-3">{label}</span>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        className={cn('w-14 h-8 rounded-full border transition-colors relative shrink-0', on ? 'bg-[var(--gold)]/80 border-[var(--gold)]' : 'bg-black/40 border-[var(--border)]')}
        onClick={() => onChange(!on)}
      >
        <span className={cn('absolute top-1 h-6 w-6 rounded-full bg-white transition-all', on ? 'left-7' : 'left-1')} />
      </button>
    </div>
  )
}
