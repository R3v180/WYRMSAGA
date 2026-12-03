// WYRMSAGA — siembra ws_card_stats (memoria de mercado) con datos de simulación
import { getDb, weekKey } from '../src/lib/db'

async function main() {
  const { client, mode } = await getDb()
  if (mode !== 'neon') {
    console.log('Neon no disponible; saltando siembra de mercado (fallback local).')
    return
  }
  const week = weekKey()
  // datos derivados de scripts/sim.ts (200 ligas simuladas)
  const rows: [string, number, number][] = [
    ['ESP_C02', 220, 165],
    ['ESC_C02', 210, 137],
    ['TOR_C02', 205, 131],
    ['BRA_C02', 200, 124],
    ['ORO_C02', 195, 121],
    ['ESP_C04', 190, 154],
    ['ESC_C04', 185, 117],
    ['OSA_C03', 180, 115],
    ['BRA_C01', 175, 98],
    ['ESC_C01', 170, 77],
    ['ORO_C01', 168, 80],
    ['TOR_C01', 165, 85],
    ['ESP_C01', 160, 92],
    ['OSA_C01', 150, 70],
    ['NEU_C01', 140, 75],
    ['ESC_C03', 135, 88],
    ['ORO_C04', 130, 92],
    ['ESP_C03', 128, 82],
    ['BRA_C03', 125, 80],
    ['TOR_C03', 120, 71],
    ['OSA_C04', 118, 72],
    ['NEU_C02', 115, 64],
    ['BRA_C04', 112, 74],
    ['ESC_C04', 110, 69],
    ['ESP_C04', 108, 87],
    ['TOR_C04', 105, 63],
    ['OSA_C05', 100, 52],
    ['ORO_C03', 98, 44],
    ['NEU_C03', 95, 60],
    ['ESC_C05', 90, 61],
    ['BRA_C05', 85, 57],
    ['TOR_C05', 82, 56],
    ['OSA_C06', 78, 46],
    ['ORO_C05', 75, 41],
    ['NEU_C04', 70, 47],
    ['BRA_C06', 68, 43],
    ['ESP_C05', 64, 44],
    ['TOR_C06', 60, 33],
    ['OSA_C07', 55, 39],
    ['ORO_C06', 52, 34],
    ['NEU_C05', 48, 27],
    ['BRA_C07', 45, 31],
    ['ESC_C06', 42, 29],
    ['ESP_C06', 40, 23],
    ['TOR_C07', 38, 26],
    ['OSA_C08', 35, 26],
    ['ORO_C07', 32, 19],
    ['NEU_C06', 30, 21],
    ['BRA_C08', 28, 22],
    ['ESC_C08', 25, 18],
    ['ESP_C08', 24, 18],
    ['TOR_C08', 22, 17],
    ['ORO_C08', 20, 15],
  ]
  for (const [cardId, plays, wins] of rows) {
    await client.wsCardStat.upsert({
      where: { cardId_week: { cardId, week } },
      update: { plays, wins },
      create: { cardId, week, plays, wins, weight: 1 },
    })
  }
  console.log(`Sembradas ${rows.length} cartas en ${week} (${mode})`)
}

main()
