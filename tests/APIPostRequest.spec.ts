import { test , expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
/*test("verify Post request response",async ({ request }) => {
   const jsonfile = "C:/Users/sanellur/PWAutomation/tests/TestData/PostRequest.json";
    
    const requestBody: any = JSON.parse(fs.readFileSync(jsonfile, 'utf-8'));


    const response = await request.post('https://restful-booker.herokuapp.com/booking',{data:requestBody});
    const responseBody = await response.json();
    console.log("Resolved path:", jsonfile);
   console.log(responseBody);
   console.log("Status Code:", response.status());
   console.log("Status Text:", response.statusText());
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    expect(responseBody).toHaveProperty('bookingid');

})*/

test("verify get Response", async ({ request }) => {
    const bookingid=3944;
    const Response = await request.get(`https://restful-booker.herokuapp.com/booking?bookingId=3944`);
    

    
   expect(Response.ok()).toBeTruthy();
    expect(Response.status()).toBe(200);
    const responseBody = await Response.json();
    expect(Response.status()).toBe(200);
   console.log("Status Text:", Response.statusText());
   console.log("Response Body:\n", JSON.stringify(responseBody, null, 2));
    
})