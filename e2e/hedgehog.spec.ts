import { expect, test } from '@playwright/test'

// Cada ejecución usa una IP distinta para no heredar el tiempo de la anterior.
test.use({
  extraHTTPHeaders: { 'x-vercel-forwarded-for': `203.0.113.${Math.floor(Math.random() * 250)}` },
})

test('mundo del erizo: cuento, púas, camino y bloqueo que sobrevive a la recarga', async ({
  page,
}) => {
  // Sin audio los cuentos no avanzan solos y el recorrido es siempre igual.
  await page.route('**/audio/*', (route) => route.abort())
  await page.clock.install()
  await page.goto('/')
  await page.getByRole('button', { name: /Ježurka Ježić/ }).click()

  const next = page.getByRole('button', { name: 'Dalje' })
  const skip = async (times: number) => {
    for (let i = 0; i < times; i++) {
      await page.clock.runFor(1900)
      await next.click()
    }
  }
  await expect(next).toBeDisabled()
  await expect(page.getByText('Ja sam Ježurka Ježić')).toBeVisible()
  await skip(3)

  // Púas: basta con tocar cada mechón.
  const spine = page.getByRole('button', { name: /^Bodlja/ })
  await expect(spine).toHaveCount(5)
  for (let left = 5; left > 0; left--) {
    await spine.first().click()
    await expect(spine).toHaveCount(left - 1)
  }
  await expect(page.getByText('Bravo, Klara! Sada sam spreman!')).toBeVisible()
  await skip(5)

  // Camino: una parada cada vez hasta casa.
  for (const stop of ['Most', 'Vuk', 'Cvijeće', 'Medvjed', 'Gljiva', 'Kućica']) {
    await page.getByRole('button', { name: stop, exact: true }).click()
  }
  await expect(page.getByText('Bravo, Klara! Stigli smo!')).toBeVisible()
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', 390)

  // Agotar el tiempo en el servidor y recargar, incluso sin nada guardado en el navegador.
  const beat = (type: string) => page.request.post('/api/heartbeat', { data: { type } })
  await beat('start')
  for (let i = 0; i < 40; i++) {
    await page.request.get('/__test/advance?ms=15000')
    await beat('play')
  }
  await page.clock.runFor(11_000)
  await page.clock.runFor(16_000)
  await expect(page.getByText('Sutra je novi dan za igru!')).toBeVisible()
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Vidimo se sutra, Klara' })).toBeVisible()
  await expect(page.getByRole('timer')).toContainText(/2[34]:\d\d:\d\d/)
})
