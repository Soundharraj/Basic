// Facebook login --using id(#) and universal []

import {test,expect} from '@playwright/test'

test("Login",async({page})=>{
    await page.goto("https://www.facebook.com/");
    await page.locator('#email').fill('SnapSound');
    await page.locator('#pass').fill('123456');
    await page.locator('[name="login"]').click()
})

// 2..Facebook login --using Universal 

import {test1,expect1} from '@playwright/test'

test("Login1",async({page})=>{
    await page.goto("https://www.facebook.com/");
    await page.locator('[name="email"]').fill('SnapSound');
    await page.locator('[type="password"]').fill('123456');
    await page.locator('[name="login"]').click()
})
