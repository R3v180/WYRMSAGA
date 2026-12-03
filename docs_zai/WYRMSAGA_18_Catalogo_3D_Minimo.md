# 18 · Catálogo 3D mínimo (definitivo)

Todo lo 3D que necesita el juego **ya está** en `3d_minimo/` del zip. **No pidas** más modelos, la biblioteca grande ni dragones GLB. Si un GLB falla al cargar: usa un plano/sprite + PNG y sigue; anótalo en INFORME. **Nunca te detengas** por un asset 3D.

## 1. Obligatorios (usar)
| Archivo en el zip | Uso |
|---|---|
| `3d_minimo/props/cofre.glb` | **Único cofre de recompensa.** Trae animaciones `Chest_Open`, `Chest_Opened`, `Chest_Close`, `Chest_Closed`. Úsalas. |
| `3d_minimo/props/moneda.glb` | Feedback de oro |
| `3d_minimo/props/pila_monedas.glb` | Tienda / victoria |
| `3d_minimo/props/monton_monedas.glb` | Botín / Gremio Áureo |
| `3d_minimo/cartas/fig_dado.glb` | Celebración / modo Locura |

## 2. Opcionales (si encajan; si no, ignóralos)
| Archivo | Nota |
|---|---|
| `props/cofre_raro.glb` | Variante visual; **sin** animación de tapa. Preferir `cofre.glb` con skin/color si falla. |
| `props/saco.glb` | Botín decorativo |
| `props/llave_oro.glb` | UI meta |
| `cartas/fig_moneda.glb` | Variante moneda |
| `cartas/carta_frente.glb` / `carta_reverso.glb` | Mesh de carta; si no encaja → **plano 3D + PNG** (`BACK_01` / arte de carta). Eso es el camino por defecto recomendado. |

## 3. Prohibido pedir / usar
- Dragones o criaturas GLB (jefes = PNG `bosses/*_B1..B4`).
- `cofre_tapa*.glb` u otras tapas sueltas: **no están en el pack** a propósito (eran meshes casi idénticos; el abierto/cerrado lo resuelve `cofre.glb`).
- La biblioteca `biblioteca-3d` completa.

## 4. Arte 2D (también completo en el zip)
Carpeta `Arte_ChatGPT/salida/` — **137 PNG** con IDs fijos. Marcos, números y texto: **por código**. Si falta un PNG concreto (no debería): placeholder del color de saga + ID y sigue.

## 5. Créditos
Incluye en pantalla Créditos el texto de `3d_minimo/CREDITS.md` (solo autores de los GLB usados).

## 6. Rendimiento
Pocos meshes; pool de monedas; calidad Baja en móvil low-end.
