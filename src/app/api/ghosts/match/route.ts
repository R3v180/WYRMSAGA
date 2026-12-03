import { getDb, weekKey } from '@/lib/db'
import { clientKey, rateLimit } from '@/lib/limit'

export const dynamic = 'force-dynamic'

/** matchmaking de fantasmas por cohorte y MMR cercano (doc 09/10) */
export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, 'match'), 30, 60_000)) return Response.json({ error: 'rate' }, { status: 429 })
  try {
    const body = (await req.json()) as { mmr?: number; token?: string }
    const mmr = Math.max(0, Math.min(4000, body.mmr ?? 1000))
    const { client, mode } = await getDb()
    const cohort = weekKey()
    const near = await client.wsGhost.findMany({
      where: { cohort, mmr: { gte: mmr - 150, lte: mmr + 150 } },
      orderBy: { createdAt: 'desc' },
      take: 12,
    })
    let pool = near
    if (!pool.length) {
      pool = await client.wsGhost.findMany({ where: { cohort }, orderBy: { createdAt: 'desc' }, take: 12 })
    }
    if (!pool.length) {
      pool = await client.wsGhost.findMany({ orderBy: { createdAt: 'desc' }, take: 12 })
    }
    if (!pool.length) return Response.json({ ghost: null, db: mode })
    const pick = pool[Math.floor(Math.random() * pool.length)]
    return Response.json({
      ghost: {
        id: pick.id,
        nick: pick.userNick,
        mmr: pick.mmr,
        snapshot: JSON.parse(pick.snapshot),
        targeting: JSON.parse(pick.targeting),
        combatMode: pick.combatMode,
      },
      db: mode,
    })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
