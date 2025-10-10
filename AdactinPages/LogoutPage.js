export class LogoutPage
{
    constructor(page)
    {
        this.page=page;
        this.logout=page.locator("//input[@id='logout']");
    }
    async Logout()
    {
        await this.logout.click();
    }
}
