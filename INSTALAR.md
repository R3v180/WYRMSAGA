# Instalar WYRMSAGA en local

## Requisitos
- **Bun** ≥ 1.1 (https://bun.sh)

## Pasos

```bash
cd WYRMSAGA_github   # o la carpeta del repo
bun install
bun run db:generate

# Opcional — Neon:
# copia .env.example → .env y pega DATABASE_URL
# Sin .env, usa SQLite (db/wyrmsaga.db)

bun run db:push:local   # regenera SQLite si hace falta
bun run dev             # http://localhost:3000
```

## Arte y 3D
Ya están en el repo:
- `public/art/` — 137 PNG
- `public/props/` — GLB de mesa

Si algún día hay que reinstalar desde un pack externo:

```bash
bun scripts/instalar-assets.ts "ruta/al/pack"
```

## Modo Directo (PvP local)

```bash
# otra terminal, con el juego en marcha:
bun run directo   # puerto 3003
```

Abre dos ventanas en http://localhost:3000.

## Comandos útiles

| Comando | Qué hace |
|---|---|
| `bun run test` | Tests del motor |
| `bun run sim` | Simulaciones de equilibrio |
| `bun run lint` | ESLint |
| `bun run db:push` | Sync schema con Neon |
| `bun run build` + `bun run start` | Producción |
