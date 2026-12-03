// WYRMSAGA — acceso a datos: Neon Postgres (primario) con fallback SQLite local (doc 10 §2)
import { PrismaClient } from '@prisma/client'
import { PrismaClient as LocalPrismaClient } from '@/generated/sqlite'
import { readFileSync, mkdirSync } from 'fs'
import { join } from 'path'

function neonUrlFromFile(): string | null {
  const fromEnv = process.env.DATABASE_URL
  if (fromEnv && fromEnv.startsWith('postgresql://')) return fromEnv
  try {
    const raw = readFileSync(join(process.cwd(), '.env'), 'utf8')
    const m = raw.match(/^DATABASE_URL=(.+)$/m)
    if (m && m[1].startsWith('postgresql://')) return m[1].trim()
  } catch {
    /* sin .env */
  }
  return null
}

type Mode = 'neon' | 'local'

let neon: PrismaClient | null = null
let local: LocalPrismaClient | null = null
let mode: Mode = 'local'
let probed = false
let neonFailedAt = 0
const NEON_RETRY_MS = 60_000

export interface Db {
  client: PrismaClient
  mode: Mode
}

function getNeon(): PrismaClient {
  if (!neon) {
    const url = neonUrlFromFile()
    if (!url) throw new Error('sin DATABASE_URL postgres')
    neon = new PrismaClient({ datasources: { db: { url } }, log: ['error'] })
  }
  return neon
}

// SQLite local: ruta absoluta al proyecto (portable entre máquinas). Crea db/ si falta.
const LITE_URL =
  process.env.DATABASE_URL_LITE || 'file:' + join(process.cwd(), 'db', 'wyrmsaga.db')

function getLocal(): LocalPrismaClient {
  if (!local) {
    try {
      mkdirSync(join(process.cwd(), 'db'), { recursive: true })
    } catch {
      /* ya existe */
    }
    local = new LocalPrismaClient({ datasources: { db: { url: LITE_URL } } })
  }
  return local
}

async function probe(): Promise<void> {
  if (probed) return
  probed = true
  try {
    const ctl = new Promise<never>((_, rej) => setTimeout(() => rej(new Error('timeout')), 5000))
    await Promise.race([getNeon().$queryRaw`SELECT 1`, ctl])
    mode = 'neon'
  } catch {
    mode = 'local'
    neonFailedAt = Date.now()
  }
}

/** devuelve la BD activa con circuit breaker (Neon → local) */
export async function getDb(): Promise<Db> {
  await probe()
  if (mode === 'neon' && Date.now() - neonFailedAt < 0) {
    /* noop */
  }
  if (mode === 'neon') {
    try {
      const ctl = new Promise<never>((_, rej) => setTimeout(() => rej(new Error('timeout')), 5000))
      await Promise.race([(getNeon() as PrismaClient).$queryRaw`SELECT 1`, ctl])
      return { client: getNeon(), mode: 'neon' }
    } catch {
      mode = 'local'
      neonFailedAt = Date.now()
    }
  } else if (Date.now() - neonFailedAt > NEON_RETRY_MS && probed) {
    // reintento periódico de Neon
    try {
      const ctl = new Promise<never>((_, rej) => setTimeout(() => rej(new Error('timeout')), 5000))
      await Promise.race([(getNeon() as PrismaClient).$queryRaw`SELECT 1`, ctl])
      mode = 'neon'
      return { client: getNeon(), mode: 'neon' }
    } catch {
      neonFailedAt = Date.now()
    }
  }
  return { client: getLocal() as unknown as PrismaClient, mode: 'local' }
}

export function currentMode(): Mode {
  return mode
}

export function weekKey(d = new Date()): string {
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
  const dayNum = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`
}

export function sanitizeNick(n: string): string {
  return n.replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 16)
}
