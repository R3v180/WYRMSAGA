'use client'
// Tienda + tablero + banquillo + sigilos + fusión (docs 02, 03, 07)
import { useEffect, useMemo, useRef, useState } from 'react'
import { boardSynergies, useGame } from '@/lib/store'
import { useT, useLang } from '@/hooks/useT'
import { Card2D } from './Card2D'
import { findFusions, interestCap, interestFor, maxPins, rerollCost, sellValue, upgradeAbility, altAbility, makeCard } from '@/lib/game/economy'
import { CARD_BY_ID, HERO_BY_ID, RELIC_BY_ID, SAGAS, SIGIL_BY_ID, artPath } from '@/lib/game/data'
import type { CardInst, ShopItem } from '@/lib/game/types'
import { cn } from '@/lib/utils'
import { Coins, Swords, Sparkles, Flame, Info, X, Pin, PinOff, Dices, ArrowUpDown } from 'lucide-react'
import { TOTAL_ROUNDS, isHuntRound } from '@/lib/game/run'
import { TutorialHint } from './TutorialHint'

const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [0, 4], [1, 5], [2, 6],
]

export default function ShopScreen() {
  const { t } = useT()
  const run = useGame((s) => s.run)
  const st = useGame()
  const [selected, setSelected] = useState<{ bench?: number; slot?: number } | null>(null)
  const [dragging, setDragging] = useState<{ from: { bench?: number; slot?: number }; x: number; y: number; inst: CardInst } | null>(null)
  const [detail, setDetail] = useState<{ bench?: number; slot?: number } | null>(null)
  const [sigilMode, setSigilMode] = useState(false)
  const [fusionIdx, setFusionIdx] = useState<number | null>(null)
  const ghostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!run) st.setScreen('menu')
  }, [run, st])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      setDragging((d) => (d ? { ...d, x: e.clientX, y: e.clientY } : d))
    }
    const up = (e: PointerEvent) => {
      setDragging((d) => {
        if (!d) return null
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null
        const slotEl = el?.closest('[data-slot]') as HTMLElement | null
        const benchEl = el?.closest('[data-bench]') as HTMLElement | null
        if (slotEl) {
          const s = Number(slotEl.dataset.slot)
          st.moveCard(d.from, { slot: s })
        } else if (benchEl) {
          const b = Number(benchEl.dataset.bench)
          st.moveCard(d.from, { bench: b })
        }
        return null
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [st])

  const fusions = useMemo(() => (run ? findFusions(run.bench, run.board) : []), [run])

  if (!run) return null
  const synergies = boardSynergies(run)
  const interest = interestFor(run.gold, interestCap(run))
  const sigOffer = SIGIL_BY_ID[run.shop.sigilOffer]

  const grab = (from: { bench?: number; slot?: number }) => (e: React.PointerEvent<HTMLDivElement>) => {
    const inst = from.bench !== undefined ? run.bench[from.bench] : run.board[from.slot!]
    if (!inst) return
    setDragging({ from, x: e.clientX, y: e.clientY, inst })
  }

  const tapCard = (from: { bench?: number; slot?: number }) => (e: React.MouseEvent) => {
    e.stopPropagation()
    if (selected && from.bench === undefined && selected.bench === undefined && from.slot !== undefined && selected.slot !== undefined) {
      // mover de slot a slot
      st.moveCard({ slot: selected.slot }, { slot: from.slot })
      setSelected(null)
      return
    }
    if (selected && selected.bench !== undefined && from.slot !== undefined) {
      st.moveCard({ bench: selected.bench }, { slot: from.slot })
      setSelected(null)
      return
    }
    if (selected && selected.slot !== undefined && from.bench !== undefined) {
      st.moveCard({ slot: selected.slot }, { bench: from.bench })
      setSelected(null)
      return
    }
    // tap sobre la misma carta → deselecciona
    const sameSel =
      selected &&
      ((selected.bench !== undefined && selected.bench === from.bench) || (selected.slot !== undefined && selected.slot === from.slot))
    if (sameSel) {
      setSelected(null)
      return
    }
    setSelected(from)
  }

  const sigilAt = (a: number, b: number) => run.sigils.find((s) => s.edge[0] === a && s.edge[1] === b)

  const tapEmpty = (to: { bench?: number; slot?: number }) => (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!selected) return
    st.moveCard(selected, to)
    setSelected(null)
  }

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-3 pb-2 select-none">
      {/* HUD */}
      <div className="ws-panel px-3 py-2 flex items-center gap-2 text-sm flex-wrap">
        <span className="font-display font-bold text-[var(--gold)]">
          {t('common.round')} {run.round}/{TOTAL_ROUNDS}
        </span>
        <span className="text-[var(--crimson)] font-bold">♥{run.lives}</span>
        <span className="flex items-center gap-1 font-bold text-[var(--gold)]" title={t('shop.interestTip', { n: interestCap(run) })}>
          <Coins className="h-4 w-4" aria-hidden />
          {run.gold}
          {interest > 0 && <span className="text-[10px] text-muted-foreground">(+{interest})</span>}
        </span>
        <span className="text-xs">🏆{run.trophies}</span>
        <span className="ml-auto flex items-center gap-1.5">
          { }
          <img src={artPath(run.hero)} alt="" className="w-7 h-7 rounded-full object-cover border border-[var(--gold)]/50" />
          {isHuntRound(run) && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--crimson)]/25 text-[#ff8d9a] border border-[var(--crimson)]/50 animate-pulse">¡CACERÍA!</span>}
        </span>
      </div>

      {/* mutadores locura */}
      {run.locuraMutators.length > 0 && (
        <div className="mt-1.5 flex gap-1.5 flex-wrap">
          {run.locuraMutators.map((m) => (
            <span key={m} className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#9a6cf0]/20 border border-[#9a6cf0]/40 text-[#c4a8ff]">
              {m}
            </span>
          ))}
        </div>
      )}

      {/* sinergias */}
      <div className="mt-1.5 flex gap-1.5 flex-wrap min-h-[22px]">
        {Object.entries(synergies).map(([saga, n]) => {
          const lvl = n >= 6 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0
          return (
            <span key={saga} className={cn('text-[10px] px-1.5 py-0.5 rounded-full border', lvl > 0 ? 'font-bold' : 'opacity-50')} style={{ borderColor: SAGAS[saga as keyof typeof SAGAS].hex + '88', background: SAGAS[saga as keyof typeof SAGAS].hex + '22', color: SAGAS[saga as keyof typeof SAGAS].hex }}>
              {SAGAS[saga as keyof typeof SAGAS].nameEs} {n}
              {lvl > 0 && ' ·' + '★'.repeat(lvl)}
            </span>
          )
        })}
      </div>

      {/* tutorial */}
      {run.mode === 'tutorial' && <TutorialHint />}

      {/* altillo + ofertas */}
      <div className="mt-2 grid grid-cols-6 gap-1.5 items-stretch">
        <button className="ws-attic rounded-xl p-1.5 flex flex-col items-center justify-between" onClick={() => st.buyAttic()} aria-label={`${t('shop.attic')}: ${CARD_BY_ID[run.shop.attic.id]?.nameEs}, ${run.shop.attic.price}`}>
          <span className="text-[9px] text-[var(--gold)] font-bold leading-none mb-0.5">{t('shop.attic')}</span>
          <div className="relative w-full" style={{ aspectRatio: '5/7' }}>
            {run.shop.attic.id && (
              <>
                { }
                <img src={artPath(run.shop.attic.id)} alt="" className="absolute inset-0 w-full h-full object-cover rounded-md" />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-black/80 text-[var(--gold)] text-xs font-bold rounded-full px-2 py-0.5 border border-[var(--gold)]/60">
                  {run.shop.attic.price}
                </span>
              </>
            )}
          </div>
        </button>
        <div className="col-span-5 grid grid-cols-5 gap-1.5">
          {run.shop.offers.map((o, i) => (
            <OfferCard key={i} offer={o} onBuy={() => st.buyOffer(i)} onPin={() => st.togglePin(i)} pins={run.shop.offers.filter((x) => x.pinned).length} maxPins={maxPins(run)} gold={run.gold} run={run} />
          ))}
        </div>
      </div>

      {/* reroll + sigilo */}
      <div className="mt-2 flex gap-2 items-stretch">
        <button className="ws-btn ws-btn-ghost flex-1 py-2.5 flex items-center justify-center gap-2 text-sm" disabled={run.gold < rerollCost(run)} onClick={() => st.doReroll()}>
          <Dices className="h-4 w-4" aria-hidden />
          {t('shop.reroll', { n: rerollCost(run) })}
        </button>
        <button
          className={cn('ws-btn py-2.5 px-3 flex items-center gap-1.5 text-sm', sigilMode ? 'ws-btn-gold' : 'ws-btn-ghost')}
          onClick={() => {
            if (run.sigils.length >= 2) {
              st.pushToast(t('shop.sigilsFull'))
              return
            }
            if (run.gold < 2) {
              st.pushToast(t('shop.noGold'))
              return
            }
            setSigilMode(!sigilMode)
          }}
          aria-pressed={sigilMode}
        >
          <SigilGlyph sigil={run.shop.sigilOffer} className="w-5 h-5" />
          <span className="text-xs">{run.gold >= 2 ? 2 : ''}</span>
        </button>
      </div>
      {sigOffer && (
        <p className="mt-1 text-[10px] text-muted-foreground text-center">
          {sigilMode ? t('shop.placeSigil.hint') : `${sigOffer.nameEs} — ${sigOffer.descEs}`}
        </p>
      )}

      {/* TABLERO */}
      <div className="mt-2 ws-panel p-2.5 relative">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] text-muted-foreground flex items-center gap-1">
            {t('shop.board')} · {t('board.front')} 4 / {t('board.back')} 3
          </span>
          <span className="text-[10px] text-muted-foreground">{t('board.drag')}</span>
        </div>
        {/* fila trasera */}
        <div className="flex justify-center gap-1.5 mb-1.5">
          {[4, 5, 6].map((s) => (
            <Slot key={s} slot={s} card={run.board[s]} selected={selected?.slot === s} onGrab={grab({ slot: s })} onTap={tapCard({ slot: s })} sigil={sigilAt(4, 5)} onEmptyTap={tapEmpty({ slot: s })} onInfo={() => setDetail({ slot: s })} />
          ))}
        </div>
        {/* fila delantera */}
        <div className="flex gap-1.5">
          {[0, 1, 2, 3].map((s) => (
            <Slot key={s} slot={s} card={run.board[s]} selected={selected?.slot === s} onGrab={grab({ slot: s })} onTap={tapCard({ slot: s })} sigil={s < 3 ? sigilAt(s, s + 1) : undefined} onEmptyTap={tapEmpty({ slot: s })} onInfo={() => setDetail({ slot: s })} />
          ))}
        </div>
        {/* botones de sigilo (puntos entre casillas) */}
        {sigilMode && (
          <div className="absolute inset-0 z-20" onClick={() => setSigilMode(false)}>
            {EDGES.map(([a, b]) => {
              const existing = run.sigils.find((s) => (s.edge[0] === a && s.edge[1] === b) || (s.edge[0] === b && s.edge[1] === a))
              if (existing) return null
              return (
                <button
                  key={`${a}-${b}`}
                  className="absolute z-30 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[var(--gold)]/15 border-2 border-dashed border-[var(--gold)] flex items-center justify-center"
                  style={edgePos(a, b)}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (st.buySigil([a, b])) setSigilMode(false)
                    else st.pushToast(t('shop.noGold'))
                  }}
                  aria-label={`${t('shop.placeSigil')} ${a}-${b}`}
                >
                  <SigilGlyph sigil={run.shop.sigilOffer} className="w-6 h-6" />
                </button>
              )
            })}
          </div>
        )}
        {/* sigilos colocados */}
        {run.sigils.map((s, i) => (
          <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2 ws-sigil" style={edgePos(s.edge[0], s.edge[1])}>
            <button className="p-1" onClick={() => st.removeSigil(s.edge)} aria-label={t('common.close')}>
              <SigilGlyph sigil={s.sigil} className="w-6 h-6" />
            </button>
          </div>
        ))}
      </div>

      {/* BANQUILLO */}
      <div className="mt-2 ws-panel p-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] text-muted-foreground">
            {t('shop.bench')} {run.bench.filter(Boolean).length}/8
          </span>
          {fusions.length > 0 && (
            <button className="ws-btn ws-btn-gold py-1 px-3 text-xs flex items-center gap-1" onClick={() => setFusionIdx(0)}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {t('shop.fuseBtn')}
            </button>
          )}
        </div>
        <div className="grid grid-cols-8 gap-1">
          {run.bench.map((c, i) => (
            <div key={i} data-bench={i} className={cn('ws-slot flex items-center justify-center', selected?.bench === i && 'ring-2 ring-[var(--accent)]')} onClick={c ? undefined : tapEmpty({ bench: i })}>
              {c ? (
                <div onPointerDown={grab({ bench: i })} onClick={tapCard({ bench: i })} className="w-full relative">
                  <Card2D inst={c} size="xs" selected={selected?.bench === i} className="w-full" />
                  <InfoBtn small onClick={() => setDetail({ bench: i })} />
                </div>
              ) : (
                <span className="text-[9px] text-muted-foreground/40">{i + 1}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* A LA BATALLA */}
      <button
        className="ws-btn ws-btn-primary w-full py-3.5 mt-3 text-lg font-display flex items-center justify-center gap-2"
        onClick={() => {
          if (!run.board.some((c) => c)) {
            st.pushToast(t('toast.needsBoard'))
            return
          }
          void onToBattle()
        }}
      >
        <Swords className="h-5 w-5" aria-hidden />
        {t('shop.toBattle')}
      </button>

      {/* detalle de carta */}
      {detail && <CardDetail detail={detail} onClose={() => setDetail(null)} />}

      {/* molde de fusión */}
      {fusionIdx !== null && fusions[fusionIdx] && <FusionSheet idx={fusionIdx} onDone={() => setFusionIdx(null)} />}

      {/* fantasma de arrastre */}
      {dragging && (
        <div ref={ghostRef} className="fixed z-50 pointer-events-none opacity-90 scale-110" style={{ left: dragging.x - 35, top: dragging.y - 49 }}>
          <Card2D inst={dragging.inst} size="md" />
        </div>
      )}
    </div>
  )

  async function onToBattle() {
    if (!run) return
    // liga/diario/duelo: la pantalla de combate resuelve el matchmaking
    const { startBattle } = st
    if (run.mode === 'liga' || run.mode === 'diario' || run.mode === 'duelo') {
      st.setScreen('combat')
      return
    }
    startBattle(null)
  }
}

function OfferCard({ offer, onBuy, onPin, pins, maxPins, gold, run }: { offer: ShopItem; onBuy: () => void; onPin: () => void; pins: number; maxPins: number; gold: number; run: NonNullable<ReturnType<typeof useGame.getState>['run']> }) {
  const { t } = useT()
  const lang = useLang()
  const def = CARD_BY_ID[offer.id]
  if (!def) return null
  const discount = run.board.some((c) => c?.ability?.shop?.some((e) => e.t === 'shopDiscount')) || run.bench.some((c) => c?.ability?.shop?.some((e) => e.t === 'shopDiscount'))
  const price = discount ? Math.max(1, offer.price - 1) : offer.price
  return (
    <div className="relative flex flex-col items-center">
      <button
        className={cn('relative rounded-xl overflow-hidden border-2 w-full aspect-[5/7] transition-transform active:scale-95', offer.pinned ? 'border-[var(--gold)]' : 'border-transparent')}
        onClick={onBuy}
        disabled={gold < price}
        aria-label={`${t('shop.buy')} ${lang === 'es' ? def.nameEs : def.nameEn}, ${price}`}
        style={{ ['--saga-c' as string]: SAGAS[def.saga].hex }}
      >
        { }
        <img src={artPath(def.id)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[var(--gold)] text-sm font-bold drop-shadow">{price}</span>
        {def.rarity !== 'C' && (
          <span className="absolute top-1 left-1 text-[8px] px-1 rounded bg-black/60 border border-white/20">
            {def.rarity === 'R' ? 'R' : def.rarity === 'E' ? 'E' : '🐉'}
          </span>
        )}
      </button>
      <button className="mt-1 text-muted-foreground disabled:opacity-30" onClick={onPin} disabled={!offer.pinned && pins >= maxPins} aria-label={offer.pinned ? t('shop.unpin') : t('shop.pin')}>
        {offer.pinned ? <PinOff className="h-3.5 w-3.5 text-[var(--gold)]" /> : <Pin className="h-3.5 w-3.5" />}
      </button>
    </div>
  )
}

function Slot({ slot, card, selected, onGrab, onTap, sigil, onEmptyTap, onInfo }: { slot: number; card: CardInst | null; selected: boolean; onGrab: (e: React.PointerEvent<HTMLDivElement>) => void; onTap: (e: React.MouseEvent) => void; sigil?: { sigil: string }; onEmptyTap: (e: React.MouseEvent) => void; onInfo: () => void }) {
  return (
    <div
      data-slot={slot}
      className={cn('ws-slot relative aspect-[5/7] flex items-center justify-center', selected && 'ring-2 ring-[var(--accent)]')}
      onClick={card ? undefined : onEmptyTap}
    >
      {card ? (
        <div className="w-full h-full relative group" onPointerDown={onGrab} onClick={onTap}>
          <Card2D inst={card} size="md" selected={selected} className="w-full h-full" />
          <InfoBtn onClick={onInfo} />
        </div>
      ) : (
        <span className="text-[10px] text-muted-foreground/30">{slot < 4 ? '⚔' : '🛡'}</span>
      )}
      {sigil && <span className="absolute -right-1.5 -top-1.5 ws-sigil"><SigilGlyph sigil={sigil.sigil} className="w-5 h-5" /></span>}
    </div>
  )
}

/** posición de los puntos medios entre casillas (relativo al panel del tablero) */
function edgePos(a: number, b: number): React.CSSProperties {
  // filas: 0-3 delante (4 slots), 4-6 detrás (3 slots centrados)
  const pos = (s: number) => {
    if (s < 4) return { x: `${(s + 0.5) * 25}%`, y: '72%' }
    return { x: `${(s - 4 + 1) * 33.33}%`, y: '28%' }
  }
  const pa = pos(a)
  const pb = pos(b)
  return { left: `calc((${pa.x} + ${pb.x}) / 2 + 0px)`, top: `calc((${pa.y} + ${pb.y}) / 2)` }
}

function CardDetail({ detail, onClose }: { detail: { bench?: number; slot?: number }; onClose: () => void }) {
  const { t } = useT()
  const run = useGame((s) => s.run)!
  const st = useGame()
  const card = detail.bench !== undefined ? run.bench[detail.bench] : run.board[detail.slot!]
  if (!card) return null
  const def = CARD_BY_ID[card.id]
  const from = detail
  return (
    <div className="fixed inset-0 z-40 bg-black/60 flex items-end sm:items-center justify-center" onClick={onClose}>
      <div className="ws-panel p-4 rounded-t-2xl sm:rounded-2xl w-full max-w-md flex gap-4 items-center safe-bottom" onClick={(e) => e.stopPropagation()}>
        <Card2D inst={card} size="lg" />
        <div className="flex-1 min-w-0 text-sm">
          <div className="font-display font-bold text-base">{def.nameEs}</div>
          <p className="text-xs text-muted-foreground leading-snug mt-0.5">{def.loreEs}</p>
          <p className="text-xs mt-2">
            <span className="text-[var(--gold)] font-semibold">{SAGAS[def.saga].nameEs}</span> · {def.role}
          </p>
          <div className="flex gap-2 mt-3">
            <button
              className="ws-btn ws-btn-ghost py-2 px-3 text-sm flex items-center gap-1"
              onClick={() => {
                if (from.bench !== undefined) st.sellBench(from.bench)
                else if (from.slot !== undefined) st.sellBoard(from.slot)
                onClose()
              }}
            >
              <Coins className="h-4 w-4" aria-hidden /> +{sellValue(card)}
            </button>
            <button className="ws-btn ws-btn-ghost py-2 px-3 text-sm" onClick={onClose}>
              {t('common.close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FusionSheet({ idx, onDone }: { idx: number; onDone: () => void }) {
  const { t } = useT()
  const st = useGame()
  const run = useGame((s) => s.run)!
  const candidates = findFusions(run.bench, run.board)
  const f = candidates[idx]
  const [timeoutLeft, setTimeoutLeft] = useState(20)
  const def = f ? CARD_BY_ID[f.id] : null
  useEffect(() => {
    if (!f) return
    if (timeoutLeft <= 0) {
      st.fuseNow(idx, 'upgrade')
      onDone()
      return
    }
    const to = setTimeout(() => setTimeoutLeft((n) => n - 1), 1000)
    return () => clearTimeout(to)
  }, [timeoutLeft, f, idx, st, onDone])

  if (!f || !def) return null
  const preview = makeCard(f.id)
  const up = upgradeAbility(def.ability)
  const alt = altAbility(def.saga)
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="ws-panel p-5 rounded-2xl w-full max-w-md">
        <h2 className="font-display text-lg font-bold text-[var(--gold)] text-center">{t('fusion.title')}</h2>
        <p className="text-xs text-muted-foreground text-center mb-1">{t('fusion.subtitle')}</p>
        <p className="text-[10px] text-muted-foreground text-center mb-3">
          {timeoutLeft}s · {t('fusion.timeout')}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            className="ws-panel p-3 flex flex-col items-center gap-2 border-[var(--gold)]/60"
            onClick={() => {
              st.fuseNow(idx, 'upgrade')
              onDone()
            }}
          >
            <Card2D inst={{ ...preview, stars: (f.stars + 1) as 1 | 2, atq: Math.round(def.atq * 2), hp: Math.round(def.hp * 2) }} size="lg" />
            <span className="text-xs font-bold text-[var(--gold)]">{t('fusion.upgrade')}</span>
          </button>
          <button
            className="ws-panel p-3 flex flex-col items-center gap-2 border-[var(--gold)]/60"
            onClick={() => {
              st.fuseNow(idx, 'alt')
              onDone()
            }}
          >
            <Card2D inst={{ ...preview, stars: (f.stars + 1) as 1 | 2, atq: Math.round(def.atq * 2), hp: Math.round(def.hp * 2), ability: alt }} size="lg" />
            <span className="text-xs font-bold">{t('fusion.alt')}</span>
          </button>
        </div>
        <p className="text-[10px] text-muted-foreground text-center mt-3">{t('fusion.result')}</p>
      </div>
    </div>
  )
}

export function SigilGlyph({ sigil, className }: { sigil: string; className?: string }) {
  const k = SIGIL_BY_ID[sigil]?.k
  const stroke = 'var(--gold)'
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" className={className} aria-hidden>
      {k === 'vinculo' && (
        <>
          <circle cx="7" cy="12" r="2.5" />
          <circle cx="17" cy="12" r="2.5" />
          <path d="M9.5 12h5M12 9.5v5" />
        </>
      )}
      {k === 'bastion' && (
        <>
          <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z" />
          <path d="M12 8v8M8.5 12h7" />
        </>
      )}
      {k === 'chispa' && (
        <>
          <path d="M13 2 5 14h5l-1 8 8-12h-5l1-8Z" />
        </>
      )}
      {k === 'espejo' && (
        <>
          <path d="M9 4v16M15 4v16" />
          <path d="M9 8h6M9 16h6" />
          <path d="M4 12h2M18 12h2" />
        </>
      )}
      {k === 'saqueo' && (
        <>
          <path d="M5 8h14v4a7 7 0 0 1-14 0V8Z" />
          <path d="M5 8c0-3 3-5 7-5s7 2 7 5" />
          <circle cx="12" cy="13" r="2" fill={stroke} stroke="none" />
        </>
      )}
      {k === 'heladaMenor' && (
        <>
          <path d="M12 3v18M4 7l16 10M20 7 4 17" />
          <path d="M9 4.5 12 7l3-2.5" />
        </>
      )}
    </svg>
  )
}

function InfoBtn({ onClick, small }: { onClick: () => void; small?: boolean }) {
  return (
    <button
      className={cn('absolute -top-1 -right-1 z-10 rounded-full bg-black/80 border border-[var(--gold)]/60 text-[var(--gold)] flex items-center justify-center', small ? 'h-4 w-4' : 'h-5 w-5')}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      onPointerDown={(e) => e.stopPropagation()}
      aria-label="detalle"
      type="button"
    >
      <Info className={small ? 'h-2.5 w-2.5' : 'h-3 w-3'} aria-hidden />
    </button>
  )
}
