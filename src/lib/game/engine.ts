// WYRMSAGA — motor de combate determinista (docs 04, 05, 06, 07)
// Misma seed + mismos estados → mismo resultado. Emite eventos para el renderer.
import { Rng } from './rng'
import { CARD_BY_ID, DRAGON_BY_ID, HERO_BY_ID, RELIC_BY_ID, SIGIL_BY_ID, SPROUT_ID, sproutDef } from './data'
import type {
  Ability,
  AbilityEff,
  BattleEv,
  BattleResult,
  Board,
  CardInst,
  CombatMode,
  DragonDef,
  DragonPart,
  GhostTargeting,
  SigilPlaced,
  UnitCombat,
} from './types'

export const MAX_JUMPS = 60
export type { BattleResult } from './types'

export interface EnemySide {
  board: Board
  sigils: SigilPlaced[]
  hero: string
  relic: string | null
  targeting: GhostTargeting
  nick?: string
}

export interface BossSide {
  dragon: string
  mult: number
  round: number
  weakened?: boolean
}

export interface BattleInput {
  seed: string
  allyBoard: Board
  allySigils: SigilPlaced[]
  allyHero: string
  allyRelic: string | null
  enemy?: EnemySide
  boss?: BossSide
  mode: CombatMode
  spells?: string[]
  mana?: number
  gold?: number
  iaErrorPct?: number
  echoPct?: number
  initiativeBonus?: number
}

export interface BattleHooks {
  chooseAllyTarget?(u: UnitCombat, targets: UnitCombat[]): Promise<string | null>
  choosePart?(u: UnitCombat): Promise<DragonPart | null>
  offerIntervention?(u: UnitCombat): Promise<{ spell?: string; target?: string; hero?: boolean } | null>
}

/* ── posiciones compartidas con el renderer ── */
export function slotX(slot: number): number {
  return slot < 4 ? (slot - 1.5) * 1.32 : (slot - 4 - 1) * 1.32
}
export function slotZ(side: 'ally' | 'enemy', slot: number): number {
  return slot < 4 ? (side === 'ally' ? 0.55 : -0.55) : side === 'ally' ? 1.35 : -1.35
}
export function partPos(part: DragonPart): { x: number; z: number } {
  if (part === 'head') return { x: -1.15, z: -2.05 }
  if (part === 'wings') return { x: 0, z: -1.75 }
  return { x: 1.15, z: -2.05 }
}

const ROLE_BASE: Record<string, number> = { DPS: 50, Soporte: 44, Pesada: 36, Tanque: 32, Unica: 46 }
const RARITY_BONUS: Record<string, number> = { C: 0, R: 4, E: 8, D: 10, G: 12 }
const KW_OF_SAGA: Record<string, string> = { BRA: 'ardor', ESC: 'helada', ESP: 'brote', TOR: 'cadena', OSA: 'eco', ORO: 'botin' }
const SPELL_COST: Record<string, number> = { SPL_01: 2, SPL_02: 2, SPL_03: 1, SPL_04: 2, SPL_05: 2, SPL_06: 1, SPL_07: 1, SPL_08: 3, SPL_09: 2, SPL_10: 2, SPL_11: 1, SPL_12: 3 }

type U = UnitCombat & { pushImmune?: boolean; firstHitShieldN?: number }

export class Battle {
  rng: Rng
  events: BattleEv[] = []
  units = new Map<string, U>()
  order: string[] = []
  allyEchoPending: { atq: number; trigger: string; triggerDead: boolean } | null = null
  secondEchoAvailable = false
  echoPct = 50
  chainPctBoost = 0
  healsUp = 0
  goldStolen = 0
  goldEnd = 0
  goldSurvive = 0
  saqueoGold = 0
  botinWinGold = 0
  jumps = 0
  turns = 0
  capped = false
  ended = false
  winner: 'ally' | 'enemy' | 'draw' = 'draw'
  boss: null | {
    def: DragonDef
    parts: Record<DragonPart, number>
    partsMax: Record<DragonPart, number>
    mult: number
    atkCount: number
    marked: DragonPart | null
    minionUids: string[]
  } = null
  heroUsed = false
  mana: number
  private mode: CombatMode
  private hooks?: BattleHooks
  private spells: string[]
  private spellDiscountUsed = false
  private crystalUsed = false
  private iaErrorPct: number
  private enemyTargeting: GhostTargeting = { pref: 'default' }
  private allyKills = 0
  private sagaLvl: Record<'ally' | 'enemy', Record<string, number>> = { ally: {}, enemy: {} }
  private allySigils: SigilPlaced[]
  private enemySigils: SigilPlaced[]
  private chispaUsed = new Set<string>()
  private firstAllyJumpDone = false
  private firstEnemyJumpDone = false
  private lastKiller: U | null = null
  private readonly input: BattleInput

  constructor(input: BattleInput) {
    this.input = input
    this.rng = new Rng(input.seed + '|combat')
    this.echoPct = input.echoPct ?? 50
    this.mode = input.mode
    this.spells = [...(input.spells || [])]
    this.mana = input.mana ?? 2
    this.iaErrorPct = input.iaErrorPct ?? 0
    this.allySigils = input.allySigils
    this.enemySigils = input.enemy?.sigils || []
    this.setup()
  }

  /* ── setup ── */
  private mkUnit(side: 'ally' | 'enemy', card: CardInst, slot: number): U {
    const def = CARD_BY_ID[card.id]
    const initiative = (ROLE_BASE[def?.role || 'DPS'] || 50) + (RARITY_BONUS[def?.rarity || 'C'] || 0) + card.atq + this.rng.int(3) + (this.input.initiativeBonus || 0)
    return {
      uid: `${side}${slot}.${card.id}.${this.units.size}`,
      side,
      slot,
      card,
      shield: 0,
      atqBuff: 0,
      hpBuff: 0,
      burn: 0,
      delaySlots: 0,
      frozenTurns: 0,
      silencedTurns: 0,
      taunt: false,
      initiative,
      firstJump: true,
      firstHitTaken: true,
      revivedOnce: false,
      dead: false,
    }
  }

  private setup() {
    this.input.allyBoard.forEach((c, i) => {
      if (c) {
        const u = this.mkUnit('ally', c, i)
        this.units.set(u.uid, u)
      }
    })
    if (this.input.enemy) {
      this.enemyTargeting = this.input.enemy.targeting || { pref: 'default' }
      this.input.enemy.board.forEach((c, i) => {
        if (c) {
          const u = this.mkUnit('enemy', c, i)
          this.units.set(u.uid, u)
        }
      })
    }
    if (this.input.boss) {
      const d = DRAGON_BY_ID[this.input.boss.dragon]
      const m = this.input.boss.mult * (this.input.boss.weakened ? 0.45 : 1)
      const r = (n: number) => Math.max(1, Math.round(n * m))
      this.boss = {
        def: d,
        parts: { head: r(d.parts.head), wings: r(d.parts.wings), heart: r(d.parts.heart) },
        partsMax: { head: r(d.parts.head), wings: r(d.parts.wings), heart: r(d.parts.heart) },
        mult: m,
        atkCount: 0,
        marked: null,
        minionUids: [],
      }
    }
    this.applyStartEffects()
    this.order = Array.from(this.units.values())
      .sort((a, b) => b.initiative - a.initiative || a.uid.localeCompare(b.uid))
      .map((u) => u.uid)
  }

  private heroOf(side: 'ally' | 'enemy'): string {
    return side === 'ally' ? this.input.allyHero : this.input.enemy?.hero || ''
  }

  private relicOf(side: 'ally' | 'enemy'): string | null {
    return side === 'ally' ? this.input.allyRelic : this.input.enemy?.relic || null
  }

  private relicHas(k: string, side: 'ally' | 'enemy'): boolean {
    const r = this.relicOf(side)
    return !!r && RELIC_BY_ID[r]?.k === k
  }

  private sagaLevel(side: 'ally' | 'enemy', saga: string): number {
    return this.sagaLvl[side][saga] || 0
  }

  private applyStartEffects() {
    for (const side of ['ally', 'enemy'] as const) {
      const board: Board = side === 'ally' ? this.input.allyBoard : this.input.enemy?.board || []
      const counts: Record<string, number> = {}
      for (const c of board) {
        if (!c) continue
        const d = CARD_BY_ID[c.id]
        if (!d || d.saga === 'NEU' || d.saga === 'FIN') continue
        counts[d.saga] = (counts[d.saga] || 0) + 1
      }
      const mirror3 = this.relicHas('mirrorKeyword', side)
      for (const [saga, n] of Object.entries(counts)) {
        let lvl = n >= 6 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0
        if (mirror3 && n >= 3 && lvl < 2) lvl = 2
        this.sagaLvl[side][saga] = lvl
        if (lvl <= 0) continue
        const kw = KW_OF_SAGA[saga]
        for (const u of Array.from(this.units.values())) {
          if (u.side !== side) continue
          const d = CARD_BY_ID[u.card.id]
          if (!d || d.saga !== saga) continue
          if (kw === 'brote') {
            const hp = lvl === 1 ? 4 : 8
            u.card = { ...u.card, hp: u.card.hp + hp }
            u.hpBuff += hp
            if (lvl === 3) u.atqBuff += 1
          }
        }
        if (kw === 'eco') {
          if (side === 'ally') {
            this.echoPct = lvl >= 1 ? 60 : this.echoPct
            this.secondEchoAvailable = lvl >= 2
          }
        }
      }
      // héroe
      const hero = this.heroOf(side)
      if (hero === 'ESC_H1') {
        const foes = Array.from(this.units.values()).filter((u) => u.side !== side)
        const first = foes.sort((a, b) => b.initiative - a.initiative)[0]
        if (first) {
          const v = first
          v.initiative -= 1
        }
      }
      if (hero === 'ESP_H1' && side === 'ally') this.healsUp = 1
      if (hero === 'TOR_H1' && side === 'ally') this.chainPctBoost = 10
      if (hero === 'OSA_H1' && side === 'ally') this.echoPct = 65
      if (hero === 'ESC_H2')
        for (const u of Array.from(this.units.values())) {
          const d = CARD_BY_ID[u.card.id]
          if (u.side === side && d?.role === 'Tanque') u.card = { ...u.card, hp: u.card.hp + 2 }
        }
      if (this.relicHas('allHp', side))
        for (const u of Array.from(this.units.values())) if (u.side === side) u.card = { ...u.card, hp: u.card.hp + 1 }
    }
    // oro → atq (héroe Vesper / capitán)
    const gold = this.input.gold ?? 0
    for (const u of Array.from(this.units.values())) {
      const d = CARD_BY_ID[u.card.id]
      if (this.heroOf(u.side) === 'ORO_H2' && gold >= 8) u.atqBuff += 2
      if (d?.id === 'ORO_C06' && u.side === 'ally' && gold >= 10) u.atqBuff += 2
      // efectos onEnter
      this.applyEff(u, u.card.ability?.onEnter || [], null)
    }
    // auras
    for (const u of Array.from(this.units.values())) this.applyAura(u)
    // helada: primer salto rival retrasado
    for (const side of ['ally', 'enemy'] as const) {
      const lvl = this.sagaLevel(side, 'ESC')
      if (lvl <= 0) continue
      const foes = Array.from(this.units.values()).filter((x) => x.side !== side).sort((a, b) => b.initiative - a.initiative)
      if (lvl >= 3) {
        if (foes[0]) foes[0].frozenTurns = 1
        if (foes[1]) foes[1].delaySlots += 4
      } else if (foes[0]) foes[0].delaySlots += lvl === 2 ? 4 : 2
    }
    // sigilos vínculo / bastión
    for (const [sigs, side] of [
      [this.allySigils, 'ally'],
      [this.enemySigils, 'enemy'],
    ] as [SigilPlaced[], 'ally' | 'enemy'][]) {
      for (const s of sigs) {
        const k = SIGIL_BY_ID[s.sigil]?.k
        const u1 = this.unitAt(side, s.edge[0])
        const u2 = this.unitAt(side, s.edge[1])
        if (k === 'vinculo') {
          if (u1) u1.atqBuff += 1
          if (u2) u2.atqBuff += 1
        }
        if (k === 'bastion') {
          if (u1) u1.card = { ...u1.card, hp: u1.card.hp + 2 }
          if (u2) u2.card = { ...u2.card, hp: u2.card.hp + 2 }
        }
      }
    }
  }

  private applyAura(u: U) {
    const ab = this.abilityOf(u)
    if (!ab?.aura) return
    for (const e of ab.aura) {
      switch (e.t) {
        case 'atqAdjacent':
          for (const v of this.adjacent(u.side, u.slot)) v.atqBuff += e.n || 1
          break
        case 'atqSaga':
          for (const v of Array.from(this.units.values())) if (v.side === u.side && CARD_BY_ID[v.card.id]?.saga === e.saga) v.atqBuff += e.n || 1
          break
        case 'initiativeAdjacent':
          for (const v of this.adjacent(u.side, u.slot)) v.initiative += e.n || 1
          break
        case 'echoBoost':
          if (u.side === 'ally') this.echoPct = Math.min(100, this.echoPct + (e.n || 10))
          break
        case 'chainSaga':
          if (u.side === 'ally') this.chainPctBoost = Math.max(this.chainPctBoost, e.pct || 30)
          break
      }
    }
  }

  private removeAuras(dead: U) {
    const ab = dead.card.ability
    if (!ab?.aura) return
    for (const e of ab.aura) {
      if (e.t === 'atqAdjacent') for (const v of this.adjacent(dead.side, dead.slot)) v.atqBuff -= e.n || 1
      if (e.t === 'atqSaga')
        for (const v of Array.from(this.units.values())) if (v.side === dead.side && CARD_BY_ID[v.card.id]?.saga === e.saga) v.atqBuff -= e.n || 1
      if (e.t === 'initiativeAdjacent') for (const v of this.adjacent(dead.side, dead.slot)) v.initiative -= e.n || 1
    }
  }

  private abilityOf(u: U): Ability | null {
    if (u.silencedTurns > 0) return null
    const ab = u.card.ability
    return ab && Object.keys(ab).length ? ab : null
  }

  private unitAt(side: 'ally' | 'enemy', slot: number): U | undefined {
    return Array.from(this.units.values()).find((u) => u.side === side && u.slot === slot && !u.dead)
  }

  private adjacent(side: 'ally' | 'enemy', slot: number): U[] {
    const out: U[] = []
    const row = slot < 4 ? [0, 1, 2, 3] : [4, 5, 6]
    const i = row.indexOf(slot)
    if (i > 0) {
      const l = this.unitAt(side, row[i - 1])
      if (l) out.push(l)
    }
    if (i < row.length - 1) {
      const r = this.unitAt(side, row[i + 1])
      if (r) out.push(r)
    }
    const cross = slot < 4 ? slot + 4 : slot - 4
    const cu = this.unitAt(side, cross)
    if (cu) out.push(cu)
    return out.filter(Boolean) as U[]
  }

  private foesOf(side: 'ally' | 'enemy'): U[] {
    return Array.from(this.units.values()).filter((x) => x.side !== side && !x.dead)
  }

  private alliesOf(side: 'ally' | 'enemy'): U[] {
    return Array.from(this.units.values()).filter((x) => x.side === side && !x.dead)
  }

  /* ── efectos ── */
  private applyEff(u: U, effs: AbilityEff[], source: U | null) {
    for (const e of effs) this.applyEffOne(u, e, source)
  }

  private applyEffOne(u: U, e: AbilityEff, source: U | null) {
    const side = u.side
    switch (e.t) {
      case 'shieldSelf':
        u.shield += e.n || 2
        this.emit({ t: 'shield', tgt: u.uid, n: e.n || 2 })
        break
      case 'shieldAlly': {
        const a = this.alliesOf(side).sort((a, b) => b.card.hp - a.card.hp)[0]
        if (a) {
          a.shield += e.n || 1
          this.emit({ t: 'shield', tgt: a.uid, n: e.n || 1 })
        }
        break
      }
      case 'healAlly':
      case 'healWounded': {
        const a = this.alliesOf(side).sort((a, b) => a.card.hp - b.card.hp)[0]
        if (a) {
          const n = (e.n || 2) + this.healsUp
          a.card = { ...a.card, hp: Math.min(a.card.hp + n, a.card.hpMax + a.hpBuff) }
          this.emit({ t: 'heal', tgt: a.uid, n })
        }
        break
      }
      case 'freezeEnemy': {
        const f = this.foesOf(side).sort((a, b) => b.initiative - a.initiative)[0]
        if (f) {
          f.frozenTurns = Math.max(f.frozenTurns, e.s || 1)
          this.emit({ t: 'freeze', tgt: f.uid })
        }
        break
      }
      case 'tauntSelf':
        u.taunt = true
        this.emit({ t: 'taunt', tgt: u.uid })
        break
      case 'pushImmune':
        u.pushImmune = true
        break
      case 'firstHitShield':
        u.firstHitShieldN = e.n || 2
        break
      case 'silenceEnemy': {
        const pool = this.foesOf(side).sort((a, b) => b.initiative - a.initiative)
        const f = pool[0]
        if (f) {
          f.silencedTurns = e.s || 1
          this.emit({ t: 'silence', tgt: f.uid })
        }
        break
      }
      case 'hpSaga':
        for (const a of this.alliesOf(side)) if (CARD_BY_ID[a.card.id]?.saga === e.saga) a.card = { ...a.card, hp: a.card.hp + (e.n || 3) }
        break
      case 'atqRandomAlly': {
        const a = this.rng.pick(this.alliesOf(side))
        if (a) {
          a.atqBuff += e.n || 1
          this.emit({ t: 'buffAtq', tgt: a.uid, n: e.n || 1, dur: 0 })
        }
        break
      }
      case 'summonSprout':
        this.summonSprout(side)
        break
      case 'selfEcho': {
        if (source && !source.dead) {
          const n = Math.max(1, Math.round((u.card.atq * (e.pct || 40)) / 100))
          this.emit({ t: 'echo', from: u.uid, tgt: source.uid, n })
          this.damage(source, n, 'chain')
        }
        break
      }
      case 'dmgNearest': {
        const f = this.nearestFoe(side, u.slot)
        if (f) {
          this.emit({ t: 'dmg', tgt: f.uid, n: e.n || 1, kind: 'burn' })
          this.damage(f, e.n || 1, 'burn')
        }
        break
      }
      case 'dmgAdjacentEnemies': {
        for (const f of this.foesOf(side).slice(0, 2)) {
          this.emit({ t: 'dmg', tgt: f.uid, n: e.n || 2, kind: 'wave' })
          this.damage(f, e.n || 2, 'wave')
        }
        break
      }
    }
  }

  private summonSprout(side: 'ally' | 'enemy') {
    if (this.boss && side === 'enemy' && this.boss.minionUids.filter((id) => !this.units.get(id)?.dead).length >= 2) return
    const taken = new Set(this.alliesOf(side).map((u) => u.slot))
    const free = [0, 1, 2, 3, 4, 5, 6].filter((s) => !taken.has(s))
    if (!free.length) return
    const slot = this.rng.pick(free)
    const def = sproutDef(side)
    const inst: CardInst = { uid: `sp${this.rng.int(1e9)}`, id: SPROUT_ID, stars: 0, ability: {}, atq: def.atq, hp: def.hp, hpMax: def.hp, cost: 1 }
    const u = this.mkUnit(side, inst, slot)
    u.initiative = 30
    this.units.set(u.uid, u)
    this.order.push(u.uid)
    if (this.boss && side === 'enemy') this.boss.minionUids.push(u.uid)
    this.emit({ t: 'summon', side, id: SPROUT_ID, slot })
  }

  private nearestFoe(side: 'ally' | 'enemy', slot: number): U | undefined {
    const foes = this.foesOf(side)
    if (!foes.length) return undefined
    return foes.sort((a, b) => Math.abs(a.slot - slot) - Math.abs(b.slot - slot) || a.slot - b.slot)[0]
  }

  private emit(ev: BattleEv) {
    this.events.push(ev)
  }

  /* ── daño y muerte ── */
  private damage(t: U, n: number, kind: 'hit' | 'burn' | 'wave' | 'chain' | 'poison' = 'hit'): boolean {
    if (t.dead || n <= 0) return false
    let dmg = n
    if (t.firstHitShieldN !== undefined && t.firstHitTaken) {
      dmg = Math.max(0, dmg - t.firstHitShieldN)
      t.firstHitShieldN = undefined
    }
    if (dmg <= 0) return false
    if (t.side === 'ally' && this.relicHas('crystalHeart', 'ally') && !this.crystalUsed && t.card.hp - dmg <= 0) {
      this.crystalUsed = true
      t.card = { ...t.card, hp: 1 }
      this.emit({ t: 'shield', tgt: t.uid, n: 1 })
      return false
    }
    if (t.shield > 0) {
      const absorbed = Math.min(t.shield, dmg)
      t.shield -= absorbed
      dmg -= absorbed
      if (dmg <= 0) return false
    }
    t.card = { ...t.card, hp: t.card.hp - dmg }
    if (this.sagaLevel(t.side, 'BRA') >= 3 && kind === 'hit') t.atqBuff += 2
    if (t.card.hp <= 0) {
      this.kill(t)
      return true
    }
    return false
  }

  private damagePart(part: DragonPart, n: number) {
    if (!this.boss) return
    let d = n
    if (this.relicHas('huntMark', 'ally') && this.boss.marked === part) d += RELIC_BY_ID.REL_10.n || 3
    this.boss.parts[part] = Math.max(0, this.boss.parts[part] - d)
    this.emit({ t: 'dmg', tgt: part, n: d })
    if (this.boss.parts[part] <= 0) {
      this.emit({ t: 'partBreak', part })
      if (part === 'heart') {
        this.emit({ t: 'bossState', st: 4 })
        this.finish('ally')
      }
    }
  }

  private kill(t: U) {
    t.dead = true
    this.emit({ t: 'death', tgt: t.uid })
    if (t.side === 'enemy') this.allyKills++
    // eco del caído: la primera aliada (o segunda con Osaria)
    if (t.side === 'ally') {
      if (!this.allyEchoPending) {
        this.allyEchoPending = { atq: t.card.atq, trigger: this.lastKiller?.uid || '', triggerDead: false }
      } else if (this.secondEchoAvailable) {
        this.secondEchoAvailable = false
        this.allyEchoPending = { atq: t.card.atq, trigger: this.lastKiller?.uid || '', triggerDead: false }
      }
    }
    // efectos onDeath
    this.applyEff(t, t.card.ability?.onDeath || [], this.lastKiller)
    // sigilo espejo
    for (const [sigs, side] of [
      [this.allySigils, 'ally'],
      [this.enemySigils, 'enemy'],
    ] as [SigilPlaced[], 'ally' | 'enemy'][]) {
      for (const s of sigs) {
        if (SIGIL_BY_ID[s.sigil]?.k !== 'espejo' || t.side !== side) continue
        if (!s.edge.includes(t.slot)) continue
        const other = s.edge.find((x) => x !== t.slot)
        if (other === undefined) continue
        const ou = this.unitAt(side, other)
        if (ou) {
          ou.shield += 3
          this.emit({ t: 'shield', tgt: ou.uid, n: 3 })
        }
      }
    }
    if (this.allyEchoPending && this.allyEchoPending.trigger === t.uid) this.allyEchoPending.triggerDead = true
    this.removeAuras(t)
  }

  /* ── selección de objetivo ── */
  private pickTarget(u: U): U | null {
    let foes = this.foesOf(u.side)
    if (!foes.length) return null
    if (this.iaErrorPct > 0 && this.rng.chance(this.iaErrorPct)) return this.rng.pick(foes)
    const pref = u.side === 'enemy' ? this.enemyTargeting.pref : 'default'
    const taunts = foes.filter((f) => f.taunt)
    let pool = taunts.length ? taunts : foes
    const ab = this.abilityOf(u)
    const flying = ab?.target === 'flying'
    if (!flying) {
      const front = pool.filter((f) => f.slot < 4)
      if (front.length) pool = front
    }
    if (pref === 'focusSupport') {
      const sup = pool.filter((f) => CARD_BY_ID[f.card.id]?.role === 'Soporte')
      if (sup.length) return sup.sort((a, b) => a.card.hp - b.card.hp)[0]
    }
    if (pref === 'focusTank') {
      const tnk = pool.filter((f) => CARD_BY_ID[f.card.id]?.role === 'Tanque')
      if (tnk.length) return tnk.sort((a, b) => a.card.hp - b.card.hp)[0]
    }
    const atq = this.effAtq(u)
    // 1) matar si ATQ ≥ PV
    const killable = pool.filter((f) => atq >= f.card.hp)
    if (killable.length) return killable.sort((a, b) => a.card.hp - b.card.hp)[0]
    // 2) amenazas Pesadas / DPS
    const threats = pool.filter((f) => ['Pesada', 'DPS'].includes(CARD_BY_ID[f.card.id]?.role || ''))
    if (threats.length) pool = threats
    // 3) menor PV
    return pool.sort((a, b) => a.card.hp - b.card.hp)[0]
  }

  private autoPart(): DragonPart {
    if (!this.boss) return 'heart'
    if (this.boss.parts.head > 0) return 'head'
    if (this.boss.parts.wings > 0) return 'wings'
    return 'heart'
  }

  private effAtq(u: U): number {
    let atq = u.card.atq + u.atqBuff
    const d = CARD_BY_ID[u.card.id]
    if (d?.role === 'Pesada' && this.relicHas('heavyAtq', u.side)) atq += RELIC_BY_ID.REL_11.n || 1
    if (d?.saga === 'BRA' && this.heroOf(u.side) === 'BRA_H1') atq += 1
    if (d?.role === 'Soporte' && this.heroOf(u.side) === 'OSA_H2') atq += 1
    if (u.side === 'ally' && this.heroOf('ally') === 'ORO_H2' && (this.input.gold ?? 0) >= 8) atq += 2
    return Math.max(0, atq)
  }

  /* ── el salto ── */
  private async doJump(u: U, hooks?: BattleHooks): Promise<void> {
    const ab = this.abilityOf(u)
    const hx = slotX(u.slot)
    const hz = slotZ(u.side, u.slot)
    // chispa (sigilo): +2 ATQ en este salto
    const chispaEdge = this.sigilsOf(u.side).find((s) => {
      if (SIGIL_BY_ID[s.sigil]?.k !== 'chispa') return false
      if (!s.edge.includes(u.slot)) return false
      if (this.chispaUsed.has(s.edge.join('-'))) return false
      const other = s.edge.find((x) => x !== u.slot)
      const ou = other !== undefined ? this.unitAt(u.side, other) : undefined
      return !!ou
    })
    if (chispaEdge) u.atqBuff += 2
    // bonus de primer salto
    let bonusFirst = 0
    if (u.firstJump) {
      for (const e of ab?.onJump || []) {
        if (e.t === 'firstJumpAtq') bonusFirst += e.n || 2
        if (e.t === 'ifFirstAtq') {
          if (u.side === 'ally' && !this.firstAllyJumpDone) bonusFirst += e.n || 1
          if (u.side === 'enemy' && !this.firstEnemyJumpDone) bonusFirst += e.n || 1
        }
      }
      if (u.side === 'ally' && !this.firstAllyJumpDone && this.relicHas('firstJumpAtq', 'ally')) bonusFirst += 2
    }
    // elegir objetivo / parte
    let target: U | null = null
    let part: DragonPart | null = null
    const bossMinions = this.boss ? this.foesOf('ally') : []
    if (u.side === 'ally' && this.boss && bossMinions.length === 0) {
      if (hooks?.choosePart && this.mode === 'tactico') part = (await hooks.choosePart(u)) || this.autoPart()
      else part = this.autoPart()
    } else {
      let tid: string | null = null
      if (u.side === 'ally' && hooks?.chooseAllyTarget && this.mode === 'tactico') {
        tid = await hooks.chooseAllyTarget(u, this.foesOf(u.side))
      }
      target = tid ? this.units.get(tid) || this.pickTarget(u) : this.pickTarget(u)
      if (ab?.target === 'lowest' || ab?.target === 'flying') {
        const foes = this.foesOf(u.side)
        if (foes.length) target = foes.sort((a, b) => a.card.hp - b.card.hp)[0]
      }
      if (!target) return
    }
    // salto especial (reemplaza)
    const special = ab?.onJump?.find((e) => ['breath', 'breathDelay', 'lightning3', 'spectralBreath'].includes(e.t))
    if (special && ab?.replaceJump) {
      const tx = part ? partPos(part).x : target ? slotX(target.slot) : hx
      const tz = part ? partPos(part).z : target ? slotZ(target.side, target.slot) : hz
      this.emit({ t: 'jump', u: u.uid, tgt: part || (target?.uid ?? 'none'), hx, hz, tx, tz })
      if (this.boss && !bossMinions.length && part) {
        this.damagePart(part, this.effAtq(u) + bonusFirst)
      } else {
        this.executeSpecial(u, special)
      }
      this.endJump(u, chispaEdge)
      return
    }
    // salto normal
    let atq = this.effAtq(u) + bonusFirst
    if (this.boss && u.side === 'ally') {
      if (CARD_BY_ID[u.card.id]?.id === 'NEU_C06') atq += 3
    }
    if (this.relicHas('dragonAtq', u.side) && CARD_BY_ID[u.card.id]?.rarity === 'D') atq += 1
    if (part) {
      const p = partPos(part)
      this.emit({ t: 'jump', u: u.uid, tgt: part, hx, hz, tx: p.x, tz: p.z })
      this.damagePart(part, atq)
    } else if (target) {
      const tx = slotX(target.slot)
      const tz = slotZ(target.side, target.slot)
      this.emit({ t: 'jump', u: u.uid, tgt: target.uid, hx, hz, tx, tz })
      let dmg = atq
      for (const e of ab?.onJump || []) if (e.t === 'vsWounded' && target.card.hp < target.card.hpMax + target.hpBuff) dmg += e.n || 2
      let absorbed = 0
      if (ab?.onJump?.some((e) => e.t === 'pierce') && target.shield > 0) {
        absorbed = Math.min(target.shield, 1)
        target.shield -= absorbed
      }
      this.lastKiller = u
      this.hitResolve(u, target, dmg, absorbed)
      // ciervo: cura tras su salto
      for (const e of ab?.onJump || []) if (e.t === 'healWounded') this.applyEffOne(u, e, null)
    }
    this.endJump(u, chispaEdge)
  }

  private endJump(u: U, chispaEdge: SigilPlaced | undefined) {
    if (chispaEdge) {
      u.atqBuff -= 2
      this.chispaUsed.add(chisraKey(chispaEdge))
    }
    u.firstJump = false
    if (u.side === 'ally') this.firstAllyJumpDone = true
    else this.firstEnemyJumpDone = true
  }

  private sigilsOf(side: 'ally' | 'enemy'): SigilPlaced[] {
    return side === 'ally' ? this.allySigils : this.enemySigils
  }

  private executeSpecial(u: U, e: AbilityEff) {
    const foes = this.foesOf(u.side).sort((a, b) => b.initiative - a.initiative)
    switch (e.t) {
      case 'breath': {
        for (const t of foes.slice(0, 2)) {
          this.lastKiller = u
          this.emit({ t: 'dmg', tgt: t.uid, n: e.n || 3, kind: 'burn' })
          this.hitResolve(u, t, e.n || 3, 0)
        }
        break
      }
      case 'breathDelay': {
        for (const t of foes.slice(0, 3)) {
          this.emit({ t: 'dmg', tgt: t.uid, n: e.n || 4, kind: 'burn' })
          this.hitResolve(u, t, e.n || 4, 0)
          if (!t.dead) {
            t.delaySlots += 2
            this.emit({ t: 'delay', tgt: t.uid, slots: 2 })
          }
        }
        break
      }
      case 'lightning3': {
        const base = e.n || 4
        foes.slice(0, 3).forEach((t, i) => {
          this.emit({ t: 'dmg', tgt: t.uid, n: base - i, kind: 'chain' })
          this.hitResolve(u, t, base - i, 0)
        })
        break
      }
      case 'spectralBreath': {
        for (const t of foes.slice(0, 2)) {
          this.emit({ t: 'dmg', tgt: t.uid, n: e.n || 3, kind: 'burn' })
          this.hitResolve(u, t, e.n || 3, 0)
        }
        const t2 = foes[0]
        if (t2) {
          this.emit({ t: 'echo', from: u.uid, tgt: t2.uid, n: Math.round(u.card.atq / 2) })
          this.hitResolve(u, t2, Math.round(u.card.atq / 2), 0)
        }
        break
      }
    }
  }

  private hitResolve(u: U, target: U, dmg: number, preAbsorbed = 0): boolean {
    this.lastKiller = u
    const ab = this.abilityOf(u)
    const killed = this.damage(target, dmg, 'hit')
    this.emit({ t: 'hit', u: u.uid, tgt: target.uid, n: dmg, absorbed: preAbsorbed, killed })
    if (killed) {
      for (const e of ab?.onKill || []) {
        if (e.t === 'stealGold') {
          this.goldStolen += e.n || 2
          this.emit({ t: 'stealGold', n: e.n || 2 })
        }
      }
    }
    if (!target.dead) {
      for (const e of ab?.onHit || []) {
        if (e.t === 'delayTarget') {
          target.delaySlots += e.s || 2
          this.emit({ t: 'delay', tgt: target.uid, slots: e.s || 2 })
        }
        if (e.t === 'chain') this.chainBounce(u, target, dmg, e)
      }
      // cadena de saga para cualquier carta TOR
      if (CARD_BY_ID[u.card.id]?.saga === 'TOR' && !ab?.onHit?.some((e) => e.t === 'chain')) {
        const lvl = this.sagaLevel(u.side, 'TOR')
        if (lvl >= 1) this.chainBounce(u, target, dmg, { t: 'chain', pct: lvl === 1 ? 25 : 40 })
      }
      // ardor nivel 1: quemadura al golpear
      if (this.sagaLevel(u.side, 'BRA') >= 1) {
        target.burn += 1
        this.emit({ t: 'burn', tgt: target.uid, n: 1 })
      }
    }
    // sigilo helada menor
    for (const [sigs, side] of [
      [this.allySigils, 'ally'],
      [this.enemySigils, 'enemy'],
    ] as [SigilPlaced[], 'ally' | 'enemy'][]) {
      for (const s of sigs) {
        if (SIGIL_BY_ID[s.sigil]?.k !== 'heladaMenor') continue
        if (u.side !== side) continue
        if (target.side !== side && [s.edge[0], s.edge[1]].includes(target.slot)) {
          target.delaySlots += 1
          this.emit({ t: 'delay', tgt: target.uid, slots: 1 })
        }
      }
    }
    // onAttacked del objetivo
    const tAb = this.abilityOf(target)
    if (tAb?.onAttacked && !u.dead) {
      for (const e of tAb.onAttacked) {
        if (e.t === 'burnAttacker') {
          u.burn += e.n || 1
          this.emit({ t: 'burn', tgt: u.uid, n: e.n || 1 })
        }
        if (e.t === 'retaliate') {
          this.emit({ t: 'dmg', tgt: u.uid, n: e.n || 1, kind: 'chain' })
          this.damage(u, e.n || 1, 'chain')
        }
        if (e.t === 'delayAttacker') {
          u.delaySlots += e.s || 1
          this.emit({ t: 'delay', tgt: u.uid, slots: e.s || 1 })
        }
      }
    }
    // pesadas: empuje + onda
    const role = CARD_BY_ID[u.card.id]?.role
    if (role === 'Pesada') {
      if (this.boss && u.side === 'ally') {
        for (const m of this.boss.minionUids.map((id) => this.units.get(id)!).filter((m) => m && !m.dead)) {
          this.emit({ t: 'dmg', tgt: m.uid, n: 1, kind: 'wave' })
          this.damage(m, 1, 'wave')
        }
      } else if (!target.pushImmune && !target.dead) {
        this.pushUnit(target, u.side === 'ally' ? 1 : -1)
        const waveEff = ab?.onJump?.find((e) => e.t === 'wave')
        const wave = Math.max(1, Math.round((dmg * (waveEff?.pct || 20)) / 100))
        for (const nb of this.adjacent(target.side, target.slot)) {
          this.emit({ t: 'dmg', tgt: nb.uid, n: wave, kind: 'wave' })
          this.damage(nb, wave, 'wave')
        }
      }
    }
    // eco del caído golpea al asesino al terminar su salto
    if (this.allyEchoPending && u.side === 'enemy' && (this.allyEchoPending.trigger === u.uid || this.allyEchoPending.triggerDead)) {
      const n = Math.max(1, Math.round((this.allyEchoPending.atq * this.echoPct) / 100))
      this.emit({ t: 'echo', from: 'eco', tgt: u.uid, n })
      this.damage(u, n, 'chain')
      this.allyEchoPending = null
    }
    return killed
  }

  private chainBounce(u: U, target: U, dmg: number, e: AbilityEff) {
    const pct = (e.pct || 40) + (u.side === 'ally' ? this.chainPctBoost : 0)
    const bounced = Math.round((dmg * pct) / 100)
    if (bounced <= 0) return
    const others = this.foesOf(u.side).filter((x) => x.uid !== target.uid)
    if (!others.length) return
    const lvl = this.sagaLevel(u.side, 'TOR')
    if ((e.t === 'chain' && lvl >= 3) || (e.t === 'chain' && (e.n === 1 || e.pct === 100) && lvl >= 3)) {
      for (const b of others.slice(0, 2)) {
        const half = Math.max(1, Math.round(bounced / 2))
        this.emit({ t: 'dmg', tgt: b.uid, n: half, kind: 'chain' })
        this.damage(b, half, 'chain')
      }
    } else {
      const b = this.rng.pick(others)
      this.emit({ t: 'dmg', tgt: b.uid, n: bounced, kind: 'chain' })
      this.damage(b, bounced, 'chain')
    }
  }

  private pushUnit(t: U, dir: 1 | -1) {
    void dir
    const front = t.slot < 4
    if (front) {
      const backMap: Record<number, number> = { 0: 4, 1: 5, 2: 6, 3: 6 }
      const b = backMap[t.slot]
      if (!this.unitAt(t.side, b)) {
        t.slot = b
        this.emit({ t: 'push', tgt: t.uid, dir })
        return
      }
    }
    const row = front ? [0, 1, 2, 3] : [4, 5, 6]
    const i = row.indexOf(t.slot)
    for (const toward of [i + 1, i - 1]) {
      if (toward >= 0 && toward < row.length && !this.unitAt(t.side, row[toward])) {
        t.slot = row[toward]
        this.emit({ t: 'push', tgt: t.uid, dir })
        return
      }
    }
  }

  /* ── hechizos ── */
  spellCost(id: string): number {
    let c = SPELL_COST[id] || 2
    if (this.relicHas('spellDiscount', 'ally') && !this.spellDiscountUsed && c > 1) {
      this.spellDiscountUsed = true
      c -= 1
    }
    return c
  }

  get spellsLeft(): string[] {
    return this.spells
  }

  castSpell(id: string, targetUid?: string): boolean {
    if (!this.spells.includes(id)) return false
    const cost = this.spellCost(id)
    if (this.mana < cost) return false
    this.mana -= cost
    this.spells = this.spells.filter((s, i) => i !== this.spells.indexOf(id))
    this.emit({ t: 'spellCast', id })
    const ally = this.alliesOf('ally')
    const foes = this.foesOf('ally')
    const tgt = targetUid ? this.units.get(targetUid) : undefined
    switch (id) {
      case 'SPL_01':
      case 'SPL_08': {
        const t = tgt || foes.sort((a, b) => a.card.hp - b.card.hp)[0]
        if (t) {
          const n = id === 'SPL_01' ? 5 : 8
          this.emit({ t: 'dmg', tgt: t.uid, n })
          this.damage(t, n, 'hit')
        }
        break
      }
      case 'SPL_02':
        for (const f of foes) {
          f.delaySlots += 2
          this.emit({ t: 'delay', tgt: f.uid, slots: 2 })
        }
        break
      case 'SPL_03': {
        const t = tgt || ally.sort((a, b) => a.card.hp - b.card.hp)[0]
        if (t) {
          t.card = { ...t.card, hp: Math.min(t.card.hp + 4 + this.healsUp, t.card.hpMax + t.hpBuff) }
          this.emit({ t: 'heal', tgt: t.uid, n: 4 + this.healsUp })
        }
        break
      }
      case 'SPL_04': {
        const t3 = [tgt, ...foes.filter((f) => f.uid !== tgt?.uid)].filter(Boolean).slice(0, 3) as U[]
        t3.forEach((t, i) => {
          const n = 3 - i
          this.emit({ t: 'dmg', tgt: t.uid, n, kind: 'chain' })
          this.damage(t, n, 'chain')
        })
        break
      }
      case 'SPL_05': {
        const t = foes.sort((a, b) => b.initiative - a.initiative)[0]
        if (t) {
          this.emit({ t: 'echo', from: 'spirit', tgt: t.uid, n: 3 })
          this.damage(t, 3, 'chain')
        }
        break
      }
      case 'SPL_06':
        this.goldEnd += 2
        this.emit({ t: 'gold', n: 2 })
        break
      case 'SPL_07': {
        const t = tgt || ally[0]
        if (t) {
          t.shield += 5
          this.emit({ t: 'shield', tgt: t.uid, n: 5 })
        }
        break
      }
      case 'SPL_09':
        if (tgt) void this.doJump(tgt)
        break
      case 'SPL_10':
        for (const f of foes) {
          f.burn += 2
          this.emit({ t: 'burn', tgt: f.uid, n: 2 })
          this.emit({ t: 'dmg', tgt: f.uid, n: 2, kind: 'poison' })
          this.damage(f, 2, 'poison')
        }
        break
      case 'SPL_11':
        for (const a of ally) {
          a.atqBuff += 2
          this.emit({ t: 'buffAtq', tgt: a.uid, n: 2, dur: 1 })
        }
        break
      case 'SPL_12': {
        const dr = ally.find((a) => CARD_BY_ID[a.card.id]?.rarity === 'D')
        if (dr) {
          dr.atqBuff += 4
          this.emit({ t: 'buffAtq', tgt: dr.uid, n: 4, dur: 1 })
        }
        break
      }
    }
    return true
  }

  heroActiveOnce(): boolean {
    if (this.heroUsed) return false
    this.heroUsed = true
    this.emit({ t: 'heroActive', id: this.input.allyHero })
    const ally = this.alliesOf('ally')
    const foes = this.foesOf('ally')
    switch (this.input.allyHero) {
      case 'BRA_H1':
        for (const t of foes.slice(0, 2)) {
          this.emit({ t: 'dmg', tgt: t.uid, n: 4 })
          this.damage(t, 4, 'hit')
        }
        break
      case 'BRA_H2':
        if (ally[0]) {
          ally[0].shield += 4
          this.emit({ t: 'shield', tgt: ally[0].uid, n: 4 })
        }
        break
      case 'ESC_H1': {
        const t = foes[0]
        if (t) {
          t.frozenTurns = Math.max(t.frozenTurns, 1)
          this.emit({ t: 'freeze', tgt: t.uid })
        }
        break
      }
      case 'ESC_H2':
        for (const a of ally.filter((a) => a.slot < 4)) {
          a.shield += 3
          this.emit({ t: 'shield', tgt: a.uid, n: 3 })
        }
        break
      case 'ESP_H1': {
        const a = ally.sort((a, b) => a.card.hp - b.card.hp)[0]
        if (a) {
          a.card = { ...a.card, hp: Math.min(a.card.hp + 5 + this.healsUp, a.card.hpMax + a.hpBuff) }
          this.emit({ t: 'heal', tgt: a.uid, n: 5 + this.healsUp })
        }
        break
      }
      case 'ESP_H2':
        this.summonSprout('ally')
        break
      case 'TOR_H1': {
        const t = foes[0]
        if (t) {
          this.emit({ t: 'dmg', tgt: t.uid, n: 6 })
          this.damage(t, 6, 'hit')
        }
        break
      }
      case 'TOR_H2': {
        const a = ally.sort((a, b) => b.card.atq - a.card.atq)[0]
        if (a) void this.doJump(a)
        break
      }
      case 'OSA_H1': {
        const dead = Array.from(this.units.values()).find((u) => u.side === 'ally' && u.dead)
        if (dead) {
          dead.dead = false
          dead.card = { ...dead.card, hp: 2 }
          this.emit({ t: 'revive', tgt: dead.uid })
        }
        break
      }
      case 'OSA_H2': {
        const t = foes[0]
        if (t) {
          t.frozenTurns = Math.max(t.frozenTurns, 1)
          this.emit({ t: 'freeze', tgt: t.uid })
        }
        break
      }
      case 'ORO_H1': {
        const n = Math.min(5, Math.floor((this.input.gold ?? 0) / 10))
        this.goldEnd += n
        this.emit({ t: 'gold', n })
        break
      }
      case 'ORO_H2':
        this.goldEnd += 3
        this.emit({ t: 'gold', n: 3 })
        break
    }
    return true
  }

  /* ── ataque del dragón ── */
  private bossAttack() {
    if (!this.boss) return
    const b = this.boss
    b.atkCount++
    const allies = this.alliesOf('ally')
    if (!allies.length) {
      this.finish('enemy')
      return
    }
    const atk = this.input.boss?.weakened ? 2 : Math.max(2, Math.round(b.def.atk * Math.min(2, b.mult)))
    // ataques disponibles: romper Cabeza apaga el Aliento; romper Alas apaga el Barrido
    const avail: ('breath' | 'sweep' | 'bite')[] = []
    if (b.parts.head > 0) avail.push('breath')
    if (b.parts.wings > 0) avail.push('sweep')
    avail.push('bite')
    const kind: 'breath' | 'sweep' | 'sig' | 'bite' = avail[b.atkCount % avail.length]
    if (kind === 'breath' && b.parts.head > 0) {
      const tg = this.rng.shuffle(allies).slice(0, b.def.breathTargets)
      this.emit({ t: 'bossAtk', kind: 'breath', tgts: tg.map((t) => t.uid), n: atk })
      for (const t of tg) {
        this.emit({ t: 'dmg', tgt: t.uid, n: atk, kind: 'burn' })
        this.damage(t, atk, 'hit')
        if (b.def.pattern === 'burn' && !t.dead) {
          t.burn += 1
          this.emit({ t: 'burn', tgt: t.uid, n: 1 })
        }
        if (b.def.pattern === 'freeze' && !t.dead) {
          t.delaySlots += 1
          this.emit({ t: 'delay', tgt: t.uid, slots: 1 })
        }
      }
      if (b.def.pattern === 'eclipse') for (const t of tg) this.damage(t, 1, 'burn')
    } else if (kind === 'sweep' && b.parts.wings > 0) {
      const front = allies.filter((u) => u.slot < 4)
      const tg = front.length ? front.slice(0, 3) : allies.slice(0, 2)
      const sweepDmg = Math.max(1, atk - 1)
      this.emit({ t: 'bossAtk', kind: 'sweep', tgts: tg.map((t) => t.uid), n: sweepDmg })
      for (const t of tg) {
        this.emit({ t: 'dmg', tgt: t.uid, n: sweepDmg, kind: 'wave' })
        this.damage(t, sweepDmg, 'hit')
        if (!t.dead && !t.pushImmune) this.pushUnit(t, 1)
      }
    } else if (kind === 'bite') {
      const t = allies.sort((a, b2) => b2.card.atq - a.card.atq)[0]
      this.emit({ t: 'bossAtk', kind: 'sweep', tgts: t ? [t.uid] : [], n: atk + 1 })
      if (t) {
        this.emit({ t: 'dmg', tgt: t.uid, n: atk + 1 })
        this.damage(t, atk + 1, 'hit')
      }
    } else {
      this.emit({ t: 'bossAtk', kind: 'sig', tgts: [], n: 0 })
      switch (b.def.pattern) {
        case 'burn':
          for (const u of allies.filter((u) => u.slot === 0 || u.slot === 3)) {
            this.emit({ t: 'dmg', tgt: u.uid, n: 1, kind: 'burn' })
            this.damage(u, 1, 'burn')
          }
          break
        case 'freeze': {
          const t = allies.sort((a, b2) => a.card.hp - b2.card.hp)[0]
          if (t) t.frozenTurns = Math.max(t.frozenTurns, 1)
          break
        }
        case 'sprout':
          this.summonSprout('enemy')
          break
        case 'chain':
          for (const t of this.rng.shuffle(allies).slice(0, 2)) {
            this.emit({ t: 'dmg', tgt: t.uid, n: 3, kind: 'chain' })
            this.damage(t, 3, 'chain')
          }
          break
        case 'stealEcho': {
          this.allyEchoPending = null
          const t = this.rng.pick(allies)
          if (t) t.delaySlots += 2
          break
        }
        case 'stealGold': {
          this.goldStolen += 1
          this.emit({ t: 'stealGold', n: 1 })
          const t = this.rng.pick(allies)
          if (t) {
            this.emit({ t: 'dmg', tgt: t.uid, n: 2 })
            this.damage(t, 2, 'hit')
          }
          break
        }
        case 'eclipse':
          for (const t of this.rng.shuffle(allies).slice(0, 3)) {
            this.emit({ t: 'dmg', tgt: t.uid, n: Math.max(1, atk - 1) })
            this.damage(t, Math.max(1, atk - 1), 'hit')
          }
          break
      }
    }
    // estado visual B1..B4
    const total = b.parts.head + b.parts.wings + b.parts.heart
    const totalMax = b.partsMax.head + b.partsMax.wings + b.partsMax.heart
    const pct = total / totalMax
    const st: 1 | 2 | 3 | 4 = b.parts.heart <= 0 ? 4 : pct <= 0.33 ? 3 : pct <= 0.66 ? 2 : 1
    this.emit({ t: 'bossState', st })
  }

  private finish(winner: 'ally' | 'enemy' | 'draw') {
    if (this.ended) return
    this.ended = true
    this.winner = winner
    this.emit({ t: 'end', winner, cap: this.capped })
  }

  /* ── bucle principal ── */
  async run(hooks?: BattleHooks): Promise<BattleResult> {
    this.hooks = hooks
    let idx = 0
    while (!this.ended && this.jumps < MAX_JUMPS && this.turns < MAX_JUMPS * 2) {
      const living = this.order.map((id) => this.units.get(id)!).filter((u) => u && !u.dead)
      if (!living.length) {
        // destrucción mutua: gana la defensa (doc 04)
        this.finish('enemy')
        break
      }
      const u = living[idx % living.length]
      idx++
      this.turns++
      if (this.boss) {
        if (this.alliesOf('ally').length === 0) {
          this.finish('enemy')
          break
        }
        if (this.boss.parts.heart <= 0) break
      } else {
        const anyAlly = this.alliesOf('ally').length > 0
        const anyEnemy = this.foesOf('ally').length > 0
        if (!anyAlly || !anyEnemy) {
          this.finish(anyAlly ? 'ally' : 'enemy')
          break
        }
      }
      if (u.delaySlots > 0) {
        u.delaySlots--
        this.emit({ t: 'skip', tgt: u.uid })
        continue
      }
      if (u.frozenTurns > 0) {
        u.frozenTurns--
        this.emit({ t: 'freeze', tgt: u.uid })
        continue
      }
      if (u.burn > 0) {
        const burnDmg = u.burn + (this.sagaLevel(u.side === 'ally' ? 'enemy' : 'ally', 'BRA') >= 2 ? 1 : 0)
        this.emit({ t: 'dmg', tgt: u.uid, n: burnDmg, kind: 'burn' })
        this.damage(u, burnDmg, 'burn')
        u.burn = Math.max(0, u.burn - 1)
        if (u.dead || this.ended) continue
      }
      // pausas del jugador: intervención (hechizo/activa) y táctico (objetivo)
      if (u.side === 'ally' && this.mode === 'intervencion' && hooks?.offerIntervention) {
        const act = await hooks.offerIntervention(u)
        if (act?.spell) this.castSpell(act.spell, act.target)
        else if (act?.hero) this.heroActiveOnce()
      }
      this.jumps++
      await this.doJump(u, hooks)
      if (u.silencedTurns > 0) u.silencedTurns--
      if (this.boss) {
        const cadence = this.input.boss && this.input.boss.round <= 3 ? 4 : this.input.boss && this.input.boss.round <= 6 ? 5 : 6
        if (this.jumps % cadence === 0) this.bossAttack()
      }
      if (this.ended) break
    }
    if (!this.ended) {
      this.capped = true
      const allyHp = this.alliesOf('ally').reduce((s, u) => s + u.card.hp, 0)
      const enemyHp = this.boss
        ? this.boss.parts.head + this.boss.parts.wings + this.boss.parts.heart
        : this.foesOf('ally').reduce((s, u) => s + u.card.hp, 0)
      // empate exacto → gana la defensa (Liga) / fallo parcial (Cacería)
      this.finish(allyHp > enemyHp ? 'ally' : 'enemy')
    }
    // botín: supervivientes y sigilo saqueo
    for (const u of Array.from(this.units.values())) {
      if (u.side === 'ally' && !u.dead) for (const e of u.card.ability?.onSurvive || []) if (e.t === 'goldSurvive') this.goldSurvive += e.n || 1
    }
    for (const s of this.allySigils) {
      if (SIGIL_BY_ID[s.sigil]?.k !== 'saqueo') continue
      const u1 = this.unitAt('ally', s.edge[0])
      const u2 = this.unitAt('ally', s.edge[1])
      if (u1 && u2) this.saqueoGold += 1
    }
    if (this.winner === 'ally' && this.sagaLevel('ally', 'ORO') >= 1) this.botinWinGold += 1
    return {
      winner: this.winner,
      capped: this.capped,
      jumps: this.jumps,
      allyHpLeft: this.alliesOf('ally').reduce((s, u) => s + u.card.hp, 0),
      enemyHpLeft: this.boss
        ? this.boss.parts.head + this.boss.parts.wings + this.boss.parts.heart
        : this.foesOf('ally').reduce((s, u) => s + u.card.hp, 0),
      goldStolen: this.goldStolen,
      events: this.events,
      allySurvivors: this.alliesOf('ally').length,
      kills: this.allyKills,
    }
  }

  snapshotUnits() {
    return Array.from(this.units.values()).map((u) => ({
      uid: u.uid,
      side: u.side,
      slot: u.slot,
      id: u.card.id,
      stars: u.card.stars,
      hp: u.card.hp,
      hpMax: u.card.hpMax,
      atq: u.card.atq,
      shield: u.shield,
      dead: u.dead,
    }))
  }
}

function chisraKey(s: SigilPlaced): string {
  return s.edge.join('-')
}

export { HERO_BY_ID }
