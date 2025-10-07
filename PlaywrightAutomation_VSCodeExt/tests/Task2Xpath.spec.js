import {test,expect} from '@playwright/test'
test("Check",async({page})=>
   {
    await page.goto("https://www.amazon.in/");
    await page.locator('//a[text()="Today\'s Deals"]').click();
    await page.locator('//div[@id="nav-main"]/descendant::ul/child::li').click();
   
})   