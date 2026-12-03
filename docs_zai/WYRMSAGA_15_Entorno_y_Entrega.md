# 15 · Entorno, PWA, entrega (y APK más adelante)

## 1. Orden de puesta en marcha
1. Construir y probar en el entorno Full-Stack de z.ai.
2. Probar en local (Windows del usuario) + Chrome móvil / emulación.
3. **PWA** lista (manifest + service worker + HTTPS docs).
4. Render: **preparado y documentado, sin desplegar**.
5. APK/Capacitor/TWA: **solo preparación** (notas), sin generar binario en v1.

## 2. Stack orientativo
- App web responsive (Next.js u otra que permita el entorno), cliente móvil-first.
- 3D con librería estándar versión fija (Three.js típico).
- Auth ligera + Neon opcional.
- PWA: workbox o SW manual equivalente.

## 3. Mobile-first técnico
- Touch events, `env(safe-area-inset-*)`, viewport-fit=cover.
- Assets de arte: WebP opcional si PNG pesa; lazy-load por saga.
- Presets de calidad gráfica Auto/Baja/Media/Alta según GPU/memoria.
- Bind de servidor HTTP a `0.0.0.0:$PORT` (Render).

## 4. Base de datos Neon
```
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DB?sslmode=require
```
- Solo variable de entorno / archivo **`.env`** (ver `.env.example` en la raíz del pack).
- El **`.gitignore`** del pack ignora `.env` (y `.env.*`) y deja pasar `.env.example`. Si se sube repo o se empaqueta con git, el secreto no debe colarse.
- Prefijo **`ws_`**. Fallback local si falta. Nunca imprimir la URL ni meterla en INFORME/capturas.
- El usuario puede cambiar la contraseña / proyecto Neon **después** de que z.ai termine; basta con sustituir `DATABASE_URL`.
- **v1 no requiere** Object Storage, bucket `uploads`, Functions, AI Gateway, Realtime ni Better Auth de Neon. Esas piezas son opcionales más adelante (p.ej. subida de avatares cosméticos). Auth v1: la del propio juego (invitado + email o la que implemente z.ai); no obligar Better Auth.

## 5. PWA (v1 obligatorio)
- Instalable, iconos 192/512, splash razonable.
- Offline: shell + tutorial + Entrenamiento + Cacería (progreso local).
- Liga requiere red; degradar con mensaje claro.
- Actualización de SW sin romper partidas a medias (esperar menú).

## 6. Camino a APK (más adelante, no ahora)
Dejar la app como **web pura** sin APIs solo-desktop, para poder envolverla después con:
- **Trusted Web Activity (TWA)** / Bubblewrap, o
- **Capacitor** / Cordova-equivalent,
sin reescribir el juego.
Documentar en README: “cómo empaquetar APK en el futuro” (pasos altos), **sin** ejecutar el empaquetado en esta entrega.
Logros y compras: interfaces abstractas (no atar a un store todavía).

## 7. Render
Guía paso a paso; `DATABASE_URL`; health check; **no desplegar** desde z.ai salvo que el usuario lo pida después.

## 8. Continuidad
`STATE.md` siempre al día. Prioridad de construcción:
1. Tienda + tablero + combate salto + 1 saga jugable
2. Cacería con 1 dragón
3. 6 sagas + fusiones + sigilos
4. PWA + offline
5. Fantasmas + Neon Liga
6. Resto modos, idiomas, pulido, INFORME

## 9. Entrega al usuario
- README en español: instalar, `npm`/pnpm, PWA, variables, pruebas.
- Proyecto descargable completo.
- Sin secretos.
