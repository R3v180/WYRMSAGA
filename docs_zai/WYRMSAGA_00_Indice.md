# WYRMSAGA · 00 · Índice y cómo usar estos documentos

**WYRMSAGA — Cacería de Dragones** es un auto-battler de cartas **mobile-first** que también brilla en escritorio. Entrega v1: **PWA** (instalable en el móvil). Más adelante se podrá envolver en **APK** (TWA/Capacitor) sin reescribir el juego; en esta entrega no se genera APK. Forjas una compañía en una tienda, la colocas en un tablero y tus cartas **saltan** sobre las rivales. Cada tres rondas: **Cacería** contra un dragón colosal. Mundo: el Tomo de las Sagas. Público: fans de fantasía épica y dragones (Mythic Realms).

Estos documentos dicen **qué debe ser el juego, cómo debe funcionar y cómo debe verse**. Cómo programarlo lo decide quien lo construya. Son la fuente de verdad: si algo no está escrito, se elige lo que dé mejor experiencia y se anota en `STATE.md` y en el informe.

## Documentos
| Nº | Documento | Contenido |
|---|---|---|
| 00 | Índice | este documento, glosario y cifras clave |
| 01 | Visión y pilares | qué es, para quién, firmas, reglas de oro |
| 02 | Bucle y tienda | rondas, oro, oferta, altillo, rerolls |
| 03 | Tablero, cartas y fusión | casillas, colocación, 3→1, molde de fusión |
| 04 | Combate: salto y modos | automático, táctico, intervención; peso; eco |
| 05 | La Cacería | dragones jefe, 3 partes, arenas, recompensas |
| 06 | Sagas, cartas, héroes, hechizos, reliquias | catálogo jugable v1 con IDs de arte |
| 07 | Sigilos y sistemas especiales | runas entre casillas, eco, memoria de mercado |
| 08 | Modos de juego | Liga, Cacería, diario, locura, duelo, directo |
| 09 | IA y fantasmas | rivales grabados, bots, dificultad |
| 10 | Online, Neon y ligas | cuentas, cohortes, ranking, seguridad |
| 11 | Progresión y monetización | rangos, cosméticos, anuncios opcionales |
| 12 | Dirección visual 2D/3D | arte, mesa, cartas, jefes, calidad |
| 13 | Animación, audio y sensación | salto, impactos, música, clips |
| 14 | Interfaz móvil y escritorio | pantallas, HUD, controles táctiles |
| 15 | Entorno y entrega | z.ai → local → Render preparado; `DATABASE_URL` |
| 16 | Idiomas y accesibilidad | es/en (+ más), opciones |
| 17 | Calidad y aceptación | pruebas, simulaciones, INFORME.md |
| 18 | Catálogo 3D mínimo | qué GLB usar y créditos |
| 19 | Prompt de inicio | texto para pegar en z.ai |

## Inventario del zip (completo — z.ai no debe pedir más)
```
WYRMSAGA_completo/
  docs_zai/                 ← WYRMSAGA_00 … 19 + visor.html
  Arte_ChatGPT/salida/      ← 137 PNG por ID (cartas, jefes, UI…)
  3d_minimo/                ← GLB mínimos (doc 18) + CREDITS.md
  .env                      ← DATABASE_URL Neon (secreto)
  .env.example
  .gitignore                ← ignora .env
  00_Direccion_Creativa.md
  LEEME.txt
```
Si algo no carga: fallback y seguir. **Prohibido detenerse** a pedir assets o confirmaciones (ver doc 19).

## Glosario
| Término | Significado |
|---|---|
| Compañía | el equipo de cartas del jugador en una partida |
| Tienda | oferta de cartas comprables entre combates |
| Altillo | carta potente de la tienda cuyo precio baja cada ronda sin comprador |
| Tablero | rejilla donde se colocan las cartas antes del combate |
| Salto | animación y verbo de ataque: la carta salta sobre su objetivo |
| Pesada | carta que al saltar empuja y daña a vecinas |
| Fusión | 3 copias iguales → 1 carta dorada de nivel superior |
| Molde de fusión | al fusionar, eliges qué habilidad conserva la carta |
| Sigilo | runa colocada entre dos casillas; afecta a ambas |
| Eco del caído | la 1ª carta aliada que muere deja un eco a mitad de daño |
| Cacería | combate cada 3 rondas contra un dragón colosal de 3 partes |
| Fantasma | rival asíncrono: snapshot de compañía + comportamiento grabado |
| Saga | facción (Brasa, Escarcha, Espina, Tormenta, Osaria, Áureo) |
| Héroe | líder de la partida; pasiva + activa (en modo Intervención) |
| Reliquia | objeto pasivo de metajuego / recompensa de Cacería |
| Cohorte | liga agrupada por fecha de inicio para que los nuevos no peleen vs veteranos |

## Cifras clave (todos los documentos las respetan)
- Tablero jugador: **7 casillas** en dos filas (4 delante / 3 detrás) — espejo rival.
- Tienda: **5 cartas** visibles + **1 altillo**; reroll cuesta oro creciente.
- Rondas de partida estándar: **10** (combates 1–10); Cacería en rondas **3, 6 y 9**.
- Oro inicial ronda 1: **3**; ingreso base por ronda: **+1** acumulativo (ronda n da n+2, tope 10).
- Fusión: **3** copias → 1 de rareza/nivel superior; molde: eliges **1 de 2** habilidades.
- Sagas: **6** + neutrales; v1 jugable: **48 criaturas de saga** (8×6) + **6 neutrales** + **12 héroes** + **12 hechizos** + **12 reliquias** + **7 jefes** (6 sagas + final).
- Modos de combate: **Automático / Táctico / Intervención**.
- Modos de juego v1: Liga (fantasmas), Cacería (PvE rutas), Reto diario, Locura, Entrenamiento, Duelo amigos, Directo (fin de semana si el entorno lo permite).
- Idiomas v1: **es, en** (estructura lista para fr, de, pt, ja, zh-CN).
- Prefijo de tablas Neon: **`ws_`**. Variable: solo **`DATABASE_URL`**.
- Arte: PNG por ID en `Arte_ChatGPT/salida/` (sin texto en la imagen; marcos por código).
