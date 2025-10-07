// Multiple Order
import {test,expect} from '@playwright/test'
test("Login",async({page})=>
{ 
// Login
    await page.goto("https://www.saucedemo.com/");
    await page.locator('//input[@id="user-name"]').fill('standard_user');
    await page.locator('//input[@id="password"]').fill('secret_sauce');
    await page.locator('[type="submit"]').click();
 //Alert
    page.on('dialog',async dialog=>  
    {     
      console.log(dialog.message()); 
      await dialog.accept()
    })
// Product Selection
  const x = await page.locator('//div[@class="inventory_list"]/descendant::button[1]').click();
   console.log("1st Product & Prize  :",'Sauce Labs Backpack - $29.99');
  const y = await page.locator('//div[@class="inventory_list"]/descendant::button[3]').click();
   console.log("2nd Product & Prize  :",'Sauce Labs Bolt T-Shirt - $15.99');
  const z = await page.locator('//div[@class="inventory_list"]/descendant::button[5]').click();
   console.log("3rd Product & Prize  :",'Sauce Labs Onesie - $7.99');
//Add to Cart 
  await page.locator('//span[@class="shopping_cart_badge"]').click();   
   await expect(page).toHaveURL('https://www.saucedemo.com/cart.html') //Assertion
//checkout
 await page.click('[name="checkout"]');
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html') //Assertion
//Checkout : Your Information
 await page.locator('[id="first-name"]').fill('Snap');
  await page.locator('[id="last-name"]').fill('Soundhar');
   await page.locator('[id="postal-code"]').fill('638103')
    await page.locator('[type="submit"]').click();
     await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html') //Assertion
// Price Details
  const a = await page.locator('//div[@class="summary_info"]/descendant::div[5]').innerText();
   console.log(a);
  const b = await page.locator('//div[text()="Item total: $"]').innerText();
   console.log(b); 
  const c = await page.locator('//div[text()="Tax: $"]').textContent();
   console.log(c); 
  const d = await page.locator('//div[@class="summary_info"]/descendant::div[8]').textContent();
   console.log(d);  
//Finish 
    await page.click('[name="finish"]');
    await expect(await page.locator("//h2[text()='Thank you for your order!']")).toBeVisible();
//Back To Home    
    await page.click('//button[@id="back-to-products"]');
})