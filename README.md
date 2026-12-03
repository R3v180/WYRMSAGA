# WYRMSAGA — Cacería de Dragones

Auto-battler de cartas **mobile-first** (PWA). Tienda → tablero → combate con saltos. Cada 3 rondas: Cacería contra un dragón colosal.

## Arranque local

Requisito: [Bun](https://bun.sh) ≥ 1.1

```bash
bun install
bun run db:generate
# Opcional: copia .env.example → .env y pon tu DATABASE_URL (Neon).
# Sin .env usa SQLite local (db/wyrmsaga.db).
bun run db:push:local   # solo si necesitas regenerar SQLite
bun run dev
```

Abre http://localhost:3000

## Comandos

| Comando | Qué hace |
|---|---|
| `bun run dev` | Desarrollo en :3000 |
| `bun run test` | Tests del motor |
| `bun run sim` | Simulaciones de equilibrio |
| `bun run directo` | Mini-servicio PvP (puerto 3003) |
| `bun run build` / `bun run start` | Producción |

## Estructura

```
docs/                 diseño del juego (00–18)
public/art/           137 ilustraciones PNG
public/props/         GLB de mesa (cofre, monedas, dado…)
src/                  app Next.js + motor + UI
prisma/               schemas Neon + SQLite
db/                   SQLite de respaldo
mini-services/directo PvP local (socket.io)
scripts/              assets, simulaciones
tests/                reglas del motor
```

## Notas

- Tablas online con prefijo `ws_`. Variable: solo `DATABASE_URL` (nunca en el repo).
- Modo Directo: arranca `bun run directo` en otra terminal si quieres PvP local.
- Detalle de diseño: `docs/WYRMSAGA_00_Indice.md`. Informe de entrega: `INFORME.md`.
