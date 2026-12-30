import {test, expect, request} from '@playwright/test';

test('TC_Req_POST', async({request}) =>{

    const data ={
            "name": "Anup Patil",
            "job": "Software QA Engineer"
        }

    const response = await request.post("https://reqres.in/api/users",{
        headers: {
            "Content-Type": "application/json",
            "x-api-key": "reqres_de47f7fa069f46e48159d183e78316d5"
        },
        data: data
    });

    const statuscode =  response.status();
    console.log("Status code is: " + statuscode);

    const responseBody = await response.text()
    console.log("Response body is: " + (responseBody));

    const jsonresponse = await response.json();
    console.log("Profession is : " + jsonresponse.job  )
})