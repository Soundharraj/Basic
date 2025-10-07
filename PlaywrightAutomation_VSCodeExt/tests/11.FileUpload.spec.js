import{test,execute} from '@playwright/test'

test("File Upload",async({page})=>
{
   await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    const x = 'E:\\Data Analyst\\Others\\Resume\\Snap\\Soundhar_DataAnalyst.pdf'
    const y = 'E:\\Data Analyst\\Others\\Resume\\Snap\\Soundhar SQL.pdf'
    await page.locator('[id="filesToUpload"]').setInputFiles([x,y])
    await page.close();
})