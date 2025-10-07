// Single Order 
import {test,expect} from '@playwright/test'
test("Login",async({page})=>
{ 
// Login
    await page.goto("https://www.saucedemo.com/");
    await page.locator('//input[@id="user-name"]').fill('standard_user');
    await page.locator('//input[@id="password"]').fill('secret_sauce');
    await page.locator('[type="submit"]').click();
 //Alert
    page.on('dialog',async dialog=>{  
      console.log(dialog.message()); 
      await dialog.accept()})
// Product  
  await page.locator("//div[text()='Sauce Labs Backpack']").click();
  const x = await page.locator('//div[text()="Sauce Labs Backpack"]').innerText();
   console.log(" Product Name :",x);
  const y = await page.locator('//div[@data-test="inventory-item-price"]').textContent();
   console.log(" Prize  :",y);
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4')
//Add to Card Click
  await page.locator('[name="add-to-cart"]').click();
  await page.locator('//span[@class="shopping_cart_badge"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
//checkout
 await page.click('[name="checkout"]');
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
//Checkout: Your Information
    await page.locator('[id="first-name"]').fill('Snap');
     await page.locator('[id="last-name"]').fill('Soundhar');
      await page.locator('[id="postal-code"]').fill('638103')
       await page.locator('[type="submit"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html') 
//Finish 
    await page.click('[name="finish"]');
    await expect(await page.locator("//h2[text()='Thank you for your order!']")).toBeVisible();
//Back To Home    
    await page.click('//button[@id="back-to-products"]');
})