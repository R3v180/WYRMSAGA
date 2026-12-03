# 02 · Bucle y tienda

## 1. Bucle de una partida (Liga / estándar)
1. **Preparación:** eliges héroe (o rotación diaria fija en Reto).
2. **Ronda n — Tienda:** ganas oro, ves 5 cartas + altillo, compras, vendes, rerrolas, colocas en tablero, colocas sigilos (si desbloqueados).
3. **Combate:** vs fantasma / IA / dragón (si ronda 3, 6 o 9).
4. **Resultado:** vidas / trofeos / botín; si vidas = 0 → derrota con premio de consuelo.
5. Tras ronda 10 (o KO): pantalla de resultado, ranking de cohorte actualizado si hay cuenta.

Duración objetivo: **8–15 min**.

## 2. Vidas y victoria
- Vidas iniciales: **5**.
- Derrota en combate normal: **−1 vida** (o −2 si el rival tiene mucha más potencia; ver doc 04).
- Derrota en Cacería: **−1 vida** siempre (el dragón no “stompea” vidas extra).
- Victoria de partida: sobrevivir a la ronda 10 **o** alcanzar **10 trofeos** (lo que ocurra primero en Liga rápida; en Liga estándar se juegan hasta 10 rondas o vidas 0).
- **Modo Liga v1 (simple):** 10 rondas o vidas 0; la puntuación es trofeos + bonus de Cacería.

## 3. Oro
| Momento | Oro |
|---|---|
| Inicio ronda 1 | 3 |
| Ingreso al empezar ronda n | `min(10, n + 2)` (r1: ya tienes 3; al empezar r2: +4, r3: +5 … tope +10) |
| Interés | +1 oro por cada 10 oro ahorrados al **final** de la fase de tienda (máx +5) |
| Vender carta | 50% del coste de compra (redondeo abajo, mín 1) |
| Racha de 2 derrotas | +1 oro extra al ingreso; 3 derrotas: +2; 4+: +3 |
| Skip de anuncio recompensado (si activo) | no da oro de poder; solo cosmético / reroll gratuito cosmético (doc 11) |

## 4. Tienda — oferta
- **5 ranuras** de oferta generadas por semilla de partida + número de ronda + rareza por curva.
- **1 altillo** (ranura especial arriba): carta de rareza alta (Épica o Dragón joven). Precio inicial **8**; si no se compra, **−1** al empezar cada ronda siguiente (mín 3). Al comprarla, se regenera un nuevo altillo al precio 8.
- Curva de rareza (probabilidades base por ranura, ajustables por ronda):

| Ronda | Común | Rara | Épica | Dragón joven (C08 de saga) |
|---|---|---|---|---|
| 1–2 | 70% | 25% | 5% | 0% |
| 3–4 | 55% | 30% | 12% | 3% |
| 5–6 | 40% | 35% | 18% | 7% |
| 7–8 | 30% | 35% | 25% | 10% |
| 9–10 | 25% | 30% | 30% | 15% |

- Costes base: Común **3**, Rara **4**, Épica **5**, Dragón joven **6** (altillo puede mostrar Épica/Dragón con precio propio).
- **Reroll:** primera vez en la ronda cuesta **1**; luego 2, 3, 4… (reset al cambiar de ronda). El altillo **no** cambia con reroll normal (solo con compra o al pasar ronda sin compra, baja precio).
- **Congelar (pin):** puedes fijar hasta **2** cartas de la oferta para que sobrevivan al reroll (cuestan 0; se despinan al comprarlas o al pasar de ronda).
- **Mercado con memoria (anti-meta suave):** si en las últimas 20 partidas de la cohorte una carta concreta tiene winrate >58% en top 20%, su aparición en oferta baja un 15% relativo esa semana. Visible solo como “la tienda está inquieta” (sin números al jugador casual); log interno para equilibrio.

## 5. Mano / banquillo
- Cartas compradas van al **banquillo** (hasta **8**).
- Del banquillo al tablero (máx 7 en campo).
- Sobrecarga de banquillo: no puedes comprar si banquillo lleno (debes vender o colocar).

## 6. Semilla y fairness
- Cada partida tiene `seed` pública al terminar (reproducible).
- El azar de la tienda usa la semilla; el combate es **determinista** dado el estado del tablero, sigilos, RNG de combate seedado y decisiones tácticas grabadas.
- En Reto diario: misma seed mundial del día para todos.

## 7. UI de tienda (sensación)
- Las cartas de oferta son planos 3D con foil suave; al comprar, vuelan al banquillo con un “clink” de moneda.
- El altillo tiene luz distinta (dorado) y un cartel de precio grande.
- Contador de oro siempre visible; interés previsto se muestra al pasar el dedo/ratón sobre el oro.
