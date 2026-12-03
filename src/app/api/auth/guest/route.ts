import { getDb, sanitizeNick, weekKey } from '@/lib/db'
import { clientKey, rateLimit } from '@/lib/limit'

export const dynamic = 'force-dynamic'

function token(): string {
  return crypto.randomUUID().replace(/-/g, '')
}

export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, 'guest'), 10, 60_000)) return Response.json({ error: 'rate' }, { status: 429 })
  try {
    const body = (await req.json().catch(() => ({}))) as { nick?: string }
    const nick = sanitizeNick(body.nick || '') || 'Invocador-' + Math.floor(Math.random() * 9000 + 1000)
    const { client } = await getDb()
    // usuario invitado único
    let user = await client.wsUser.findFirst({ where: { nick } })
    if (!user) user = await client.wsUser.create({ data: { nick } })
    const tk = token()
    await client.wsSession.create({ data: { token: tk, userId: user.id, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365) } })
    const recovery = 'WYRM-' + token().slice(0, 8).toUpperCase()
    await client.wsUser.update({ where: { id: user.id }, data: { recoveryCode: recovery } })
    return Response.json({ token: tk, nick: user.nick, mmr: user.mmr, recovery, cohort: weekKey() })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
