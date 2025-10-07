//Builtin Locators

import {test,expect}from '@playwright/test'

test("Builtin",async({page})=>{
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    //1.GetByAltText
    const logo = await page.getByAltText("company-branding"); // Image only
     await expect(logo).toBeVisible()
    //2.GetPlaceHolder
     await page.getByPlaceholder("Username").fill("Admin");
     await page.getByPlaceholder("Password").fill("admin123");
    //3.GetByRole 
     await page.getByRole("button",{name:"Login"}).click();
    //Website check Correct or not using  .tohaveURL// 
     await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    //4.getbyText --- only unique value accept
    //5.getbytestid-
    //6. 
})