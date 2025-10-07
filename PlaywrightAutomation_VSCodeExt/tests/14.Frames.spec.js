//Frames
  // iframes --

  import{test,expect} from '@playwright/test'

test('iframes',async({page})=>
{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frame = await page.frames()
    console.log("The Frame Length :",frame.length());
    for(let URL of frame)
    {
        console.log("URL of the Page : ", URL.url());
    }

/* Methods
  1.Frame --Name and URL
  2.FrameLocator --  Attribute and values

  Example --rahushettypractice
  1.frame("iframe-name")
  2.frame({name:"iframe-name"})
  3.frame({url:"https://rahulshettyacademy.com/"})
  4.frameLocator(//iframe[@id="courses.iframe"])
*/

const frame1 = await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"})
await frame1.locator('//input[@name="mytext1"]').fill("Playwright")
await page.pause();

})

test("Child Frame",async({page})=>
{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frame = await page.frame({url :'https://ui.vision/demo/webtest/frames/frame_3.html'})
    await frame.locator('//input[@name="mytext3"]').fill("playwright")
    const child = await frame.childFrames();
    await child[0].locator('(//div[@class="AB7Lab Id5V1"])[2]').click()
    await page.pause()
})