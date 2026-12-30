import {test, expect, request} from '@playwright/test'

test('TC_REQ_GET', async({request}) => {
    const response = await request.get("https://reqres.in/api/users/1",
    {        headers: {
            "x-api-key": "reqres_de47f7fa069f46e48159d183e78316d5"
        }
    }
    );
    //geeting status code 
    const statusCode = response.status();
    console.log("Status code is: " + statusCode);
    console.log("**********************************");
    //getting response body
    const responseBody = await response.text();

    const jsonresponse= await response.json();
    console.log("First name: " + jsonresponse.data.first_name);

    console.log(responseBody)
    console.log("**********************************");
    //verification
    console.log(jsonresponse);
    expect(statusCode).toBe(200);

});