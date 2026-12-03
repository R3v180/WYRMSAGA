# 17 · Calidad y criterios de aceptación

El juego no está terminado porque arranque: lo está cuando cumple esto y se ha **comprobado**. No declarar probado lo no ejecutado.

## 1. Forma de trabajo
- De la A a la Z, sin fases con paradas ni “¿sigo?”.
- Ciclo: construir → ejecutar → jugar (móvil emulado + desktop) → capturas → consola → corregir.
- Sin stubs, botones muertos ni “resto del código”.

## 2. Rendimiento (referencia)
Móvil gama media (emulado o real) + portátil gráficos integrados.
| Medida | Objetivo |
|---|---|
| Menú PWA | 60 fps |
| Combate ×1, 14 unidades, calidad Media | ≥30 fps móvil / ≥45 desktop |
| Combate calidad Baja | ≥40 fps móvil |
| Entrada a partida | < 4 s tras assets cacheados |
| Reroll tienda | < 100 ms feedback |
| Instalación PWA | funciona en Chrome Android |

## 3. Pruebas obligatorias
### Reglas automáticas
Una prueba por: curva de tienda, fusión 3→1, molde, sigilos, Eco, sinergias 2/4/6, 3 modos de combate, Cacería 3 partes, vidas/stomata, seed determinista, keywords de las 6 sagas, hechizos, reliquias, héroes.

### Simulaciones
- ≥ **2.000** combates IA vs IA por seed batch.
- ≥ **500** Cacerías simuladas (r3/r6/r9).
- ≥ **200** partidas Liga simuladas para winrate por carta (memoria de mercado).
Si el entorno no llega: máximo posible + cifra real en INFORME.

### Punta a punta manual/automática
- Tutorial completo en viewport móvil.
- Partida Liga offline-fallback + online si Neon.
- Cacería hasta un dragón y hasta Eclipsa (puede ser cheat de progreso en test).
- Fusión + molde.
- PWA: installability checklist, offline Entrenamiento.
- i18n es/en en pantallas clave.

### Visual
Capturas: menú, tienda, combate salto, cada saga en tablero, cada dragón B1/B4, fusión, Liga. **Mirarlas.** Corregir pobre/plano/cortado.

## 4. Lista de aceptación
- [ ] Mobile-first jugable + escritorio usable
- [ ] PWA instalable / standalone documentada
- [ ] Tienda, tablero 7, fusión, sigilos
- [ ] Combate salto ×1/2/3 + skip + 3 modos
- [ ] Cacería con partes y 7 jefes (arte)
- [ ] 6 sagas + neutrales + héroes + hechizos + reliquias v1
- [ ] Fantasmas + Liga (o IA si sin Neon)
- [ ] Modos: Cacería, diario, locura, entrenamiento, duelo async
- [ ] Directo solo si entorno OK; si no, oculto
- [ ] es/en + accesibilidad básica
- [ ] Neon `ws_*` / fallback local; sin secretos en repo
- [ ] Render y APK futuro documentados, no desplegados/generados
- [ ] README ES + STATE.md + INFORME.md

## 5. INFORME.md obligatorio (12 puntos)
1. Qué se construyó y cómo arrancar (local + PWA).
2. Tabla requisitos docs 01–16: probado / sin probar / parcial / no hecho.
3. Pruebas y resultados reales.
4. Simulaciones y equilibrio (antes/después).
5. Rendimiento y dispositivo.
6. Capturas y valoración visual.
7. Decisiones ante ambigüedades.
8. Errores conocidos.
9. Qué permite el entorno (SW, Neon, visión de imágenes, etc.).
10. Checklist manual para el usuario.
11. Nota 1–10: jugabilidad, combate, visual, PWA, online, estabilidad.
12. Siguiente paso recomendado (incl. cuándo mirar APK).
