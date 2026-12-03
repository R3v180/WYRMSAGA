# STATE.md — WYRMSAGA (fuente de verdad del progreso)

Juego: **WYRMSAGA — Cacería de Dragones**. Auto-battler de cartas ORIGINAL, mobile-first, PWA primero.
Fuente de verdad: `docs/WYRMSAGA_00…19` (copiados del repo del pack; arte en `public/art`, 3D en `public/props`).

## ESTADO FINAL: ✅ ENTREGA COMPLETA (v1)

Ver detalle y evidencias en **INFORME.md** (12 puntos del doc 17).

## Entorno (comprobado)
- Next.js 16 (App Router, Turbopack) en puerto 3000 — corriendo.
- Mini-servicio Directo (socket.io) en 3003 — corriendo.
- **Neon Postgres operativo** (probe OK, tablas `ws_*` creadas, seed de mercado sembrado).
- Fallback SQLite local también creado y verificado por código (lib/db.ts con circuit breaker).
- 137 PNG + 12 GLB + créditos en `public/`. Tests: 29/29. Simulaciones: 200 ligas + 2000+ combates + 500 cacerías (download/simulaciones.txt).
- Service worker registrado y activo en el navegador de pruebas; manifest + iconos 192/512/maskable OK.

## Decisiones tomadas (ambigüedades → solución mobile-first)
1. Tablero/tienda en DOM + combate en Three.js (doc 12 permite "o equivalente").
2. Neon dual Prisma (schema.prisma=Postgres; schema.sqlite.prisma=SQLite local) con sonda + reintento 60 s.
   - El entorno pisa `DATABASE_URL` del shell: la app lee la URL del archivo `.env` directamente.
3. Auth v1: invitado + código de recuperación (sin SMTP). Email mágico anotado como no disponible.
4. Jefes = quad PNG B1–B4; cofre 3D obligatorio con animaciones Chest_Open/Opened (probado).
5. i18n es/en con diccionario propio (1 sola ruta).
6. Motor de combate puro TS determinista que emite eventos; renderer 3D los consume a ×1/×2/×3; skip drena cola y resuelve.
7. Directo: mini-service socket.io (3003) + patrón gateway `?XTransformPort`; sin gateway accesible desde dentro → muestra "Próximamente" (doc 08 lo permite).
8. Sigilo como oferta fija diaria (coste 2) en la tienda, no como ranura aleatoria.
9. Empieza "mordisco" del dragón cuando Cabeza+Alas rotas (mantener presión sin arte nuevo).
10. Duelo async: anfitrión publica su compañía final como fantasma de la sala.

## Equilibrio (simulaciones reales, ver INFORME §4)
- Cacería r3 57% (objetivo 55–65%), r6 45%, r9 54% · ligas: 65% llegan a 10 trofeos · 10,8 saltos de media, 0% capped.
- Ajustes aplicados: PV de dragones +12%, cadencia 4/4/5 por ronda, barrido 3 objetivos −1 dmg, mordisco, fix de alternancia de ataques y fix de destrucción mutua.

## Progreso final (todo ✓)
- [x] Docs 00–19 leídos enteros y respetados
- [x] Arte/3D en public; deps; .env Neon (no subido ni impreso)
- [x] Prisma dual + tablas ws_* en Neon + fallback local
- [x] Datos catálogo + lore + i18n es/en
- [x] Motor: RNG, tienda/economía/fusión+moldes
- [x] Motor: combate determinista + calibrado
- [x] Motor: Cacería (3 partes, 7 dragones, recompensas, cofre 3D)
- [x] Simulaciones doc 17 + tests 29/29
- [x] Store + persistencia offline + PWA (manifest/SW/iconos, SW activo)
- [x] UI completa (todas las pantallas verificadas en navegador móvil+escritorio)
- [x] Combate 3D (salto firma, HUD, velocidades/skip, táctico, intervención)
- [x] Modos: Liga/fantasmas (Neon), diario, locura, entrenamiento, duelo, directo (degrada), tutorial E2E
- [x] Neon API: auth, fantasmas (publish+match), ladder, daily, duelos, mercado
- [x] INFORME.md + README ES + créditos + STATE final

## Exportación para el usuario (2026-12-03)
- **ZIP solo-código en `download/WYRMSAGA_v1_codigo.zip` (1,8 MB, 185 archivos)**: sin
  node_modules/.next/.git/.env/src-generated/arte/props. Incluye `db/wyrmsaga.db`
  (tablas vacías) + `.env.example` + `INSTALAR.md` (mapa de assets) + ``
  (prompt para Cursor: coloca arte/3D del repo original, instala, NO toca Neon) +
  `INFORME_TESTS.md` (evidencias tests/lint/sims/E2E).
- Arreglos post-entrega para local: fallback SQLite con ruta absoluta + auto-mkdir;
  Directo prueba gateway → localhost:3003 → 127.0.0.1; `db:generate` dual;
  `db:push:local` robusto; instalador `scripts/instalar-assets.ts`.
- Incidente resuelto: el entorno de desarrollo sobrescribió `.env` con una URL `file:` propia →
  juego cayó a SQLite (correcto) → restaurado desde `upload/.env` → Neon verificado
  OK con datos intactos (2 users, 1 ghost, 51 ws_card_stats). health → "neon".

## Cómo reanudar si se corta (no aplica: entrega completa)
`bun run dev` (3000) + `cd mini-services/directo && bun run dev` (3003). `.env` ya tiene DATABASE_URL de Neon. Tests: `bun test tests/game/rules.test.ts`. Sims: `bun scripts/sim.ts`.
