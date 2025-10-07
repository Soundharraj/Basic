/*

import {test,expect} from '@playwright/test'

test("Login",async({page})=>
{ 
// Login
    await page.goto("https://adactinhotelapp.com/");
    await page.locator('//input[@name="username"]').fill('SnapSoundhar');
    await page.locator('//input[@name="password"]').fill('SnapR15@2025');
    await page.locator('[name="login"]').click();
// Location    
    const location = await page.locator('//select[@name="location"]').selectOption("Sydney") // Method 1
     console.log("Location is :",location);
    // const location1 = await page.locator('//select[@name="location"]').selectOption({value:"Melbourne"});//Method 2
    //  console.log("Location is :",location1);
    // const location2 = await page.locator('//select[@name="location"]').selectOption({index:3}); //Method 3
    //  console.log("Location is :",location2);
 // Hotel
    // const Hotel = await page.locator('//select[@id="hotels"]').selectOption("Hotel Sunshine") // Method 1
    //  console.log("Hotel Name is :",Hotel);
    const Hotel1 = await page.locator('//select[@id="hotels"]').selectOption({value:"Hotel Creek"}) // Method 2
     console.log("Hotel Name is :",Hotel1);
    // const Hotel2 = await page.locator('//select[@id="hotels"]').selectOption({index:2}) // Method 3
    //  console.log("Hotel Name is :",Hotel2);
// Room Type
    // const RoomType = await page.locator('//select[@id="room_type"]').selectOption("Standard") // Method 1
    //  console.log("The Room Type is :",RoomType);
    // // const RoomType1 = await page.locator('//select[@id="room_type"]').selectOption({value:"Double"}) // Method 2
    // //  console.log("The Room Type is :",RoomType);
    const RoomType2 = await page.locator('//select[@id="room_type"]').selectOption({index:3}) // Method 3
     console.log("The Room Type is :",RoomType2);     
// Number Of Rooms
    const Rooms = await page.locator('//select[@id="room_nos"]').selectOption("1 - One") // Method 1
     console.log("Number Of Room is :",Rooms);
    // const Rooms1 = await page.locator('//select[@id="room_nos"]').selectOption({value:"2 - Two"}) // Method 2
    //  console.log("Number Of Room is :",Rooms1);
    // const Rooms2 = await page.locator('//select[@id="room_nos"]').selectOption({index:5}) // Method 3
    //  console.log("Number Of Room is :",Rooms2);  
// Checkin
    const Checkin = await page.locator('//input[@id="datepick_in"]').fill('09/09/2025') // Method 3
     console.log("Check-in Date is :",Checkin);  
// CheckOut
    const CheckOut = await page.locator('//input[@id="datepick_out"]').fill('11/09/2025') // Method 3
     console.log("Check-Out Date is :",CheckOut);       
// Adults Per Room
    const AdultRooms = await page.locator('//select[@id="adult_room"]').selectOption("1 - One") // Method 1
     console.log("Number Of Room is :",AdultRooms);
    // const AdultRooms1 = await page.locator('//select[@id="adult_room"]').selectOption({value:"2 - Two"}) // Method 2
    //  console.log("Number Of Room is :",AdultRooms1);
    // const AdultRooms2 = await page.locator('//select[@id="adult_room"]').selectOption({index:4}) // Method 3
    //  console.log("Number Of Room is :",AdultRooms2);  
// Child Per Room
    // const ChildRoom = await page.locator('//select[@id="child_room"]').selectOption("1 - One") // Method 1
    //  console.log("Number Of Room is :",ChildRoom);
    // const ChildRoom1 = await page.locator('//select[@id="child_room"]').selectOption({value:"2 - Two"}) // Method 2
    //  console.log("Number Of Room is :",ChildRoom1);
    const ChildRoom2 = await page.locator('//select[@id="child_room"]').selectOption({index:3}) // Method 3
     console.log("Number Of Room is :",ChildRoom2);  
    await page.locator('//input[@value="Search"]').click();

await page.pause();
    
})*/

import {test,expect} from '@playwright/test'

test("Login",async({page})=>
{ 
// Login
    await page.goto("https://adactinhotelapp.com/");
    await page.locator('//input[@name="username"]').fill('SnapSoundhar');
    await page.locator('//input[@name="password"]').fill('SnapR15@2025');
    await page.locator('[name="login"]').click();
// Location    
    const location = await page.locator('//select[@name="location"]').selectOption("Sydney") // Method 1
     console.log("Location is :",location);
 // Hotel
    const Hotel1 = await page.locator('//select[@id="hotels"]').selectOption({value:"Hotel Creek"}) // Method 2
     console.log("Hotel Name is :",Hotel1);
// Room Type
    const RoomType2 = await page.locator('//select[@id="room_type"]').selectOption({index:3}) // Method 3
     console.log("The Room Type is :",RoomType2);     
// Number Of Rooms
    const Rooms = await page.locator('//select[@id="room_nos"]').selectOption("1 - One") // Method 1
     console.log("Number Of Room is :",Rooms);  
// Checkin
     await page.locator('//input[@id="datepick_in"]').fill('09/09/2025') 
      console.log("Check-in Date is :09/09/2025");  
// CheckOut
     await page.locator('//input[@id="datepick_out"]').fill('11/09/2025') 
      console.log("Check-Out Date is : 11/09/2025");       
// Adults Per Room
    const AdultRooms = await page.locator('//select[@id="adult_room"]').selectOption("1 - One") // Method 1
     console.log("Adult Per Room is :",AdultRooms);
// Child Per Room
    const ChildRoom2 = await page.locator('//select[@id="child_room"]').selectOption({index:3}) // Method 3
     console.log("Child Per Room is :",ChildRoom2);  
//Search
    await page.locator('//input[@value="Search"]').click();
//Radio Button
    await page.locator('//input[@id="radiobutton_0"]').click();
//Click -Continue
    await page.locator('//input[@id="continue"]').click();
//Book A Hotel
//First Name
    await page.fill('//input[@id="first_name"]',"Snap");
     console.log("First Name is : Snap");  
//Last Name
     await page.fill('//input[@id="last_name"]',"Soundhar");
      console.log("Last Name is : Soundhar");  
//Billing Addres
     await page.fill('[name="address"]',"Near Toll Plaza,Erode");
      console.log("Address is :Near Toll Plaza,Erode");  
//Credit Card No
     await page.fill('[name="cc_num"]',"1234567891457896");
      console.log("Credit Card Number is :1234567891457896");  
//Credit Card Type
     const type = await page.locator('[id="cc_type"]').selectOption("Master Card")
      console.log("Credit Card Type is :",type)
//Expiry Date    
     const month = await page.locator('[name="cc_exp_month"]').selectOption("May")
      console.log("Expiry Date Month is :",month);   
     const year = await page.locator('[name="cc_exp_year"]').selectOption({value:"2025"})
      console.log("Expiry Date Year is :",year);    
//CVV Number 
     await page.fill('[name="cc_cvv"]',"355");
      console.log("Credit Card CVV is : 355");  
//Book Now
    await page.click('//input[@type="button"][1]');
//Search Hotel
    // await page.click('[name="search_hotel"]');
//Logout
    await page.click('[id="logout"]');    
})   