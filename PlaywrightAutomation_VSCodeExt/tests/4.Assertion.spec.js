//Assertion --Validation

import {test,expect} from '@playwright/test'

test("Online Website",async({page})=>
{
   await page.goto("https://www.meesho.com/");
   await expect(page).toHaveURL("https://www.meesho.com/");
   
   //await expect(page).toHaveTitle("Online Shopping Site for Fashion, Electronics, Home & More | Meesho");
   //await page.locator('//img[@alt="Meesho Logo"]')
   const logo= await page.locator('//img[@alt="Meesho Logo"]')
   await expect(logo).toHaveTitle("Meesho");
})