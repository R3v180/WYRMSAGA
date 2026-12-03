'use client'
// WYRMSAGA — store global (zustand + persist). Offline-first (doc 15 §5)
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { BattleEv, BattleResult, CardInst, CombatMode, GameMode, RunState, SigilPlaced } from './game/types'
import { CARD_BY_ID, HERO_BY_ID, RELICS, SIGIL_BY_ID, DRAGON_BY_ID } from './game/data'
import { fusedCard, findFusions, interestCap, maxPins, makeCard, rerollCost, rollOffers, sellValue, RARITY_COST, rollSigilOffer } from './game/economy'
import { applyResult, bossForRound, buildBattleInput, isHuntRound, newRun, nextRound, rankForXp, rerollShop, startRound, xpForRun, TOTAL_ROUNDS, caceriaReward, huntMap, type MapNode } from './game/run'
import { architectSide, ghostFromRun } from './game/ghost'
import type { BattleInput, EnemySide } from './game/engine'
import { Rng } from './game/rng'

export type Screen =
  | 'splash'
  | 'menu'
  | 'modes'
  | 'heroSelect'
  | 'relicSelect'
  | 'shop'
  | 'combat'
  | 'results'
  | 'codex'
  | 'settings'
  | 'ladder'
  | 'duel'
  | 'directo'
  | 'huntMap'
  | 'credits'

export interface Settings {
  combatMode: CombatMode
  reduceMotion: boolean
  slowmo: boolean
  textSize: 's' | 'm' | 'l'
  highContrast: boolean
  daltonic: boolean
  quality: 'auto' | 'low' | 'med' | 'high'
  music: boolean
  sfx: boolean
  ghostOptOut: boolean
}

export interface Profile {
  nick: string
  lang: 'es' | 'en'
  rank: number
  xp: number
  seenCards: string[]
  slainDragons: string[]
  achievements: string[]
  tutorialDone: boolean
  token: string | null
  accountCode: string | null
  mmr: number
  wins: number
  runs: number
}

export interface BattleCtx {
  input: BattleInput
  enemyNick: string | null
  dragonId: string | null
  hunt: boolean
  weakened: boolean
  tutorial: boolean
  caceriaNode: number | null
}

interface Toast {
  id: number
  msg: string
}

interface GameState {
  screen: Screen
  prevScreen: Screen
  profile: Profile
  settings: Settings
  run: RunState | null
  battle: BattleCtx | null
  lastResultInfo: null | {
    won: boolean
    trophies: number
    livesDelta: number
    stomped: boolean
    huntWon: boolean
    goldDelta: number
    reward?: { kind: 'card' | 'relic' | 'gold'; id?: string; n?: number }
    seed: string
    capped: boolean
    enemyNick: string | null
    dragonId: string | null
    hunt: boolean
    tutorial: boolean
  }
  toasts: Toast[]
  marketWeights: Record<string, number>
  online: boolean
  pendingMode: GameMode | null
  pendingCaceria: { failures: number } | null
  tutorialStep: number
  setScreen: (s: Screen) => void
  setSettings: (s: Partial<Settings>) => void
  setLang: (l: 'es' | 'en') => void
  pushToast: (msg: string) => void
  clearToast: (id: number) => void
  startRun: (mode: GameMode, hero: string, relic: string | null, opts?: { seed?: string; caceriaFailures?: number }) => void
  setPendingMode: (m: GameMode | null) => void
  buyOffer: (idx: number) => boolean
  buyAttic: () => boolean
  sellBench: (idx: number) => boolean
  sellBoard: (slot: number) => boolean
  togglePin: (idx: number) => boolean
  doReroll: () => boolean
  buySigil: (edge: [number, number]) => boolean
  removeSigil: (edge: [number, number]) => void
  moveCard: (from: { bench?: number; slot?: number }, to: { bench?: number; slot?: number }) => boolean
  fuseNow: (idx: number, choice: 'upgrade' | 'alt') => void
  readyForBattle: () => boolean
  startBattle: (enemy?: EnemySide | null, enemyNick?: string | null) => void
  finishBattle: (res: BattleResult) => void
  continueAfterResults: () => void
  claimCaceriaReward: (nodeType: string) => void
  visitMapNode: (node: number) => void
  markSeen: (ids: string[]) => void
  addXp: (n: number) => void
  setMarketWeights: (w: Record<string, number>) => void
  setOnline: (v: boolean) => void
  setProfile: (p: Partial<Profile>) => void
  resetAll: () => void
  abandonRun: () => void
}

let toastId = 1

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      screen: 'splash',
      prevScreen: 'splash',
      profile: {
        nick: '',
        lang: 'es',
        rank: 1,
        xp: 0,
        seenCards: [],
        slainDragons: [],
        achievements: [],
        tutorialDone: false,
        token: null,
        accountCode: null,
        mmr: 1000,
        wins: 0,
        runs: 0,
      },
      settings: {
        combatMode: 'auto',
        reduceMotion: false,
        slowmo: true,
        textSize: 'm',
        highContrast: false,
        daltonic: false,
        quality: 'auto',
        music: true,
        sfx: true,
        ghostOptOut: false,
      },
      run: null,
      battle: null,
      lastResultInfo: null,
      toasts: [],
      marketWeights: {},
      online: false,
      pendingMode: null,
      pendingCaceria: null,
      tutorialStep: 0,

      setScreen: (s) => set((st) => ({ screen: s, prevScreen: st.screen })),
      setSettings: (s) => set((st) => ({ settings: { ...st.settings, ...s } })),
      setLang: (l) => set((st) => ({ profile: { ...st.profile, lang: l } })),
      pushToast: (msg) => set((st) => ({ toasts: [...st.toasts.slice(-2), { id: toastId++, msg }] })),
      clearToast: (id) => set((st) => ({ toasts: st.toasts.filter((t) => t.id !== id) })),
      setMarketWeights: (w) => set({ marketWeights: w }),
      setOnline: (v) => set({ online: v }),
      setProfile: (p) => set((st) => ({ profile: { ...st.profile, ...p } })),
      resetAll: () =>
        set({
          profile: { nick: '', lang: get().profile.lang, rank: 1, xp: 0, seenCards: [], slainDragons: [], achievements: [], tutorialDone: get().profile.tutorialDone, token: null, accountCode: null, mmr: 1000, wins: 0, runs: 0 },
          run: null,
          battle: null,
          lastResultInfo: null,
        }),

      startRun: (mode, hero, relic, opts) => {
        const { marketWeights, settings } = get()
        const run = newRun(mode, hero, relic, opts?.seed || (mode === 'diario' ? 'daily-' + new Date().toISOString().slice(0, 10) : undefined), { caceriaFailures: opts?.caceriaFailures })
        run.combatModePref = settings.combatMode
        // pesos de mercado en la primera tienda
        if (Object.keys(marketWeights).length) {
          const rng = new Rng(run.seed + '|r1|0')
          run.shop.offers = rollOffers(rng, 1, marketWeights)
        }
        set({ run, screen: mode === 'caceria' ? 'huntMap' : 'shop', lastResultInfo: null })
        get().markSeen(run.shop.offers.map((o) => o.id))
      },

      setPendingMode: (m) => set({ pendingMode: m }),

      markSeen: (ids) => {
        const { profile } = get()
        const news = ids.filter((i) => CARD_BY_ID[i] && !profile.seenCards.includes(i))
        if (news.length) set({ profile: { ...profile, seenCards: [...profile.seenCards, ...news] } })
      },

      buyOffer: (idx) => {
        const { run } = get()
        if (!run) return false
        const offer = run.shop.offers[idx]
        if (!offer) return false
        let price = offer.price
        // descuento zorro mercader: próxima compra −1
        if (run.board.some((c) => c?.ability?.shop?.some((e) => e.t === 'shopDiscount')) || run.bench.some((c) => c?.ability?.shop?.some((e) => e.t === 'shopDiscount'))) {
          price = Math.max(1, price - 1)
        }
        const freeBench = run.bench.some((b) => b === null)
        const freeBoard = run.board.some((b) => b === null)
        if (run.gold < price || (!freeBench && !freeBoard)) return false
        run.gold -= price
        const inst = makeCard(offer.id)
        const slot = run.bench.findIndex((b) => b === null)
        if (slot >= 0) run.bench[slot] = inst
        else {
          const bs = run.board.findIndex((b) => b === null)
          if (bs >= 0) run.board[bs] = inst
        }
        run.shop.offers = run.shop.offers.filter((_, i) => i !== idx)
        set({ run: { ...run } })
        get().markSeen([offer.id])
        return true
      },

      buyAttic: () => {
        const { run } = get()
        if (!run) return false
        const attic = run.shop.attic
        if (!attic.id || run.gold < attic.price) return false
        run.gold -= attic.price
        const inst = makeCard(attic.id)
        const slot = run.bench.findIndex((b) => b === null)
        if (slot >= 0) run.bench[slot] = inst
        else {
          const bs = run.board.findIndex((b) => b === null)
          if (bs >= 0) run.board[bs] = inst
          else return false
        }
        const rng = new Rng(run.seed + `|attic${run.round}${run.wins}`)
        const discount = run.relic === 'REL_06' ? 1 : 0
        run.shop.attic = { id: rng.pick(RELICS) ? rollSigilOffer(rng) : '', price: 8 }
        // regenera altillo carta épica/dragón
        const pool = Object.values(CARD_BY_ID).filter((c) => c.rarity === 'E' || c.rarity === 'D')
        run.shop.attic = { id: rng.pick(pool).id, price: 8 - discount }
        set({ run: { ...run } })
        get().markSeen([attic.id])
        return true
      },

      sellBench: (idx) => {
        const { run } = get()
        if (!run) return false
        const c = run.bench[idx]
        if (!c) return false
        const v = sellValue(c)
        run.gold += v
        run.bench[idx] = null
        set({ run: { ...run } })
        return true
      },

      sellBoard: (slot) => {
        const { run } = get()
        if (!run) return false
        const c = run.board[slot]
        if (!c) return false
        const v = sellValue(c)
        run.gold += v
        // botín nivel 2: +1 al vender
        run.board[slot] = null
        set({ run: { ...run } })
        return true
      },

      togglePin: (idx) => {
        const { run } = get()
        if (!run) return false
        const offer = run.shop.offers[idx]
        if (!offer) return false
        if (offer.pinned) {
          offer.pinned = false
          set({ run: { ...run } })
          return true
        }
        const pinned = run.shop.offers.filter((o) => o.pinned).length
        if (pinned >= maxPins(run)) return false
        offer.pinned = true
        set({ run: { ...run } })
        return true
      },

      doReroll: () => {
        const { run } = get()
        if (!run) return false
        const cost = rerollCost(run)
        if (run.gold < cost) return false
        run.gold -= cost
        if (run.shop.freeRerollsLeft > 0) run.shop.freeRerollsLeft--
        // botín nivel 3: 10% de no gastar (ya gastado → devolvemos la probabilidad)
        rerollShop(run, run.seed)
        if (get().run?.locuraMutators) {
          // rerollShop ya aplicó
        }
        set({ run: { ...run } })
        get().markSeen(run.shop.offers.map((o) => o.id))
        return true
      },

      buySigil: (edge) => {
        const { run } = get()
        if (!run) return false
        if (run.sigils.length >= 2) return false
        if (run.gold < 2) return false
        if (run.sigils.some((s) => s.edge[0] === edge[0] && s.edge[1] === edge[1])) return false
        run.gold -= 2
        run.sigils.push({ edge, sigil: run.shop.sigilOffer })
        set({ run: { ...run } })
        return true
      },

      removeSigil: (edge) => {
        const { run } = get()
        if (!run) return
        run.sigils = run.sigils.filter((s) => !(s.edge[0] === edge[0] && s.edge[1] === edge[1]))
        set({ run: { ...run } })
      },

      moveCard: (from, to) => {
        const { run } = get()
        if (!run) return false
        const grabBench = from.bench !== undefined ? run.bench[from.bench] : null
        const grabSlot = from.slot !== undefined ? run.board[from.slot] : null
        const card = grabBench || grabSlot
        if (!card) return false
        if (to.bench !== undefined) {
          if (from.bench !== undefined) {
            run.bench[from.bench] = run.bench[to.bench]
            run.bench[to.bench] = card
          } else {
            if (run.bench[to.bench]) return false
            run.board[from.slot!] = null
            run.bench[to.bench] = card
          }
        } else if (to.slot !== undefined) {
          if (from.slot !== undefined) {
            const tmp = run.board[to.slot]
            run.board[from.slot] = tmp
            run.board[to.slot] = card
          } else {
            const tmp = run.bench[to.bench ?? 0]
            void tmp
            const target = run.board[to.slot]
            if (target) {
              // swap con banquillo
              run.bench[from.bench!] = target
            } else run.bench[from.bench!] = null
            run.board[to.slot] = card
          }
        }
        set({ run: { ...run } })
        return true
      },

      fuseNow: (idx, choice) => {
        const { run } = get()
        if (!run) return
        const candidates = findFusions(run.bench, run.board)
        const f = candidates[idx]
        if (!f) return
        const inst = fusedCard(f.id, (f.stars + 1) as 1 | 2, choice)
        for (const uid of f.uids) {
          const bi = run.bench.findIndex((b) => b?.uid === uid)
          if (bi >= 0) run.bench[bi] = null
          const bo = run.board.findIndex((b) => b?.uid === uid)
          if (bo >= 0) run.board[bo] = null
        }
        // sustituye en casilla si una de las 3 estaba colocada
        const placedSlot = f.slotIdx[f.where.indexOf('board')]
        if (placedSlot !== undefined && run.board[placedSlot] === null) run.board[placedSlot] = inst
        else {
          const free = run.bench.findIndex((b) => b === null)
          if (free >= 0) run.bench[free] = inst
          else {
            const bs = run.board.findIndex((b) => b === null)
            if (bs >= 0) run.board[bs] = inst
          }
        }
        set({ run: { ...run } })
      },

      readyForBattle: () => {
        const { run } = get()
        if (!run) return false
        return run.board.some((c) => c !== null)
      },

      startBattle: (enemy, enemyNick) => {
        const { run, settings } = get()
        if (!run) return
        run.combatModePref = settings.combatMode
        const hunt = isHuntRound(run)
        const bossInfo = bossForRound(run)
        if (run.mode === 'tutorial') {
          // mini-Cacería final del tutorial: Ignarax debilitado
          const input = buildBattleInput(run, { boss: { dragon: 'BRA', mult: 0.55, round: 3, weakened: true } })
          set({
            battle: { input, enemyNick: null, dragonId: 'BRA', hunt: true, weakened: true, tutorial: true, caceriaNode: null },
            screen: 'combat',
          })
          return
        }
        const foe = hunt || bossInfo ? null : enemy || architectSide(`${run.seed}|arq${run.round}${run.wins}`, run.round, 3)
        const input = buildBattleInput(run, { enemy: foe, boss: bossInfo?.boss || null })
        set({
          battle: {
            input,
            enemyNick: enemyNick ?? (foe ? foe.nick || 'Arquitecta' : null),
            dragonId: bossInfo?.dragonId ?? null,
            hunt,
            weakened: false,
            tutorial: false,
            caceriaNode: null,
          },
          screen: 'combat',
        })
      },

      finishBattle: (res) => {
        const { run, battle } = get()
        if (!run || !battle) return
        const bossInfo = bossForRound(run)
        const allyStart = run.board.reduce((s, c) => s + (c?.hp || 0), 0)
        const enemyStart = battle.enemyNick ? 40 + run.round * 4 : 60
        const info = applyResult(run, res, {
          hunt: battle.hunt,
          dragonId: battle.dragonId || undefined,
          enemyStartHp: enemyStart,
          allyStartHp: allyStart,
        })
        set({
          run: { ...run },
          lastResultInfo: {
            ...info,
            capped: res.capped,
            enemyNick: battle.enemyNick,
            dragonId: battle.dragonId,
            hunt: battle.hunt,
            tutorial: battle.tutorial,
            seed: run.seed,
          },
          battle: null,
          screen: 'results',
        })
        // logros + xp
        const prof = get().profile
        const ach: string[] = []
        if (info.won && !prof.achievements.includes('firstWin')) ach.push('firstWin')
        if (info.huntWon && !prof.achievements.includes('dragonSlayer')) ach.push('dragonSlayer')
        if (run.dragonsSlain.length >= 1 && !prof.achievements.includes('dragonSlayer')) ach.push('dragonSlayer')
        get().addXp(xpForRun(run.mode, info.won, run.huntsWon))
        if (ach.length) set((st) => ({ profile: { ...st.profile, achievements: [...st.profile.achievements, ...ach] } }))
        // códice de dragones
        if (info.huntWon && battle.dragonId) {
          const p = get().profile
          if (!p.slainDragons.includes(battle.dragonId)) set({ profile: { ...p, slainDragons: [...p.slainDragons, battle.dragonId] } })
        }
      },

      continueAfterResults: () => {
        const { run, lastResultInfo } = get()
        if (!run || !lastResultInfo) return set({ screen: 'menu' })
        if (run.mode === 'tutorial') {
          set({ screen: 'menu', run: null, profile: { ...get().profile, tutorialDone: true } })
          get().pushToast(get().profile.lang === 'es' ? 'Tutorial completado. ¡Bienvenido a la Cacería!' : 'Tutorial complete. Welcome to the Hunt!')
          return
        }
        if (run.ended || run.lives <= 0) {
          // fin de partida: publicar fantasma + volver a menú
          set({ screen: 'menu', run: null })
          return
        }
        if (run.mode === 'caceria') {
          set({ screen: 'huntMap' })
          return
        }
        nextRound(run)
        startRound(run, run.seed)
        set({ run: { ...run }, screen: 'shop' })
        get().markSeen(run.shop.offers.map((o) => o.id))
      },

      claimCaceriaReward: (nodeType) => {
        const { run } = get()
        if (!run || !run.caceria) return
        const reward = caceriaReward(run, nodeType)
        if (!reward) return
        if (reward.kind === 'gold') run.gold += reward.n || 2
        if (reward.kind === 'card' && reward.id) {
          if (reward.id.startsWith('SPL_')) run.spells.push(reward.id)
          else {
            const inst = makeCard(reward.id)
            const slot = run.bench.findIndex((b) => b === null)
            if (slot >= 0) run.bench[slot] = inst
          }
          get().markSeen([reward.id])
        }
        set({ run: { ...run } })
      },

      visitMapNode: (node) => {
        const { run } = get()
        if (!run || !run.caceria) return
        const map = huntMap()
        const n = map.find((m) => m.id === node)
        if (!n) return
        const current = map.find((m) => m.id === run.caceria!.node)
        if (current && !current.next.includes(node)) return
        run.caceria.node = node
        run.caceria.visited.push(node)
        // ingreso de nodo
        run.gold += 3
        if (n.type === 'shop') {
          startRound(run, run.seed)
          set({ run: { ...run }, screen: 'shop' })
          get().markSeen(run.shop.offers.map((o) => o.id))
        } else if (n.type === 'rest') {
          run.lives = Math.min(5, run.lives + 1)
          get().claimCaceriaReward('rest')
          set({ run: { ...run }, screen: 'huntMap' })
        } else if (n.type === 'event') {
          get().claimCaceriaReward('event')
          set({ run: { ...run }, screen: 'huntMap' })
        } else if (n.type === 'combat' || n.type === 'boss' || n.type === 'final') {
          const dragon = n.dragon || 'BRA'
          const isBoss = n.type !== 'combat'
          const mult = n.type === 'final' ? 2.6 : isBoss ? 1.6 : 1.0
          const input = buildBattleInput(run, { boss: isBoss ? { dragon, mult, round: 6 } : null, enemy: isBoss ? null : architectSide(`${run.seed}|cac${node}`, 4) })
          set({
            battle: {
              input,
              enemyNick: isBoss ? null : 'Errantes',
              dragonId: isBoss ? dragon : null,
              hunt: isBoss,
              weakened: false,
              tutorial: false,
              caceriaNode: node,
            },
            screen: 'combat',
          })
        }
      },

      abandonRun: () => set({ run: null, battle: null, screen: 'menu' }),

      addXp: (n) => {
        const p = get().profile
        const xp = p.xp + n
        const rank = rankForXp(xp)
        set({ profile: { ...p, xp, rank } })
      },
    }),
    {
      name: 'wyrmsaga-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (st) => ({ profile: st.profile, settings: st.settings, run: st.run && st.screen !== 'combat' ? st.run : null }),
    },
  ),
)

/** helper: sinergias del tablero para UI */
export function boardSynergies(run: RunState) {
  const counts: Record<string, number> = {}
  for (const c of run.board) {
    if (!c) continue
    const d = CARD_BY_ID[c.id]
    if (!d || d.saga === 'NEU' || d.saga === 'FIN') continue
    counts[d.saga] = (counts[d.saga] || 0) + 1
  }
  return counts
}

export function sigilDefFor(id: string) {
  return SIGIL_BY_ID[id]
}
