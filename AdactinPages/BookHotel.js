export class BookHotel
{
    constructor(page)
    {
        this.page =page;
        this.firstname=page.locator("//input[@id='first_name']");
        this.lastname=page.locator("//input[@id='last_name']");
        this.address=page.locator("//textarea[@id='address']");
        this.creditcard=page.locator("//input[@id='cc_num']");
        this.creditcardtype=page.locator("//select[@id='cc_type']");
        this.expirydate1=page.locator("//select[@id='cc_exp_month']");
        this.expirydate2=page.locator("//select[@id='cc_exp_year']");
        this.cvv=page.locator("//input[@id='cc_cvv']");
        this.booknow=page.locator("//input[@id='book_now']");
    }
    async HotelBooking(fname,lname,addr,cc,cctype,expirymonth,expiryyear,pin)
    {
        await this.firstname.fill(fname);
        await this.lastname.fill(lname);
        await this.address.fill(addr);
        await this.creditcard.fill(cc);
        await this.creditcardtype.selectOption({label:cctype});
        await this.expirydate1.selectOption({label:expirymonth});
        await this.expirydate2.selectOption({label:expiryyear});
        await this.cvv.fill(pin);
        await this.booknow.click();
    }
}