const {test,expect}=require('@playwright/test');
test('Home Page',async({page})=>
{
    await page.goto('https://demoblaze.com/index.html'); 
     const pageTitle=page.title();
      console.log('Page Title is:',pageTitle);
    await expect(page).toHaveTitle('Cart');
    const  pageURL=page.url();
      console.log('Page URL is:',pageURL);
    await expect(page).toHaveURL('https://demoblaze.com/index.html'); 
    await page.close();
}
)