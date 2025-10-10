export class AmazonHomePage
{
    constructor(page)
    {
        this.page=page;
        
    }
    async navigate()
    {
        await this.page.goto("https://www.amazon.in/");
    }
}
