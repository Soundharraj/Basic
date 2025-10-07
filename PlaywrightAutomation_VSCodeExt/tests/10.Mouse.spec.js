/*Mouse Action 
   1.Hover--Selector
   2.Click-- Normal Click
     click({Button:'Right'})
     click({Button:'Left'})
   3.Double Click -- dblclick()
   4.Scroll -- mouse.wheel(x,y)
   5.Drag and Drop --dragTo()
*/
import{test,expect} from '@playwright/test'
{
    test.only("Mouse Actions",async({page})=>
    {
        await page.goto("https://www.amazon.in/");
        await page.locator('//span[text()="Fresh"]/parent::a').hover(); //Selector
        await expect(page.locator('[alt="Amazon Fresh"]')).toBeVisible()
        await page.pause()
        
    })
    test("Double Click",async({page})=>
    {
        await page.goto('https://demo.guru99.com/test/simple_context_menu.html');
           page.on("dialog",async dialog=>
          {   //Alert 
             console.log(dialog.message());
             await dialog.accept() ;
          })
        await page.locator('//button[text()="Double-Click Me To See Alert"]').dblclick(); //DoubleClick
        await page.pause();
    })
    test("Scroll",async({page})=>   //Syntax -- page.mouse.wheel(x,y)
    {
       await page.goto("https://infinite-scroll.com/demo/full-page/");
        await page.mouse.wheel(0,1000);  //Page Up to Down
         await page.mouse.wheel(0,-1000); //Page Down to Up
          await page.mouse.wheel(1000,0); //Page Right to Left
           await page.mouse.wheel(-1000,0);  //Page Left to Right
            await page.pause()
    })
    test("Drag And Drop",async({page})=>
    {
       await page.goto("https://testautomationcentral.com/demo/drag_and_drop.html ");
        const Source = await page.locator('[id="draggable"]');
        const Target = await page.locator('[id="droppable"]');
         await Source.dragTo(Target); //Drag To Target
          await page.pause();
    })
}