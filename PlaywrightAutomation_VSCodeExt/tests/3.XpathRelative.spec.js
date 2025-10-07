//Relative Xpath
  //1.//tagname[@attributename='attributevalue']
import {test,expect} from '@playwright/test'
test("Login",async({page})=>{
    await page.goto("https://www.facebook.com/");
    await page.locator('//input[@name="email"]').fill('SnapSound');
    await page.locator('//input[@id="pass"]').fill('123456')
    await page.locator('//button[@name="login"]').click();
})

//2.//tagname[text()='Full text']

import {test1,expect1} from '@playwright/test'

test("Login1",async({page})=>{
await page.goto("https://www.amazon.in/");
   await page.locator('//a[text()="Today\'s Deals"]').click();
  // await page.locator('//a[contains(text(),"Today"]').click();
}) 

//tagename[contains(text(),'PartialText']