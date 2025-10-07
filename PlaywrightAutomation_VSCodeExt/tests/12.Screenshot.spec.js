// screenshot
const {test,expect}=require('@playwright/test');
test('Screenshot',async({page})=>
{
    await page.goto('https://www.saucedemo.com/'); 
    await page.screenshot({path:"Screenshot/swag.png"});
})
 
//Task
test.only('ScreenshotTask',async({page})=>
{
    await page.goto('https://www.saucedemo.com/'); 
    const takeScreenshot = await page.locator('[class="login_credentials_wrap"]')
        await takeScreenshot.screenshot({path:"Screenshot/swagTask.png"});
})
