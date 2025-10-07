import {test,expect} from '@playwright/test'
test("first frame",async({page})=>
{
    await page.goto('https://letcode.in/frame');

    const frame = page.frames();
    console.log("The Page Lenght :",frame.length);
    
    
    for(let URL of frame)
    {
        console.log("The URL :",URL.url())
    }
     const frame2 = await page.frame({url:'https://letcode.in/frame'});  
      await frame2.locator('//input[@placeholder="Enter name"]').fill("Snap");
       await frame2.locator('//input[@name="lname"]').fill("Soundhar12@gmail.com");
        await page.pause();
})
//  test.skip("Second frame",async({page})=>
// {
//     await page.goto('https://letcode.in/frame')
//     //  const frame = page.frames()
//     const frame3 = await page.frame({url :'https://letcode.in/frameui '})
//     await frame3.locator('//input[@name="email"]').fill("SnapSoundhar12@gmail.com")
//     await page.pause();
// })
