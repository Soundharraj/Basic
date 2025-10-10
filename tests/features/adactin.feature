Feature: Automating the hotel booking in adactin
Scenario: Book a hotel
Given Navigate to adactin hotel app
When  Enter username and password
Then  Click login button

Scenario: Search a hotel
When Select the location
And  Select the Hotels
And  Select a RoomType
And  Select the Rooms
And  Select Checkin
And  Select Checkout
And  Select Adults
And  Select Children
Then Click the Search Button

Scenario:Select a Hotel
When Booking Confirmation
Then Click for Confirmation

Scenario:Book a Hotel
When Enter the FirstName
And  Enter the LastName
And  Enter Address Details
And  Enter Credit Card Number
And  Select the Credit Card Typee
And  Select the Expiry Month and Year
And  Enter the CVV
Then Click the Booking Confirmation
