# 01 · Visión y pilares

## 1. Qué es
WYRMSAGA es un **auto-battler de cartas** de fantasía épica. Entre combates compras y colocas. En combate tus cartas **saltan** sobre las rivales. Cada tres rondas no hay rival humano: hay un **dragón colosal** (la Cacería) con tres partes atacables.

Partidas de **8–15 minutos**. **Mobile-first** (vertical, pulgar), también escritorio. Distribución v1: **PWA**; camino a **APK** documentado, no empaquetado aún. Online asíncrono primero (fantasmas + Neon); PvP en directo solo como evento de fin de semana si el entorno lo permite.

## 2. Para quién
- Fans de dragones y sagas (página Mythic Realms y grupos afines).
- Jugadores de auto-battlers / shop-battlers que quieren un combate más espectacular y un PvE de verdad.
- Jugadores casuales que pueden pausar (async) y hardcore que quieren ligas por cohorte.

Tono: **épico amable**, no grimdark. Sin gore. Humor en el Gremio Áureo; solemnidad en Osaria y el final.

## 3. Las 3 firmas (identidad)
1. **La Cacería.** Dragón colosal cada 3 rondas; partes Cabeza / Alas / Corazón. Es el gancho visual y el ritmo de la partida.
2. **Salto con peso.** Toda carta salta con arco, sombra y onda. Las Pesadas empujan. El combate se acelera (×2 / ×3) y se puede saltar (skip) tras la primera visualización.
3. **Sigilos.** Runas entre casillas que cambian la colocación sin arte nuevo (SVG por código).

## 4. Pilares de diseño
| Pilar | Implicación |
|---|---|
| La tienda es el juego; el combate es el espectáculo | Skip y velocidades siempre disponibles; resolución legible |
| Azar en la oferta, no en la resolución | Misma semilla + mismos estados → mismo resultado |
| Derrota también paga | Rachas de derrota dan oro/ofertas mejores; Cacería da recompensa aunque falles (menor) |
| PvE desde el día 1 | Modo Cacería (mapa de rutas) completo en v1 |
| Async primero | Fantasmas; sin colas para el modo principal |
| Monetización limpia | Cosméticos y tiempo; **nunca** poder PvP; **sin** cajas con probabilidad |
| Original | No copiar nombres, arte ni sistemas propietarios de Arcane Rush u otros |

## 5. Reglas de oro (no negociables)
1. Contenido 100% original en lore, nombres, reglas y presentación.
2. El combate debe sentirse **espectacular y claro**; si hay duda entre “bonito” y “legible”, gana legible.
3. Nada de funciones simuladas, botones muertos ni “TODO” en la entrega.
4. `DATABASE_URL` solo en entorno; nunca en código, cliente, capturas ni INFORME.
5. Prefijo de tablas `ws_`. No tocar otras tablas de la misma Neon.
6. Render y empaquetado: **preparados y documentados, sin desplegar** en la entrega a z.ai.
7. Si el entorno no permite WebSockets / procesos largos, el Directo se oculta y el async sigue siendo el producto principal.
8. Arte de cartas/jefes: usar los PNG entregados por ID. Marcos, números y texto: por código.
9. 3D: solo el catálogo mínimo del doc 18 (mesa, dados, cofres, monedas). Los dragones jefe son **2D/pintura + vídeo**, no GLB de la biblioteca grande.
10. Sé sincero en el INFORME: distingue probado / hecho sin probar / no hecho.

## 6. Lo que NO es este juego
- No es un clon de Arcane Rush (inspiración de género, diseño propio).
- No es un RPG de acción 3D con dragones low-poly.
- No es un gacha de poder: la colección no compra victorias en Liga.
- No depende de población en tiempo real para ser jugable.

## 7. Fantasía del jugador (una frase)
“Forjo mi compañía en el Tomo, la hago saltar como un ejército vivo y derribo dragones legendarios — hoy contra fantasmas, el fin de semana en directo.”
