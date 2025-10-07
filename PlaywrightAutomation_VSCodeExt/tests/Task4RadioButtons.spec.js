import {test,expect} from '@playwright/test'

test("Leetcode",async({page})=>
    {

    await page.goto("https://letcode.in/radio");
    await page.locator('//input[@type="radio"]').check();
    await expect(page.locator('//input[@type="radio"][1]')).toBeChecked();
    })