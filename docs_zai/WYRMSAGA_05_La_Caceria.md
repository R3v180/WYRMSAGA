# 05 · La Cacería (dragones jefe)

## 1. Qué es
Cada **ronda 3, 6 y 9** de una partida estándar, el combate no es vs fantasma: es vs un **dragón colosal** de la saga dominante en la seed de partida (o el de la ruta en modo Cacería).

En la partida final del modo Cacería (mapa) aparece **Eclipsa** (`FIN_*`).

## 2. Presentación
- Zona superior: **escena pintada** del dragón (PNG 3:2 `*_B1` idle).
- Estados: `B1` reposo → `B2` ataque → `B3` herido → `B4` caído. Crossfade o swap según umbrales de PV.
- **No** se usan dragones GLB de la biblioteca grande.
- Opcional v1.1: bucle de vídeo Grok detrás; v1 puede ser solo PNG + partículas + shake.
- Inferior: tus 7 cartas saltan **hacia arriba** a la parte elegida.

## 3. Tres partes
| Parte | Qué desactiva al romperla | PV base (escala por ronda) |
|---|---|---|
| **Cabeza** | Aliento (daño en cono a 2–3 cartas) | alto |
| **Alas** | Barrido (empuja / daña fila delantera) | medio |
| **Corazón** | Mata al dragón al llegar a 0 | muy alto |

- Romper Cabeza y Alas **antes** del Corazón reduce mucho el peligro.
- El jugador (Táctico/Intervención) o la IA elige a qué parte salta cada carta.
- Automático prioriza: si aliento/barrido aún activos y peligrosos → Cabeza/Alas; si no → Corazón.

## 4. Escalado rápido (v1)
| Ronda | Multiplicador PV/ATQ del dragón |
|---|---|
| 3 | ×1.0 (dragón de saga menor) |
| 6 | ×1.45 |
| 9 | ×2.0 |
| Final mapa | Eclipsa ×2.6 |

Stats exactos por dragón en tabla de equilibrio interna; objetivos: ~55–65% winrate de Cacería r3 en jugadores medios tras tutorial.

## 5. Patrones por dragón (identidad)
| ID | Dragón | Firma de ataque |
|---|---|---|
| BRA | Ignarax | Quemadura en aliento; suelo de lava en bordes |
| ESC | Glaciarion | Congela (salta más tarde) |
| ESP | Verdaroth | Invoca 1 brote enemigo menor |
| TOR | Tempestrix | Cadena de rayos entre cartas |
| OSA | Morthadar | Roba Eco / miedo breve |
| ORO | Aurumbra | Roba 1 oro al golpear (mín 0); lluvia de monedas visual |
| FIN | Eclipsa | Alterna colores de las 6 sagas; aliento eclipse |

## 6. Recompensas
- Victoria: cofre (modelo 3D mínimo) + carta rara/épica o reliquia menor + oro.
- Derrota: oro menor + 1 carta común garantizada (“la caza enseña”).
- Primera vez que derrotas cada dragón: entrada en códice + cosmético de marco menor (gratis).

## 7. Mobile-first
- Partes del dragón = **3 hitboxes grandes** tappable en Táctico (Cabeza / Alas / Corazón) con iconos.
- Escritorio: mismos hitboxes + teclas 1/2/3.
- El arte del dragón no debe tapar los botones de velocidad/skip (safe area inferior).
