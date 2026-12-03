// WYRMSAGA — simulaciones doc 17 (combates, cacerías, ligas) + calibración
// Uso: bun scripts/sim.ts [--quick]
import { Battle } from '../src/lib/game/engine'
import { architectSide } from '../src/lib/game/ghost'
import { makeCard, rollOffers, RARITY_COST } from '../src/lib/game/economy'
import { newRun, applyResult, buildBattleInput, isHuntRound, bossForRound, nextRound, TOTAL_ROUNDS } from '../src/lib/game/run'
import { CARDS, CARD_BY_ID, DRAGONS } from '../src/lib/game/data'
import { Rng } from '../src/lib/game/rng'
import type { CardInst, RunState } from '../src/lib/game/types'
import { incomeFor, interestFor, sellValue, findFusions, fusedCard } from '../src/lib/game/economy'

/** jugador heurístico "medio": compra lo mejor asequible, coloca por rol, fusiona */
function playRound(run: RunState, quality: number) {
  const rng = new Rng(run.seed + `|p${run.round}${run.wins}`)
  // comprar: iterar ofertas, comprar la mejor por presupuesto
  const evalCard = (id: string) => {
    const d = CARD_BY_ID[id]!
    return d.atq * 1.2 + d.hp + (d.rarity === 'E' ? 3 : d.rarity === 'D' ? 6 : d.rarity === 'R' ? 1 : 0)
  }
  let guard = 0
  while (guard++ < 8) {
    const benchFree = run.bench.some((b) => b === null)
    const boardFree = run.board.some((b) => b === null)
    if (!benchFree && !boardFree) break
    const affordable = run.shop.offers.filter((o) => o.price <= run.gold)
    if (!affordable.length) break
    affordable.sort((a, b) => evalCard(b.id) - evalCard(a.id))
    const best = affordable[0]
    if (best.price > run.gold) break
    // probabilidad de "error" según calidad
    if (rng.chance(quality < 3 ? 15 : 0)) break
    run.gold -= best.price
    const inst = makeCard(best.id)
    const slot = run.bench.findIndex((b) => b === null)
    if (slot >= 0) run.bench[slot] = inst
    else {
      const bs = run.board.findIndex((b) => b === null)
      if (bs >= 0) run.board[bs] = inst
      else break
    }
    run.shop.offers = run.shop.offers.filter((o) => o !== best)
  }
  // fusionar si se puede
  for (const f of findFusions(run.bench, run.board)) {
    const inst = fusedCard(f.id, (f.stars + 1) as 1 | 2, rng.chance(50) ? 'upgrade' : 'alt')
    for (const uid of f.uids) {
      const bi = run.bench.findIndex((b) => b?.uid === uid)
      if (bi >= 0) run.bench[bi] = null
      const bo = run.board.findIndex((b) => b?.uid === uid)
      if (bo >= 0) run.board[bo] = null
    }
    const free = run.bench.findIndex((b) => b === null)
    if (free >= 0) run.bench[free] = inst
    else {
      const bs = run.board.findIndex((b) => b === null)
      if (bs >= 0) run.board[bs] = inst
    }
  }
  // colocar del banquillo al tablero
  for (let i = 0; i < run.bench.length; i++) {
    const c = run.bench[i]
    if (!c) continue
    const role = CARD_BY_ID[c.id]?.role
    const wantFront = role !== 'Soporte'
    const order = wantFront ? [1, 2, 0, 3] : [4, 5, 6]
    for (const s of order) {
      if (!run.board[s]) {
        run.board[s] = c
        run.bench[i] = null
        break
      }
    }
  }
  // vender sobrantes si banquillo lleno
  const idx = run.bench.findIndex((b) => b !== null)
  if (run.bench.every((b) => b !== null) && idx >= 0) {
    run.gold += sellValue(run.bench[idx])
    ;(run.bench as (CardInst | null)[])[idx] = null
  }
}

export interface SimStats {
  battles: number
  battlesAllyWins: number
  avgJumps: number
  capped: number
  huntR3: { n: number; wins: number }
  huntR6: { n: number; wins: number }
  huntR9: { n: number; wins: number }
  leagueRuns: number
  leagueWins10: number
  avgTrophies: number
  avgFinalRound: number
  cardPlays: Record<string, number>
  cardWins: Record<string, number>
  dragonWins: Record<string, number>
  dragonFights: Record<string, number>
}

export function emptyStats(): SimStats {
  return {
    battles: 0,
    battlesAllyWins: 0,
    avgJumps: 0,
    capped: 0,
    huntR3: { n: 0, wins: 0 },
    huntR6: { n: 0, wins: 0 },
    huntR9: { n: 0, wins: 0 },
    leagueRuns: 0,
    leagueWins10: 0,
    avgTrophies: 0,
    avgFinalRound: 0,
    cardPlays: {},
    cardWins: {},
    dragonWins: {},
    dragonFights: {},
  }
}

/** simula una liga completa con jugador medio */
export async function simulateLeague(seed: string, stats: SimStats, quality = 3) {
  const rng = new Rng(seed + '|hero')
  const heroes = ['BRA_H1', 'ESC_H2', 'ESP_H1', 'TOR_H1', 'OSA_H1', 'ORO_H1']
  const run = newRun('liga', heroes[rng.int(heroes.length)], rng.chance(40) ? 'REL_08' : null, seed)
  run.combatModePref = 'auto'
  for (let r = 1; r <= TOTAL_ROUNDS && !run.ended; r++) {
    playRound(run, quality)
    // contabilizar cartas vistas
    for (const c of run.board) if (c) stats.cardPlays[c.id] = (stats.cardPlays[c.id] || 0) + 1
    const hunt = isHuntRound(run)
    const bossInfo = bossForRound(run)
    const enemy = architectSide(`${seed}|foe${run.round}`, run.round, 1 + Math.floor(run.round / 3))
    const input = buildBattleInput(run, { enemy: hunt ? null : enemy, boss: bossInfo?.boss })
    const bt = new Battle(input)
    const res = await bt.run()
    const allyHp0 = run.board.reduce((s, c) => s + (c?.hp || 0), 0)
    const enemyHp0 = (hunt ? 50 : 7 * run.round) + 10
    applyResult(run, res, { hunt, dragonId: bossInfo?.dragonId, enemyStartHp: enemyHp0, allyStartHp: allyHp0 })
    stats.battles++
    if (res.winner === 'ally') stats.battlesAllyWins++
    stats.avgJumps += res.jumps
    if (res.capped) stats.capped++
    if (hunt && bossInfo) {
      const slot = run.round === 3 ? stats.huntR3 : run.round === 6 ? stats.huntR6 : stats.huntR9
      slot.n++
      if (res.winner === 'ally') slot.wins++
      const did = bossInfo.dragonId
      stats.dragonFights[did] = (stats.dragonFights[did] || 0) + 1
      if (res.winner === 'ally') stats.dragonWins[did] = (stats.dragonWins[did] || 0) + 1
    }
    for (const c of run.board) if (c && res.winner === 'ally') stats.cardWins[c.id] = (stats.cardWins[c.id] || 0) + 1
    if (!run.ended) nextRound(run)
  }
  stats.leagueRuns++
  stats.avgTrophies += run.trophies
  stats.avgFinalRound += run.round
  if (run.trophies >= 10) stats.leagueWins10++
  return run
}

async function main() {
  const quick = process.argv.includes('--quick')
  const stats = emptyStats()
  const t0 = Date.now()
  // 200 ligas (200+ partidas → winrate por carta)
  const leagueCount = quick ? 40 : 200
  for (let i = 0; i < leagueCount; i++) {
    await simulateLeague(`sim-liga-${i}`, stats, 3)
  }
  // 2000 combates: arquitecta vs arquitecta por seed batch
  const battleCount = quick ? 200 : 2000
  for (let i = 0; i < battleCount; i++) {
    const rng = new Rng(`sim-b-${i}`)
    const round = 1 + rng.int(10)
    const a = architectSide(`A${i}`, round, 3)
    const b = architectSide(`B${i}`, round, 3)
    const bt = new Battle({ seed: `sim-battle-${i}`, allyBoard: a.board, allySigils: a.sigils, allyHero: a.hero, allyRelic: a.relic, enemy: b, mode: 'auto' })
    const res = await bt.run()
    stats.battles++
    stats.avgJumps += res.jumps
    if (res.capped) stats.capped++
  }
  // 500 cacerías extra r3/r6/r9 (jugador medio por economía)
  const huntCount = quick ? 60 : 500
  for (let i = 0; i < huntCount; i++) {
    const rng = new Rng(`sim-h-${i}`)
    const round = [3, 6, 9][i % 3]
    const dragon = DRAGONS[i % 6].id
    // tablero medio según ronda (económica)
    const budget = { 3: 11, 6: 20, 9: 30 } as Record<number, number>
    const side = architectSide(`sim-hunt-${i}`, round, 3)
    const board = fillBoardByBudget(`sim-hunt-${i}|b`, budget[round] || 15)
    const mult = round === 3 ? 1.0 : round === 6 ? 1.45 : 2.0
    const bt = new Battle({ seed: `sim-hunt-${i}`, allyBoard: board, allySigils: side.sigils, allyHero: side.hero, allyRelic: side.relic, boss: { dragon, mult, round }, mode: 'auto' })
    const res = await bt.run()
    const slot = round === 3 ? stats.huntR3 : round === 6 ? stats.huntR6 : stats.huntR9
    slot.n++
    if (res.winner === 'ally') slot.wins++
  }
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
  console.log('=== SIMULACIÓN WYRMSAGA ===')
  console.log(`Combates totales: ${stats.battles} | capped: ${pct(stats.capped, stats.battles)}% | saltos medios: ${(stats.avgJumps / stats.battles).toFixed(1)}`)
  console.log(`Ligas: ${stats.leagueRuns} | trofeos≥10: ${pct(stats.leagueWins10, stats.leagueRuns)}% | trofeos medios: ${(stats.avgTrophies / stats.leagueRuns).toFixed(1)} | ronda final media: ${(stats.avgFinalRound / stats.leagueRuns).toFixed(1)}`)
  console.log(`CACERÍA r3: ${pct(stats.huntR3.wins, stats.huntR3.n)}% (n=${stats.huntR3.n})`)
  console.log(`CACERÍA r6: ${pct(stats.huntR6.wins, stats.huntR6.n)}% (n=${stats.huntR6.n})`)
  console.log(`CACERÍA r9: ${pct(stats.huntR9.wins, stats.huntR9.n)}% (n=${stats.huntR9.n})`)
  console.log('Dragones (ligas):', Object.fromEntries(DRAGONS.map((d) => [d.id, `${pct(stats.dragonWins[d.id] || 0, stats.dragonFights[d.id] || 0)}%`])))
  const top = Object.entries(stats.cardPlays)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([id, n]) => `${id}:${pct(stats.cardWins[id] || 0, n)}%`)
  console.log('Winrate por carta (top jugadas):', top.join(' '))
  console.log(`(${((Date.now() - t0) / 1000).toFixed(1)}s)`)
  return stats
}

function fillBoardByBudget(seed: string, budget: number): (CardInst | null)[] {
  const rng = new Rng(seed)
  const board: (CardInst | null)[] = Array(7).fill(null)
  let spent = 0
  let guard = 0
  while (spent < budget && guard++ < 30) {
    const pool = CARDS.filter((c) => c.cost <= Math.min(6, budget - spent))
    if (!pool.length) break
    const c = rng.pick(pool)
    const inst = makeCard(c.id)
    spent += c.cost
    const role = c.role
    const order = role === 'Soporte' ? [4, 5, 6, 1, 2, 0, 3] : [1, 2, 0, 3, 4, 5, 6]
    for (const s of order) {
      if (!board[s]) {
        board[s] = inst
        break
      }
    }
  }
  return board
}

if (process.argv[1] && process.argv[1].includes('sim.ts')) main()
export { fillBoardByBudget }
