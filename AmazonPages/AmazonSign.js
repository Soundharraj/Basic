export class AmazonSignPage
{
    constructor(page,newpage)
    {
        this.page=page;
        //this.newpage=this.newpage;
        this.Signin=this.newpage.locator("//input[@id='ap_email_login']");

    }
    async SigninUsername(Email)
    {
        // const Signin=this.newpage.locator('//div[@id="claim-input-container"]//child::input'); 
       // const Signin=this.page.locator('#claim-input-container input'); 
        // await this.Signin.fill(Email);
        await Signin.fill(Email);
    }  
}



