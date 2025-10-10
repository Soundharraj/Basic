export class LoginPage  // Class
{
    constructor(page) //constructor
    {
        this.page=page; //browser page
        this.Username = page.locator("//input[@id='username']"); //username locators are stored in one variable
        this.Passkey  = page.locator("//input[@id='password']");
        this.LoginBtn = page.locator("//input[@id='login']");
    }
    async Navigate() //function 1
        {
            await this.page.goto("https://adactinhotelapp.com/"); //URL
        }
    async Login(userNameInput,passwordInput) //function 2 (paramters)
        {
          await this.Username.fill(userNameInput); //locators are called then values are stored in parameters
          await this.Passkey.fill(passwordInput);
          await this.LoginBtn.click();
        }
}