import { Given,When,Then } from "@cucumber/cucumber";
import { LoginPage } from "../../AdactinPages/LoginPage.js";
import { SearchHotel } from "../../AdactinPages/SearchHotel.js";
import { SelectHotel } from "../../AdactinPages/SelectHotel.js";

let loginpage; //declare
let searchhotel; //declare
let selecthotel;
Given('Navigate to adactin hotel app', async function () 
{
        loginpage=new LoginPage(this.page);
        searchhotel=new SearchHotel(this.page);
        selecthotel=new SelectHotel(this.page);
        await loginpage.Navigate();
         
});

When('Enter username and password', async function () 
{
   await loginpage.Login("SnapSoundhar","V0P709");
});      

Then('Click login button', async function ()
 {
          await loginpage.Login();
 });

    When('Select the location', async function () //Function 1
   {
         
         await searchhotel.Searchhotel("Sydney","Hotel Creek","Deluxe","1 - One","09/09/2025","11/09/2025","2 - Two",);
   });
//        When('Select the location', async function () //Function 2
//    {
//            await searchhotel.Searchhotel("Sydney");
       
//    });
//     When('Select the Hotels', async function () 
//     {
//            await searchhotel.Searchhotel("Hotel Creek");
//      });
//      When('Select a RoomType', async function ()
//       {
//            await searchhotel.Searchhotel("Deluxe");
//     });

//          When('Select the Rooms',async function () 
//          {
//            await searchhotel.Searchhotel("1 - One");
//          });
//           When('Select Checkin', async function () 
//           {
//             await searchhotel.Searchhotel("09/09/2025");
//          });

//  When('Select Checkout', async function () 
//  {
//            await searchhotel.Searchhotel("11/09/2025");
//          });
         
//          When('Select Adults', async function () {
//            await searchhotel.Searchhotel("2 - Two");
//          });
         
//          When('Select Children', async function () 
//          {
//           await searchhotel.Searchhotel("1 - One");
//          });
         Then('Click the Search Button', async function () 
         {
           await searchhotel.Searchhotel();
         });

     When('Booking Confirmation',async function () 
     {
           await selecthotel.HotelSelection();
         });
     Then('Click for Confirmation', async function () 
     {
           await selecthotel.HotelSelection();
         });    

         When('Enter the FirstName', function () {
           // Write code here that turns the phrase above into concrete actions
           return 'pending';
         });



         When('Enter the LastName', function () {
          
         });



         When('Enter Address Details', function () {
           
         });

   

         When('Enter Credit Card Number', function () {
           
         });


         When('Select the Credit Card Typee', function () {
          
         });

         When('Select the Expiry Month and Year', function () g{
          
         });


         When('Enter the CVV', function () {
          
         });

  

         Then('Click the Booking Confirmation', function () {
           
         });

