import {test, expect} from '@playwright/test'
import { count } from 'node:console';

test('compra ', async ({page}) => {
 
    await page.goto('https://saucedemo.com')

    await page.getByRole('textbox', {name:'Username'}).fill('standard_user')
    await page.getByRole('textbox', {name:'Password'}).fill('secret_sauce')
    await page.locator('#login-button').click()

    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();
    await page.locator('#cancel').click();
    await page.locator('#continue-shopping').click();

    const itemsContainer = await page.locator('#inventory_container .inventory_item').all();

    console.log('Total productos', itemsContainer.length)

    let btnDispo = []

    for(let i = 0; i < itemsContainer.length; i++){

        const btn = itemsContainer[i].locator('button');
        const nom = await btn.textContent();

        if(nom?.includes('Add to cart')){
            btnDispo.push(itemsContainer[i]);
        }
    }

    console.log('Items disponibles:', btnDispo.length);

    if(btnDispo.length > 0){
            const randomIndex = Math.floor(Math.random()*btnDispo.length);
            const item = btnDispo[randomIndex];

            await item.locator('button').click();
    }    else {
        console.log('No hay productos disponibles');
    }
    

});