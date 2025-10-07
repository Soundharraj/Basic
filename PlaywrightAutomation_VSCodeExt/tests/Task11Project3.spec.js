//Flipkart Project

// import{ test, expect} from '@playwright/test';
// let context;
// let page;
// test.beforeAll(async({browser})=>
// {
//     context = await browser.newContext();
//      console.log("Browser Launched");
// })
// test.afterAll(async()=>
// {
//  await context.close();
//  console.log("Browser Closed");
// })
// test.beforeEach(async()=>
// {
//    await page.goto("http://www.flipkart.com/");
//         await expect(page.locator('//div[@class="_16ZfEv"]')).toBeVisible()
//          await expect(page.locator('//a[@title="Cart"][1]')).toBeVisible()
//           await page.locator('//input[@name="q"]').fill("jeans for men");
//             await page.click('//button[@type="submit"]');
// })
// test.afterEach(async()=>
// {
//     await page.close();
//      console.log("Page is Closed");
// })

// test("Count",async()=>
//   {
//     const count=await page.locator('//div[@class="_75nlfW"]/child::div').count();
//      console.log("The Count is Checked :",count)
//      await page.pause();
//   })
// // test("Scroll",async()=>   //Syntax -- page.mouse.wheel(x,y)
// //     {
// //       //await page.goto("https://www.flipkart.com/search?q=Jeans+for+men&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off&page=1");
// //         await page.mouse.wheel(0,900);  //Page Up to Down
// //           //await page.mouse.wheel(1000,0); //Page Right to Left
// //             await page.pause()
// //     })
// // test("count",async()=>
// // {
// //   const count = await page.locator('//div[@class="cPHDOP col-12-12"]/preceding-sibling::div/following-sibling::div');
// //   await expect(count).toHaveCount(40);
// //   console.log("Count is :",count);
// //   await page.pause();
// // })  

/* import { test, expect, chromium } from '@playwright/test';

let context;
let browser;
test.beforeAll(async () => {
  browser = await chromium.launch();
  context = await browser.newContext();
  console.log("Browser Launched");
});

test.afterAll(async () => {
  await context.close();
  await browser.close();
  console.log("Browser Closed");
});

test.beforeEach(async ({}, testInfo) => {
  testInfo.page = await context.newPage();
  await testInfo.page.goto("http://www.flipkart.com/");
  await expect(testInfo.page.locator('//div[@class="_16ZfEv"]')).toBeVisible();
  await expect(testInfo.page.locator('//a[@title="Cart"][1]')).toBeVisible();
  await testInfo.page.locator('//input[@name="q"]').fill("jeans for men");
  await testInfo.page.click('//button[@type="submit"]');
  
});

test.afterEach(async ({}, testInfo) => {
  await testInfo.page.close();
  console.log("Page is Closed");
});

test('Count', async ({}, testInfo) => {
  const count = await testInfo.page.locator('//div[@class="_75nlfW"]/child::div').count();
  console.log("The Count is Checked:", count);
});
test('Scroll',async({},testInfo)=>
 {
  await testInfo.page.mouse.wheel(0,900);
  
 });
 test('Product Select',async({},testInfo)=>
 {
   await testInfo.page.locator('//div[@data-id="JEAH2HQ7BHZ6BJHA"]').click();
   await testInfo.page.locator('//button[@class="QqFHMw vslbG+ In9uk2"]').click();
   await testInfo.page.pause();
 }
 ) */

import { test, expect, chromium } from '@playwright/test';

let context;
let browser;


test.beforeAll(async () => {
  browser = await chromium.launch();
  context = await browser.newContext();
  console.log("Browser Launched");
});

test.afterAll(async () => {
  await context.close();
  await browser.close();
  console.log("Browser Closed");
});
let page;
test.beforeEach(async () => {
  page = await context.newPage();
  await page.goto("http://www.flipkart.com/");
  await expect(page.locator('//div[@class="_16ZfEv"]')).toBeVisible();
  await expect(page.locator('//a[@title="Cart"][1]')).toBeVisible();
  await page.locator('//input[@name="q"]').fill("jeans for men");
  await page.click('//button[@type="submit"]');
});

test.afterEach(async () => {
  await page.close();
  console.log("Page is Closed");
});

test('Count', async () => {
  const count = await page.locator('//div[@class="_75nlfW"]/child::div').count();
  console.log("The Count is Checked:", count);
});

test('Scroll', async () => {
  await page.mouse.wheel(0, 900);
  console.log("Scrolled down");
});

test('Product Select', async () => {
  await page.locator('//div[@data-id="JEAH4MGZBNKX3FAZ"]').click();
  // await page.locator('//button[@class="QqFHMw vslbG+ In9uk2"]').click();
  await page.pause(); // For debugging
});