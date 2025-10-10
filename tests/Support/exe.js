 /* The World is the context object shared across all steps in a scenario. 
   It acts like a container for scenario-specific data, utilities, and helper functions. 
   Each scenario gets a fresh instance of the World.
 
 setWorldConstructor --- lets you customize this context by defining your own class or function. 
 
 This is useful when you want to:

Store and share data between steps

Add helper methods for interacting with your app (e.g., API calls, UI actions)

Initialize resources like database connections or browser drivers */

import {setWorldConstructor} from "@cucumber/cucumber"; //customized context by defining own class & function
import { chromium } from "playwright";//browser
class Execution //class
{
    constructor() //constructor
    {
        this.browser = null; //chromium
        this.context = null; //private window
        this.page = null;   // new page same window
    }

    async OpenBrowser()  //function 1
    {
        this.browser = await chromium.launch({headless:false}); //launch browser
        this.context = await this.browser.newContext(); //call browser -> context
        this.page = await this.context.newPage(); //call context -> page
    }
    async CloseBrowser() //function 2
    {
        await this.browser.close();
    }
} 
setWorldConstructor(Execution) //finaly called class
