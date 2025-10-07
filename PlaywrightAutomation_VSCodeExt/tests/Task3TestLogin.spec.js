/*Test case 1: Positive LogIn test
 1.Open page
 2.Type username student into Username field
 3.Type password Password123 into Password field
 4.Push Submit button
 5.Verify new page URL contains practicetestautomation.com/logged-in-successfully/
 6.Verify new page contains expected text ('Congratulations' or 'successfully logged in')
 7.Verify button Log out is displayed on the new page 
*/
// import{test,expect}from '@playwright/test'

// test("Loginsuccess",async({page})=>
//     {

//     await page.goto("https://practicetestautomation.com/practice-test-login/");
//     await page.locator('//input[@id="username"]').fill("student");
//     // await expect(page.locator('//input[@id="username"]')).toBeChecked();
//     await page.locator('//input[@id="password"]').fill("Password123");
//     await page.locator('//button[@id="submit"]').click()
//     await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");
//     await page.locator('//a[@style="color:#ffffff"]').click()   
// })

/*
Test case 2: Negative username test
 1.Open page
 2.Type username incorrectUser into Username field
 3.Type password Password123 into Password field
 4.Push Submit button
 5.Verify error message is displayed
 6.Verify error message text is Your username is invalid!
*/
//  import{test,expect}from '@playwright/test'

// test("NegativeUsername",async({page})=>
//     {

//     await page.goto("https://practicetestautomation.com/practice-test-login/");
//     await page.locator('//input[@id="username"]').fill("studen");
//     await page.locator('//input[@id="password"]').fill("Password123");
//     await page.locator('//button[@id="submit"]').click()
//     const Error = await expect(page.locator('//div[@id="error"]'))
//     await expect(Error).toBevisible();
//     await expect(Error).toHaveText("Your Username is invalid!");
// })

/*
  Test case 3: Negative password test
1.Open page
2.Type username student into Username field
3.Type password incorrectPassword into Password field
4.Push Submit button
5.Verify error message is displayed
6.Verify error message text is Your password is invalid!
*/

import{test,expect}from '@playwright/test'

test("NegativePassword",async({page})=>
    {

    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator('//input[@id="username"]').fill("student");
    await page.locator('//input[@id="password"]').fill("123456");
    await page.locator('//button[@id="submit"]').click();
    const Error = await page.locator('//div[@id="error"]');
    await expect(Error).toBeVisible();
    await expect(Error).toHaveText("Your password is invalid!");
})