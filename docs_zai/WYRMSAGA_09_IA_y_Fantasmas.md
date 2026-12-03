# 09 · IA y fantasmas

## 1. Fantasmas (prioridad)
Snapshot JSON: héroe, reliquia, 7 slots, banquillo omitido, sigilos, seed de comportamiento, preferencia de targeting, versión de reglas.
- Servidor valida y almacena (`ws_ghosts`).
- Matchmaking Liga: fantasma de MMR cercano ± rango; si no hay, genera **IA Arquitecta**.

## 2. IA Arquitecta (tienda)
5 niveles (1 tutorial … 5 élite):
- Evalúa sinergias de saga, fusiones cercanas, valor de altillo, interés.
- No hace trampas: misma tienda seedada si es espejo de reto; en Liga genera política sobre oferta propia seedada.

## 3. IA de combate
Misma que targeting automático del doc 04 + rarezas de error en niveles bajos (10–20% target subóptimo) para que el jugador gane y aprenda.

## 4. Dragones
Tabla de pesos por parte según amenaza activa (aliento/barrido). Niveles de telegráfos más claros en dificultad baja (flash en la parte que va a atacar).
