/*DropDown --Single Selector
import {test,expect} from '@playwright/test'

test("DropDown-Single Selector",async({page})=>
{
  await page.goto("https://letcode.in/dropdowns");
  await page.locator('//select[@id="fruits"]').selectOption("Apple"); // Method 1
  await page.locator('//select[@id="fruits"]').selectOption({value:"0"}); // Method 2
  await page.locator('//select[@id="fruits"]').selectOption({index:1}); // Method 3


  await page.pause()

})  */

/* DropDown -- Multi Selector

  import {test,expect} from '@playwright/test'

test("DropDown-MultiSelector",async({page})=>
{
  await page.goto("https://letcode.in/dropdowns");
  await page.locator('//select[@id="superheros"]').selectOption(['Ant-Man','The Avengers','Captain America']);
  await page.pause();
}) 

*/

/*   Count and TextContent --single
import {test,expect} from '@playwright/test'

test("DropDown-Count",async({page})=>
{
  await page.goto("https://letcode.in/dropdowns");
const cnt = await page.locator('//select[@id="fruits"]/option').count(); // Count
  console.log("Fruits Count is :",cnt);
 const text = await page.locator('//select[@id="fruits"]').textContent(); // TextContent
   console.log("Fruits Text count is :",text);

    await page.pause();
}) */  

 //   Count and TextContent --Multi

// import {test,expect} from '@playwright/test'

// test("DropDown-MultiSelector",async({page})=>
// {
//   await page.goto("https://letcode.in/dropdowns");
//   await page.locator('//select[@id="superheros"]').selectOption(['Ant-Man','The Avengers','Captain America']);
//   const cnt = await page.locator('//select[@id="superheros"]/option').count(); // Count
//   console.log("SuperHero's Count is :",cnt);
//   const text = await page.locator('//select[@id="superheros"]').textContent(); // TextContent
//   console.log("SuperHero's Text count is :", text);
//   await page.pause();
// })  

// Task

import{test,expect} from '@playwright/test'
test("Task",async({page})=>{
    await page.goto("https://letcode.in/dropdowns");
    await page.locator('//select[@id="fruits"]').selectOption("Apple");
    await page.locator('//select[@id="superheros"]').selectOption(['Ant-Man','The Avengers','Captain America'])
    await page.locator('//select[@id="lang"]').selectOption("C#")
    const text = await page.locator('//select[@id="lang"]').textContent();
    console.log("programming languages :", text);
    const country = await page.locator('//select[@id="country"]').selectOption({value:"India"});
    console.log("Selected Value is :",country);
    await page.close();
    
})