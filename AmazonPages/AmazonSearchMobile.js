export class AmazonMobileSearch 
{
    constructor(page)
    {
        this.page=page;
        this.Search = page.locator("//div[@id='nav-belt']//descendant::div//input[@id='twotabsearchtextbox']");
        this.Click = page.locator("//div[@class='nav-right']//descendant::span//child::input");
    }
    async SearchBox(search)
    {
        await this.Search.fill(search);
        await this.Click.click();   
    }       
}
