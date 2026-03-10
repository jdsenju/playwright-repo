import { test, expect } from '@playwright/test';

/*test('test', async ({ page }) => {
  await page.goto('https://mercadolibre.com/');
  await page.getByRole('link', { name: 'Colombia' }).click();
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).click();
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).fill('iphone');
  await page.getByRole('combobox', { name: 'Ingresa lo que quieras' }).press('Enter');
  await page.getByRole('link', { name: 'Apple iPhone 16 (128 GB) - Negro - Distribuidor Autorizado Imagen - 1/' }).click();
  await page.getByRole('button', { name: 'Comprar ahora' }).click();
});*/


test('test locator', async ({ page }) => {

  await page.goto('https://www.mercadolibre.com.co')
  await page.getByRole('link', {name: 'Ingresa', exact: true}).click()

  await page.pause()

});