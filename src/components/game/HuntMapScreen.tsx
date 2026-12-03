'use client'
// Mapa de la Cacería (doc 08): rutas PvE con nodos
import { useGame } from '@/lib/store'
import { useT, useLang } from '@/hooks/useT'
import { huntMap } from '@/lib/game/run'
import { CARD_BY_ID, DRAGON_BY_ID, artPath } from '@/lib/game/data'
import { ChevronLeft, Map, Skull, Swords, Store, TentTree, Gift } from 'lucide-react'
import { cn } from '@/lib/utils'

const NODE_ICON: Record<string, React.ReactNode> = {
  combat: <Swords className="h-5 w-5" aria-hidden />,
  shop: <Store className="h-5 w-5" aria-hidden />,
  event: <Gift className="h-5 w-5" aria-hidden />,
  rest: <TentTree className="h-5 w-5" aria-hidden />,
  boss: <Skull className="h-5 w-5" aria-hidden />,
  final: <Skull className="h-6 w-6" aria-hidden />,
}

export default function HuntMapScreen() {
  const { t } = useT()
  const lang = useLang()
  const setScreen = useGame((s) => s.setScreen)
  const run = useGame((s) => s.run)
  const visitMapNode = useGame((s) => s.visitMapNode)
  if (!run || !run.caceria) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">{t('mode.caceria.desc')}</p>
      </div>
    )
  }
  const map = huntMap()
  const currentNode = map.find((m) => m.id === run.caceria!.node)!
  const options = currentNode.next.map((id) => map.find((m) => m.id === id)!)
  const finished = run.caceria.failures >= run.caceria.maxFailures || (currentNode.type === 'final' && run.dragonsSlain.includes('FIN'))
  const nextBossDefeated = options[0]?.dragon && run.dragonsSlain.includes(options[0].dragon)

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('hunt.mapTitle')}</h1>
        <span className="ml-auto text-[10px] text-muted-foreground">
          {t('hunt.failures', { n: run.caceria.failures, m: run.caceria.maxFailures })}
        </span>
      </header>

      {/* posición actual */}
      <div className="ws-panel p-3 flex items-center gap-3">
        <Map className="h-6 w-6 text-[var(--gold)]" aria-hidden />
        <div>
          <p className="text-[10px] text-muted-foreground">{t('hunt.node.current')}</p>
          <p className="font-display font-bold">{currentNode.label}</p>
        </div>
        <span className="ml-auto text-xs">💰{run.gold} · ♥{run.lives}</span>
      </div>

      {/* opciones siguientes */}
      {finished ? (
        <div className="ws-panel p-6 mt-4 text-center">
          <p className="font-display text-lg font-bold text-[var(--gold)]">{run.dragonsSlain.includes('FIN') ? t('result.titleWin') : t('result.titleLose')}</p>
          <p className="text-xs text-muted-foreground mt-1">{t('result.huntsWon')}: {run.huntsWon}</p>
          <button className="ws-btn ws-btn-primary w-full py-3 mt-4 text-sm" onClick={() => useGame.setState({ run: null, screen: 'menu' })}>
            {t('result.menu')}
          </button>
        </div>
      ) : (
        <div className="grid gap-3 mt-4">
          {options.map((n) => {
            const dragon = n.dragon ? DRAGON_BY_ID[n.dragon] : null
            const isFinal = n.type === 'final'
            return (
              <button
                key={n.id}
                className={cn('ws-panel p-4 flex items-center gap-3 text-left active:scale-[0.99] transition-transform', isFinal && 'border-[var(--crimson)]/70 shadow-[0_0_16px_rgba(194,58,74,0.25)]')}
                onClick={() => visitMapNode(n.id)}
              >
                <span className={cn('w-11 h-11 rounded-xl flex items-center justify-center border', isFinal ? 'border-[var(--crimson)] text-[var(--crimson)] bg-[var(--crimson)]/10' : 'border-[var(--gold)]/50 text-[var(--gold)] bg-black/30')}>
                  {NODE_ICON[n.type]}
                </span>
                <div className="flex-1">
                  <p className="font-bold">{dragon && (n.type === 'boss' || isFinal) ? (lang === 'es' ? dragon.nameEs : dragon.nameEn) : t(`hunt.node.${n.type}`)}</p>
                  <p className="text-[11px] text-muted-foreground">{dragon ? (lang === 'es' ? dragon.loreEs : dragon.loreEn) : t('mode.caceria.desc')}</p>
                </div>
                {dragon && (n.type === 'boss' || isFinal) && (
                   
                  <img src={`/art/bosses/${n.dragon}/${n.dragon}_B1.png`} alt="" className="w-16 rounded-md object-cover border border-[var(--gold)]/30" />
                )}
              </button>
            )
          })}
          {nextBossDefeated && <p className="text-[11px] text-center text-muted-foreground">{t('codex.slain')} ✓</p>}
        </div>
      )}
    </div>
  )
}
