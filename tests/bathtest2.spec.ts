import {test, expect} from '@playwright/test'

test('Mercado libre', async ({page}) => {

    await page.goto('https://www.mercadolibre.com.co/')

    await page.getByRole('combobox', {name: 'Ingresa lo que quieras encontrar'}).click()
    await page.getByRole('combobox', {name: 'Ingresa lo que quieras encontrar'}).fill('Camara espia')
    await page.getByRole('combobox', {name: 'Ingresa lo que quieras encontrar'}).press('Enter')

    const resultado = page.locator('//ol[contains(@class, \'ui-search-layout\')]//li');
    await expect(resultado.first()).toBeVisible();

    await page.getByRole('link', {name:'Cámara Oculta Portátil Con Batería Wifi 1080p Con Forma De B'}).click();
    await page.getByRole('button', {name:'Comprar ahora'}).first().click();


});
