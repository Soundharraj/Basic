//Alert
  //accept---OK
  //dismiss--not accept(denied)

import {test,expect} from '@playwright/test'

test("Simple alert",async({page})=>
{
   await page.goto("https://testautomationpractice.blogspot.com/"); // URL
   page.on('dialog',async dialog=>  // page handle // assertion also used 
    {  
      console.log(dialog.type());  // type of  
      console.log(dialog.message()); // message shown
      await expect(dialog.message('I am an alert box!')); //check message
      await dialog.accept() // acccept the  OK button
   })
   await page.click('//button[@id="alertBtn"]'); //Click
   await page.waitForTimeout(7000); // Timeout
   await page.pause(); // Pause

})   

test.only("Confirmation alert",async({page})=>
{
   await page.goto("https://testautomationpractice.blogspot.com/"); // URL
   page.on('dialog',async dialog=>  // page handle // assertion also used 
    {  
      console.log(dialog.type());   
      console.log(dialog.message());
      await dialog.dismiss();
    })  
     await page.click('//button[@id="confirmBtn"]');
     await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed Cancel!') 
     await page.pause()
})        

test("Prompt alert",async({page})=>
{
   await page.goto("https://testautomationpractice.blogspot.com/"); // URL
   page.on('dialog',async dialog=>
   {
     console.log(dialog.type());   
     await dialog.accept('Playwright');
   }) 
   await page.click('//button[@id="promptBtn"]');
     await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello Playwright! How are you today?') 
     await page.pause()
})   