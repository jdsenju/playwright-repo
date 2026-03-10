import {test, expect} from '@playwright/test'

test('Mercado libre', async ({page}) => {

    await page.goto('https://www.mercadolibre.com.co/')

    await page.getByRole('combobox', {name: 'Ingresa lo que quieras encontrar'}).click()
    await page.getByRole('combobox', {name: 'Ingresa lo que quieras encontrar'}).fill('Micro SD 256')
    await page.getByRole('combobox', {name: 'Ingresa lo que quieras encontrar'}).press('Enter')

    const resultado = page.locator('//ol[contains(@class, \'ui-search-layout\')]//li');
    await expect(resultado.first()).toBeVisible();

    const total = await resultado.count();
    console.log('Total de productos:', total);

    const randomIndex = Math.floor(Math.random() * total);
    console.log('Indice:', randomIndex);

    const productoRandom = resultado.nth(randomIndex);

    const title = await productoRandom.locator('h3').innerText();
    console.log('Nombre del producto:', title)

    await productoRandom.locator('h3').click();

    //await page.locator('button:has-text(\'Comprar ahora\')').first().click();
    await page.getByRole('button', {name:'Comprar ahora'}).first().click();
});