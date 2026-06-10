import { test, expect,defineConfig } from '@playwright/test';

test("testing API post requests",async({request})=>{


    const requestBody={
         firstname : "Jim",
    lastname : "Brown",
    totalprice: 111,
    depositpaid : true,
    bookingdates : {
        checkin: "2026-07-08",
        checkout: "2026-07-10"  // request
    },
    "additionalneeds" : "Breakfast"
    }
const response=await request.post("https://restful-booker.herokuapp.com/booking",{data:requestBody});
const responseBody=await response.json()
console.log(responseBody);

expect(response.ok()).toBeTruthy();
expect(response.status()).toBe(200);

expect(responseBody).toHaveProperty('bookingid');
expect(responseBody).toHaveProperty('booking');
expect(responseBody.booking).toHaveProperty('additionalneeds');
const booking = responseBody.booking;
expect(responseBody.booking).toMatchObject({
    "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2026-07-08",
            "checkout": "2026-07-10"  // request
        }
})
expect(responseBody.booking.bookingdates).toMatchObject({
    "checkin" : "2026-07-08",
        "checkout": "2026-07-10"  // request
})

})