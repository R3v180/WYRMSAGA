# 12 · Dirección visual (2D / 3D)

## 1. Estilo
“Pintura de saga / TCG premium” fijado por las anclas en `salida/anclas/`. Saturación joya, rim light, sin texto en arte.

## 2. Capas
| Capa | Tecnología | Notas |
|---|---|---|
| Mesa / cámara | Three.js (o equivalente) | Cámara inclinada, niebla ligera |
| Cartas | Planos 3D + textura PNG | Inclinación, foil, salto |
| Jefes | Quad/plano con PNG B1–B4 | Nunca dragones GLB “cute” |
| UI | DOM/Canvas HTML | Mobile-first |
| Dados/cofres/monedas | GLB del catálogo 18 | Celebraciones / tienda |
| Marcos, sigilos, iconos | Código SVG | |

## 3. Calidad
- Prohibido: cubos grises, placeholders en entrega, dragones low-poly infantiles como jefe.
- Calidad Baja/Media/Alta: menos partículas / sombras en móvil low-end.
- Safe areas (notch) respetadas.

## 4. Arte pipeline
Usar IDs de `Arte_ChatGPT/salida/`. Si falta un PNG: silueta + color de saga y listar en INFORME; no inventar estilo distinto.
