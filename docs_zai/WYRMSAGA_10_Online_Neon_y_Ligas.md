# 10 · Online, Neon y ligas

## 1. Principios
- Async primero; el juego **es jugable 100% offline** (Cacería, Entrenamiento, Locura, tutorial).
- Cuenta opcional para Liga, diario y duelo amigos.
- Mobile-first: login rápido (email mágico / invitado → vincular).

## 2. Neon (Postgres)
- Solo variable **`DATABASE_URL`** (en `.env` durante desarrollo / env del servidor en producción).
- Prefijo de tablas **`ws_`**. No tocar otras tablas.
- Si falla Neon → fallback local (SQLite/embedded) y anotar en INFORME.
- Ejemplo vacío en `.env.example`, nunca secretos en el repo ni en el INFORME.
- No dependas de buckets Neon, Realtime ni Better Auth en v1.

### Tablas mínimas v1
`ws_users`, `ws_sessions`, `ws_ghosts`, `ws_ladder`, `ws_cohorts`, `ws_daily`, `ws_friend_duels`, `ws_cosmetics`, `ws_card_stats` (memoria de mercado).

## 3. Ligas por cohorte
- Nueva cohorte cada semana o por bloques de MMR.
- Un jugador nuevo no cae contra top histórico global el día 1.
- Soft reset estacional opcional (documentar; no obligatorio v1).

## 4. Seguridad
- Autoridad de resultado: cliente envía log seedado; servidor **revalida** en Liga ranking.
- Rate limit, sanitizar nicks, sin SQL en cliente.
- No PII de más; política de borrado de cuenta.

## 5. Directo
Solo si hay WebSocket/SSE fiable en el entorno. Si no: feature-flag off.
