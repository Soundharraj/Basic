import {test,expect} from '@playwright/test'

test ("Orangelogin",async({page})=>{
    await page.goto("https://support.orangehrm.com/portal/en/signin");
    await page.locators('[name="username"]').fill('SnapSoundhar');
    await page.locators('[type="password"]').fill('123456');
    await page.locators('[type="submit"]').click();
})