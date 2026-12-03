// WYRMSAGA — instalador de arte y 3D desde el paquete original.
// Uso:  bun scripts/instalar-assets.ts "ruta\al\pack_con_Arte_ChatGPT_y_3d_minimo"
// (también acepta la ruta a Arte_ChatGPT/salida directamente)
//
// Copia y ordena automáticamente:
//   Arte_ChatGPT/salida/*.png  →  public/art/{anclas,bosses,cards,fields,heroes,relics,spells,ui}
//   3d_minimo/*.glb            →  public/props/ (cartas/figuras → public/props/cartas)
//   3d_minimo/CREDITS.md       →  public/props/CREDITS.md
import { cpSync, mkdirSync, existsSync, readdirSync, statSync } from 'fs'
import { join, basename } from 'path'

const FAMILIES = ['BRA', 'ESC', 'ESP', 'NEU', 'ORO', 'OSA', 'TOR', 'FIN']
const UI_IDS = ['BACK', 'KEY', 'LOAD', 'LOGO', 'MAP']

function findDir(start: string, rel: string[], depth = 0): string | null {
  const direct = join(start, ...rel)
  if (existsSync(direct) && statSync(direct).isDirectory()) return direct
  if (depth >= 3) return null
  for (const e of readdirSync(start, { withFileTypes: true })) {
    if (e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules') {
      const r = findDir(join(start, e.name), rel, depth + 1)
      if (r) return r
    }
  }
  return null
}

/** nombre PNG → carpeta destino dentro de public/art */
function artDir(name: string): string | null {
  const fam = FAMILIES.find((f) => name.startsWith(f + '_'))
  if (/^ANC_/.test(name)) return 'anclas'
  if (/^REL_/.test(name)) return 'relics'
  if (/^SPL_/.test(name)) return 'spells'
  if (UI_IDS.some((u) => name.startsWith(u + '_'))) return 'ui'
  if (!fam) return null
  if (/_B[1-4]\.png$/i.test(name)) return `bosses/${fam}`
  if (/_C\d{2}\.png$/i.test(name)) return `cards/${fam}`
  if (/_H[12]\.png$/i.test(name)) return `heroes/${fam}`
  if (/_F1\.png$/i.test(name)) return 'fields'
  return null
}

const CARDS_3D = ['carta_frente.glb', 'carta_reverso.glb', 'fig_dado.glb', 'fig_moneda.glb']

// ---------- localizar el paquete ----------
const arg = process.argv[2]
if (!arg) {
  console.error('Uso: bun scripts/instalar-assets.ts "ruta/al/pack_con_Arte_ChatGPT_y_3d_minimo"')
  process.exit(1)
}
const root = join(process.cwd())
const packRoot = join(arg)
if (!existsSync(packRoot)) {
  console.error(`No encuentro la carpeta: ${packRoot}`)
  process.exit(1)
}

const artSrc = findDir(packRoot, ['Arte_ChatGPT', 'salida']) ?? (existsSync(join(packRoot, 'salida')) ? join(packRoot, 'salida') : packRoot)
const glbSrc = findDir(packRoot, ['3d_minimo']) ?? (existsSync(join(packRoot, 'props')) ? join(packRoot, 'props') : null)
const gameArt = join(root, 'public', 'art')
const gameProps = join(root, 'public', 'props')

// ---------- arte 2D ----------
let copied = 0
const pngs = readdirSync(artSrc).filter((f) => f.toLowerCase().endsWith('.png'))
for (const f of pngs) {
  const dir = artDir(f)
  if (!dir) {
    console.warn(`  · ${f}: nombre no reconocido, se omite`)
    continue
  }
  mkdirSync(join(gameArt, dir), { recursive: true })
  cpSync(join(artSrc, f), join(gameArt, dir, f))
  copied++
}
console.log(`Arte 2D: ${copied} PNG copiados de ${pngs.length} encontrados`)
if (copied < 137) {
  console.warn(`  ¡Atención! Se esperan 137. Revisa la carpeta del arte (faltan ${137 - copied}).`)
}

// ---------- 3D ----------
let copiedGlb = 0
if (glbSrc) {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
    )
  const files = walk(glbSrc)
  for (const f of files) {
    const name = basename(f)
    if (name.toLowerCase().endsWith('.glb')) {
      const dest = CARDS_3D.includes(name) ? join(gameProps, 'cartas') : gameProps
      mkdirSync(dest, { recursive: true })
      cpSync(f, join(dest, name))
      copiedGlb++
    } else if (name.toLowerCase() === 'credits.md') {
      mkdirSync(gameProps, { recursive: true })
      cpSync(f, join(gameProps, 'CREDITS.md'))
    }
  }
  console.log(`3D: ${copiedGlb} GLB copiados${existsSync(join(gameProps, 'CREDITS.md')) ? ' + CREDITS.md' : ''}`)
} else {
  console.warn('3D: no encuentro la carpeta 3d_minimo en el paquete (copia los .glb a mano en public/props/)')
}

console.log('\nListo. Ahora:  bun run dev   →  http://localhost:3000')
