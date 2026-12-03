# INFORME DE TESTS Y VERIFICACIÓN — WYRMSAGA v1

Informe de evidencias para revisión (doc 17). Todo ejecutado y verificado en el
entorno de desarrollo. Cómo reproducir cada verificación al final.

## 1. Tests del motor — 29/29 PASS

```text
$ bun test tests/game/rules.test.ts

bun test v1.3.14
(pass) curva de tienda (doc 02) > ofertas siguen la curva por ronda y 5 ranuras + altillo
(pass) curva de tienda (doc 02) > ingreso, interés y reroll crecientes
(pass) fusión 3→1 y molde (doc 03 §5) > 3 copias → 1 dorada de nivel superior con moldes
(pass) sigilos (doc 07) > vínculo y bastión aplican bonos a las 2 casillas
(pass) sigilos (doc 07) > colocación de sigilos entre casillas y máximo 2
… (24 más)
 29 pass
 0 fail
 107 expect() calls
Ran 29 tests across 1 file. [68.00ms]
```

Cobertura por bloques: RNG determinista, economía de tienda, fusión 3→1 con
moldes, sigilos, combate completo (salto, daño, destrucción mutua), Cacería
(3 partes del dragón, mordisco), recompensas, fantasmas, progresión.

## 2. Lint — limpio

```text
$ bun run lint
$ eslint .
(exit 0, sin errores ni warnings)
```

## 3. Simulaciones de equilibrio (doc 17 §simulaciones)

Resultado completo en `download/simulaciones.txt` (200 ligas + 2000 combates
+ 500 cacerías simuladas):

```text
Combates totales: 3140 | capped: 0% | saltos medios: 10.8
Ligas: 200 | trofeos≥10: 65% | trofeos medios: 8.9 | ronda final media: 5.7
CACERÍA r3: 57% (n=367)
CACERÍA r6: 45% (n=264)
CACERÍA r9: 54% (n=166)
```

Conclusión de equilibrio: cacerías dentro del objetivo 45–65% por ronda; 65% de
ligas llegan a 10 trofeos; 0% de combates con salto capado (límite de seguridad
sin pegarse nunca).

## 4. Verificación E2E en navegador — 30 capturas

Flujo completo verificado en navegador (móvil y escritorio), capturas en
`download/shot-*.png`:

| # | Pantalla verificada |
| --- | --- |
| 01–04 | Splash → tutorial inicial → menú → selección de héroe |
| 05–08 | Tienda (ofertas, reroll, compra), tienda del tutorial |
| 09–11 | Combate 3D: cartas saltan, HUD, resultados |
| 12–13 | Tutorial de combate, velocidad ×2 |
| 14 | Tablero completo (7 casillas) |
| 15–17 | Resultados de cacería + cofre 3D con animación de apertura |
| 18–19 | Liga: tienda + combate |
| 20–21 | Duelo async (cartas rivales, fases inicial/final) |
| 22 | Directo (salas por código, mini-servicio socket.io) |
| 23–24 | Códice (137 cartas del juego), ajustes (idioma, sonido) |
| 25–26 | Escalera (ladder Neon), créditos (con licencias 3D) |
| 27–28 | Duelo contra fantasma, fusión 3→1 |
| 29–30 | Escritorio (responsive), menú final |

## 5. PWA

- `manifest.webmanifest` + iconos 192/512 + maskable 512 + apple-180: OK.
- Service worker `public/sw.js` registrado y **activo** en el navegador de
  pruebas (app-shell + cache-first `/art/*` y `/props/*`, network-first para
  navegación).
- Offline verificado: Entrenamiento, Locura, Cacería, tutorial y perfil
  jugando sin red; la Liga avisa de que necesita conexión.

## 6. Base de datos Neon — datos INTACTOS (no sobrescritos)

Verificación directa contra Neon (fecha de este informe):

```json
{ "users": 2, "ghosts": 1, "mercado (ws_card_stats)": 51 }
```

- Tablas `ws_*` creadas y sembradas: `ws_users`, `ws_sessions`, `ws_ghosts`,
  `ws_ladder`, `ws_cohorts`, `ws_daily`, `ws_friend_duels`, `ws_cosmetics`,
  `ws_card_stats`.
- `GET /api/health` → `{"ok":true,"db":"neon"}` (o `"local"` si Neon no
  responde: degradación diseñada, el juego sigue jugando en SQLite).
- **Incidente resuelto:** el entorno entorno de desarrollo sobrescribió el `.env` local con
  una URL `file:` propia (Neon inaccesible desde el entorno de desarrollo). El juego cayó al
  modo local automáticamente (comportamiento correcto del circuit breaker) y el
  `.env` se restauró desde `upload/.env`. Neon respondió OK con todos sus datos
  intactos. **Nada se sobrescribió ni borró en Neon.**

## 7. Modo Directo (socket.io)

- Mini-servicio en `mini-services/directo/index.ts` (puerto 3003): salas por
  código de 5 letras, timer de tienda 35 s, combate determinista por seed del
  servidor. Verificado con dos clientes (captura `shot-22-directo.png`).
- Cliente: prueba `/?XTransformPort=3003` (gateway entorno de desarrollo) → luego
  `http://localhost:3003` → luego `http://127.0.0.1:3003`. Si nada responde,
  muestra "Próximamente" (doc 08 lo permite).

## 8. Arreglos post-entrega (para ejecutar en local sin el entorno de desarrollo)

1. **Fallback SQLite robusto** (`src/lib/db.ts`): URL absoluta
   `db/wyrmsaga.db` + autocreación de la carpeta `db/`. Funciona en cualquier
   máquina sin configurar nada.
2. **`db:generate` dual**: genera los 2 clientes Prisma (Neon + SQLite) de una
   vez. Los clientes generados NO van en el ZIP (21 MB autogenerados).
3. **`db:push:local` robusto**: crea `db/` y usa ruta absoluta (multiplataforma).
4. **Directo en local** (ver §7): conexión directa `localhost:3003` si no hay
   gateway.
5. **`.env.example`** añadido (el ZIP no incluye `.env` por seguridad).
6. **`scripts/instalar-assets.ts`**: instalador automático de arte/3D desde el
   pack original (137 PNG + 11 GLB + CREDITS.md), con verificación de contadores.

## 9. Cómo reproducir cada verificación

```bash
bun run test                    # 29/29 pass (107 aserciones)
bun run lint                    # sin errores
bun scripts/sim.ts              # simulaciones → download/simulaciones.txt
bun run dev                     # http://localhost:3000
curl http://localhost:3000/api/health   # {"ok":true,"db":"neon"|"local"}
bun scripts/instalar-assets.ts "ruta/al/WYRMSAGA_completo"   # instalar arte
```

## 10. Contenido del paquete entregado (ZIP solo-código)

Incluye: `src/` (sin clientes generados), `prisma/`, `db/wyrmsaga.db` (tablas
vacías para modo local), `mini-services/directo/` (sin node_modules),
`scripts/`, `tests/`, `docs/` (00–19), `public/` (iconos PWA + sw + manifest,
SIN arte ni props), `.env.example`, `README.md`, `INSTALAR.md`,
``, `INFORME.md`, `INFORME_TESTS.md`, `STATE.md`,
`00_Direccion_Creativa.md`, configs de raíz (`package.json`, `bun.lock`,
`tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs`, `next.config.ts`,
`eslint.config.mjs`, `components.json`, `Caddyfile`, `.gitignore`).

NO incluye (a propósito): `node_modules/`, `.next/`, `.git/`, `.env` (secreto),
`src/generated/` (regenerable con `bun run db:generate`), `public/art/` y
`public/props/` (están en el repo original; usar el instalador del §8.6).
