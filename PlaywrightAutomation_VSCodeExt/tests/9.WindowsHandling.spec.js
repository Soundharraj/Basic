//Windows Handling-
 const {test,expect} =require('@playwright/test') //common 
  test("Windows Handling",async({page,context})=> //context--New Window (Private Window)
{
    page.goto("https://the-internet.herokuapp.com/windows");
//window Handling   ---syntax
    const [newPage] = await Promise.all  // Promise.All --Handle Async
    ([
        context.waitForEvent("page"),   // wait
        await page.click('//a[text()="Click Here"]')
    ])
   await expect(newPage).toHaveURL('https://the-internet.herokuapp.com/windows/new'); //assertion
})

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