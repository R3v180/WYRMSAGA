'use client'
// Directo (doc 08): evento fin de semana por WebSocket (mini-service :3003). Si falla → se oculta con "próximamente".
import { useCallback, useEffect, useRef, useState } from 'react'
import { io, type Socket } from 'socket.io-client'
import { useGame } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { ChevronLeft, Radio } from 'lucide-react'

type Phase = 'menu' | 'hosting' | 'joining' | 'waiting' | 'connected' | 'error' | 'unavailable'

export default function DirectoScreen() {
  const { t } = useT()
  const setScreen = useGame((s) => s.setScreen)
  const [phase, setPhase] = useState<Phase>('menu')
  const [code, setCode] = useState('')
  const [timer, setTimer] = useState(35)
  const [msg, setMsg] = useState('')
  const sockRef = useRef<Socket | null>(null)
  const setPendingMode = useGame((s) => s.setPendingMode)

  useEffect(() => {
    // En el sandbox: gateway '?XTransformPort=3003'. En local: conexión directa al mini-service.
    const urls = ['/?XTransformPort=3003', 'http://localhost:3003', 'http://127.0.0.1:3003']
    let dead = false
    let sock: Socket | null = null

    const attach = (s: Socket) => {
      sockRef.current = s
      s.on('connect', () => setPhase((p) => (p === 'error' || p === 'unavailable' ? p : 'menu')))
      s.on('room-created', (d: { code: string }) => {
        setCode(d.code)
        setPhase('waiting')
      })
      s.on('joined', () => setPhase('connected'))
      s.on('opponent-joined', () => {
        setPhase('connected')
        setTimer(35)
      })
      s.on('opponent-left', () => setMsg('Rival desconectado'))
      s.on('error', (d: { msg: string }) => setMsg(d.msg))
      s.on('shop-timer', (d: { s: number }) => setTimer(d.s))
    }

    const tryUrl = (i: number) => {
      if (dead) return
      sock?.removeAllListeners()
      sock?.disconnect()
      sock = io(urls[i], { transports: ['websocket', 'polling'], timeout: 6000, reconnection: false })
      attach(sock)
      sock.on('connect_error', () => {
        if (i + 1 < urls.length) tryUrl(i + 1)
        else setPhase('unavailable')
      })
    }
    tryUrl(0)

    return () => {
      dead = true
      sock?.removeAllListeners()
      sock?.disconnect()
    }
  }, [])

  const host = useCallback(() => {
    sockRef.current?.emit('host')
    setPhase('hosting')
  }, [])

  const join = useCallback(() => {
    if (code.length < 4) return
    sockRef.current?.emit('join', { code: code.trim().toUpperCase() })
    setPhase('joining')
  }, [code])

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('directo.title')}</h1>
        <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-[var(--crimson)]/25 border border-[var(--crimson)]/50 text-[#ff8d9a]">{t('mode.directo.badge')}</span>
      </header>

      {phase === 'unavailable' && (
        <div className="ws-panel p-6 text-center mt-6">
          <Radio className="h-8 w-8 mx-auto text-muted-foreground mb-2" aria-hidden />
          <p className="font-bold">{t('mode.directo.soon')}</p>
          <p className="text-xs text-muted-foreground mt-1">{t('directo.weekend')}</p>
          <p className="text-xs text-muted-foreground mt-3">{t('mode.liga.desc')}</p>
        </div>
      )}
      {(phase === 'menu' || phase === 'hosting') && (
        <div className="grid gap-3 mt-2">
          <button className="ws-btn ws-btn-primary py-4 text-base font-display" onClick={host}>
            {t('duel.create')}
          </button>
          <div className="ws-panel p-3 flex gap-2">
            <input
              className="flex-1 px-3 py-3 text-center text-xl font-black tracking-[0.3em] uppercase bg-transparent outline-none"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ABC123"
              aria-label={t('duel.code')}
            />
            <button className="ws-btn ws-btn-gold px-5 text-sm" disabled={code.length < 4} onClick={join}>
              {t('duel.join')}
            </button>
          </div>
          {msg && <p className="text-xs text-[var(--crimson)] text-center">{msg}</p>}
        </div>
      )}
      {(phase === 'waiting' || phase === 'joining' || phase === 'connected') && (
        <div className="ws-panel p-6 mt-2 text-center">
          <p className="font-black text-2xl text-[var(--gold)] tracking-[0.3em]">{code}</p>
          {phase === 'waiting' && <p className="text-sm mt-3 animate-pulse">{t('duel.waiting')}</p>}
          {phase === 'joining' && <p className="text-sm mt-3 animate-pulse">{t('liga.searching')}</p>}
          {phase === 'connected' && (
            <>
              <p className="text-sm mt-2 text-[#59c96a] font-bold">{t('duel.ready')}</p>
              <p className="mt-2 font-display text-xl text-[var(--gold)]">
                {t('directo.timer', { s: timer })}
              </p>
              <p className="text-[11px] text-muted-foreground mt-2">{t('directo.waitBoard')}</p>
              <button
                className="ws-btn ws-btn-gold w-full py-3 mt-4 text-sm"
                onClick={() => {
                  setPendingMode('directo')
                  setScreen('heroSelect')
                }}
              >
                {t('shop.toBattle')}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
