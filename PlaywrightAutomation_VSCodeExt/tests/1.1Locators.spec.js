//const {test,expect}=require('@playwright/test')
import {test,expect} from '@playwright/test'
test('Locators',async ({page})=>{

    await page.goto('https://demoblaze.com/index.html');

    //Find locators three way Property,CSS,Xpath

    // Click on login -- Property
    //await page.locator('id=login2').click();
    await page.click('id=login2');

    // Provide Username -- CSS
    //await page.locator('#loginusername').fill('pavanol');
    await page.fill('#loginusername','pavanol');

    // Provide Password -- CSS
    //await page.locator("input[@id='loginpassword']").type('test@123');
    await page.type("//input[@id='loginpassword']",'test@123');

    //Click on the login button ---- Xpath
    await page.click("//button[normalize-space()='Log in']");

    //Verify logout link presence
   const LogoutLink= await page.locator("(//a[normalize-space()='Log out'])[1]");

    //visible logout
     await expect(LogoutLink).toBeVisible();
     await page.close();
}
)