'use client'
// Duelo de amigos asíncrono (doc 08): código de sala, fantasma del amigo
import { useState } from 'react'
import { useGame } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { ChevronLeft, Users, Copy, Check } from 'lucide-react'

export default function DuelScreen() {
  const { t } = useT()
  const setScreen = useGame((s) => s.setScreen)
  const setPendingMode = useGame((s) => s.setPendingMode)
  const [code, setCode] = useState('')
  const [created, setCreated] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'checking' | 'ready' | 'error'>('idle')
  const [copied, setCopied] = useState(false)

  const createRoom = async () => {
    setStatus('checking')
    try {
      const r = await fetch('/api/duel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'create' }) })
      const data = await r.json()
      if (data.code) {
        setCreated(data.code)
        setStatus('idle')
      } else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const joinRoom = async () => {
    setStatus('checking')
    try {
      const r = await fetch(`/api/duel?code=${encodeURIComponent(code.trim())}`)
      const data = await r.json()
      if (data.error) {
        setStatus('error')
        return
      }
      if (data.ghost) {
        setStatus('ready')
        setPendingMode('duelo')
        // empezar duelo: el run usa el código para enfrentar al fantasma
        useGame.setState({ run: null })
        setScreen('heroSelect')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('mode.duelo')}</h1>
      </header>
      <div className="grid gap-4 mt-2">
        <section className="ws-panel p-4">
          <h2 className="flex items-center gap-2 font-bold mb-2">
            <Users className="h-4 w-4 text-[var(--gold)]" aria-hidden /> {t('duel.create')}
          </h2>
          <p className="text-xs text-muted-foreground mb-3">{t('mode.duelo.desc')}</p>
          <button className="ws-btn ws-btn-gold w-full py-3 text-sm" onClick={createRoom}>
            {t('duel.create')}
          </button>
          {created && (
            <div className="mt-3">
              <p className="text-[11px] text-muted-foreground">{t('duel.share')}</p>
              <div className="flex items-center gap-2 mt-1">
                <code className="ws-panel flex-1 text-center py-3 text-2xl font-black tracking-[0.3em] text-[var(--gold)]">{created}</code>
                <button
                  className="ws-btn ws-btn-ghost p-3"
                  onClick={() => {
                    navigator.clipboard?.writeText(created)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 1500)
                  }}
                  aria-label={t('common.copy')}
                >
                  {copied ? <Check className="h-5 w-5 text-[#59c96a]" /> : <Copy className="h-5 w-5" />}
                </button>
              </div>
              <p className="text-[11px] text-muted-foreground mt-2">
                Al terminar tu partida, tu compañía se publica como fantasma para tu amigo.
              </p>
            </div>
          )}
        </section>
        <section className="ws-panel p-4">
          <h2 className="font-bold mb-2">{t('duel.join')}</h2>
          <div className="flex gap-2">
            <input
              className="ws-panel flex-1 px-3 py-3 text-center text-xl font-black tracking-[0.3em] uppercase bg-transparent outline-none"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ABC123"
              aria-label={t('duel.code')}
            />
            <button className="ws-btn ws-btn-primary px-5 text-sm" disabled={code.length < 4 || status === 'checking'} onClick={joinRoom}>
              {status === 'checking' ? '…' : t('common.continue')}
            </button>
          </div>
          {status === 'error' && <p className="text-xs text-[var(--crimson)] mt-2">{t('duel.invalidCode')}</p>}
        </section>
      </div>
    </div>
  )
}
