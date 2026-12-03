// WYRMSAGA — máquina de partida (docs 02, 05, 08)
import { CARDS, CARD_BY_ID, DRAGONS, DRAGON_BY_ID, HERO_BY_ID, RELICS, RELIC_BY_ID, SIGIL_BY_ID, SPELLS } from './data'
import { Battle, type BattleInput, type BossSide, type EnemySide } from './engine'
import { incomeFor, interestFor, makeCard, rollAttic, rollOffers, rollSigilOffer } from './economy'
import { Rng, dailySeed } from './rng'
import type { BattleResult, CardInst, GameMode, RunState } from './types'

export const TOTAL_ROUNDS = 10
export const START_LIVES = 5

export function newRun(mode: GameMode, hero: string, relic: string | null, seed?: string, opts?: { locura?: boolean; caceriaFailures?: number }): RunState {
  const s = seed || `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  const rng = new Rng(s + '|run')
  const run: RunState = {
    mode,
    seed: s,
    round: 1,
    gold: 3 + (relic === 'REL_08' ? 2 : 0) + (mode === 'tutorial' ? 6 : 0),
    lives: START_LIVES,
    trophies: 0,
    hero,
    relic,
    bench: Array(8).fill(null),
    board: Array(7).fill(null),
    sigils: [],
    shop: { offers: [], attic: { id: '', price: 8 }, rerollCount: 0, freeRerollsLeft: relic === 'REL_12' ? 1 : 0, sigilOffer: '' },
    lossStreak: 0,
    huntsWon: 0,
    dragonsSlain: [],
    spells: mode === 'entrenamiento' ? ['SPL_03'] : [],
    mana: 2,
    combatModePref: 'auto',
    locuraMutators: [],
    caceria: mode === 'caceria' ? { node: 0, failures: 0, maxFailures: opts?.caceriaFailures ?? 3, visited: [0] } : null,
    dailyDone: false,
    duelCode: null,
    wins: 0,
    kills: 0,
    ended: false,
    lastResult: null,
  }
  if (mode === 'locura') run.locuraMutators = pickMutators(rng)
  startRound(run, s)
  return run
}

export function pickMutators(rng: Rng): string[] {
  const all = ['soloPesadas', 'tiendaCara', 'ecoDoble', 'oroHonesto', 'fragiles', 'frenesi', 'saltoHeroico', 'bancaAmplia']
  return rng.shuffle(all).slice(0, 2)
}

export const MUTATOR_INFO: Record<string, { es: string; en: string }> = {
  soloPesadas: { es: 'Solo Pesadas: los tanques y DPS se vuelven Pesadas', en: 'Heavies only: tanks and DPS become Heavies' },
  tiendaCara: { es: 'Tienda cara: todo cuesta +1', en: 'Pricey shop: everything costs +1' },
  ecoDoble: { es: 'Eco doble: el eco golpea al 100%', en: 'Double echo: echo strikes at 100%' },
  oroHonesto: { es: 'Oro honesto: +2 de ingreso por ronda', en: 'Honest gold: +2 income per round' },
  fragiles: { es: 'Frágiles: todos −1 PV', en: 'Fragile: everyone −1 HP' },
  frenesi: { es: 'Frenesí: todos +5 iniciativa', en: 'Frenzy: everyone +5 initiative' },
  saltoHeroico: { es: 'Salto heroico: +1 ATQ a todos', en: 'Heroic jump: everyone +1 ATK' },
  bancaAmplia: { es: 'Banca amplia: +1 maná inicial', en: 'Wide bench: +1 starting mana' },
}

/** prepara la ronda: ingreso, tienda nueva, altillo decae, oferta de sigilo */
export function startRound(run: RunState, seed: string) {
  if (run.round > 1) {
    const streak = run.lossStreak
    run.gold += incomeFor(run.round, run.hero, streak)
    if (run.locuraMutators.includes('oroHonesto')) run.gold += 2
  }
  const rng = new Rng(`${seed}|r${run.round}|${run.wins}`)
  const atticDiscount = run.relic === 'REL_06' ? 1 : 0
  const keep = run.shop.offers.filter((o) => o.pinned)
  const fresh = rollOffers(rng, run.round)
  const ids = new Set(keep.map((o) => o.id))
  run.shop.offers = [...keep, ...fresh.filter((o) => !ids.has(o.id) || keep.length < 5)].slice(0, 5)
  while (run.shop.offers.length < 5) run.shop.offers.push(rollOffers(rng, run.round)[0])
  if (run.shop.attic.id === '') run.shop.attic = rollAttic(rng, run.round, atticDiscount)
  else if (run.round > 1) run.shop.attic.price = Math.max(3, run.shop.attic.price - 1)
  if (run.locuraMutators.includes('tiendaCara')) run.shop.offers.forEach((o) => (o.price += 1))
  run.shop.rerollCount = 0
  run.shop.sigilOffer = rollSigilOffer(rng)
}

export function rerollShop(run: RunState, seed: string): boolean {
  const rng = new Rng(`${seed}|r${run.round}|rr${run.shop.rerollCount}|${run.wins}`)
  const keep = run.shop.offers.filter((o) => o.pinned)
  const fresh = rollOffers(rng, run.round)
  const ids = new Set(keep.map((o) => o.id))
  const nf = fresh.filter((o) => !ids.has(o.id))
  while (nf.length < 5 - keep.length) nf.push(rollOffers(rng, run.round)[0])
  run.shop.offers = [...keep, ...nf].slice(0, 5)
  if (run.locuraMutators.includes('tiendaCara')) run.shop.offers.forEach((o) => (o.price += 1))
  run.shop.rerollCount++
  return true
}

/** dragón de la Cacería según saga dominante del tablero (doc 05) */
export function huntDragonFor(run: RunState, rng: Rng): string {
  const counts: Record<string, number> = {}
  for (const c of run.board) {
    if (!c) continue
    const d = CARD_BY_ID[c.id]
    if (d && d.saga !== 'NEU') counts[d.saga] = (counts[d.saga] || 0) + 1
  }
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1])
  if (entries.length && entries[0][1] >= 2) return entries[0][0]
  return DRAGONS[rng.int(6)].id
}

export function isHuntRound(run: RunState): boolean {
  if (run.mode === 'caceria') return false // la cacería tiene su propio mapa
  return run.round === 3 || run.round === 6 || run.round === 9
}

export function bossForRound(run: RunState): { boss: BossSide; dragonId: string } | null {
  if (!isHuntRound(run)) return null
  const rng = new Rng(run.seed + '|hunt' + run.round)
  const id = huntDragonFor(run, rng)
  const mult = run.round === 3 ? 1.0 : run.round === 6 ? 1.45 : 2.0
  return { boss: { dragon: id, mult, round: run.round }, dragonId: id }
}

/** construye el input de batalla */
export function buildBattleInput(run: RunState, opts: { enemy?: EnemySide | null; boss?: BossSide | null; weakened?: boolean }): BattleInput {
  let board = run.board
  let enemy = opts.enemy || undefined
  // mutadores locura
  if (run.locuraMutators.includes('soloPesadas'))
    board = board.map((c) => (c && CARD_BY_ID[c.id]?.role !== 'Soporte' ? { ...c, ability: { ...c.ability, onJump: [...(c.ability.onJump || []), { t: 'wave', pct: 20 }] } } : c))
  if (run.locuraMutators.includes('fragiles')) board = board.map((c) => (c ? { ...c, hp: Math.max(1, c.hp - 1), hpMax: Math.max(1, c.hpMax - 1) } : c))
  if (run.locuraMutators.includes('saltoHeroico')) board = board.map((c) => (c ? { ...c, atq: c.atq + 1 } : c))
  if (run.locuraMutators.includes('ecoDoble')) board = board.map((c) => c)
  const input: BattleInput = {
    seed: `${run.seed}|b${run.round}|${run.wins}`,
    allyBoard: board,
    allySigils: run.sigils,
    allyHero: run.hero,
    allyRelic: run.relic,
    mode: run.combatModePref,
    spells: run.spells,
    mana: run.mana + (run.locuraMutators.includes('bancaAmplia') ? 1 : 0),
    gold: run.gold,
  }
  if (opts.boss) input.boss = { ...opts.boss, weakened: opts.weakened }
  if (enemy) input.enemy = enemy
  return input
}

export interface RunResultInfo {
  won: boolean
  trophies: number
  livesDelta: number
  stomped: boolean
  huntWon: boolean
  goldDelta: number
  reward?: { kind: 'card' | 'relic' | 'gold'; id?: string; n?: number }
  seedShown: string
}

/** aplica el resultado al run (docs 02, 04 §8, 05 §6) */
export function applyResult(run: RunState, res: BattleResult, ctx: { hunt: boolean; dragonId?: string; enemyStartHp: number; allyStartHp: number; rewardCardPool?: string[] }): RunResultInfo {
  const won = res.winner === 'ally'
  const stomped = !ctx.hunt && !won && ctx.enemyStartHp >= 2 * Math.max(1, ctx.allyStartHp)
  let goldDelta = 0
  let reward: RunResultInfo['reward'] | undefined
  const rng = new Rng(`${run.seed}|res${run.round}${run.wins}`)
  // ORO_C01 + sigilo saqueo + botín (calculado en engine events)
  for (const ev of res.events) if (ev.t === 'gold') goldDelta += ev.n
  // oro de supervivencia (carterista) — se deduce de snapshot: simplificación con eventos del engine
  if (won) {
    run.trophies += ctx.hunt ? 3 : 2
    run.wins++
    run.lossStreak = 0
    goldDelta += 1
    if (ctx.hunt) {
      run.huntsWon++
      run.mana = Math.min(4, run.mana + 1)
      // recompensa: carta rara/épica o reliquia menor + oro
      const giveRelic = rng.chance(45) && run.mode !== 'caceria'
      if (giveRelic) {
        const owned = run.relic ? [run.relic] : []
        const pool = RELICS.filter((r) => !owned.includes(r.id))
        if (pool.length) {
          reward = { kind: 'relic', id: rng.pick(pool).id }
        }
      } else {
        const pool = CARDS.filter((c) => c.rarity === 'R' || c.rarity === 'E')
        reward = { kind: 'card', id: rng.pick(pool).id }
      }
      goldDelta += 3
      // hechizo aleatorio a la mano (intervención)
      if (rng.chance(60)) run.spells.push(rng.pick(SPELLS).id)
      if (ctx.dragonId && !run.dragonsSlain.includes(ctx.dragonId)) {
        run.dragonsSlain.push(ctx.dragonId)
        reward = { kind: 'relic', id: 'REL_' + String(rng.range(1, 12)).padStart(2, '0') }
      }
    }
  } else {
    run.lives -= stomped ? 2 : 1
    run.lossStreak++
    if (ctx.hunt) {
      // la caza enseña: oro menor + carta común garantizada
      goldDelta += 2
      reward = { kind: 'card', id: rng.pick(CARDS.filter((c) => c.rarity === 'C')).id }
      if (run.mode === 'caceria' && run.caceria) run.caceria.failures++
    }
  }
  if (reward?.kind === 'card' && reward.id) {
    const inst = makeCard(reward.id)
    const slot = run.bench.findIndex((b) => b === null)
    if (slot >= 0) run.bench[slot] = inst
  }
  if (reward?.kind === 'relic' && reward.id && !run.relic && run.mode !== 'caceria') run.relic = reward.id
  run.gold = Math.max(0, run.gold + goldDelta - res.goldStolen)
  run.kills += res.kills
  // fin de partida
  if (run.mode !== 'caceria' && run.mode !== 'directo') {
    if (run.lives <= 0 || run.round >= TOTAL_ROUNDS) run.ended = true
    if (run.trophies >= 10) run.ended = true
  }
  run.lastResult = {
    winner: won,
    round: run.round,
    trophies: run.trophies,
    goldEarned: goldDelta,
    hunts: run.huntsWon,
    reward,
    seed: run.seed,
    reason: stomped ? 'stomped' : ctx.hunt ? 'hunt' : 'battle',
  }
  return {
    won,
    trophies: run.trophies,
    livesDelta: won ? 0 : stomped ? -2 : -1,
    stomped,
    huntWon: ctx.hunt && won,
    goldDelta,
    reward,
    seedShown: run.seed,
  }
}

export function nextRound(run: RunState) {
  if (run.ended) return
  run.round++
  if (run.mode !== 'caceria' && run.round > TOTAL_ROUNDS) {
    run.ended = true
    return
  }
  startRound(run, run.seed)
}

/* ── Cacería (mapa de rutas, doc 08) ── */
export interface MapNode {
  id: number
  type: 'shop' | 'combat' | 'event' | 'rest' | 'boss' | 'final'
  label: string
  next: number[]
  dragon?: string
}

export function huntMap(): MapNode[] {
  return [
    { id: 0, type: 'shop', label: 'Puesto del Gremio', next: [1, 2] },
    { id: 1, type: 'combat', label: 'Sendero Brasa', next: [3] },
    { id: 2, type: 'event', label: 'Claro de espíritus', next: [3] },
    { id: 3, type: 'boss', label: 'Ignarax', next: [4, 5], dragon: 'BRA' },
    { id: 4, type: 'rest', label: 'Descanso', next: [6] },
    { id: 5, type: 'shop', label: 'Mercado errante', next: [6] },
    { id: 6, type: 'combat', label: 'Sendero Escarcha', next: [7, 8] },
    { id: 7, type: 'event', label: 'Círculo rúnico', next: [9] },
    { id: 8, type: 'combat', label: 'Sendero Espina', next: [9] },
    { id: 9, type: 'boss', label: 'Glaciarion', next: [10, 11], dragon: 'ESC' },
    { id: 10, type: 'shop', label: 'Bazar del Cónclave', next: [12] },
    { id: 11, type: 'rest', label: 'Santuario', next: [12] },
    { id: 12, type: 'boss', label: 'Verdaroth', next: [13, 14], dragon: 'ESP' },
    { id: 13, type: 'combat', label: 'Sendero Tormenta', next: [15] },
    { id: 14, type: 'event', label: 'Mesa de huesos', next: [15] },
    { id: 15, type: 'boss', label: 'Tempestrix', next: [16, 17], dragon: 'TOR' },
    { id: 16, type: 'rest', label: 'Cementerio', next: [18] },
    { id: 17, type: 'shop', label: 'Cueva del Gremio', next: [18] },
    { id: 18, type: 'boss', label: 'Morthadar', next: [19], dragon: 'OSA' },
    { id: 19, type: 'boss', label: 'Aurumbra', next: [20], dragon: 'ORO' },
    { id: 20, type: 'final', label: 'ECLIPSA', next: [], dragon: 'FIN' },
  ]
}

export function caceriaReward(run: RunState, nodeType: string): RunResultInfo['reward'] {
  const rng = new Rng(`${run.seed}|cac${run.caceria?.visited.length}|${nodeType}`)
  if (nodeType === 'event') {
    const roll = rng.int(3)
    if (roll === 0) return { kind: 'gold', n: 4 }
    if (roll === 1) return { kind: 'card', id: rng.pick(CARDS.filter((c) => c.rarity === 'R' || c.rarity === 'E')).id }
    return { kind: 'card', id: rng.pick(SPELLS).id }
  }
  if (nodeType === 'rest') return { kind: 'gold', n: 2 }
  return undefined
}

export function dailySeedOf(): string {
  return dailySeed()
}

export function xpForRun(mode: GameMode, won: boolean, hunts: number): number {
  return (won ? 10 : 4) + hunts * 5 + (mode === 'liga' ? 2 : 0)
}

export function rankForXp(xp: number): number {
  let r = 1
  let need = 50
  let acc = 0
  while (r < 30 && xp >= acc + need) {
    acc += need
    r++
    need = 50 + r * 15
  }
  return r
}
