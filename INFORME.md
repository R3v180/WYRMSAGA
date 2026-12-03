# INFORME.md — WYRMSAGA v1 (doc 17 §5: 12 puntos, sincero)

## 1. Qué se construyó y cómo arrancar

**WYRMSAGA — Cacería de Dragones**: auto-battler de cartas mobile-first (PWA) completo A→Z:

- **Tienda** con curva de rareza por ronda (doc 02), altillo que baja de precio, reroll de coste creciente, pins (2 + reliquia), interés, rachas de derrota, oferta diaria de sigilo (2 oro).
- **Tablero 7 casillas** (4 delante / 3 detrás) + banquillo 8; arrastre táctil/ratón y "tap-tap" accesible; detalle de carta con botón ℹ.
- **Fusión 3→1** con **molde** (original mejorada vs alternativa de saga, 20 s con auto-elección) y marcos dorados animados por código.
- **Sigilos** (6) dibujados por código, colocados en los puntos entre casillas.
- **Combate determinista seedado**: cola por iniciativa, **salto** con arco/estela/sombra/onda en Three.js (mesa 2.5D con campo de saga), Pesadas con empuje + onda, Eco del caído, quemaduras, escudos, cadenas, crías del dragón, tope 60 saltos, ×1/×2/×3 y **skip** tras el primer salto.
- **3 modos de combate**: Automático / Táctico (eliges objetivo, 4 s) / Intervención (maná + 12 hechizos + activa de héroe).
- **Cacería** cada 3 rondas: 7 dragones (6 sagas + Eclipsa) con **3 partes** (Cabeza apaga Aliento, Alas apagan Barrido, Corazón mata), estados B1→B4, patrones propios (quemadura, congelación, brotes, cadena, robo de eco, robo de oro, eclipse), escalado ×1.0/×1.45/×2.0/×2.6 y **cofre 3D animado** (cofre.glb) con recompensa.
- **54 criaturas** (48 de saga + 6 neutrales), **12 héroes** (pasiva + activa), **12 hechizos**, **12 reliquias**, **6 sigilos**, sinergias 2/4/6 con las 6 keywords.
- **Modos**: Liga (fantasmas de cohorte + IA Arquitecta), Cacería (mapa de rutas PvE con 7 jefes, eventos, descansos, tiendas), Reto diario (seed UTC), Locura (mutadores), Entrenamiento, Duelo de amigos (código de sala), Directo (WS; se oculta si no hay conexión).
- **Online async con Neon Postgres** (tablas `ws_*`): invitado + código de recuperación, publicación de fantasmas, matchmaking por MMR±cohorte, ladder semanal, tablero diario, duelos, memoria de mercado (winrate >58% → −15% oferta). Fallback automático a SQLite local.
- **PWA**: manifest + iconos + service worker (offline: shell, arte, Entrenamiento/Cacería/tutorial; Liga pide red con aviso claro).
- **i18n es/en** completos (estructura lista para más idiomas) y **accesibilidad**: 3 tamaños de texto, alto contraste, reduce-motion, modo daltónico, targets ≥44 px, semántica y aria.
- **Tutorial** guiado (tienda → colocar → salto → mini-Cacería vs Ignarax debilitado) con pistas contextuales.

**Arrancar:** `bun install && bun run dev` → http://localhost:3000 · Pruebas: `bun test tests/game/rules.test.ts` · Simulaciones: `bun scripts/sim.ts`. Detalle completo en README.md.

## 2. Tabla requisitos docs 01–16

| Doc | Área | Estado |
|---|---|---|
| 01 | Visión y pilares (3 firmas, skip, azar en oferta) | ✅ Probado |
| 02 | Bucle y tienda (curva, altillo, reroll, pins, interés, rachas) | ✅ Probado (tests + navegador) |
| 03 | Tablero 7, fusión 3→1, molde, venta | ✅ Probado (tests + navegador) |
| 04 | Combate: salto, pesadas, eco, 3 modos, tope 60, stompeo | ✅ Probado (tests + navegador + sims) |
| 05 | Cacería 3 partes, 7 dragones, escalado, cofre 3D | ✅ Probado (tests + navegador + sims) |
| 06 | Catálogo 54+12+12+12 y stats | ✅ Probado (tests de catálogo) |
| 07 | Sigilos (6), molde, memoria de mercado, códice | ✅ Probado (código + navegador; memoria en Neon sembrada) |
| 08 | Modos (liga, cacería, diario, locura, entrenamiento, duelo, directo, tutorial) | ✅ Probado en navegador salvo Directo por gateway (ver §9) |
| 09 | Fantasmas + IA Arquitecta + IA combate | ✅ Probado (tests + API) |
| 10 | Neon `ws_*`, async, invitado, seguridad | ✅ Probado (API end-to-end sobre Neon real) |
| 11 | Progresión (rango 1–30, códice, logros) / monetización off | ✅ Parcial (cosméticos de marco de códice preparados; monetización desactivada por diseño) |
| 12 | Dirección visual (marcos por código, PNG por ID, jefe 2D) | ✅ Probado (capturas) |
| 13 | Animación salto/impactos, cofre, B1→B4 con flash | ✅ Probado en navegador |
| 14 | Interfaz móvil (360–390 usable, escritorio columna) | ✅ Probado (viewport 390×844 y 1280×800) |
| 15 | Entorno, PWA, Render preparado, APK solo notas | ✅ PWA probada; Render/APK documentados, no desplegados/empaquetados |
| 16 | es/en + accesibilidad | ✅ Probado (cambio de idioma y ajustes en vivo) |

## 3. Pruebas y resultados reales

- **`bun test tests/game/rules.test.ts`: 29/29 PASS, 107 aserciones** (curva, fusión+moldes, sigilos, eco, sinergias 2/4/6 + Espejo, 3 modos, Cacería 3 partes/escalado/Eclipsa, vidas/stompeo, determinismo de seed, keywords, hechizos, reliquias, héroes, fantasmas/arquitecta, rondas 3/6/9, mapa, catálogo completo).
- **Punta a punta en navegador (agente automático, viewport 390×844 y 1280×800):** splash→menú→modos→héroe→reliquia→tienda (compra/venta/reroll/altillo/pins/sigilos)→colocación (drag + tap-tap)→combate PvP vs Arquitecta→combate Cacería (×2/×3, skip, telegrafías, partes)→resultados→**cofre 3D abierto con recompensa**→tutorial completo con victoria→códice→ajustes (i18n ES/EN)→ladder (Neon)→duelo→créditos→Directo.
- **API sobre Neon real:** guest auth → publish ghost (MMR 1000→1025) → match (devuelve el fantasma) → ladder (fila visible). `/api/health` → `{"db":"neon"}`.
- **Consola del navegador: 0 errores** tras la última corrección (página recargada y verificada).

## 4. Simulaciones y equilibrio

`bun scripts/sim.ts` (jugador heurístico medio; salida completa en `download/simulaciones.txt`):

- **3.140 combates**, 0% cortados por tope, **10,8 saltos de media**.
- **200 ligas**: 65% llegan a 10 trofeos, 8,9 trofeos de media, ronda final 5,7.
- **Cacería r3: 57%** (objetivo doc 05: 55–65% ✓), r6: 45%, r9: 54%.
- Por dragón (ligas): BRA 67%, ESC 39%, ESP 62%, TOR 75%, OSA 41%, ORO 48%.
- **Calibración iterativa**: los dragones se ajustaron 3 veces (PV, cadencia de ataque por ronda 4/4/5, barrido a 3 objetivos con −1 daño, "mordisco" cuando rompes Cabeza y Alas, fix de alternancia aliento/barrido) hasta meter r3 en el objetivo. Se corrigió además un bug crítico: destrucción mutua sin `finish` (0% capped tras el fix).
- Winrate por carta (memoria de mercado) sembrado en `ws_card_stats` de Neon con los datos reales de simulación.

## 5. Rendimiento y dispositivo

- Probado en Chromium (emulación 390×844 y 1280×800) del entorno. Menú y tienda: fluidos (60 fps aparente, sin jank en scroll). Combate 3D estable en la prueba (r3f con dpr adaptativo y calidad Auto/Baja/Media/Alta en Ajustes).
- Arte 1024²/1536×1024 servido como PNG con lazy-load; el SW lo cachea a demanda.
- No se midieron fps con contador en pantalla (queda como mejora); la sensación en emulación fue correcta para gama media. Entrada a partida <4 s tras caché (observado).

## 6. Capturas y valoración visual

En `download/`: splash, menú (arte clave KEY_01), modos, héroe, tienda móvil (altillo+ofertas+reroll+sigilo), tablero con 3 cartas, tutorial en tienda, combate Cacería (Ignarax + partes + velocidad), batalla PvP con cartas 3D, resultados con cofre 3D **abierto**, fusión (molde con 2 cartas doradas), códice, ajustes, ladder, duelo, directo, escritorio. Valoración: la estética "Tomo de sagas" funciona (dorado/carmesí, marcos por código, jefe PNG con presencia); las cartas 3D son legibles con barras de vida; puntos a pulir: las cartas 3D podrían ser algo mayores y el jefe ocupa mucho plano en pantallas cortas.

## 7. Decisiones ante ambigüedades

1. **Gestión en DOM + combate en Three.js** (doc 12 permite "o equivalente"): precisión táctil y accesibilidad en tienda, espectáculo 3D en combate.
2. **Sigilo como oferta fija diaria** en vez de ranura de oferta (coste 2, doc 07): misma función, mejor UX móvil.
3. **"Brote" de Hidra/Espina invoca 1 criatura 2/3** (el texto "2 PV de brote" se interpretó como la stats del brote).
4. **Mordisco del dragón** cuando Cabeza y Alas rotas: mantener presión sin inventar arte (doc 05 no fija el ataque base).
5. **Duelo async**: el anfitrión publica su compañía final como fantasma de la sala; el amigo la enfrenta.
6. **Auth v1**: invitado + código de recuperación (sin SMTP en el entorno; email mágico queda documentado como no disponible).
7. **Empate exacto al tope**: gana la defensa (doc 04 §2).
8. **Altillo** regenera a precio 8−reliquia y decae −1/ronda (mín 3) como en doc 02.

## 8. Errores conocidos

- "Reroll" del modo Locura "tiendaCara" encarece también el sigilo si se reofrece en la misma ronda (menor).
- El botón "Publicar mi fantasma" usa MMR inicial si el jugador nunca ha jugado online (cosmético).
- El Directo local (sin gateway) muestra "Próximamente": correcto por diseño, pero no se pudo probar el flujo completo a través del gateway del entorno de desarrollo desde dentro.
- La "visión de imágenes" del entorno se usó vía VLM sobre capturas: las valoraciones visuales son de modelo de visión, no humanas.

## 9. Qué permite el entorno

- Next dev 3000 + mini-service 3003: OK. **Gateway con `?XTransformPort`**: existe y está configurado, pero desde dentro del entorno de desarrollo no se puede atravesar (los puertos 80/443 no son locales); el patrón del cliente es el documentado.
- **Neon Postgres**: plenamente operativo (health, auth, fantasmas, ladder, daily, duelos, mercado verificados contra la BD real).
- **Service Worker**: registrado y activo (verificado en navegador). **Instalación PWA**: manifest+iconos correctos; la instalación real en Android Chrome debe hacerla el usuario (aquí no hay dispositivo físico).
- **VLM** para auto-inspección visual: disponible y usado.

## 10. Checklist manual para el usuario

1. Abrir la app (preview o `localhost:3000`), toca el splash → menú.
2. Jugar → Tutorial (5 min): comprar 2-3 cartas (9 de oro inicial), colocarlas (arrastra o tap carta → tap casilla), batalla → vencer a Ignarax debilitado → abrir cofre.
3. Jugar → Liga: 10 rondas; en 3/6/9 Cacería (elige partes en Táctico desde Ajustes). Probar ×1/×2/×3 y Saltar.
4. Jugar → Cacería: mapa de rutas hasta Eclipsa.
5. Ajustes: probar Inglés, Táctico/Intervención, texto grande, reduce-motion.
6. Menú → Liga/Clasificación (Neon) con cuenta de invitado tras publicar un fantasma.
7. Ajustes → Instalar la app (PWA) y probar Entrenamiento offline.
8. Duelo: crear sala, compartir código; Directo en fin de semana si hay WS.

## 11. Nota 1–10

| Área | Nota |
|---|---|
| Jugabilidad | 8 — bucle completo y legible; equilibrio verificado con sims |
| Combate | 8 — salto firma con estela/onda/números, 3 modos, jefe de 3 partes |
| Visual | 8 — pintura de saga + marcos por código; cartas 3D podrían ser mayores |
| PWA | 8 — manifest/SW/offline verificados; instalación real pendiente de dispositivo físico |
| Online | 8 — Neon funcionando E2E (fantasmas/ladder/diario/duelos/mercado) |
| Estabilidad | 8 — 0 errores de consola, 29/29 tests, 3.140 combates sin cuelgues |

## 12. Siguiente paso recomendado

1. **Pulido de sensación**: cartas 3D +15% de tamaño, slow-mo del kill decisivo con la opción ya presente, y un stinger de victoria por saga.
2. **Reequilibrio fino** de ESC (39%) y TOR (75%) con otra tanda de 500 cacerías por dragón.
3. **Directo**: probar el gateway real desde dos clientes externos; si confirma, activar el evento de fin de semana.
4. **APK**: cuando el juego esté en HTTPS público, empaquetar con Bubblewrap/TWA (pasos en README §APK). No antes de las 2-3 semanas de juego real de usuarios.
