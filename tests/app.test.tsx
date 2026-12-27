import { act, fireEvent, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { advance, button, NOW, openWorld, renderApp, said, skip, status, tap } from './helpers'

const DAY = 24 * 60 * 60 * 1000
const lockedStatus = () => status({ usedSeconds: 600, locked: true, unlockAt: NOW + 3_723_000 })

describe('portada', () => {
  it('normal: tres mundos activos y sin cuenta atrás', async () => {
    const { voice } = await renderApp()
    expect(screen.getByRole('heading').textContent).toBe('Klara, kamo danas?')
    expect(screen.queryByRole('timer')).toBeNull()
    expect(screen.getAllByRole('button')).toHaveLength(3)
    expect(voice.played).toEqual([])
  })

  it('bloqueada: mundos desactivados, cuenta atrás y aviso hablado', async () => {
    const { voice } = await renderApp(lockedStatus)
    expect(screen.getByRole('heading').textContent).toBe('Vidimo se sutra, Klara')
    expect(screen.getByRole('timer').textContent).toContain('01:02:03')
    const world = button(/Zvijezde/)
    expect(world.getAttribute('aria-disabled')).toBe('true')
    tap(/Zvijezde/)
    expect(voice.played).toEqual(['lock'])
    expect(screen.queryByRole('button', { name: 'Dalje' })).toBeNull()
  })

  it('al llegar la cuenta atrás a cero consulta el servidor y se desbloquea', async () => {
    let unlocked = false
    await renderApp(() =>
      unlocked ? status() : status({ usedSeconds: 600, locked: true, unlockAt: NOW + 3000 }),
    )
    unlocked = true
    await advance(4000)
    expect(screen.queryByRole('timer')).toBeNull()
  })

  it('sin conexión, lo guardado como bloqueado sigue bloqueado', async () => {
    localStorage.setItem(
      'klara.limit',
      JSON.stringify({ savedAt: NOW, status: status({ locked: true, unlockAt: NOW + DAY }) }),
    )
    await renderApp(() => {
      throw new Error('sin conexión')
    })
    expect(screen.getByRole('timer')).toBeTruthy()
  })
})

describe('fin del tiempo', () => {
  it('deja terminar la frase, se despide y luego todo queda en gris', async () => {
    let locked = false
    const { voice } = await renderApp(() =>
      locked ? lockedStatus() : status({ usedSeconds: 595 }),
    )
    await openWorld(/Ježeva/)
    locked = true
    await advance(6000)
    expect(said()).toContain('Ja sam Ježurka Ježić')
    voice.finish()
    expect(said()).toContain('Sutra je novi dan za igru!')
    expect(voice.played.at(-1)).toBe('bye')
    await advance(1900)
    tap('Na početak')
    expect(screen.getByRole('timer')).toBeTruthy()
  })

  it('no espera a la frase más de 15 s', async () => {
    let locked = false
    const { voice } = await renderApp(() =>
      locked ? lockedStatus() : status({ usedSeconds: 599 }),
    )
    await openWorld(/Ježeva/)
    locked = true
    await advance(2500)
    await advance(13_000)
    expect(voice.played.at(-1)).toBe('h1')
    await advance(2500)
    expect(voice.played.at(-1)).toBe('bye')
  })
})

describe('contar hasta 10', () => {
  it('no cuenta dos veces una estrella y felicita solo al final', async () => {
    const { voice } = await renderApp()
    await openWorld(/Zvijezde/)
    await skip(11)
    const stars = screen.getAllByRole('button', { name: 'Zvijezda' })
    expect(stars).toHaveLength(10)
    for (const [i, star] of stars.entries()) {
      voice.played.length = 0
      star.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await advance(1)
      if (i === 0) {
        star.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        await advance(1)
        expect(voice.played).toEqual(['n1'])
      }
      if (i < 9) expect(said()).not.toContain('Bravo')
    }
    voice.finish(2)
    expect(voice.played).toEqual(['n10', 'bravo_z', 'count_ok'])
    expect(said()).toBe('Bravo, Klara! Deset zvijezda! Sve svijetle.')
  })
})

describe('unir puntos', () => {
  async function playOnce() {
    await openWorld(/Zvijezde/)
    await skip(12)
    const points = screen.getAllByRole('button', { name: /^Zvijezda \d$/ })
    for (const point of [...points.slice(1), points[0]]) {
      point.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await advance(1)
    }
    const text = said()
    tap('Natrag na početak')
    return text
  }

  it('cambia de dibujo en cada partida', async () => {
    await renderApp()
    expect(await playOnce()).toBe('Bravo, Klara! Nacrtala si papirnatog zmaja!')
    expect(await playOnce()).toBe('Bravo, Klara! Nacrtala si kućicu!')
  })
})

describe('camino del erizo', () => {
  it('solo deja ir a la parada siguiente y felicita al llegar a casa', async () => {
    const { voice } = await renderApp()
    await openWorld(/Ježeva/)
    await skip(9) // cuento, púas, cuento, comida y cuento
    expect(screen.queryByRole('button', { name: 'Kućica' })).toBeNull()
    for (const stop of ['Most', 'Vuk', 'Cvijeće', 'Medvjed', 'Grm bobica', 'Kućica']) {
      voice.finish(3)
      tap(stop)
      await advance(1)
    }
    expect(said()).toBe('Bravo, Klara! Stigli smo! Ovo je moja kućica pod starim drvetom!')
  })
})

describe('arrastrar', () => {
  it('tocar un objeto sin moverlo también lo coloca', async () => {
    await renderApp()
    await openWorld(/Profesor/)
    await skip(13) // cuento, juegos y preguntas
    // jsdom no calcula la geometría del SVG: se usan las coordenadas tal cual.
    Object.assign(SVGElement.prototype, { getScreenCTM: () => null })
    const apple = button('Jabuka')
    fireEvent.pointerDown(apple, { pointerId: 1, clientX: 60, clientY: 55 })
    fireEvent.pointerUp(apple, { pointerId: 1, clientX: 62, clientY: 56 })
    await advance(1)
    expect(said()).toBe('Jabuka pluta.')
  })
})

describe('preguntas', () => {
  it('fallar no castiga y «Bravo» solo suena al acertar', async () => {
    const { voice } = await renderApp()
    await openWorld(/Profesor/)
    await skip(10)
    voice.played.length = 0
    tap('Sova')
    voice.finish()
    expect(voice.played).toEqual(['no', 'q1'])
    expect(said()).not.toContain('Bravo')
    tap('Mravi')
    voice.finish()
    expect(voice.played.slice(2)).toEqual(['bravo_p', 'yes'])
    expect(said()).toBe('Bravo, Klara! Tako je!')
  })
})

describe('botón Dalje', () => {
  it('se activa 1,8 s después de cambiar de paso', async () => {
    await renderApp()
    await openWorld(/Zvijezde/)
    expect(button('Dalje').hasAttribute('disabled')).toBe(true)
    await advance(1800)
    expect(button('Dalje').hasAttribute('disabled')).toBe(false)
  })
})

describe('cuentos', () => {
  const next = () => button('Dalje').hasAttribute('disabled')
  const previous = () => button('Natrag').hasAttribute('disabled')

  it.each([/Zvijezde/, /Profesor/, /Ježeva/])(
    '%s: «Dalje» espera a que termine cada fragmento y no avanza solo',
    async (world) => {
      const { voice } = await renderApp()
      await openWorld(world)
      if (world.source === 'Zvijezde') await skip(1) // la nana
      for (let fragment = 0; fragment < 2; fragment++) {
        const clip = voice.played.at(-1)
        await advance(20_000)
        expect(next()).toBe(true)
        expect(voice.played.at(-1)).toBe(clip)
        voice.finish()
        expect(next()).toBe(false)
        tap('Dalje')
      }
    },
  )

  it('«Natrag» vuelve al fragmento y al paso anterior', async () => {
    const { voice } = await renderApp()
    await openWorld(/Ježeva/)
    expect(previous()).toBe(true)
    await skip(1)
    expect(voice.played.at(-1)).toBe('h2')
    tap('Natrag')
    expect(voice.played.at(-1)).toBe('h1')
    expect(next()).toBe(true)
    await skip(3) // hasta las púas
    expect(voice.played.at(-1)).toBe('spines')
    tap('Natrag')
    expect(voice.played.at(-1)).toBe('h3')
  })

  it('desde la pantalla final se vuelve al último paso', async () => {
    const { voice } = await renderApp()
    await openWorld(/Ježeva/)
    await skip(19)
    expect(voice.played.at(-1)).toBe('end_j')
    tap('Natrag')
    expect(voice.played.at(-1)).toBe('word')
  })

  it('si se interrumpe al salir de la app, se vuelve a contar', async () => {
    const { voice } = await renderApp()
    await openWorld(/Ježeva/)
    const hidden = vi.spyOn(document, 'hidden', 'get')
    hidden.mockReturnValue(true)
    act(() => void document.dispatchEvent(new Event('visibilitychange')))
    voice.played.length = 0
    hidden.mockReturnValue(false)
    act(() => void document.dispatchEvent(new Event('visibilitychange')))
    expect(voice.played).toEqual(['h1'])
    voice.finish()
    await advance(1900)
    expect(next()).toBe(false)
    hidden.mockRestore()
  })
})

describe('juegos de tocar', () => {
  it('felicita solo cuando se han tocado todas las cosas', async () => {
    const { voice } = await renderApp()
    await openWorld(/Ježeva/)
    await skip(5) // cuento, púas y cuento
    expect(voice.played.at(-1)).toBe('g5')
    for (let i = 1; i <= 4; i++) {
      expect(said()).not.toContain('Bravo')
      tap(`Hrana ${i}`)
      await advance(1)
    }
    expect(said()).toBe('Bravo, Klara! Mmm, sit sam. Hvala ti!')
  })
})
