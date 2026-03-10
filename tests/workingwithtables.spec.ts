import{test, expect} from '@playwright/test';

test('test web table', async ({page}) => {

    await page.goto('https://en.wikipedia.org/wiki/List_of_official_languages_by_country_and_territory')

    const tableContainer = await page.locator("xpath=//table[@class='wikitable sortable col2center jquery-tablesorter']")

    const rows = await tableContainer.locator("xpath=.//tr[td]").all()

    const contries: Country[] = []

    console.log(rows.length)

    for(let row of rows){
      let country: Country = {
          name: await row.locator('xpath=.//td[1]').innerText(),
          numb: await row.locator('xpath=.//td[2]').innerText(),
          language: await row.locator('xpath=.//td[3]').innerText(),
      }
      contries.push(country)
    }

    for(let rcountry of contries){
        console.log(rcountry)
    }

})

interface Country{
    name:string
    numb:string
    language?:string
    iregional?:string
    lminiori?:string
    inacional?:string
    amphablado?:string
}


/*Element container: table[@class='wikitable sortable col2center jquery-tablesorter']*/

/*//table[@class='wikitable sortable col2center jquery-tablesorter']//tr[1]//td[3]*/