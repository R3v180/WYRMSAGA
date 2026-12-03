import { getDb, currentMode } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { mode } = await getDb()
    return Response.json({ ok: true, db: mode, dbLabel: currentMode() })
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 })
  }
}
