import { getDb, sanitizeNick } from '@/lib/db'
import { clientKey, rateLimit } from '@/lib/limit'

export const dynamic = 'force-dynamic'

function code(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let c = ''
  for (let i = 0; i < 6; i++) c += alphabet[Math.floor(Math.random() * alphabet.length)]
  return c
}

/** POST: create (crear sala) | join (unirse) ; GET ?code= (estado) */
export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, 'duel'), 30, 60_000)) return Response.json({ error: 'rate' }, { status: 429 })
  try {
    const body = (await req.json()) as { action?: string; code?: string; nick?: string; ghost?: unknown; targeting?: unknown }
    const { client } = await getDb()
    if (body.action === 'create') {
      let c = code()
      for (let i = 0; i < 5; i++) {
        const dup = await client.wsFriendDuel.findUnique({ where: { code: c } })
        if (!dup) break
        c = code()
      }
      await client.wsFriendDuel.create({ data: { code: c, hostGhost: JSON.stringify(body.ghost || null), hostNick: sanitizeNick(body.nick || 'Anfitrión'), status: 'waiting' } })
      return Response.json({ code: c })
    }
    if (body.action === 'hostGhost' && body.code) {
      const duel = await client.wsFriendDuel.findUnique({ where: { code: body.code.trim().toUpperCase() } })
      if (!duel) return Response.json({ error: 'invalid' }, { status: 404 })
      await client.wsFriendDuel.update({
        where: { code: duel.code },
        data: { hostGhost: JSON.stringify(body.ghost || null), hostNick: sanitizeNick(body.nick || duel.hostNick || 'Anfitrión'), status: 'ready', updatedAt: new Date() },
      })
      return Response.json({ ok: true })
    }
    if (body.action === 'join' && body.code) {
      const duel = await client.wsFriendDuel.findUnique({ where: { code: body.code.trim().toUpperCase() } })
      if (!duel) return Response.json({ error: 'invalid' }, { status: 404 })
      await client.wsFriendDuel.update({
        where: { code: duel.code },
        data: { guestGhost: JSON.stringify(body.ghost || null), guestNick: sanitizeNick(body.nick || 'Reto'), status: 'ready', combatSeed: 'duel-' + Math.random().toString(36).slice(2, 10), updatedAt: new Date() },
      })
      return Response.json({ ok: true })
    }
    return Response.json({ error: 'bad' }, { status: 400 })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const c = url.searchParams.get('code')
    if (!c) return Response.json({ error: 'code' }, { status: 400 })
    const { client, mode } = await getDb()
    const duel = await client.wsFriendDuel.findUnique({ where: { code: c.trim().toUpperCase() } })
    if (!duel) return Response.json({ error: 'invalid' }, { status: 404 })
    return Response.json({
      code: duel.code,
      status: duel.status,
      hostNick: duel.hostNick,
      guestNick: duel.guestNick,
      ghost: JSON.parse(duel.guestGhost || 'null'),
      hostGhost: JSON.parse(duel.hostGhost || 'null'),
      combatSeed: duel.combatSeed,
      db: mode,
    })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
