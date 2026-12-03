# 14 · Interfaz: mobile-first, escritorio y PWA

## 1. Plataforma (prioridad)
1. **Mobile-first PWA** (Android/iOS Safari/Chrome) — producto principal v1.
2. **Escritorio** navegador (misma app responsive).
3. **APK / tienda** más adelante: la arquitectura no debe impedirlo (ver doc 15), pero **no** se genera APK en esta entrega.

## 2. Layout
- Breakpoint base: **360×640** mínimo usable; diseño en **390×844** de referencia.
- Vertical por defecto. Landscape móvil: layout aceptable (tablero centrado) o lock soft a portrait con aviso.
- Escritorio: columna central del juego (max-width ~480 px para tablero/tienda) + laterales de códice/chat/ranking si hay ancho ≥1200 px. No rediseñar el combate a horizontal “PC-only”.

## 3. Controles
| Acción | Móvil | Escritorio |
|---|---|---|
| Mover carta | drag dedo | drag ratón |
| Comprar | tap | click |
| Velocidad combate | botones ×1/2/3 | botones + teclas 1/2/3 |
| Skip | botón | Espacio |
| Partes dragón | 3 botones grandes | 1/2/3 o click |
| Menú | hamburger / sheet inferior | click |

Targets táctiles ≥ **44×44 px**. Zonas de safe-area (notch, home indicator).

## 4. Pantallas mínimas
Splash (`LOAD_*`) → Menú (`KEY`/`LOAD`) → Selección modo → Héroe → Tienda+Tablero → Combate → Resultado → Liga/Códice/Ajustes/Tutorial.
Sheets inferiores para detalles de carta (no modales densos).

## 5. PWA UX
- `manifest.webmanifest`: nombre WYRMSAGA, iconos, `display: standalone`, `orientation: portrait`, theme color carmesí/oro.
- Service worker: cache app-shell + assets esenciales; partida offline de Cacería/Entrenamiento.
- “Añadir a pantalla de inicio” banner discreto (no agresivo).
- Instalable en Android Chrome; iOS: instrucciones simples en Ayuda.

## 6. Rendimiento UI
- 60 fps en menú; combate estable en gama media.
- No bloquear el hilo con cargas enormes; virtualizar listas de códice.
- Reducir motion: setting que corta slow-mo y partículas.
