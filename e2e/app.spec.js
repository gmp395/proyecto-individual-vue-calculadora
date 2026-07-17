import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // Interceptamos la API de CurrencyFreaks para no depender de la red real
  await page.route('**/api.currencyfreaks.com/**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        rates: { EUR: '0.8', USD: '1', JPY: '150' }
      })
    })
  })

  // Interceptamos la API de El Tiempo
  await page.route('**/api.el-tiempo.net/**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ciudades: [
          {
            name: 'Oviedo',
            nameProvince: 'Asturias',
            stateSky: { description: 'Cubierto con lluvia', id: '26' },
            temperatures: { max: '25', min: '19' }
          }
        ]
      })
    })
  })

  await page.goto('/')
})

test('la app carga los tres componentes principales', async ({ page }) => {
  await expect(page.locator('.conversor')).toBeVisible()
  await expect(page.locator('.el-tiempo')).toBeVisible()
  await expect(page.locator('.calculadora')).toBeVisible()
})

test('la calculadora suma correctamente', async ({ page }) => {
  await page.getByRole('button', { name: '5', exact: true }).click()
  await page.getByRole('button', { name: '+', exact: true }).click()
  await page.getByRole('button', { name: '3', exact: true }).click()
  await page.getByRole('button', { name: '=', exact: true }).click()

  await expect(page.locator('.pantalla')).toHaveText('8')
})

test('el conversor muestra el resultado tras cargar las tasas', async ({ page }) => {
  await expect(page.locator('.valor').first()).toHaveText('125.00')
})

test('el tiempo muestra Oviedo por defecto', async ({ page }) => {
  await expect(page.locator('.nombre-ciudad')).toHaveText('Oviedo')
})