'use client'
// Pantalla de combate (docs 04, 05, 13, 14): HUD + consumidor de eventos + 3 modos
import { useEffect, useRef, useState } from 'react'
import { useGame } from '@/lib/store'
import { useT, useLang } from '@/hooks/useT'
import { Battle, slotX, slotZ, partPos, type BattleHooks, type BattleResult } from '@/lib/game/engine'
import { CARD_BY_ID, DRAGON_BY_ID, HERO_BY_ID, RELIC_BY_ID, SAGAS, SPELL_BY_ID, artPath, fieldPath } from '@/lib/game/data'
import { architectSide, sideFromGhost } from '@/lib/game/ghost'
import type { DragonPart, UnitCombat } from '@/lib/game/types'
import { CombatScene, makeSceneFromBattle, spawnFloat, spawnImpact, addSceneUnit, type CombatSceneState } from './CombatScene'
import { cn } from '@/lib/utils'
import { FastForward, SkipForward, Wand2, Zap, Skull, Swords } from 'lucide-react'

export default function CombatScreen() {
  const { t } = useT()
  const battleCtx = useGame((s) => s.battle)
  const settings = useGame((s) => s.settings)
  const finishBattle = useGame((s) => s.finishBattle)
  const startBattle = useGame((s) => s.startBattle)
  const run = useGame((s) => s.run)
  const [speed, setSpeed] = useState(1)
  const [ended, setEnded] = useState<BattleResult | null>(null)
  const [tactical, setTactical] = useState<null | { unit: UnitCombat; targets: UnitCombat[]; resolve: (v: string | null) => void; parts?: DragonPart[]; resolvePart?: (p: DragonPart | null) => void }>(null)
  const [intervention, setIntervention] = useState<null | { unit: UnitCombat; resolve: (v: { spell?: string; target?: string; hero?: boolean } | null) => void }>(null)
  const [order, setOrder] = useState<{ uid: string; name: string; hex: string; side: string }[]>([])
  const [telegraph, setTelegraph] = useState<string | null>(null)
  const [partBanner, setPartBanner] = useState<string | null>(null)
  const sceneRef = useRef<CombatSceneState | null>(null)
  const battleRef = useRef<Battle | null>(null)
  const speedRef = useRef(1)
  const skipRef = useRef(false)
  const startedRef = useRef(false)
  const lang = useLang()

  // resolver oponente async (liga / diario / duelo) si el ctx aún no existe
  useEffect(() => {
    if (battleCtx || !run || startedRef.current) return
    startedRef.current = true
    ;(async () => {
      let enemy = null as null | ReturnType<typeof sideFromGhost>
      let nick: string | null = null
      if (run.mode === 'liga') {
        try {
          const r = await fetch('/api/ghosts/match', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mmr: 1000 }) })
          if (r.ok) {
            const data = await r.json()
            if (data.ghost) {
              enemy = sideFromGhost(data.ghost.snapshot, data.ghost.targeting, data.ghost.nick)
              nick = data.ghost.nick
            }
          }
        } catch {
          /* offline */
        }
        if (!enemy) nick = 'Arquitecta'
      }
      startBattle(enemy, nick)
    })()
  }, [battleCtx, run, startBattle])

  useEffect(() => {
    if (!battleCtx) return
    const input = battleCtx.input
    const withBoss = !!input.boss
    const dragonId = input.boss?.dragon || battleCtx.dragonId || 'BRA'
    const fieldSaga = withBoss ? dragonId : dominantSaga(input.allyBoard)
    const b = new Battle(input)
    battleRef.current = b
    sceneRef.current = makeSceneFromBattle(b, withBoss, dragonId, fieldSaga)
    setSceneVersion((v) => v + 1)
    void drive(b)
     
  }, [battleCtx])

  const [sceneVersion, setSceneVersion] = useState(0)
  const scene = sceneRef.current
  const b = battleRef.current

  const wait = (ms: number) => new Promise<void>((res) => setTimeout(res, Math.max(0, ms / speedRef.current)))

  const hooks: BattleHooks = {
    chooseAllyTarget: (u, targets) =>
      new Promise((resolve) => {
        if (skipRef.current || speedRef.current >= 100) return resolve(null)
        setTactical({ unit: u, targets, resolve })
        setTimeout(() => resolve(null), 4000)
      }),
    choosePart: (u) =>
      new Promise((resolve) => {
        if (skipRef.current || speedRef.current >= 100) return resolve(null)
        setTactical({ unit: u, targets: [], resolve: () => null, parts: ['head', 'wings', 'heart'], resolvePart: resolve as (p: DragonPart | null) => void })
        setTimeout(() => resolve(null), 4000)
      }),
    offerIntervention: (u) =>
      new Promise((resolve) => {
        if (skipRef.current || speedRef.current >= 100) return resolve(null)
        setIntervention({ unit: u, resolve })
        setTimeout(() => resolve(null), 4000)
      }),
  }

  const drive = async (battle: Battle) => {
    const scene = sceneRef.current!
    let result: BattleResult | null = null
    const runner = battle.run(hooks).then((r) => {
      result = r as BattleResult
      return r
    })
    let i = 0
    const alive = () => {
      // fin cuando el runner acabó y no quedan eventos
      return result !== null && i >= battle.events.length
    }
    let guard = 0
    while (!alive() && guard++ < 6000) {
      if (i >= battle.events.length) {
        await wait(50)
        continue
      }
      const ev = battle.events[i++]
      await playEvent(ev, battle, scene)
      if (ev.t === 'end') break
    }
    await runner
    const res = result || (await battle.run(hooks))
    await wait(900)
    setEnded(res)
    await wait(skipRef.current ? 300 : 1500)
    finishBattle(res)
  }

  const playEvent = async (ev: ReturnType<Battle['snapshotUnits']> extends never ? never : import('@/lib/game/types').BattleEv, battle: Battle, scene: CombatSceneState) => {
    const unit = (uid: string) => scene.units.get(uid)
    const syncUnit = (uid: string) => {
      const su = scene.units.get(uid)
      const bu = (battle.units as Map<string, UnitCombat & { pushImmune?: boolean }>).get(uid)
      if (!su || !bu) return
      su.hp = bu.card.hp
      su.shield = bu.shield
      su.burn = bu.burn
      if (bu.dead && !su.dead) {
        su.dead = true
        su.deadT = 0
      }
      su.tx = slotX(bu.slot)
      su.tz = slotZ(bu.side, bu.slot)
    }
    switch (ev.t) {
      case 'jump': {
        const u = unit(ev.u)
        if (u) {
          u.jumpFrom = { x: ev.hx, z: ev.hz }
          u.jumpTo = { x: ev.tx, z: ev.tz }
          u.jumpT = 1
          u.x = ev.hx
          u.z = ev.hz
        }
        setOrderFromBattle(battle)
        await wait(560)
        break
      }
      case 'hit': {
        const su = typeof ev.tgt === 'string' ? unit(ev.tgt) : undefined
        const bossPart = typeof ev.tgt !== 'string' ? (ev.tgt as DragonPart) : null
        if (su) {
          su.flash = 1
          spawnFloat(scene, su.x, 1.05, su.z, `-${ev.n}`, ev.killed ? '#ffd76a' : '#ff6a5e')
          spawnImpact(scene, su.x, su.z, uhex(unit(ev.u)))
          scene.shake = ev.killed ? 1.0 : 0.45
          syncUnit(ev.tgt)
        } else if (bossPart) {
          scene.boss.flash = 1
          updateBoss(scene, battle)
          const p = partPos(bossPart)
          spawnFloat(scene, p.x, 2.4, p.z, `-${ev.n}`, '#ffd76a')
          spawnImpact(scene, p.x, p.z, '#e8b23c', true)
          scene.shake = ev.killed ? 1.1 : 0.55
        }
        await wait(420)
        break
      }
      case 'dmg': {
        if (typeof ev.tgt === 'string') {
          const su = unit(ev.tgt)
          if (su) {
            const colors: Record<string, string> = { burn: '#ff9a4a', wave: '#c4a8ff', chain: '#8fd8ff', poison: '#8be26f' }
            spawnFloat(scene, su.x, 1.0, su.z, `-${ev.n}`, colors[ev.kind || ''] || '#ff6a5e')
            syncUnit(ev.tgt)
          }
        } else {
          updateBoss(scene, battle)
          scene.boss.flash = 0.7
          const p = partPos(ev.tgt as DragonPart)
          spawnFloat(scene, p.x, 2.4, p.z, `-${ev.n}`, '#ffd76a')
        }
        await wait(300)
        break
      }
      case 'heal': {
        const su = unit(ev.tgt)
        if (su) spawnFloat(scene, su.x, 1.0, su.z, `+${ev.n}`, '#8be26f')
        syncUnit(ev.tgt)
        await wait(280)
        break
      }
      case 'shield': {
        const su = unit(ev.tgt)
        if (su) spawnFloat(scene, su.x, 1.05, su.z, `+${ev.n}`, '#5fb7e8')
        syncUnit(ev.tgt)
        await wait(280)
        break
      }
      case 'buffAtq': {
        const su = unit(ev.tgt)
        if (su) spawnFloat(scene, su.x, 1.05, su.z, `ATQ+${ev.n}`, '#ffd76a')
        syncUnit(ev.tgt)
        await wait(240)
        break
      }
      case 'burn': {
        const su = unit(ev.tgt)
        if (su) spawnFloat(scene, su.x, 0.95, su.z, `🔥${ev.n}`, '#ff9a4a')
        syncUnit(ev.tgt)
        await wait(220)
        break
      }
      case 'push': {
        syncUnit(ev.tgt)
        await wait(260)
        break
      }
      case 'delay':
      case 'freeze': {
        const su = unit(ev.tgt)
        if (su) spawnFloat(scene, su.x, 1.1, su.z, '❄', '#5fb7e8')
        await wait(200)
        break
      }
      case 'skip': {
        const su = unit(ev.tgt)
        if (su) spawnFloat(scene, su.x, 1.1, su.z, 'zZ', '#9aa0c8')
        await wait(180)
        break
      }
      case 'death': {
        syncUnit(ev.tgt)
        await wait(300)
        break
      }
      case 'echo': {
        const su = unit(ev.tgt)
        if (su) {
          spawnFloat(scene, su.x, 1.15, su.z, `Eco -${ev.n}`, '#7fd8c2')
          syncUnit(ev.tgt)
        }
        await wait(320)
        break
      }
      case 'summon': {
        addSceneUnit(scene, `${ev.side}${ev.slot}.${ev.id}.s`, ev.id, ev.side, ev.slot)
        spawnImpact(scene, slotX(ev.slot), slotZ(ev.side, ev.slot), '#4fae62')
        await wait(300)
        break
      }
      case 'silence': {
        const su = unit(ev.tgt)
        if (su) spawnFloat(scene, su.x, 1.15, su.z, '✖', '#c4a8ff')
        await wait(200)
        break
      }
      case 'stealGold': {
        spawnFloat(scene, 0, 1.6, -1.6, `-${ev.n} 💰`, '#e8b23c')
        await wait(260)
        break
      }
      case 'gold': {
        spawnFloat(scene, 0, 1.6, -0.4, `+${ev.n} 💰`, '#ffd76a')
        await wait(240)
        break
      }
      case 'bossAtk': {
        const label = ev.kind === 'breath' ? t('combat.bossBreath') : ev.kind === 'sweep' ? t('combat.bossSweep') : t('combat.bossSig')
        setTelegraph(label)
        scene.boss.flash = 0.8
        await wait(520)
        scene.shake = 0.9
        for (const uid of ev.tgts) syncUnit(uid)
        await wait(420)
        setTelegraph(null)
        break
      }
      case 'bossState': {
        scene.boss.st = ev.st
        scene.boss.flash = 1.2
        await wait(300)
        break
      }
      case 'partBreak': {
        scene.boss.flash = 1.5
        scene.shake = 1.4
        updateBoss(scene, battle)
        setPartBanner(ev.part)
        await wait(700)
        setPartBanner(null)
        break
      }
      case 'taunt': {
        await wait(150)
        break
      }
      case 'revive': {
        syncUnit(ev.tgt)
        const su = unit(ev.tgt)
        if (su) {
          su.dead = false
          su.deadT = 0
          spawnFloat(scene, su.x, 1.1, su.z, '✦', '#7fd8c2')
        }
        await wait(300)
        break
      }
      case 'spellCast': {
        const sp = SPELL_BY_ID[ev.id]
        spawnFloat(scene, 0, 1.8, 0.6, lang === 'es' ? sp?.nameEs || '' : sp?.nameEn || '', '#c4a8ff')
        await wait(320)
        break
      }
      case 'heroActive': {
        const h = HERO_BY_ID[ev.id]
        spawnFloat(scene, 0, 1.9, 0.9, lang === 'es' ? h?.nameEs || '' : h?.nameEn || '', '#ffd76a')
        await wait(340)
        break
      }
      case 'end': {
        setOrderFromBattle(battle)
        await wait(400)
        break
      }
    }
  }

  const uhex = (u?: { hex: string }) => u?.hex || '#e8b23c'

  const updateBoss = (scene: CombatSceneState, battle: Battle) => {
    if (!battle.boss) return
    scene.boss.headHp = battle.boss.parts.head
    scene.boss.wingsHp = battle.boss.parts.wings
    scene.boss.heartHp = battle.boss.parts.heart
  }

  const setOrderFromBattle = (battle: Battle) => {
    const arr: { uid: string; name: string; hex: string; side: string }[] = []
    for (const uid of battle.order) {
      const u = (battle.units as Map<string, UnitCombat>).get(uid)
      if (!u || u.dead) continue
      const d = CARD_BY_ID[u.card.id]
      arr.push({ uid, name: lang === 'es' ? d?.nameEs || u.card.id : d?.nameEn || u.card.id, hex: SAGAS[d?.saga || 'NEU']?.hex || '#a89a86', side: u.side })
    }
    setOrder(arr.slice(0, 10))
  }

  if (!battleCtx || !scene || !b) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 rounded-full border-4 border-[var(--gold)] border-t-transparent animate-spin" role="status" aria-label={t('liga.searching')} />
        <p className="text-sm text-muted-foreground">{t('liga.searching')}</p>
      </div>
    )
  }

  const bossActive = !!battleCtx.input.boss
  const dragon = bossActive ? DRAGON_BY_ID[battleCtx.input.boss!.dragon] : null
  const relic = run?.relic ? RELIC_BY_ID[run.relic] : null
  const canMark = relic?.k === 'huntMark'

  return (
    <div className="flex-1 flex flex-col relative max-w-lg w-full mx-auto" style={{ minHeight: 'calc(100dvh - 90px)' }}>
      {/* escena 3D */}
      <div className="relative flex-1 min-h-[380px]">
        {scene && <CombatScene key={sceneVersion} sceneState={scene} quality={settings.quality} reduceMotion={settings.reduceMotion} />}
        {/* HUD superior */}
        <div className="absolute top-1 left-2 right-2 flex items-start gap-2 pointer-events-none">
          <div className="ws-panel px-2 py-1 flex gap-1.5 items-center overflow-hidden max-w-[70%]">
            {order.slice(0, 6).map((o) => (
              <span key={o.uid} className="text-[10px] px-1.5 py-0.5 rounded-full whitespace-nowrap border" style={{ borderColor: o.hex + '99', background: o.hex + '26', color: o.hex, opacity: o.side === 'ally' ? 1 : 0.55 }}>
                {o.name}
              </span>
            ))}
          </div>
          <div className="ml-auto text-right">
            <span className="text-[11px] font-bold text-[var(--gold)] block">
              {battleCtx.enemyNick ? `${t('common.vs')} ${battleCtx.enemyNick}` : dragon ? (lang === 'es' ? dragon.nameEs : dragon.nameEn) : ''}
            </span>
            <span className="text-[9px] text-muted-foreground">{battleCtx.hunt ? t('hunt.title') : t('combat.order')}</span>
          </div>
        </div>
        {/* telegraph */}
        {telegraph && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 ws-panel px-4 py-1.5 text-[var(--crimson)] font-bold text-sm animate-pulse z-10 pointer-events-none" role="alert">
            {t('combat.bossTelegraph', { atk: telegraph })}
          </div>
        )}
        {/* parte rota */}
        {partBanner && (
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-2xl font-black text-[var(--gold)] drop-shadow-[0_0_12px_rgba(232,178,60,0.6)] z-10 pointer-events-none" role="alert">
            {t(`combat.part.${partBanner}`)} ✕
          </div>
        )}
        {/* fin */}
        {ended && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45 z-20 pointer-events-none">
            <div className={cn('font-display text-4xl font-black drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]', ended.winner === 'ally' ? 'text-[var(--gold)]' : 'text-[var(--crimson)]')}>
              {ended.winner === 'ally' ? t('combat.victory') : ended.winner === 'draw' ? t('combat.draw') : t('combat.defeat')}
              {ended.capped && <div className="text-xs text-center mt-1 font-sans">{t('combat.capped.lose')}</div>}
            </div>
          </div>
        )}
        {/* elegir objetivo (táctico) */}
        {tactical && (
          <div className="absolute bottom-2 left-2 right-2 z-30">
            <div className="ws-panel p-3">
              <p className="text-xs font-bold text-[var(--gold)] mb-2">
                {t('combat.chooseTarget', { u: CARD_BY_ID[tactical.unit.card.id]?.nameEs || '' })} · {t('combat.timeout')}
              </p>
              {tactical.parts ? (
                <div className="grid grid-cols-3 gap-2">
                  {(['head', 'wings', 'heart'] as DragonPart[]).map((p) => (
                    <button key={p} className="ws-btn ws-btn-ghost py-3 flex flex-col items-center text-sm" onClick={() => tactical.resolvePart?.(p)}>
                      <span className="font-bold">{t(`combat.part.${p}`)}</span>
                      <BossPartBar scene={scene} part={p} />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex gap-2 overflow-x-auto ws-scroll pb-1 max-h-32 flex-wrap">
                  {tactical.targets.map((tg) => (
                    <button key={tg.uid} className="ws-btn ws-btn-ghost px-3 py-2 text-sm flex items-center gap-1.5" onClick={() => tactical.resolve(tg.uid)}>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: SAGAS[CARD_BY_ID[tg.card.id]?.saga || 'NEU']?.hex }} aria-hidden />
                      {lang === 'es' ? CARD_BY_ID[tg.card.id]?.nameEs : CARD_BY_ID[tg.card.id]?.nameEn} <span className="text-[10px] text-muted-foreground">{tg.card.hp}pv</span>
                    </button>
                  ))}
                </div>
              )}
              <button className="ws-btn ws-btn-ghost w-full mt-2 py-2 text-xs" onClick={() => tactical.resolve(null)}>
                AUTO
              </button>
            </div>
          </div>
        )}
        {/* intervención */}
        {intervention && (
          <div className="absolute bottom-2 left-2 right-2 z-30">
            <div className="ws-panel p-3">
              <p className="text-xs font-bold text-[var(--gold)] mb-2">
                {t('combat.spells', { m: b.mana, max: 4 })} · {t('combat.timeout')}
              </p>
              <div className="flex gap-2 flex-wrap">
                {b.spellsLeft.length > 0 &&
                  b.spellsLeft.map((sid) => {
                    const sp = SPELL_BY_ID[sid]
                    const cost = b.spellCost(sid)
                    return (
                      <button key={sid} className="ws-btn ws-btn-ghost px-2 py-1.5 flex items-center gap-1.5 text-xs" disabled={b.mana < cost} onClick={() => intervention.resolve({ spell: sid })}>
                        { }
                        <img src={artPath(sid)} alt="" className="w-8 h-8 rounded object-cover" />
                        <span className="font-bold">{cost}</span>
                        <span className="hidden sm:inline">{lang === 'es' ? sp?.nameEs : sp?.nameEn}</span>
                      </button>
                    )
                  })}
                {!b.heroUsed && (
                  <button className="ws-btn ws-btn-gold px-3 py-1.5 flex items-center gap-1.5 text-xs" onClick={() => intervention.resolve({ hero: true })}>
                    <Zap className="h-4 w-4" aria-hidden />
                    {t('combat.heroActive')}
                  </button>
                )}
                <button className="ws-btn ws-btn-ghost px-3 py-1.5 text-xs" onClick={() => intervention.resolve(null)}>
                  {t('common.skip')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* HUD inferior: partes del dragón + velocidad/skip */}
      <div className="p-2 flex items-end gap-2 safe-bottom">
        {bossActive && (
          <div className="grid grid-cols-3 gap-1.5 flex-1">
            {(['head', 'wings', 'heart'] as DragonPart[]).map((p) => (
              <button
                key={p}
                className="ws-panel py-1.5 px-1 flex flex-col items-center active:scale-95 transition-transform"
                onClick={() => {
                  if (canMark && b.boss) {
                    b.boss.marked = p
                    scene.boss.flash = 0.5
                  }
                }}
                aria-label={t(`combat.part.${p}`)}
              >
                <span className="text-[10px] font-bold">{t(`combat.part.${p}`)}</span>
                <BossPartBar scene={scene} part={p} />
                {canMark && b.boss?.marked === p && <span className="text-[8px] text-[var(--gold)]">{t('combat.markPart')}</span>}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-col gap-1 items-end">
          <div className="flex gap-1">
            {[1, 2, 3].map((s) => (
              <button key={s} className={cn('ws-speed ws-btn px-3 py-2 text-sm', speed === s ? 'active ws-btn-gold' : 'ws-btn-ghost')} onClick={() => { setSpeed(s); speedRef.current = s }} aria-pressed={speed === s}>
                ×{s}
              </button>
            ))}
          </div>
          <button
            className="ws-btn ws-btn-primary px-4 py-2 text-xs flex items-center gap-1"
            onClick={() => {
              skipRef.current = true
              speedRef.current = 1000
              setSpeed(3)
              tactical?.resolve(null)
              intervention?.resolve(null)
            }}
            aria-label={t('combat.skipBtn')}
          >
            <SkipForward className="h-4 w-4" aria-hidden />
            {t('common.skip')}
          </button>
        </div>
      </div>
      {/* indicador de modo */}
      <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] text-muted-foreground">
        {battleCtx.input.mode === 'tactico' ? t('combat.tactico') : battleCtx.input.mode === 'intervencion' ? t('combat.intervencion') : t('combat.auto')}
      </div>
    </div>
  )
}

function BossPartBar({ scene, part }: { scene: CombatSceneState; part: DragonPart }) {
  const hp = part === 'head' ? scene.boss.headHp : part === 'wings' ? scene.boss.wingsHp : scene.boss.heartHp
  const max = part === 'head' ? scene.boss.headMax : part === 'wings' ? scene.boss.wingsMax : scene.boss.heartMax
  const pct = Math.max(0, Math.round((hp / Math.max(1, max)) * 100))
  return (
    <span className="ws-hpbar w-full h-1.5 mt-1 block">
      <i style={{ width: `${pct}%` }} />
    </span>
  )
}

function dominantSaga(board: (import('@/lib/game/types').CardInst | null)[]): string {
  const counts: Record<string, number> = {}
  for (const c of board) {
    if (!c) continue
    const d = CARD_BY_ID[c.id]
    if (d && d.saga !== 'NEU' && d.saga !== 'FIN') counts[d.saga] = (counts[d.saga] || 0) + 1
  }
  const e = Object.entries(counts).sort((a, b) => b[1] - a[1])
  return e.length && e[0][1] >= 2 ? e[0][0] : 'ORO'
}
