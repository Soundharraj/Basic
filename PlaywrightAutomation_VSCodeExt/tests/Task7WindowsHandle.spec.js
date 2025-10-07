// import{test,expect} from '@playwright/test'

// test("Shopping",async({page,context})=>
// {
//     await page.goto("https://www.flipkart.com/");
   
//     await page.locator('//input[@name="q"]').fill("Iphone15");
//     await page.click('//button[@type="submit"]');
    

//      const [Phone] = await Promise.all(
//         [
//              context.waitForEvent("page"),
//              await page.click('//div[@class="tUxRFH"][1]')
//       ])
//     // //   await expect(Phone).toHaveURL('https://www.flipkart.com/search?q=iphone15&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off');

//       const [Price] = await Promise.all(
//         [
//              context.waitForEvent("Phone"),
//              await Phone.locator('//div[@class="Nx9bqj CxhGGd"]')
            
//       ])
//     //   await expect(Price).toHaveURL('https://www.flipkart.com/apple-iphone-15-black-128-gb/p/itm6ac6485515ae4?pid=MOBGTAGPTB3VS24W&lid=LSTMOBGTAGPTB3VS24WKFODHL&marketplace=FLIPKART&q=iphone15&store=tyy%2F4io&srno=s_1_1&otracker=search&otracker1=search&fm=organic&iid=614dd34f-84ee-42be-bbd8-0f06d5bf84e4.MOBGTAGPTB3VS24W.SEARCH&ppt=hp&ppn=homepage&ssid=ov3rqkc7g00000001757397304165&qH=1827ac0d826493c5');
//       await page.pause()
//     })


import { test, expect } from '@playwright/test';

test("Shopping", async ({ page, context }) => {
  await page.goto("https://www.flipkart.com/");
  await page.locator('//input[@name="q"]').fill("Iphone15");
  await page.click('//button[@type="submit"]');

  const [Phone] = await Promise.all([
    context.waitForEvent("page"),
    page.click('//div[@class="tUxRFH"][1]')
  ]);

  const priceLocator = Phone.locator('//div[@class="Nx9bqj CxhGGd"]');
  const priceText = await priceLocator.textContent();
  console.log("Price:", priceText);

  // Optional for debugging
  // await page.pause();
});