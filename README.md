# Klarina aplikacija

Cuentos y juegos tranquilos en croata para Klara (2 años): tres mundos, con voz, y un máximo de
10 minutos cada 24 horas. React, Vite y TypeScript, con dos funciones de Vercel y Upstash Redis.

## Instalar y desarrollar

Necesitas Node 24 (`nvm use`).

```bash
npm install
npm run dev
```

`npm run dev` sirve también `/api`, guardando el tiempo en memoria: **para volver a tener 10
minutos en local, reinicia el servidor** y borra los datos del sitio en el navegador.

El proyecto usa el registro público de npm (`.npmrc`).

## Probar

```bash
npm run lint
npm run typecheck
npm test            # unitarios y de componentes
npx playwright install chromium   # solo la primera vez
npm run e2e         # extremo a extremo, en tamaño móvil
npm run build
```

Los tests de los scripts Lua se saltan si no hay Redis. Para ejecutarlos:

```bash
docker run --rm -d -p 6379:6379 redis:7-alpine
REDIS_TEST_URL=redis://localhost:6379 npm test
```

## Desplegar en Vercel

1. En [vercel.com/new](https://vercel.com/new), importa el repositorio `juanma97/klara`. Vercel
   detecta Vite; no cambies nada y no hace falta `vercel.json`.
2. En el proyecto, abre **Storage** (o **Marketplace**), añade **Upstash for Redis**, crea la base
   de datos y conéctala al proyecto (entornos Production y Preview). Esto crea
   `KV_REST_API_URL` y `KV_REST_API_TOKEN`.
3. En **Settings → Environment Variables**, añade `LIMIT_SECRET` (Production y Preview) con el
   resultado de `openssl rand -hex 32`.
4. En **Deployments**, vuelve a desplegar para que se apliquen las variables.
5. Comprueba `https://tu-dominio/api/status`: debe devolver `usedSeconds: 0`. Si falta algo,
   responde con un error que dice qué variable es.

## Cambiar un texto

Todos están en [`src/content/hr.ts`](src/content/hr.ts). Edita la frase y vuelve a desplegar. La
voz es un audio grabado: si cambias una frase de `spoken`, cambia también su MP3.

## Cambiar una voz

Cada frase es `public/audio/<clave>.mp3`, con la misma clave que en `hr.ts`. Para poner una
grabación familiar, sustituye el MP3 (mismo nombre) y despliega.

## Añadir un paso o un mundo

Cada mundo es una lista de pasos en `src/worlds/<mundo>/config.ts`; los mundos se ordenan en
`src/worlds/index.ts`. Los tipos de paso disponibles están en `src/worlds/types.ts`. Un tipo de
paso nuevo es un archivo en `src/steps/` registrado en `src/steps/registry.ts`.

## El límite de tiempo

- El servidor es quien cuenta; el navegador solo avisa de que sigue jugando.
- Se aplica por dispositivo (cookie) y por IP, así que afecta a toda la casa.
- No hay forma de desbloquearlo desde la app. La ventana caduca sola a las 24 horas del primer juego.
- La IP nunca se guarda en claro, solo un HMAC con `LIMIT_SECRET` que caduca a las 24 horas.
- Sin conexión, la app sigue contando en local; al volver, manda el servidor.

## Voces, música y cuentos

Las voces son sintéticas, generadas con ElevenLabs (modelo Eleven v4) a partir de dos voces
infantiles de su librería: **Suhana** (niña) para las estrellas y la portada, y **Piku** (niño) para
el erizo y el profesor. La melodía de la nana es la tradicional francesa del siglo XVIII, de dominio
público.

El mundo «Ježeva kućica» cuenta con palabras propias _Ježeva kućica_, de Branko Ćopić; no reproduce sus
versos ni sus ilustraciones. El resto de personajes, cuentos, dibujos y letra son originales.
