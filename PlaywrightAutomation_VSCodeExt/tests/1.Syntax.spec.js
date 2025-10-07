                      // Playwright //

/* 1.Locators
 1.Builtin                     // Test Case --How do be tested--- Epti elam irukalam (Positive,Negative)
 2.CSS                         // Test scenario --How do you tested --which one is going to test
 3.Xpath                       // Test Steps -- Process

 2.CSS
  1.id(#)
  2.Href(*)
  3.Class(.)
  4.Universal [Attributename & value]
   
Basic :
  Syntax
 1.  const {test,expect} = require '@playwright/test'
                (OR)
     import{test,expect} from '@playwright/test'

 2.  test("any name",async({page})=>
   { 
      teststeps;
   })

 1. Locate Single Element

  1.1 link/Button
      1.page.goto("URL");
      2.page.locator('locators').click();
       (OR)
      page.click('Locators');

 1.2 Input Box
    1.page.locator('locators').fill();
            (OR)
      page.locator('locators').type();   

    2.page.fill('Locators','Value');  
            (OR)
      page.type('Locators','Value');   

2. Locate Multiple WebElement
  const variable_name = await page.$$(locator)

 3.xpath
  1.Relative 
  2.Dynamic
  3.Absolute
 
 1.Relative --5 Types of syntax
 
  1.//tagname[@attributename='attributevalue'] ---basic
  2.//tagname[text()='Full Text']
  3.//tagname[contains(text(),'Partial Text')]
  4.//tagname[contains(@attributename,'attributevalue')]
  5.//tagname[@attributename,'attributevalue'][index] 

 2.Dynamic ---
  1.Parent -- Father
  2.Child  -- Son
  3.Ancester -- Grand
  4.Desendent -- Hierachy
  5.Following-sibling -- Younger Brother
  6.Preceding-sibling -- Elder Brother
  
 2.Assertion 
    It means validation 
   1.await expect(page).toHaveURL() 
   2.await expect(page).toHaveTitle() 
   3.await expect(page).toBeVisible() 
   4.await expect(page).toBeEnableL() 
   5.await expect(page).toBeDisabled() 
   6.await expect(page).toBeChecked() 
   7.await expect(page).toHaveText() ----dom page text
   8.await expect(page).toHaveValue() ---input
   9.await expect(page).tocontainText() 
   10.await expect(page).toHaveCount() 

3.Builtin Locators
*/
    

 