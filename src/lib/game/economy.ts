// WYRMSAGA — economía, tienda y fusión (docs 02, 03, 07)
import { CARD_BY_ID, CARDS, HERO_BY_ID, RELIC_BY_ID, SIGILS } from './data'
import type { Ability, AbilityEff, CardInst, Rarity, RunState, ShopItem } from './types'
import { Rng } from './rng'

export const BENCH_SIZE = 8
export const BOARD_SIZE = 7
export const MAX_SIGILS = 2
export const BASE_PINS = 2

export function makeCard(id: string): CardInst {
  const d = CARD_BY_ID[id]
  return { uid: Math.random().toString(36).slice(2, 10), id, stars: 0, ability: d.ability, atq: d.atq, hp: d.hp, hpMax: d.hp, cost: d.cost }
}

/** curva de rareza por ronda (doc 02 §4) */
export function rarityCurve(round: number): Partial<Record<Rarity, number>> {
  if (round <= 2) return { C: 70, R: 25, E: 5, D: 0 }
  if (round <= 4) return { C: 55, R: 30, E: 12, D: 3 }
  if (round <= 6) return { C: 40, R: 35, E: 18, D: 7 }
  if (round <= 8) return { C: 30, R: 35, E: 25, D: 10 }
  return { C: 25, R: 30, E: 30, D: 15 }
}

export const RARITY_COST: Record<Rarity, number> = { C: 3, R: 4, E: 5, D: 6, G: 5 }

/** genera 5 ofertas según semilla+ronda (y pesos de memoria de mercado) */
export function rollOffers(rng: Rng, round: number, weights: Record<string, number> = {}): ShopItem[] {
  const curve = rarityCurve(round)
  const pool = CARDS.filter((c) => c.saga !== 'NEU' || round >= 2)
  const offers: ShopItem[] = []
  for (let i = 0; i < 5; i++) {
    let rarity: Rarity = 'C'
    const roll = rng.next() * 100
    let acc = 0
    for (const r of ['C', 'R', 'E', 'D'] as Rarity[]) {
      acc += curve[r] || 0
      if (roll < acc) {
        rarity = r
        break
      }
    }
    let candidates = pool.filter((c) => c.rarity === rarity)
    if (!candidates.length) candidates = pool.filter((c) => c.rarity === 'C')
    // memoria de mercado: peso relativo por carta
    const totalW = candidates.reduce((s, c) => s + (weights[c.id] ?? 1), 0)
    let pick = rng.next() * totalW
    let chosen = candidates[0]
    for (const c of candidates) {
      pick -= weights[c.id] ?? 1
      if (pick <= 0) {
        chosen = c
        break
      }
    }
    offers.push({ kind: 'card', id: chosen.id, price: RARITY_COST[chosen.rarity], pinned: false })
  }
  return offers
}

/** altillo: Épica o Dragón joven; precio 8 inicial (reliquia −1) */
export function rollAttic(rng: Rng, round: number, atticDiscount = 0): { id: string; price: number } {
  const pool = CARDS.filter((c) => c.rarity === 'E' || c.rarity === 'D')
  const c = rng.pick(pool)
  return { id: c.id, price: Math.max(3, 8 - atticDiscount) }
}

export function rerollCost(run: RunState): number {
  const free = run.shop.freeRerollsLeft > 0
  if (free) return 0
  let base = 1 + run.shop.rerollCount
  if (run.hero === 'TOR_H2') base -= 1 // magister: primer reroll −1
  return Math.max(0, base)
}

export function incomeFor(round: number, hero: string, lossStreak: number): number {
  let g = Math.min(10, round + 2)
  if (hero === 'ORO_H1') g += 1
  if (lossStreak >= 4) g += 3
  else if (lossStreak === 3) g += 2
  else if (lossStreak === 2) g += 1
  return g
}

export function interestFor(gold: number, maxBonus = 5): number {
  return Math.min(maxBonus, Math.floor(gold / 10))
}

export function interestCap(run: RunState): number {
  let cap = 5
  for (const c of run.board) if (c?.ability?.shop?.some((e) => e.t === 'interestMax')) cap += 1
  return cap
}

export function sellValue(inst: CardInst): number {
  if (inst.stars === 1) return 5
  if (inst.stars === 2) return 8
  let v = Math.max(1, Math.floor(inst.cost / 2))
  for (const e of inst.ability?.onSell || []) if (e.t === 'goldSell') v += e.n || 1
  return v
}

/* ── Fusión (doc 03 §5): 3 copias iguales base → Dorada de nivel superior ── */
export interface FusionCandidate {
  id: string
  stars: 0 | 1 | 2
  uids: string[]
  where: ('bench' | 'board')[]
  slotIdx: number[]
}

export function findFusions(bench: (CardInst | null)[], board: (CardInst | null)[]): FusionCandidate[] {
  const groups = new Map<string, CardInst[]>()
  const loc = new Map<string, { where: 'bench' | 'board'; slot: number }>()
  bench.forEach((c, i) => {
    if (c) {
      groups.set(`${c.id}|${c.stars}`, [...(groups.get(`${c.id}|${c.stars}`) || []), c])
      loc.set(c.uid, { where: 'bench', slot: i })
    }
  })
  board.forEach((c, i) => {
    if (c) {
      groups.set(`${c.id}|${c.stars}`, [...(groups.get(`${c.id}|${c.stars}`) || []), c])
      loc.set(c.uid, { where: 'board', slot: i })
    }
  })
  const out: FusionCandidate[] = []
  for (const [key, list] of groups) {
    if (list.length >= 3) {
      const [id, starsStr] = key.split('|')
      const stars = Number(starsStr) as 0 | 1 | 2
      if (stars >= 2) continue
      const three = list.slice(0, 3)
      out.push({
        id,
        stars,
        uids: three.map((c) => c.uid),
        where: three.map((c) => loc.get(c.uid)!.where),
        slotIdx: three.map((c) => loc.get(c.uid)!.slot),
      })
    }
  }
  return out
}

/** sube magnitudes de una habilidad (mejora de molde) */
export function upgradeAbility(ab: Ability): Ability {
  const bump = (effs?: AbilityEff[]) => effs?.map((e) => ({ ...e, n: e.n !== undefined ? e.n + 1 : undefined, pct: e.pct !== undefined ? Math.min(95, Math.round(e.pct * 1.4)) : undefined, s: e.s !== undefined ? e.s + 1 : undefined }))
  return {
    onEnter: bump(ab.onEnter),
    onDeath: bump(ab.onDeath),
    onAttacked: bump(ab.onAttacked),
    onHit: bump(ab.onHit),
    onJump: bump(ab.onJump),
    onKill: bump(ab.onKill),
    onSell: ab.onSell,
    onSurvive: bump(ab.onSurvive),
    shop: ab.shop,
    aura: ab.aura?.map((e) => ({ ...e, n: e.n !== undefined ? e.n + 1 : undefined, pct: e.pct !== undefined ? Math.min(95, Math.round(e.pct * 1.35)) : undefined })),
    onCombatStart: bump(ab.onCombatStart),
    replaceJump: ab.replaceJump,
    target: ab.target,
  }
}

/** alternativa de saga (molde): la keyword de la saga convertida en habilidad */
export function altAbility(saga: string): Ability {
  switch (saga) {
    case 'BRA':
      return { onAttacked: [{ t: 'retaliate', n: 1 }], onJump: [{ t: 'ifFirstAtq', n: 1 }] }
    case 'ESC':
      return { onHit: [{ t: 'delayTarget', s: 1 }] }
    case 'ESP':
      return { onCombatStart: [{ t: 'hpSaga', saga: 'ESP', n: 2 }] }
    case 'TOR':
      return { onHit: [{ t: 'chain', pct: 25 }] }
    case 'OSA':
      return { onDeath: [{ t: 'selfEcho', pct: 60 }] }
    case 'ORO':
      return { onSurvive: [{ t: 'goldSurvive', n: 1 }] }
    default:
      return { onCombatStart: [{ t: 'hpSaga', saga: 'NEU', n: 2 }] }
  }
}

export function fusedCard(id: string, stars: 1 | 2, choice: 'upgrade' | 'alt'): CardInst {
  const d = CARD_BY_ID[id]
  const mult = stars === 1 ? 2 : 4
  const base = stars === 1 ? d : { ...d, atq: Math.round(d.atq * 2), hp: Math.round(d.hp * 2) }
  const ability = stars === 1 && choice === 'upgrade' ? upgradeAbility(d.ability) : stars === 1 && choice === 'alt' ? altAbility(d.saga) : upgradeAbility(stars === 1 ? d.ability : d.ability)
  return {
    uid: Math.random().toString(36).slice(2, 10),
    id,
    stars,
    ability,
    atq: stars === 2 ? Math.round(d.atq * 4) : Math.round(d.atq * 2),
    hp: stars === 2 ? Math.round(d.hp * 4) : Math.round(d.hp * 2),
    hpMax: stars === 2 ? Math.round(d.hp * 4) : Math.round(d.hp * 2),
    cost: d.cost,
    ...(base ? {} : {}),
  }
}

/** oferta de sigilo del día (doc 07: coste 2) */
export function rollSigilOffer(rng: Rng): string {
  return rng.pick(SIGILS).id
}

export function maxPins(run: RunState): number {
  return BASE_PINS + (run.relic === 'REL_02' ? 1 : 0)
}

/** true si el héroe da reroll gratis esta partida (pluma REL_12) */
export function freeRerells(run: RunState): number {
  return run.relic === 'REL_12' ? 1 : 0
}
