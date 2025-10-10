export class SearchHotel
{
    constructor(page)
    {
        this.page = page;
        this.Location = page.locator("//select[@id='location']");
        this.Hotels = page.locator("//select[@id='hotels']");
        this.RoomType = page.locator("//select[@id='room_type']");
        this.Rooms = page.locator('//select[@id="room_nos"]');
        this.CheckIn = page.locator('//input[@id="datepick_in"]');
        this.CheckOut = page.locator('//input[@id="datepick_out"]');
        this.Adults = page.locator('//select[@id="adult_room"]');
        this.Children = page.locator('//select[@id="child_room"]');
        this.SearchButton = page.locator("//input[@id='Submit']");    
    } 
    //Fucntion 1
    async Searchhotel(location,hotelname,roomtype,rooms,checkin,checkout,adults,children)
    {
        await this.Location.selectOption({label:location});
        await this.Hotels.selectOption({label:hotelname});
        await this.RoomType.selectOption({label:roomtype});
        await this.Rooms.selectOption({label:rooms});
        await this.CheckIn.fill(checkin);
        await this.CheckOut.fill(checkout);
        await this.Adults.selectOption({label:adults});
        await this.Children.selectOption({label:children});
        await this.SearchButton.click();
    }    
    /*Fucntion 2 or function 1 whatever we need to  use
    async Searchhotel(location)
    {
        await this.Location.selectOption({label:location});
        
    }   
    async Searchhotel(hotelname)
    {
        await this.Hotels.selectOption({label:hotelname});
        
    }  
    async Searchhotel(roomtype)
    {
        await this.RoomType.selectOption({label:roomtype});
        
    }  
    async Searchhotel(rooms)
    {
        await this.Rooms.selectOption({label:rooms});
        
    }  
    async Searchhotel(checkin)
    {
        await this.CheckIn.fill(checkin);
        
    }  
    async Searchhotel(checkout)
    {
        await this.CheckOut.fill(checkout);
        
    }  
    async Searchhotel(adults)
    {
        await this.Adults.selectOption({label:adults});
        
    }  
    async Searchhotel(children)
    {
        await this.Children.selectOption({label:children}); 
    }  
    async Searchhotel()
    {
        await this.SearchButton.click();
        
    } */
}    
