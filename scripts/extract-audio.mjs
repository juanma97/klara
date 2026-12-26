// Convierte prototype/audio.js (window.AU, MP3 en base64) en public/audio/<clave>.mp3
// Ojo: sobrescribe los MP3, incluidas las grabaciones que hayas cambiado a mano.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const sandbox = { window: {} }
runInNewContext(readFileSync(new URL('../prototype/audio.js', import.meta.url), 'utf8'), sandbox)
const out = new URL('../public/audio/', import.meta.url)
mkdirSync(out, { recursive: true })
const entries = Object.entries(sandbox.window.AU)
for (const [key, base64] of entries) {
  writeFileSync(new URL(`${key}.mp3`, out), Buffer.from(base64, 'base64'))
}
console.log(`${entries.length} MP3 en public/audio/`)
