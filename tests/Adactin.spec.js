import{test} from '@playwright/test'
import { LoginPage } from '../AdactinPages/LoginPage'//classnames1 import
import { SearchHotel } from '../AdactinPages/SearchHotel'
import { SelectHotel } from '../AdactinPages/SelectHotel'
import { BookHotel } from '../AdactinPages/BookHotel'
import { LogoutPage } from '../AdactinPages/LogoutPage'

test("Adactin Hotel Page",async({page})=>
{
   const login = new LoginPage(page); // classes are stored in one variable
   const Search = new SearchHotel(page);
   const Selection = new SelectHotel(page);
   const Booking =new BookHotel(page);
   const logout = new LogoutPage(page);
   await login.Navigate(); //function called using class
   await login.Login("SnapSoundhar","V0P709@2025");
   await Search.Searchhotel("Sydney","Hotel Creek","Deluxe", "1 - One", "09/09/2025", "11/09/2025", "2 - Two", "1 - One");
   await Selection.HotelSelection();
   await Booking.HotelBooking("Snap","Soundhar","Erode","1234567891236547", "American Express", "May", "2025", "143");
   await logout.Logout();
   await page.pause();
})

