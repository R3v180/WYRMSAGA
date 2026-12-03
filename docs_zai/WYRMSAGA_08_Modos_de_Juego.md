# 08 · Modos de juego

Todos los modos deben ser **jugables con el pulgar** (una mano posible en vertical). Escritorio = misma UX ampliada.

| Modo | Online | Descripción |
|---|---|---|
| **Liga** | Async Neon | Fantasmas de cohorte; ranking; modo principal |
| **Cacería** | Offline OK | Roguelite: mapa de rutas, 6 dragones + Eclipsa; meta de reliquias de run |
| **Reto diario** | Seed global | Misma seed del día; tablero de líderes diario |
| **Locura** | Offline/async | Mutadores aleatorios (solo Pesadas, tienda cara, doble Eco…) |
| **Entrenamiento** | Offline | Vs IA; sin vidas de ranking |
| **Duelo amigos** | Async | Código de sala; te enfrentas al fantasma del amigo |
| **Directo** | Tiempo real | Evento fin de semana; **solo si** el entorno permite WS/SSE estable; si no, ocultar |

## Liga
- Cohortes por semana de registro / MMR blando.
- 10 rondas o 0 vidas.
- Al terminar se publica fantasma (opt-out en ajustes).

## Cacería (PvE)
- Mapa `MAP_01`: nodos de combate, tienda, evento, descanso, jefe de saga, jefe final.
- 1 vida de run / 3 fallos según dificultad elegida.
- Recompensas = cosméticos, códice, oro cosmético — **no** poder de Liga.

## Reto diario
- Seed UTC día.
- 1 run ranking; ilimitadas practice sin subir.

## Directo (condicional)
- Best of 1, timer de tienda 35 s.
- Si no hay infra: el botón muestra “próximamente” y no rompe el resto.

## Tutorial
- 5 minutos: tienda → colocar → salto → primera mini-Cacería (Ignarax debilitado).
- Obligatorias tooltips skippables; no paredes de texto.
