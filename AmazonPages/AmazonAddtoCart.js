export class AmazonAddtoCart
{
    constructor(page)
    {
        this.page=page;
        this.context=context;
        this.newpage=newpage;
        //this.newpage=this.page;
        this.Select=page.locator('(//div[@class="a-row a-spacing-micro"]//following-sibling::a//child::h2)[1]');
        this.Signin=this.newpage.locator('#claim-input-container input'); 
      
       // this.Cart=this.newpage.locator('(//div[@id="addToCart_feature_div"]/descendant::input[@id="add-to-cart-button"])[2]');
       // this.buy =this.newpage.locator('//span[@id="desktop-ptc-button-celWidget"]//child::input');
   }
    async AddToCart()
    {

    
    [this.newpage]=await Promise.all 
     ([
        this.context.waitForEvent("page"),
        this.Select.click(),
       // const Signin=this.newpage.locator('#claim-input-container input'); 
        // await this.Signin.fill(Email);
         this.Signin.fill("Soundharmuthusamy12@gmil.com")
     ])
         await this.newpage.waitForLoadState();
    }   
    async Buy()
    {
      const Cart=this.newpage.locator('(//div[@id="addToCart_feature_div"]/descendant::input[@id="add-to-cart-button"])[2]');
        //await this.Cart.click(); 
        await Cart.click();      
      const Buy =this.newpage.locator('//span[@id="desktop-ptc-button-celWidget"]//child::input');
        //await this.buy.click();
        await Buy.click();
    }
}
