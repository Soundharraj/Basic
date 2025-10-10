import {test} from '@playwright/test'
import { AmazonHomePage } from '../AmazonPages/AmazonHomePage';
import { AmazonMobileSearch } from '../AmazonPages/AmazonSearchMobile';
import { AmazonAddtoCart } from '../AmazonPages/AmazonAddtoCart';
import { AmazonSignPage } from '../AmazonPages/AmazonSign';

test("Amazon",async({page,context})=>
{
    const Home = new AmazonHomePage(page);
     const Mobile =new AmazonMobileSearch(page);
     const Added = new AmazonAddtoCart(page,context);
    // const Signinuser = new AmazonSignPage(page);
  await Home.navigate();
  await Mobile.SearchBox("mi");
   await Added.AddToCart();
  // await Added.Buy();
  // await Signinuser.SigninUsername("Soundharmuthusamy12@gmail.com");
  await page.pause();
})

