//Dropdown -- SelectOption --- single Selector

import {test,expect} from '@playwright/test'

test("Online",async({page})=>
{
   await page.goto("https://testautomationpractice.blogspot.com/"); //url
   await page.locator('//select[@id="country"]').selectOption("Germany");       //Method1
   await page.locator('//select[@id="country"]').selectOption({value:"germany"}); //Method2
   await page.locator('//select[@id="country"]').selectOption({index:3});         //Method 3
   await page.selectOption('//select[@id="country"]',"Germany") // Easy Way

   const cnt = await page.locator('//select[@id="country"]/option').count(); // Count
   console.log("Country Count is :",cnt);
   const text = await page.locator('//select[@id="country"]').textContent(); // TextContent
   console.log("Country Textcount is :",text);
   
   await page.pause();

})   


// //Dropdown -- SelectOption --- Multi Selector using array

// import {test,expect} from '@playwright/test'

// test("Online",async({page})=>
// {
//    await page.goto("https://testautomationpractice.blogspot.com/"); //url
//    await page.locator('//select[@id="colors"]').selectOption(['Red','White','Green']); // using  array

//    await page.pause();
// })   