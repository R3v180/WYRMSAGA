# 07 · Sigilos y sistemas especiales

## 1. Sigilos
Runas **dibujadas por código (SVG/Canvas)**, no PNGs de ChatGPT. Se colocan en los **bordes entre dos casillas** adyacentes de tu tablero (hasta **2** sigilos en v1; 3 con reliquia/meta).

| Sigilo | Efecto a las 2 cartas tocadas |
|---|---|
| Vínculo | Comparten +1 ATQ |
| Bastión | Comparten +2 PV |
| Chispa | El primero que salte de los dos gana +2 ATQ ese salto |
| Espejo | Si uno muere, el otro gana escudo 3 |
| Saqueo | Si ambos sobreviven: +1 oro |
| Helada menor | El enemigo que golpee a cualquiera queda retrasado 0,2 s |

- Se compran en tienda como “carta-sigilo” (coste 2) o se ganan en Cacería.
- No ocupan las 7 casillas de unidad.
- En móvil: modo “colocar sigilo” con taps en los puntos medios entre casillas (targets ≥44 px).

## 2. Molde de fusión
Al fusionar 3: UI a pantalla completa (mobile sheet) con **2 cartas candidatas** de habilidad. Tap para elegir. Timeout 20 s → elige la primera. Ver doc 03.

## 3. Mercado con memoria
Servidor (Neon) agrega winrate por carta en la cohorte (ventana 7 días). Ajusta pesos de oferta (doc 02). Sin conexión: pesos base.

## 4. Defensa “con carácter” (fantasmas)
Al guardar un fantasma se almacena:
- Compañía + posiciones + sigilos + héroe + reliquia
- Modo de combate preferido
- Si Táctico: mapa de prioridades simples (p.ej. “focus soportes”, “focus tanques”) elegido en un menú de **una decisión** post-partida: 3 opciones. Hueco de mercado de la investigación, versión ligera móvil.

## 5. Skip / replay
- Skip combate siempre disponible tras 1er salto (o inmediato en ×3 si opción “skip rápido” en ajustes).
- Replay desde seed al final.

## 6. Códice
Entradas desbloqueables por ver carta / derrotar dragón. Arte + lore corto. Mobile: lista con búsqueda.
