# 19 · Prompt de inicio (pegar en z.ai)

Clona el repo público del pack y pega **todo** el bloque siguiente en un chat nuevo Full-Stack.
(El `DATABASE_URL` de Neon te lo pasan por chat/variable de entorno; **no** viene en el repo.)

```
Vas a construir WYRMSAGA — Cacería de Dragones: auto-battler de cartas ORIGINAL, mobile-first, PWA primero (APK más adelante; NO generes APK ahora). Tienda → tablero → cartas que SALTAN. Cada 3 rondas: Cacería vs dragón colosal de 3 partes (Cabeza/Alas/Corazón). Online async (fantasmas + Neon); Directo solo si el entorno lo permite.

ENTREGA DEL REPO (completo; no falta nada esencial de diseño/arte/3D):
- Clona / replica este repositorio GitHub tal cual.
- docs_zai/WYRMSAGA_00 … 19 (léelos TODOS, enteros, en orden, ANTES de codear)
- Arte_ChatGPT/salida/ → 137 PNG por ID
- 3d_minimo/ → pocos GLB (doc 18)
- .env.example + .gitignore (el DATABASE_URL real te lo dan por chat/env; créalo en .env local y NO lo subas)
Fuente de verdad = esos documentos. Cómo codear lo decides tú.

REGLA ANTI-PARADA (crítica):
- NO te detengas a mitad pidiendo assets, clarificaciones, confirmaciones, "¿sigo?", más GLB, más arte, APIs extra de Neon, ni permisos.
- Si algo falta, es ambiguo o falla: elige la mejor solución mobile-first, usa fallback (placeholder, DB local, ocultar Directo, plano+PNG en vez de GLB) y anótalo en STATE.md / INFORME.md.
- El pack YA incluye el arte y el 3D mínimo. No existe una "biblioteca 3D grande" que debas reclamar. Jefes = PNG 2D, no dragones GLB.
- Cofre de recompensa = 3d_minimo/props/cofre.glb (animaciones Open/Close). No busques tapas sueltas.

Reglas de trabajo:
1. Proyecto completo A→Z. Sin fases con paradas. Sin esperar "continúa".
2. Al empezar: comprueba entorno (servidor, DB, paquetes, browser de pruebas, visión de imágenes, service workers). Crea STATE.md con plan + requisitos; mantenlo al día. Si te cortan, reanuda desde STATE.md sin rehacer lo hecho.
3. Orden doc 15: siempre versión jugable pronto (tienda → tablero → salto → 1 Cacería) y luego completa el resto.
4. Sensación: SALTO espectacular y legible; skip + ×2/×3 siempre; arte = PNG entregados; UI/marcos/sigilos por código.
5. Mobile-first PWA (manifest + SW; offline Entrenamiento/Cacería/tutorial). Escritorio = misma columna. Notas APK/TWA futuro sin empaquetar.
6. Prueba en continuo: ejecuta, juega, captura móvil+desktop, consola, tests de reglas, simulaciones doc 17, corrige.
7. Cero stubs, botones muertos o "resto del código".
8. Neon: solo DATABASE_URL; tablas ws_*; si falla → DB local y sigue. No imprimas secretos. Render preparado, NO desplegado.
9. Contenido original; créditos de 3d_minimo/CREDITS.md.
10. INFORME.md sincero al final (plantilla doc 17) + resumen en el chat.

Empieza ahora. No pares hasta cumplir la lista de aceptación del documento 17.
```

## Si se detiene (pegar tal cual)
```
No preguntes. No digas que falta material: el repo ya lo traía. Lee STATE.md + docs 17 y 18, aplica fallbacks si hace falta, continúa sin rehacer lo terminado y no pares hasta la lista de aceptación. Prueba en viewport móvil y escritorio.
```

## Pasada mobile/PWA
```
Pasada solo mobile-first y PWA: 360–390px, touch, safe-areas, installability, offline Entrenamiento/Cacería, calidad Baja, combates legibles. Corrige y actualiza INFORME.md. Sin pedir confirmación.
```

## Pasada visual/combate
```
Pasada de sensación: salto, impactos, Cacería B1–B4, fusión, foil, skip/velocidad. Mejora lo pobre, reequilibra, actualiza INFORME.md. Sin pedir confirmación.
```
