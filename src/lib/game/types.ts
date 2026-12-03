// WYRMSAGA — tipos núcleo del juego (docs 02–07)
export type SagaId = 'BRA' | 'ESC' | 'ESP' | 'TOR' | 'OSA' | 'ORO' | 'NEU' | 'FIN'
export type Rarity = 'C' | 'R' | 'E' | 'D' | 'G'
export type Role = 'Tanque' | 'DPS' | 'Soporte' | 'Pesada' | 'Unica'
export type SlotKey = number // 0..6 → 0-3 delantera, 4-6 trasera

export interface AbilityEff {
  t: string
  n?: number
  pct?: number
  to?: string
  saga?: SagaId
  dur?: number
  s?: number
}
export interface Ability {
  onEnter?: AbilityEff[]
  onDeath?: AbilityEff[]
  onAttacked?: AbilityEff[]
  onHit?: AbilityEff[]
  onJump?: AbilityEff[]
  replaceJump?: boolean
  aura?: AbilityEff[]
  onCombatStart?: AbilityEff[]
  onKill?: AbilityEff[]
  onSell?: AbilityEff[]
  onSurvive?: AbilityEff[]
  shop?: AbilityEff[]
  target?: 'lowest' | 'flying' | 'first' | 'default'
}

export interface CardDef {
  id: string
  saga: SagaId
  rarity: Rarity
  cost: number
  atq: number
  hp: number
  role: Role
  ability: Ability
  nameEs: string
  nameEn: string
  loreEs: string
  loreEn: string
}

export interface HeroDef {
  id: string
  saga: SagaId
  nameEs: string
  nameEn: string
  passive: { descEs: string; descEn: string; k: string; n?: number; s?: number; saga?: SagaId }
  active: { descEs: string; descEn: string; k: string; n?: number; saga?: SagaId }
  loreEs: string
  loreEn: string
}

export interface SpellDef {
  id: string
  cost: number
  nameEs: string
  nameEn: string
  descEs: string
  descEn: string
  eff: AbilityEff[]
  targeting: 'enemy' | 'ally' | 'allEnemies' | 'allAllies' | 'none' | 'dragonAlly'
}

export interface RelicDef {
  id: string
  nameEs: string
  nameEn: string
  descEs: string
  descEn: string
  k: string
  n?: number
}

export interface SigilDef {
  id: string
  nameEs: string
  nameEn: string
  descEs: string
  descEn: string
  k: string
  n?: number
  s?: number
}

export interface DragonDef {
  id: SagaId
  nameEs: string
  nameEn: string
  loreEs: string
  loreEn: string
  pattern: string
  parts: { head: number; wings: number; heart: number }
  atk: number
  breathTargets: number
}

export interface CardInst {
  uid: string
  id: string
  stars: 0 | 1 | 2
  ability: Ability
  atq: number
  hp: number
  hpMax: number
  cost: number
}

export type Board = (CardInst | null)[] // 7
export type Bench = (CardInst | null)[] // 8

export interface SigilPlaced {
  edge: [SlotKey, SlotKey]
  sigil: string
}

export type GameMode = 'liga' | 'caceria' | 'diario' | 'locura' | 'entrenamiento' | 'duelo' | 'directo' | 'tutorial'
export type CombatMode = 'auto' | 'tactico' | 'intervencion'

export interface ShopItem {
  kind: 'card' | 'sigil'
  id: string
  price: number
  pinned: boolean
}

export interface ShopState {
  offers: ShopItem[]
  attic: { id: string; price: number }
  rerollCount: number
  freeRerollsLeft: number
  sigilOffer: string
}

export interface RunState {
  mode: GameMode
  seed: string
  round: number
  gold: number
  lives: number
  trophies: number
  hero: string
  relic: string | null
  bench: Bench
  board: Board
  sigils: SigilPlaced[]
  shop: ShopState
  lossStreak: number
  huntsWon: number
  dragonsSlain: string[]
  spells: string[]
  mana: number
  combatModePref: CombatMode
  locuraMutators: string[]
  caceria: { node: number; failures: number; maxFailures: number; visited: number[] } | null
  dailyDone: boolean
  duelCode: string | null
  wins: number
  kills: number
  ended: boolean
  lastResult: null | {
    winner: boolean
    round: number
    trophies: number
    goldEarned: number
    hunts: number
    reward?: { kind: 'card' | 'relic' | 'gold'; id?: string; n?: number }
    seed: string
    reason: string
  }
}

export interface GhostSnapshot {
  hero: string
  relic: string | null
  board: { id: string; stars: 0 | 1 | 2; slot: number }[]
  sigils: SigilPlaced[]
  version: string
}

export interface GhostTargeting {
  pref: 'default' | 'focusSupport' | 'focusTank'
}

export interface UnitCombat {
  uid: string
  side: 'ally' | 'enemy'
  slot: SlotKey
  card: CardInst
  shield: number
  atqBuff: number
  hpBuff: number
  burn: number
  delaySlots: number
  frozenTurns: number
  silencedTurns: number
  taunt: boolean
  initiative: number
  firstJump: boolean
  firstHitTaken: boolean
  revivedOnce: boolean
  dead: boolean
}

export type DragonPart = 'head' | 'wings' | 'heart'

export interface BossCombat {
  dragon: DragonDef
  mult: number
  parts: { head: number; wings: number; heart: number }
  partsMax: { head: number; wings: number; heart: number }
  breathActive: boolean
  sweepActive: boolean
  pattern: string
  atkCount: number
  minions: UnitCombat[]
}

export type BattleEv =
  | { t: 'jump'; u: string; tgt: string | DragonPart; hx: number; hz: number; tx: number; tz: number }
  | { t: 'hit'; u: string; tgt: string | DragonPart; n: number; absorbed: number; killed: boolean }
  | { t: 'dmg'; tgt: string | DragonPart; n: number; kind?: 'burn' | 'wave' | 'chain' | 'poison' }
  | { t: 'heal'; tgt: string; n: number }
  | { t: 'shield'; tgt: string; n: number }
  | { t: 'buffAtq'; tgt: string; n: number; dur: number }
  | { t: 'push'; tgt: string; dir: 1 | -1 }
  | { t: 'burn'; tgt: string; n: number }
  | { t: 'freeze'; tgt: string }
  | { t: 'delay'; tgt: string; slots: number }
  | { t: 'skip'; tgt: string }
  | { t: 'death'; tgt: string; hero?: string }
  | { t: 'echo'; from: string; tgt: string; n: number }
  | { t: 'summon'; side: 'ally' | 'enemy'; id: string; slot: number }
  | { t: 'silence'; tgt: string }
  | { t: 'stealGold'; n: number }
  | { t: 'gold'; n: number }
  | { t: 'bossAtk'; kind: 'breath' | 'sweep' | 'sig'; tgts: string[]; n: number }
  | { t: 'bossState'; st: 1 | 2 | 3 | 4 }
  | { t: 'partBreak'; part: DragonPart }
  | { t: 'taunt'; tgt: string }
  | { t: 'revive'; tgt: string }
  | { t: 'spellCast'; id: string }
  | { t: 'heroActive'; id: string }
  | { t: 'end'; winner: 'ally' | 'enemy' | 'draw'; cap?: boolean }

export interface BattleResult {
  winner: 'ally' | 'enemy' | 'draw'
  capped: boolean
  jumps: number
  allyHpLeft: number
  enemyHpLeft: number
  goldStolen: number
  events: BattleEv[]
  allySurvivors: number
  kills: number
}
