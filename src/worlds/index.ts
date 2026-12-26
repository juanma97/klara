import { hedgehog } from './hedgehog/config'
import { professor } from './professor/config'
import { stars } from './stars/config'
import type { World } from './types'

/** Orden de la portada. Para añadir un mundo basta con sumarlo aquí. */
export const worlds: World[] = [stars, professor, hedgehog]
