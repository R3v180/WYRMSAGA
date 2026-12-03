# 03 · Tablero, cartas y fusión

## 1. Tablero
- Vista **mobile-first vertical**: tu compañía abajo, rival (o dragón) arriba.
- Casillas del jugador: **7** — fila delantera **4**, fila trasera **3** (la delantera más ancha visualmente).
- Rival: espejo arriba (en Cacería el dragón ocupa la zona superior; no hay 7 casillas rivales).
- Escritorio: mismo layout centrado en columna (max-width ~480–560 px del tablero) con paneles laterales de info; no se rediseña a “dos columnas de combate”.
- Drag & drop táctil (dedo) y ratón; feedback de casilla válida/ inválida.

## 2. Anatomía de una carta (datos)
| Campo | Descripción |
|---|---|
| `id` | ID estable = ID de arte (`BRA_C01`…) |
| Nombre | localizado |
| Saga | BRA / ESC / ESP / TOR / OSA / ORO / NEU |
| Rareza | Común / Rara / Épica / Dragón / Dorada (fusionada) |
| Coste | oro de tienda |
| ATQ / PV | enteros |
| Rol | Tanque / DPS / Soporte / Pesada / Única |
| Habilidad | texto corto + efecto de reglas |
| Sinergia de saga | keyword (Ardor, Helada, Brote, Cadena, Eco, Botín) |
| Arte | PNG 1:1; el marco, coste y ATQ/PV los dibuja el juego |

## 3. Colocación
- Solo se coloca en fase de tienda (o pausa pre-combate si el modo lo permite).
- Fila trasera: +1 alcance lógico para soportes (atacan 2º o priorizan curar/buff); no “no pueden ser golpeados”, pero los enemigos priorizan la fila delantera si hay objetivo válido.
- Reordenar libre entre casillas propias.
- Vaciar casilla = devolver al banquillo si hay hueco.

## 4. Sinergias de saga (umbrales)
Al tener N cartas de la misma saga en el tablero (no banquillo):

| N | Bonus |
|---|---|
| 2 | keyword nivel 1 |
| 4 | keyword nivel 2 |
| 6 | keyword nivel 3 (potente, raro en v1) |

Keywords (resumen; números en doc 06):
- **Ardor (Brasa):** stacks de quemadura; al ser herida gana ATQ temporal.
- **Helada (Escarcha):** ralentiza / retrasa el próximo salto rival.
- **Brote (Espina):** +PV o crecimiento al inicio de cada ronda de combate.
- **Cadena (Tormenta):** efectos rebotan a un segundo objetivo cercano.
- **Eco (Osaria):** al morir, chance o refuerzo del Eco del caído.
- **Botín (Áureo):** +oro o +interés; robos de valor.

Neutrales no cuentan para umbrales de saga, pero sí ocupan casilla.

## 5. Fusión
- **3 copias del mismo `id` base** (mismo nivel de fusión) → 1 carta **Dorada** del siguiente nivel.
- Niveles: base → ★ → ★★ (máximo v1). Dragón joven (C08) fusiona a ★ con stats altos.
- Al fusionar se abre el **Molde de fusión**: eliges **1 de 2** habilidades (la original mejorada vs una alternativa de la misma saga). La no elegida no se guarda.
- Visual: marco dorado animado (código), partículas, sonido “forge”; la carta resultante vuelve al banquillo o sustituye en casilla si una de las 3 estaba colocada.

## 6. Vender
- 50% del coste de compra (mín 1). Cartas fusionadas: valor según tabla (★ vende por 5, ★★ por 8) salvo que se documente otra en equilibrio.

## 7. Héroe
- No ocupa casilla de las 7.
- Pasiva siempre activa.
- Activa: solo en modo **Intervención** (doc 04), 1 uso por combate salvo rarezas.
