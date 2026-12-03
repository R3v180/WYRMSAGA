// WYRMSAGA — fantasmas e IA Arquitecta (doc 09)
import { CARDS, CARD_BY_ID, HEROES, RELICS, SIGILS } from './data'
import type { EnemySide } from './engine'
import { Rng } from './rng'
import type { CardInst, GhostSnapshot, GhostTargeting, RunState, SigilPlaced } from './types'
import { makeCard } from './economy'

/** snapshot publicado (doc 09 §1) */
export function ghostFromRun(run: RunState): GhostSnapshot {
  return {
    hero: run.hero,
    relic: run.relic,
    board: run.board
      .map((c, slot) => (c ? { id: c.id, stars: c.stars, slot } : null))
      .filter(Boolean) as GhostSnapshot['board'],
    sigils: run.sigils,
    version: 'wyrmsaga-v1.0',
  }
}

export function sideFromGhost(g: GhostSnapshot, targeting: GhostTargeting, nick?: string): EnemySide {
  const board: (CardInst | null)[] = Array(7).fill(null)
  for (const b of g.board) {
    const def = CARD_BY_ID[b.id]
    if (!def) continue
    const c = makeCard(b.id)
    if (b.stars > 0) {
      const mult = b.stars === 1 ? 2 : 4
      c.stars = b.stars
      c.atq = Math.round(def.atq * mult)
      c.hp = Math.round(def.hp * mult)
      c.hpMax = c.hp
    }
    board[b.slot] = c
  }
  return { board, sigils: g.sigils || [], hero: g.hero, relic: g.relic, targeting, nick }
}

/**
 * IA Arquitecta (doc 09 §2): construye una compañía coherente según la ronda.
 * No hace trampas: usa la misma curva de ofertas por presupuesto.
 */
export function architectSide(seed: string, round: number, level = 3): EnemySide {
  const rng = new Rng(seed + '|arch')
  const budget = [0, 3, 7, 11, 15, 20, 25, 29, 33, 36, 40][Math.min(10, round)] || 3
  const board: (CardInst | null)[] = Array(7).fill(null)
  const picks: CardInst[] = []
  let spent = 0
  const wantSaga = rng.pick(['BRA', 'ESC', 'ESP', 'TOR', 'OSA', 'ORO'])
  let guard = 0
  while (spent < budget && picks.length < 7 && guard++ < 60) {
    const maxCost = Math.min(6, budget - spent)
    let pool = CARDS.filter((c) => c.cost <= maxCost && (c.saga === wantSaga || rng.chance(25)))
    if (level >= 4) pool = CARDS.filter((c) => c.cost <= maxCost)
    if (!pool.length) break
    const c = rng.pick(pool)
    picks.push(makeCard(c.id))
    spent += c.cost
  }
  // colocación: tanques/dps al frente, soportes detrás
  const front = picks.filter((c) => ['Tanque', 'Pesada', 'DPS'].includes(CARD_BY_ID[c.id]?.role || ''))
  const back = picks.filter((c) => !front.includes(c))
  const frontSlots = [1, 2, 0, 3]
  for (const c of front) {
    const s = frontSlots.find((x) => board[x] === null)
    if (s !== undefined) board[s] = c
    else {
      const b = [4, 5, 6].find((x) => board[x] === null)
      if (b !== undefined) board[b] = c
    }
  }
  for (const c of back) {
    const b = [5, 4, 6].find((x) => board[x] === null)
    if (b !== undefined) board[b] = c
    else {
      const f = [0, 1, 2, 3].find((x) => board[x] === null)
      if (f !== undefined) board[f] = c
    }
  }
  const hero = rng.pick(HEROES).id
  const relic = rng.chance(50) ? rng.pick(RELICS).id : null
  let sigils: SigilPlaced[] = []
  if (round >= 4 && rng.chance(60)) sigils = [{ edge: [1, 2], sigil: rng.pick(SIGILS).id }]
  const targeting: GhostTargeting = { pref: level >= 4 ? 'focusSupport' : 'default' }
  return { board, sigils, hero, relic, targeting, nick: 'Arquitecta' }
}
