import { expect, test, type Locator, type Page } from '@playwright/test'

// Cada ejecución usa una IP distinta para no heredar el tiempo de la anterior.
test.use({
  extraHTTPHeaders: { 'x-vercel-forwarded-for': `203.0.113.${Math.floor(Math.random() * 250)}` },
})

async function drag(page: Page, item: Locator, to: { x: number; y: number }) {
  const box = (await item.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x, to.y, { steps: 8 })
  await page.mouse.up()
}

/** Punto del lienzo (400 × 360) en coordenadas de pantalla. */
const onStage = (page: Page, x: number, y: number) =>
  page.locator('main svg[viewBox="0 0 400 360"]').evaluate(
    (svg: SVGSVGElement, p) => {
      const point = new DOMPoint(p.x, p.y).matrixTransform(svg.getScreenCTM()!)
      return { x: point.x, y: point.y }
    },
    { x, y },
  )

test('mundo del erizo: cuento, púas y bloqueo que sobrevive a la recarga', async ({ page }) => {
  await page.clock.install()
  await page.goto('/')
  await page.getByRole('button', { name: /Ježić Mrvica/ }).click()

  const next = page.getByRole('button', { name: 'Dalje' })
  await expect(next).toBeDisabled()
  await expect(page.getByText('Ja sam ježić Mrvica')).toBeVisible()
  for (let scene = 0; scene < 8; scene++) {
    await page.clock.runFor(1900)
    await next.click()
  }
  // Mapa: se pasa al siguiente paso sin recorrerlo.
  await page.clock.runFor(1900)
  await next.click()

  await expect(page.getByTestId('guide-hand')).toBeVisible()
  const spine = page.getByRole('button', { name: /^Bodlja/ })
  await expect(spine).toHaveCount(5)

  // Soltada lejos, vuelve a su sitio.
  await drag(page, spine.first(), await onStage(page, 390, 340))
  await expect(spine).toHaveCount(5)
  await expect(page.getByTestId('guide-hand')).toBeHidden()

  for (let left = 5; left > 0; left--) {
    await drag(page, spine.first(), await onStage(page, 185, 135))
    await expect(spine).toHaveCount(left - 1)
  }
  await expect(page.getByText('Bravo, Klara! Sve su bodlje na mjestu.')).toBeVisible()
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
