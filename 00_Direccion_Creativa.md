# WYRMSAGA · 00 · Dirección creativa (decisiones del director)

Título provisional: **WYRMSAGA — Cacería de Dragones** (comprobar disponibilidad del nombre antes de publicar).
Estas son las decisiones que fijan el arte y el diseño. el entorno de build ejecuta; aquí se decide qué se hace y por qué.

## 1. Qué es
Un auto-battler de cartas para móvil y escritorio. Forjas una compañía en una tienda, la colocas en el tablero y tus cartas **saltan** sobre las rivales. Cada tres rondas la compañía se enfrenta a un **dragón colosal** (la Cacería) que se derrota atacando sus partes.
Mundo: **el Tomo de las Sagas**. Cada facción es una saga distinta del libro. Encaja con la página Mythic Realms (sagas épicas, dragones, varios idiomas).

## 2. Por qué este concepto (criterio de éxito)
| Razón | Decisión |
|---|---|
| El género engancha, pero todos son clones | Hueco comprobado en la investigación: combate espectacular con saltar/acelerar, intervención opcional y PvE desde el día 1 |
| El público de tu página y grupos ama los dragones | El dragón no es un adorno: es el **jefe de cada tres rondas** y el objetivo de cada partida |
| El 3D descargado es simple y de aire infantil | Los dragones y jefes van como **ilustración épica 2.5D + vídeo de Grok**; el 3D se limita a la mesa |
| ChatGPT hace arte 2D muy superior a este 3D | El arte se genera por lotes con una guía de estilo única (carpeta `Arte_ChatGPT`) |
| Partidas cortas y asíncronas | Rivales grabados (sin esperas), PvP en directo solo como evento de fin de semana |

## 3. Las 3 firmas del juego (y lo que descarto)
1. **La Cacería.** Cada tercera ronda no hay rival humano: hay un dragón con tres partes (Cabeza, Alas, Corazón). Tus cartas saltan sobre la parte que eliges. Cabeza rota: sin aliento. Alas rotas: sin barrido. Corazón: mata. Cada dragón tiene su arena, su música y su vídeo.
2. **Salto con peso.** El verbo del juego. Toda carta salta sobre su objetivo con arco, sombra y onda. Las cartas **Pesadas** empujan una casilla al objetivo y la onda daña a las vecinas. Es la animación firma convertida en regla.
3. **Sigilos.** Runas que se colocan entre casillas y dan efectos a las dos cartas contiguas. Cambia cómo colocas sin necesitar arte nuevo: los sigilos se dibujan por código.

**Descartado y por qué**
- *Doble cara:* dobla el arte de cada carta y es el punto donde ChatGPT pierde coherencia. Se sustituye por el **marco dorado animado** al fusionar.
- *Jefe mundial semanal:* queda para después del lanzamiento (necesita comunidad). El diseño lo deja previsto.
- *Subasta ciega y deuda:* demasiadas capas para móvil. Se queda solo la **tienda de dos pisos** (el altillo con la carta del dragón que baja de precio cada ronda).

## 4. Las 6 sagas (facciones) y su dragón
| Saga | Identidad | Palabra clave | Dragón jefe | Paleta |
|---|---|---|---|---|
| **Casa Brasa** | forjadores y jinetes del fuego | **Ardor** (acumula quemadura, crece al ser herida) | **Ignarax**, Wyrm de la Forja | carmesí, naranja fundido, carbón, oro |
| **Orden Escarcha** | caballeros y bestias del invierno | **Helada** (retrasa al rival) | **Glaciarion**, Wyrm del Ventisquero | azul hielo, blanco, plata, marino |
| **Pacto Espina** | druidas y bestias del bosque | **Brote** (crece cada ronda) | **Verdaroth**, Wyrm del Bosque Antiguo | esmeralda, musgo, ámbar, corteza |
| **Cónclave Tormenta** | magos y criaturas del rayo | **Cadena** (los efectos rebotan) | **Tempestrix**, Wyrm de la Tormenta | violeta, cian eléctrico, índigo |
| **Legión Osaria** | huesos, espectros y nigromantes | **Eco** (lo que muere deja eco) | **Morthadar**, Wyrm Osario | marfil, verde espectral, negro, púrpura |
| **Gremio Áureo** | mercaderes, goblins y mercenarios | **Botín** (economía y oro) | **Aurumbra**, Wyrm del Tesoro | oro, cobre, rojo profundo, turquesa |
| Neutrales | errantes y criaturas libres | — | — | tonos neutros cálidos |
| Final | tras vencer a las seis sagas | — | **Eclipsa**, Wyrm Ancestral | negro, oro, violeta de eclipse |

Cada saga tiene 12 criaturas en el juego completo, de las que **8 se ilustran en la primera tanda**, de nivel 1 a 5. La de nivel 5 es siempre el **dragón de la saga** (un dragón joven jugable, distinto del dragón jefe colosal).

## 5. Combate y modos (resumen; el detalle va en el pack para el entorno de build)
- **Tres formas de combatir, a elegir:** Automático, Táctico (eliges objetivo de cada salto) e Intervención (maná para 1-2 hechizos o la habilidad del héroe).
- **Modos:** Liga (rivales grabados, ranking por cohortes, con Neon), Cacería (aventura por mapa de rutas contra los dragones), Reto diario, Locura (reglas aleatorias), Entrenamiento contra IA, Duelo de amigos asíncrono, y Directo (evento de fin de semana).
- **Tienda:** dos pisos. Altillo con una carta potente cuyo precio baja cada ronda sin comprador.
- **Fusión:** al juntar 3 copias eliges qué habilidad conserva la carta dorada (molde de fusión).
- **Eco del caído:** la primera carta que muere deja un eco que repite su ataque a mitad de daño.

## 6. Reparto de lo visual
| Elemento | Cómo se hace | Quién |
|---|---|---|
| Ilustración de cartas, héroes, hechizos, reliquias | Pintura 2D | ChatGPT (guía en `Arte_ChatGPT`) |
| Dragones jefe | Pintura de escena, 4 estados (reposo, ataque, herido, caído) + bucles de vídeo | ChatGPT + Grok |
| Marcos, runas, iconos, interfaz | Por código (vectorial) con efectos de brillo | el entorno de build |
| Tablero | Mesa 2.5D con cámara inclinada, niebla y partículas | el entorno de build (Three.js) |
| Cartas | Planos 3D que se inclinan, brillan (foil) y saltan con sombra | el entorno de build |
| Dados, cofres y monedas | Los pocos modelos 3D que se aprovechan de la biblioteca descargada | el entorno de build |
| Vídeos | ~20 clips: jefe nuevo, jefe caído, subir de rango, dragón legendario | Grok |

**Del 3D descargado se usa solo:** los dados D6/D20, los cofres con tapa animable y las monedas. Todo lo demás queda archivado en `3d`. El 3D se usa donde luce (mesa, cartas, dados), no para los dragones.

## 7. Tono visual
**"Pintura de libro de sagas iluminado"**: épica, cálida y legible en móvil. Colores saturados tipo joya, luz dramática con borde de color, toques de oro. Épico pero no sombrío: sin gore, accesible para el público general de dragones.

## 8. Monetización (se prepara, no se activa al principio)
Gratis al lanzar. Después, anuncios de vídeo opcionales a cambio de recompensa y cosméticos (marcos, variantes de arte, dados). Nada de ventaja de poder en PvP y **sin cajas con probabilidades**. Si se cobra, consultar la fiscalidad.

## 9. Qué ocurre ahora
1. Generar el arte con ChatGPT siguiendo `Arte_ChatGPT/ARTE_00` y los lotes por saga.
2. Pasarme las primeras imágenes para validar el estilo antes de generar las 130.
3. Yo escribo el pack de documentos para el entorno de build, con las imágenes ya nombradas.
4. Elegir los modelos 3D mínimos (dados, cofres, monedas) y la carpeta de entrega.
