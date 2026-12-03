import { getDb, sanitizeNick, weekKey } from '@/lib/db'
import { clientKey, rateLimit } from '@/lib/limit'

export const dynamic = 'force-dynamic'

const MAX_GHOST_KB = 40

export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, 'publish'), 20, 60_000)) return Response.json({ error: 'rate' }, { status: 429 })
  try {
    const body = (await req.json()) as {
      token?: string
      nick?: string
      mmr?: number
      snapshot?: unknown
      targeting?: unknown
      combatMode?: string
      trophies?: number
      wins?: number
      hunts?: number
    }
    if (!body.token || !body.snapshot) return Response.json({ error: 'bad' }, { status: 400 })
    const snap = JSON.stringify(body.snapshot)
    if (snap.length > MAX_GHOST_KB * 1024) return Response.json({ error: 'too-big' }, { status: 413 })
    const { client } = await getDb()
    const sess = await client.wsSession.findUnique({ where: { token: body.token } })
    if (!sess || sess.expiresAt < new Date()) return Response.json({ error: 'auth' }, { status: 401 })
    const user = await client.wsUser.findUnique({ where: { id: sess.userId } })
    if (!user) return Response.json({ error: 'auth' }, { status: 401 })
    if (user.ghostOptOut) return Response.json({ ok: true, optOut: true })
    const targeting = JSON.stringify(body.targeting || { pref: 'default' })
    await client.wsGhost.create({
      data: {
        userId: user.id,
        userNick: sanitizeNick(body.nick || user.nick),
        cohort: weekKey(),
        mmr: Math.max(0, Math.min(4000, body.mmr ?? user.mmr)),
        snapshot: snap,
        targeting,
        combatMode: body.combatMode || 'auto',
        rulesVersion: 'wyrmsaga-v1.0',
        wins: Math.max(0, body.wins ?? 0),
        losses: Math.max(0, (body.trophies ?? 0) < 0 ? 1 : 0),
      },
    })
    // ladder de cohorte
    const cohort = weekKey()
    const existing = await client.wsLadder.findUnique({ where: { cohort_userId: { cohort, userId: user.id } } })
    const trophies = Math.max(0, body.trophies ?? 0)
    if (!existing) {
      await client.wsLadder.create({
        data: { cohort, userId: user.id, nick: sanitizeNick(body.nick || user.nick), trophies, score: trophies * 10 + (body.hunts ?? 0) * 5, wins: body.wins ?? 0, hunts: body.hunts ?? 0 },
      })
    } else {
      await client.wsLadder.update({
        where: { cohort_userId: { cohort, userId: user.id } },
        data: { trophies: Math.max(existing.trophies, trophies), score: Math.max(existing.score, trophies * 10 + (body.hunts ?? 0) * 5), wins: Math.max(existing.wins, body.wins ?? 0), hunts: Math.max(existing.hunts, body.hunts ?? 0), updatedAt: new Date() },
      })
    }
    // mmr suave
    const newMmr = Math.max(0, Math.min(4000, user.mmr + (body.trophies ?? 0 >= 10 ? 25 : body.trophies ?? 0 > 5 ? 10 : -5)))
    await client.wsUser.update({ where: { id: user.id }, data: { mmr: newMmr } })
    return Response.json({ ok: true, mmr: newMmr })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
