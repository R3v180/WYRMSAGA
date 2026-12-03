'use client'
// Liga / clasificación por cohorte (doc 10)
import { useEffect, useState } from 'react'
import { useGame } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { ChevronLeft, Trophy, Wifi, WifiOff } from 'lucide-react'

interface Row {
  nick: string
  trophies: number
  score: number
  wins: number
  hunts: number
}

export default function LadderScreen() {
  const { t } = useT()
  const setScreen = useGame((s) => s.setScreen)
  const [rows, setRows] = useState<Row[] | null>(null)
  const [dbMode, setDbMode] = useState<string>('')
  const [err, setErr] = useState(false)

  useEffect(() => {
    ;(async () => {
      try {
        const r = await fetch('/api/ladder')
        if (!r.ok) throw new Error()
        const data = await r.json()
        setRows(data.rows)
        setDbMode(data.db)
      } catch {
        setErr(true)
      }
    })()
  }, [])

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('liga.ladder')}</h1>
        <span className="ml-auto flex items-center gap-1 text-[10px] text-muted-foreground">
          {dbMode === 'neon' ? <Wifi className="h-3.5 w-3.5 text-[#59c96a]" aria-hidden /> : dbMode === 'local' ? <WifiOff className="h-3.5 w-3.5 text-[#e8b23c]" aria-hidden /> : null}
          {dbMode === 'neon' ? 'Neon' : dbMode === 'local' ? 'Local' : ''}
        </span>
      </header>
      {err && <p className="ws-panel p-4 text-sm text-center">{t('liga.needsOnline')}</p>}
      {!rows && !err && (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-4 border-[var(--gold)] border-t-transparent animate-spin" role="status" />
        </div>
      )}
      {rows && rows.length === 0 && <p className="ws-panel p-4 text-sm text-center">{t('liga.vsArchitect')}</p>}
      {rows && rows.length > 0 && (
        <div className="ws-panel overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] text-muted-foreground border-b border-[var(--border)]">
                <th className="py-2 px-3 text-left">#</th>
                <th className="py-2 text-left">{t('profile.guest')}</th>
                <th className="py-2">🏆</th>
                <th className="py-2">⚔</th>
                <th className="py-2">🐉</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={'border-b border-[var(--border)]/40 ' + (i < 3 ? 'text-[var(--gold)]' : '')}>
                  <td className="py-2.5 px-3 font-bold">{i + 1}</td>
                  <td className="py-2.5">{r.nick}</td>
                  <td className="py-2.5 text-center font-bold">{r.trophies}</td>
                  <td className="py-2.5 text-center">{r.wins}</td>
                  <td className="py-2.5 text-center">{r.hunts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
