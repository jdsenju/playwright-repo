import {test, expect} from '@playwright/test'

test('pagina', async ({page}) => {

      await page.goto('https://sigab.gov.co/')

    await page.pause()

    await page.getByRole('link', {name: 'VUSPA'}).click()


    
 });