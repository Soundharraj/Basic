import {test,expect} from '@playwright/test'

test("Simple alert",async({page})=>
{
   await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
   page.on('dialog',async dialog=>  // page handle // assertion also used
    {  
      
      console.log(dialog.message()); // message shown
      await dialog.accept() // acccept the  OK button
   })
   await page.locator('//button[@ondblclick="myFunction()"]').dblclick(); //Click
   await page.waitForTimeout(7000); // Timeout
   await page.pause(); // Pause
})