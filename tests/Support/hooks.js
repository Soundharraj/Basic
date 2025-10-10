import { Before } from "@cucumber/cucumber"
import { LoginPage } from "../../AdactinPages/LoginPage.js"

Before(async function() 
{
    await this.OpenBrowser();
    this.Initial= new LoginPage(this.page)
})