import {test,expect} from '@playwright/test'

test("Online",async({page})=>
{
   await page.goto("https://testautomationpractice.blogspot.com/"); //url
   await page.locator('//input[@id="male"]').check(); //check male
   await expect(page.locator('//input[@id="male"]')).toBeChecked(); //tobechecked
   await page.locator('//input[@id="female"]').check(); //check female
   await expect(page.locator('//input[@id="male"]')).toBeChecked(); //tobechecked
   await page.locator('//input[@id="female"]').uncheck();  // radio buttons not using uncheck
   await page.locator('//input[@id="wednesday"]').check();
   await expect(page.locator('//input[@id="wednesday"]')).toBeChecked();
   await page.locator('//input[@id="wednesday"]').uncheck();//uncheck


      await page.goto("https://testautomationpractice.blogspot.com/");
      const locate=['//input[@id="sunday"]','//input[@id="wednesday"]','//input[@id="friday"]']
      for (let print of locate)
      {
        await page.locator(print).check();
        await expect(page.locator(print)).toBeChecked();
        await page.pause()
      }

})