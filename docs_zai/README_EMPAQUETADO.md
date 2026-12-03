# Cómo preparar WYRMSAGA_completo.zip (para z.ai ~6:00)

Cuando ChatGPT haya terminado (o casi) las imágenes:

## 1. Comprobar arte
Contar PNG en `Arte_ChatGPT/salida/`. Objetivo 137. Si faltan pocas, se puede zippear igual y listar faltantes en un `ARTE_PENDIENTE.md`.

## 2. Copiar 3D mínimo
Desde `D:\proyectos\JUEGOS\JUEGOCARTASZAI\3d\biblioteca\` hacia `WYRMSAGA\3d_minimo\` según `WYRMSAGA_18_Catalogo_3D_Minimo.md`.
Incluir fragmento de `CREDITS.md`.

## 3. Contenido del zip
```
WYRMSAGA_completo/
  docs_zai/          (WYRMSAGA_00 … 19 + este README)
  Arte_ChatGPT/salida/
  3d_minimo/
  .env.example
  .env                 ← solo si se lo pasas a z.ai en privado; con DATABASE_URL de Neon
  00_Direccion_Creativa.md   (opcional, contexto)
```

**Neon:** con crear el proyecto Postgres y poner `DATABASE_URL` en `.env` basta.
No hace falta bucket `uploads`, Functions, AI Gateway, Realtime ni Better Auth para v1.
Si creas el bucket por curiosidad, déjalo private y vacío; el juego no lo usa aún.
Cambia la contraseña cuando z.ai haya terminado si quieres.

## 4. Pegar en z.ai
El texto de `WYRMSAGA_19_Prompt_de_Inicio.md`.

## Nota plataformas
Mobile-first PWA ahora → APK después. No hace falta esperar al APK para empezar en z.ai.
