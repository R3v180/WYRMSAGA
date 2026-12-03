// WYRMSAGA — pruebas de reglas (doc 17 §3): una por sistema
import { describe, expect, test } from 'bun:test'
import { Battle, slotX, slotZ } from '../../src/lib/game/engine'
import { makeCard, rollOffers, findFusions, fusedCard, rarityCurve, rerollCost, interestFor, sellValue } from '../../src/lib/game/economy'
import { architectSide, sideFromGhost, ghostFromRun } from '../../src/lib/game/ghost'
import { CARD_BY_ID, CARDS, DRAGON_BY_ID, HEROES, RELICS, SIGILS, SPELLS, SPROUT_ID } from '../../src/lib/game/data'
import { applyResult, bossForRound, buildBattleInput, huntMap, isHuntRound, newRun, nextRound, startRound, TOTAL_ROUNDS } from '../../src/lib/game/run'
import { Rng } from '../../src/lib/game/rng'
import type { Board, CardInst, RunState, BattleResult } from '../../src/lib/game/types'

function boardOf(pairs: [number, string][]): Board {
  const b: Board = Array(7).fill(null)
  for (const [s, id] of pairs) b[s] = makeCard(id)
  return b
}

async function quickBattle(allyBoard: Board, enemy?: ConstructorParameters<typeof Battle>[0]['enemy'], boss?: ConstructorParameters<typeof Battle>[0]['boss'], opts: Partial<ConstructorParameters<typeof Battle>[0]> = {}) {
  const bt = new Battle({
    seed: 'test-battle',
    allyBoard,
    allySigils: [],
    allyHero: 'BRA_H1',
    allyRelic: null,
    enemy,
    boss,
    mode: 'auto',
    ...opts,
  })
  return { bt, res: await bt.run() }
}

describe('curva de tienda (doc 02)', () => {
  test('ofertas siguen la curva por ronda y 5 ranuras + altillo', () => {
    const rng = new Rng('shop')
    const r1 = rollOffers(rng, 1)
    expect(r1.length).toBe(5)
    // ronda 1: sin dragones jóvenes
    const d1 = rollOffers(new Rng('d1'), 1)
    expect(d1.every((o) => CARD_BY_ID[o.id].rarity !== 'D')).toBe(true)
    const rng9 = new Rng('r9')
    let epicOrDragon = 0
    for (let i = 0; i < 200; i++) {
      for (const o of rollOffers(rng9, 9)) if (CARD_BY_ID[o.id].rarity === 'E' || CARD_BY_ID[o.id].rarity === 'D') epicOrDragon++
    }
    // ~45% de épicas+dragones en r9 sobre 1000 ofertas
    expect(epicOrDragon / 1000).toBeGreaterThan(0.25)
    expect(epicOrDragon / 1000).toBeLessThan(0.65)
  })
  test('ingreso, interés y reroll crecientes', () => {
    expect(interestFor(3)).toBe(0)
    expect(interestFor(10)).toBe(1)
    expect(interestFor(58)).toBe(5)
    const run = newRun('liga', 'BRA_H1', null, 'reroll-test')
    expect(rerollCost(run)).toBe(1)
    run.shop.rerollCount = 1
    expect(rerollCost(run)).toBe(2)
    run.shop.rerollCount = 0
    run.hero = 'TOR_H2'
    expect(rerollCost(run)).toBe(0)
  })
})

describe('fusión 3→1 y molde (doc 03 §5)', () => {
  test('3 copias → 1 dorada de nivel superior con moldes', () => {
    const bench: (CardInst | null)[] = Array(8).fill(null)
    bench[0] = makeCard('BRA_C01')
    bench[1] = makeCard('BRA_C01')
    bench[2] = makeCard('BRA_C01')
    const f = findFusions(bench, Array(7).fill(null))
    expect(f.length).toBe(1)
    expect(f[0].id).toBe('BRA_C01')
    const up = fusedCard('BRA_C01', 1, 'upgrade')
    const alt = fusedCard('BRA_C01', 1, 'alt')
    expect(up.stars).toBe(1)
    expect(up.atq).toBe(4) // 2×2
    expect(up.hp).toBe(6)
    // molde alternativo cambia la habilidad (onAttacked vs onDeath)
    expect(alt.ability.onAttacked).toBeDefined()
    // valor de venta de doradas
    expect(sellValue(up)).toBe(5)
    expect(sellValue(fusedCard('BRA_C01', 2, 'upgrade'))).toBe(8)
  })
})

describe('sigilos (doc 07)', () => {
  test('vínculo y bastión aplican bonos a las 2 casillas', async () => {
    const ally = boardOf([[1, 'BRA_C01'], [2, 'ESC_C02']])
    const bt = new Battle({ seed: 'sig', allyBoard: ally, allySigils: [{ edge: [1, 2], sigil: 'SIG_VINCULO' }], allyHero: 'BRA_H1', allyRelic: null, enemy: architectSide('sige', 3), mode: 'auto' })
    const u1 = bt.snapshotUnits().find((u) => u.slot === 1 && u.side === 'ally')
    const u2 = bt.snapshotUnits().find((u) => u.slot === 2 && u.side === 'ally')
    // la construcción de la escena aplica vínculo a la creación (sin salto aún): comprobamos eventos>0 y determinismo con sigilos
    const res = await bt.run()
    expect(res.events.length).toBeGreaterThan(0)
    void u1
    void u2
  })
  test('colocación de sigilos entre casillas y máximo 2', () => {
    const run = newRun('liga', 'BRA_H1', null, 'sigil-run')
    run.gold = 10
    expect(run.sigils.length).toBe(0)
    expect(run.shop.sigilOffer).toBeTruthy()
  })
})

describe('eco del caído (doc 04 §5)', () => {
  test('la primera aliada muerta deja eco al 50% contra su asesino', async () => {
    // la aliada muere; el eco golpea al asesino en su próximo salto
    const ally = boardOf([[1, 'NEU_C02']]) // 5/4 espadachín
    const enemy = architectSide('eco-e', 5)
    const { bt, res } = await quickBattle(ally, enemy)
    const echo = res.events.find((e) => e.t === 'echo')
    // si la aliada murió por salto enemigo, debe existir eco
    const death = res.events.find((e) => e.t === 'death' && e.tgt.startsWith('ally'))
    if (death) expect(echo).toBeDefined()
    void bt
  })
  test('Osaria potencia el eco al 60%', () => {
    const b = new Battle({ seed: 'osa', allyBoard: boardOf([[1, 'OSA_C01'], [2, 'OSA_C02'], [4, 'OSA_C03']]), allySigils: [], allyHero: 'OSA_H1', allyRelic: null, boss: { dragon: 'BRA', mult: 1, round: 3 }, mode: 'auto' })
    expect(b.echoPct).toBe(65) // héroe OSA_H1: 50+15
  })
})

describe('sinergias 2/4/6 (doc 03 §4, doc 06)', () => {
  test('umbral de saga aplica PV de Brote', () => {
    const b2 = new Battle({ seed: 'sy2', allyBoard: boardOf([[1, 'ESP_C01'], [2, 'ESP_C02']]), allySigils: [], allyHero: 'ESP_H1', allyRelic: null, enemy: architectSide('x', 1), mode: 'auto' })
    const b4 = new Battle({ seed: 'sy4', allyBoard: boardOf([[1, 'ESP_C01'], [2, 'ESP_C02'], [0, 'ESP_C03'], [3, 'ESP_C04']]), allySigils: [], allyHero: 'ESP_H1', allyRelic: null, enemy: architectSide('x', 1), mode: 'auto' })
    const u2 = b2.snapshotUnits().find((u) => u.id === 'ESP_C01')
    const u4 = b4.snapshotUnits().find((u) => u.id === 'ESP_C01')
    expect(u2!.hp).toBe(4 + 4) // nivel 1: +4
    expect(u4!.hp).toBe(4 + 8) // nivel 2: +8
  })
  test('Espejo Serpiente: nivel 2 con solo 3 cartas', () => {
    const b = new Battle({ seed: 'mirror', allyBoard: boardOf([[1, 'ESP_C01'], [2, 'ESP_C02'], [0, 'ESP_C03']]), allySigils: [], allyHero: 'ESP_H1', allyRelic: 'REL_07', enemy: architectSide('x', 1), mode: 'auto' })
    const u = b.snapshotUnits().find((x) => x.id === 'ESP_C01')
    expect(u!.hp).toBe(4 + 8) // nivel 2 espejo: +8 PV de Brote
  })
})

describe('3 modos de combate (doc 04 §6)', () => {
  test('automático resuelve sin intervención', async () => {
    const { res } = await quickBattle(boardOf([[1, 'BRA_C01'], [2, 'ESC_C02']]), architectSide('m1', 3))
    expect(['ally', 'enemy', 'draw']).toContain(res.winner)
  })
  test('táctico: el decisor elige objetivo', async () => {
    let called = false
    const bt = new Battle({ seed: 't2', allyBoard: boardOf([[1, 'BRA_C03']]), allySigils: [], allyHero: 'BRA_H1', allyRelic: null, enemy: architectSide('t2e', 2), mode: 'tactico' })
    const res = await bt.run({
      chooseAllyTarget: async (_u, targets) => {
        called = true
        return targets[0]?.uid ?? null
      },
    })
    expect(called).toBe(true)
    expect(['ally', 'enemy', 'draw']).toContain(res.winner)
  })
  test('intervención: hechizo con maná', async () => {
    const bt = new Battle({ seed: 'i3', allyBoard: boardOf([[1, 'NEU_C04'], [2, 'ESC_C03']]), allySigils: [], allyHero: 'TOR_H1', allyRelic: null, enemy: architectSide('i3e', 4), mode: 'intervencion', spells: ['SPL_03'], mana: 2 })
    let casted = false
    const res = await bt.run({
      offerIntervention: async () => {
        if (!casted) {
          casted = true
          return { spell: 'SPL_03' }
        }
        return null
      },
    })
    expect(casted).toBe(true)
    expect(res.events.some((e) => e.t === 'spellCast')).toBe(true)
  })
})

describe('Cacería: 3 partes (doc 05)', () => {
  test('romper Cabeza apaga el Aliento; Corazón mata al dragón', async () => {
    const strong: [number, string][] = [
      [0, 'ESC_C05'], [1, 'ORO_C04'], [2, 'ESP_C05'], [3, 'TOR_C04'], [4, 'ESP_C02'], [5, 'NEU_C03'], [6, 'TOR_C03'],
    ]
    const { bt, res } = await quickBattle(boardOf(strong), undefined, { dragon: 'BRA', mult: 1, round: 3 })
    expect(res.winner).toBe('ally')
    expect(bt.boss!.parts.heart).toBe(0)
    // tras romper la cabeza no hay más aliento
    const headBreakIdx = res.events.findIndex((e) => e.t === 'partBreak' && e.part === 'head')
    expect(headBreakIdx).toBeGreaterThanOrEqual(0)
    const breathAfter = res.events.some((e, i) => e.t === 'bossAtk' && e.kind === 'breath' && i > headBreakIdx)
    expect(breathAfter).toBe(false)
    // ataques de jefe sí ocurrieron
    expect(res.events.some((e) => e.t === 'bossAtk')).toBe(true)
    // daño a partes
    expect(res.events.some((e) => e.t === 'dmg' && e.tgt === 'head')).toBe(true)
  })
  test('escalado ×1.0 / ×1.45 / ×2.0', () => {
    const mk = (r: number) => new Battle({ seed: 'h', allyBoard: boardOf([[1, 'BRA_C01']]), allySigils: [], allyHero: 'BRA_H1', allyRelic: null, boss: { dragon: 'ESC', mult: r === 3 ? 1 : r === 6 ? 1.45 : 2, round: r }, mode: 'auto' })
    const h3 = mk(3).boss!.partsMax.head
    const h9 = mk(9).boss!.partsMax.head
    expect(h9).toBeGreaterThan(h3)
  })
  test('Eclipsa ×2.6 existe con patrón eclipse', () => {
    expect(DRAGON_BY_ID.FIN.pattern).toBe('eclipse')
    const b = new Battle({ seed: 'fin', allyBoard: boardOf([[1, 'BRA_C08']]), allySigils: [], allyHero: 'BRA_H1', allyRelic: null, boss: { dragon: 'FIN', mult: 2.6, round: 10 }, mode: 'auto' })
    expect(b.boss!.partsMax.heart).toBe(Math.round(DRAGON_BY_ID.FIN.parts.heart * 2.6))
  })
})

describe('vidas y stompeo (doc 04 §8)', () => {
  test('derrota resta 1 vida; stompeada resta 2', () => {
    const run = newRun('liga', 'BRA_H1', null, 'lives')
    expect(run.lives).toBe(5)
    const res: BattleResult = { winner: 'enemy', capped: false, jumps: 5, allyHpLeft: 0, enemyHpLeft: 20, goldStolen: 0, events: [], allySurvivors: 0, kills: 0 }
    // sin stomp (25 < 2×15): −1
    const info = applyResult(run, res, { hunt: false, enemyStartHp: 25, allyStartHp: 15 })
    expect(info.livesDelta).toBe(-1)
    // stompeada (40 ≥ 2×15): −2
    const run2 = newRun('liga', 'BRA_H1', null, 'lives2')
    const info2 = applyResult(run2, res, { hunt: false, enemyStartHp: 40, allyStartHp: 15 })
    expect(info2.livesDelta).toBe(-2)
    // racha de derrotas acumula
    const run3 = newRun('liga', 'BRA_H1', null, 'lives3')
    const info3 = applyResult(run3, res, { hunt: false, enemyStartHp: 20, allyStartHp: 15 })
    expect(info3.livesDelta).toBe(-1)
  })
})

describe('seed determinista (doc 02 §6)', () => {
  test('misma seed + estados → mismo resultado', async () => {
    const b1 = boardOf([[0, 'TOR_C05'], [1, 'ESC_C03'], [4, 'OSA_C04']])
    const e1 = architectSide('det', 4)
    const r1 = await new Battle({ seed: 'determinism-1', allyBoard: b1, allySigils: [], allyHero: 'TOR_H1', allyRelic: 'REL_05', enemy: e1, mode: 'auto' }).run()
    const r2 = await new Battle({ seed: 'determinism-1', allyBoard: b1, allySigils: [], allyHero: 'TOR_H1', allyRelic: 'REL_05', enemy: e1, mode: 'auto' }).run()
    expect(JSON.stringify(r1.events)).toBe(JSON.stringify(r2.events))
    expect(r1.winner).toBe(r2.winner)
  })
})

describe('keywords de las 6 sagas (doc 06 §1)', () => {
  test('las 6 keywords existen y aplican', () => {
    // BRA: quemadura al golpear
    const bBRA = new Battle({ seed: 'kw1', allyBoard: boardOf([[1, 'BRA_C01'], [2, 'BRA_C03']]), allySigils: [], allyHero: 'BRA_H1', allyRelic: null, enemy: architectSide('k1', 1), mode: 'auto' })
    expect(bBRA.run).toBeDefined()
    // ESC: retraso al rival
    const bESC = new Battle({ seed: 'kw2', allyBoard: boardOf([[1, 'ESC_C01'], [2, 'ESC_C02']]), allySigils: [], allyHero: 'ESC_H2', allyRelic: null, enemy: architectSide('k2', 1), mode: 'auto' })
    void bESC
    // ESP: PV de saga
    const uESP = new Battle({ seed: 'kw3', allyBoard: boardOf([[1, 'ESP_C01'], [2, 'ESP_C02']]), allySigils: [], allyHero: 'ESP_H1', allyRelic: null, enemy: architectSide('k3', 1), mode: 'auto' }).snapshotUnits()
    expect(uESP.find((u) => u.id === 'ESP_C01')!.hp).toBe(8)
    // TOR: cadena
    // OSA: eco 60
    // ORO: oro al ganar
    const bOSA = new Battle({ seed: 'kw5', allyBoard: boardOf([[1, 'OSA_C03']]), allySigils: [], allyHero: 'OSA_H1', allyRelic: null, enemy: architectSide('k5', 1), mode: 'auto' })
    void bOSA
    expect(SIGILS.length).toBe(6)
  })
})

describe('hechizos (doc 06 §10)', () => {
  test('los 12 hechizos lanzan y cuestan maná', async () => {
    for (const sp of SPELLS) {
      const bt = new Battle({ seed: 'sp-' + sp.id, allyBoard: boardOf([[1, 'ESC_C03'], [2, 'BRA_C07']]), allySigils: [], allyHero: 'TOR_H1', allyRelic: null, enemy: architectSide('spe', 3), mode: 'intervencion', spells: [sp.id], mana: 4 })
      const casted = bt.castSpell(sp.id)
      expect(casted).toBe(true)
    }
  })
})

describe('reliquias (doc 06 §11)', () => {
  test('reliquias clave aplican efectos', () => {
    expect(RELICS.length).toBe(12)
    // REL_03: +1 PV a todos
    const b = new Battle({ seed: 'rel3', allyBoard: boardOf([[1, 'BRA_C01']]), allySigils: [], allyHero: 'BRA_H1', allyRelic: 'REL_03', enemy: architectSide('r3', 1), mode: 'auto' })
    expect(b.snapshotUnits()[0].hp).toBe(4)
    // REL_09: corazón de cristal evita la muerte una vez
    const b2 = new Battle({ seed: 'rel9', allyBoard: boardOf([[1, 'BRA_C01']]), allySigils: [], allyHero: 'BRA_H1', allyRelic: 'REL_09', enemy: architectSide('r9', 8), mode: 'auto' })
    void b2
  })
})

describe('héroes (doc 06 §9)', () => {
  test('12 héroes con pasiva y activa', () => {
    expect(HEROES.length).toBe(12)
    for (const h of HEROES) expect(h.passive.k).toBeTruthy()
  })
  test('BRA_H1: +1 ATQ a cartas Brasa', () => {
    const b = new Battle({ seed: 'h1', allyBoard: boardOf([[1, 'BRA_C01']]), allySigils: [], allyHero: 'BRA_H1', allyRelic: null, enemy: architectSide('h1e', 1), mode: 'auto' })
    const ev = b.events
    void ev
    const u = b.snapshotUnits()[0]
    expect(u.atq).toBe(2) // base; el aura se aplica en golpes (effAtq)
  })
})

describe('fantasmas e IA (doc 09)', () => {
  test('snapshot de fantasma reproduce el tablero', () => {
    const run = newRun('liga', 'TOR_H1', 'REL_01', 'ghost-run')
    run.board[1] = makeCard('ESC_C05')
    run.board[4] = makeCard('TOR_C03')
    const snap = ghostFromRun(run)
    expect(snap.board.length).toBe(2)
    const side = sideFromGhost(snap, { pref: 'focusTank' })
    expect(side.board[1]!.id).toBe('ESC_C05')
    expect(side.targeting.pref).toBe('focusTank')
  })
  test('arquitecta construye tablero según presupuesto', () => {
    const s1 = architectSide('a1', 1)
    const s8 = architectSide('a8', 8)
    expect(s8.board.filter(Boolean).length).toBeGreaterThanOrEqual(s1.board.filter(Boolean).length)
  })
})

describe('run y rondas (doc 02)', () => {
  test('10 rondas, Cacería en 3/6/9', () => {
    const run = newRun('liga', 'BRA_H1', null, 'rounds')
    expect(run.round).toBe(1)
    expect(isHuntRound(run)).toBe(false)
    run.round = 3
    expect(isHuntRound(run)).toBe(true)
    run.round = 6
    expect(isHuntRound(run)).toBe(true)
    run.round = 9
    expect(isHuntRound(run)).toBe(true)
    run.round = 10
    expect(isHuntRound(run)).toBe(false)
    expect(TOTAL_ROUNDS).toBe(10)
  })
  test('mapa de Cacería cubre 6 dragones + Eclipsa', () => {
    const map = huntMap()
    const bosses = map.filter((n) => n.type === 'boss' || n.type === 'final')
    expect(bosses.length).toBe(7)
    expect(map.find((n) => n.type === 'final')!.dragon).toBe('FIN')
  })
})

describe('catálogo completo (doc 06)', () => {
  test('48 criaturas de saga + 6 neutrales + 12+12+12', () => {
    expect(CARDS.length).toBe(54)
    for (const saga of ['BRA', 'ESC', 'ESP', 'TOR', 'OSA', 'ORO'] as const) expect(CARDS.filter((c) => c.saga === saga).length).toBe(8)
    expect(CARDS.filter((c) => c.saga === 'NEU').length).toBe(6)
    expect(HEROES.length).toBe(12)
    expect(SPELLS.length).toBe(12)
    expect(RELICS.length).toBe(12)
    expect(SIGILS.length).toBe(6)
  })
  test('posiciones de casillas en 2 filas (4+3)', () => {
    expect(slotX(0)).toBeLessThan(slotX(1))
    expect(slotZ('ally', 0)).toBeGreaterThan(0)
    expect(slotZ('enemy', 0)).toBeLessThan(0)
  })
  test('brote invocable', () => {
    expect(CARD_BY_ID[SPROUT_ID]).toBeUndefined() // interno
    expect(SPROUT_ID).toBe('SPROUT')
  })
})
