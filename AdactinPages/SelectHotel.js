export class SelectHotel
{
    constructor(page)
    {
        this.page = page;
        this.Button=page.locator("//input[@id='radiobutton_0']");
        this.Continue =page.locator("//input[@id='continue']");
    }
    async HotelSelection()
    {
        await this.Button.click();
        await this.Continue.click();
    }
}