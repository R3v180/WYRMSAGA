import { getDb, weekKey } from '@/lib/db'

export const dynamic = 'force-dynamic'

/**
 * Memoria de mercado (doc 02 §4, doc 07 §3): winrate por carta en la cohorte
 * (ventana 7 días). Si winrate >58% en top 20% de jugadas → peso 0.85 (−15%).
 */
export async function GET() {
  try {
    const { client, mode } = await getDb()
    const rows = await client.wsCardStat.findMany({ where: { week: weekKey() } })
    const weights: Record<string, number> = {}
    const totalPlays = rows.reduce((s, r) => s + r.plays, 0) || 1
    for (const r of rows) {
      if (r.plays < Math.max(20, totalPlays * 0.01)) continue
      const wr = r.wins / Math.max(1, r.plays)
      if (wr > 0.58) weights[r.cardId] = 0.85
    }
    return Response.json({ weights, db: mode, sample: rows.length })
  } catch (e) {
    return Response.json({ weights: {}, sample: 0 })
  }
}
