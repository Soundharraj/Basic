// @ts-check
import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
test('iframes',async({page})=>
{
    await page.goto('https://www.amazon.in/Redmi-Midnight-Segments-7000mAhA-Snapdragon/dp/B0FJFSHJ6Z/ref');
    const frame = await page.frames()
    console.log("The Frame Length :",frame.length);
    for(let URL of frame)
    {
        console.log("URL of the Page : ", URL.url());
    }
  })