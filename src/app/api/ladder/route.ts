import { getDb, sanitizeNick, weekKey } from '@/lib/db'

export const dynamic = 'force-dynamic'

/** GET: clasificación de cohorte (top 50) */
export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const cohort = url.searchParams.get('cohort') || weekKey()
    const { client, mode } = await getDb()
    const top = await client.wsLadder.findMany({ where: { cohort }, orderBy: [{ score: 'desc' }, { updatedAt: 'asc' }], take: 50 })
    return Response.json({
      cohort,
      db: mode,
      rows: top.map((r) => ({ nick: sanitizeNick(r.nick || '?'), trophies: r.trophies, score: r.score, wins: r.wins, hunts: r.hunts })),
    })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
