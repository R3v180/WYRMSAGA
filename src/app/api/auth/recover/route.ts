import { getDb } from '@/lib/db'
import { clientKey, rateLimit } from '@/lib/limit'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, 'recover'), 10, 60_000)) return Response.json({ error: 'rate' }, { status: 429 })
  try {
    const body = (await req.json()) as { code?: string }
    if (!body.code) return Response.json({ error: 'code' }, { status: 400 })
    const { client } = await getDb()
    const user = await client.wsUser.findFirst({ where: { recoveryCode: body.code.trim().toUpperCase() } })
    if (!user) return Response.json({ error: 'invalid' }, { status: 404 })
    const tk = crypto.randomUUID().replace(/-/g, '')
    await client.wsSession.create({ data: { token: tk, userId: user.id, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365) } })
    return Response.json({ token: tk, nick: user.nick, mmr: user.mmr, recovery: user.recoveryCode })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
