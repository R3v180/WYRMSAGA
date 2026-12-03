import { getDb, sanitizeNick } from '@/lib/db'
import { clientKey, rateLimit } from '@/lib/limit'

export const dynamic = 'force-dynamic'

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

/** GET: tablero del reto diario */
export async function GET(req: Request) {
  try {
    const day = new URL(req.url).searchParams.get('day') || today()
    const { client, mode } = await getDb()
    const rows = await client.wsDaily.findMany({ where: { day }, orderBy: [{ score: 'desc' }], take: 50 })
    return Response.json({
      day,
      db: mode,
      rows: rows.map((r) => ({ nick: sanitizeNick(r.nick || '?'), score: r.score, trophies: r.trophies, hunts: r.hunts, heroId: r.heroId })),
    })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}

/** POST: reportar resultado del reto diario */
export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, 'daily'), 20, 60_000)) return Response.json({ error: 'rate' }, { status: 429 })
  try {
    const body = (await req.json()) as { token?: string; nick?: string; score?: number; trophies?: number; hunts?: number; seed?: string; heroId?: string; practice?: boolean }
    if (!body.token) return Response.json({ error: 'auth' }, { status: 401 })
    if (body.practice) return Response.json({ ok: true, practice: true })
    const { client } = await getDb()
    const sess = await client.wsSession.findUnique({ where: { token: body.token } })
    if (!sess) return Response.json({ error: 'auth' }, { status: 401 })
    const user = await client.wsUser.findUnique({ where: { id: sess.userId } })
    if (!user) return Response.json({ error: 'auth' }, { status: 401 })
    const day = today()
    const score = Math.max(0, Math.min(999, body.score ?? 0))
    const existing = await client.wsDaily.findUnique({ where: { day_userId: { day, userId: user.id } } })
    const trophies = Math.max(0, Math.min(60, body.trophies ?? 0))
    const hunts = Math.max(0, Math.min(9, body.hunts ?? 0))
    if (!existing) {
      await client.wsDaily.create({ data: { day, userId: user.id, nick: sanitizeNick(body.nick || user.nick), score, trophies, hunts, seed: (body.seed || '').slice(0, 64), heroId: (body.heroId || '').slice(0, 12) } })
    } else if (score > existing.score) {
      await client.wsDaily.update({ where: { day_userId: { day, userId: user.id } }, data: { score, trophies, hunts, updatedAt: new Date() } })
    }
    return Response.json({ ok: true })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
