# 04 · Combate: salto y modos

## 1. Principio
El combate es **espectáculo determinista** (seedado). El jugador siempre puede:
- **×1 / ×2 / ×3** velocidad
- **Saltar combate** (skip) tras haber visto al menos 1 salto, o siempre en rematch/replay
- En móvil: botones grandes bottom-right; no tap accidentales sobre cartas a mitad de animación

## 2. Resolución
1. Se calcula la cola de saltos por **velocidad/iniciativa** (stat oculto derivado de rareza + rol; publicados en tooltip avanzado).
2. Cada unidad viva, en su turno, elige objetivo según reglas del modo y **salta**.
3. Impacto: daño, efectos, empujes, muertes, Eco.
4. El combate termina cuando un bando no tiene unidades (o el dragón llega a 0 en las 3 partes / Corazón roto según doc 05).

Tope de seguridad: **60 saltos** o **45 s** a ×1 → empate: gana quien tenga más PV total restante; si igual, defensa (fantasma) gana en Liga (evita farming); en Cacería cuenta como fallo parcial.

## 3. El Salto (firma)
- Arco parabólico, sombra en el suelo, estela de color de saga, impacto con flash + número + micro-shake (más fuerte si Pesada o kill).
- Kill decisivo: 0,35 s de slow-mo opcional (desactivable en accesibilidad).
- Las cartas en reposo “respiran” (idle sutil) en la mesa.

## 4. Pesadas
- Rol Pesada: al impactar, **empuja 1 casilla** al objetivo si hay espacio en su fila; onda hace **20% del daño** a vecinos ortogonales.
- Empujar fuera de fila: no elimina; reordena hacia el borde.

## 5. Eco del caído
- La **primera** carta aliada que muere en el combate deja un **Eco** en su casilla durante 1 salto enemigo o hasta que actúe: repite su ATQ al **50%** contra el objetivo que la mató (o el más cercano). Visual: silueta teal/dorada.
- Osaria potencia el Eco (doc 06).

## 6. Tres modos de combate (opción de jugador / partida)
| Modo | Qué hace el jugador durante el combate |
|---|---|
| **Automático** | Todo IA de targeting; solo velocidad/skip |
| **Táctico** | Antes de cada salto aliado, eliges objetivo (timeout 4 s → auto) |
| **Intervención** | Como Automático + **1–2** acciones de maná: hechizo de mano o activa del héroe |

- Default recomendado móvil: Automático.
- La elección se guarda en perfil.
- En fantasmas: se graba el targeting táctico del defensor si jugó en Táctico; si no, targeting por defecto.

## 7. Targeting por defecto (Automático)
Orden: (1) matar si ATQ ≥ PV objetivo, (2) amenazas Pesadas / DPS altos, (3) fila delantera, (4) menor PV. Soportes: curan/buffean aliado más útil según habilidad.

## 8. Daño a vidas tras combate (Liga)
- Derrota: −1 vida.
- Si el ganador tiene ≥2× PV total restante del perdedor al inicio del combate: −2 vidas (stomada). Cacería nunca stomata (doc 02).

## 9. Claridad
- Barra de orden de saltos (pills) en la parte superior del área de combate.
- Números de daño legibles a 1 brazo en móvil (mín ~22 sp efectivo).
- Daltonismo: no solo color; icono de saga + forma.
