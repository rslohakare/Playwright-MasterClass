
import { test, expect } from "@playwright/test";
import loginResponseSchema from '../../src/schema/login-response.schema.json';
import { validateJsonSchema } from '../../src/utils/validate_jsonSchema';

import { attachTestInfo } from '../../src/utils/testInfo_util'

test("Verify Login API Test for FD User", async ({ request }, testInfo) => {
    const startTime = Date.now();
    const response = await request.post("v1/login", {
        data:
        {
            "username": "iamfd",
            "password": "password"

        }, headers: {
            "Content-Type": "application/json"
        }
    });
    const endTime = Date.now();
    const totalTime = startTime - endTime;
    console.log("Total time", totalTime)
    expect(totalTime).toBeLessThan(500)

    console.log("Response Body :", await response.json());
    const responseBody = await response.json();
    expect(response.status()).toBe(200);
    expect(responseBody.message).toEqual("Success");
    expect(responseBody.data.token).toBeTruthy(); // toBeTruthy check token is not empty, null, undefined or false
    expect(typeof responseBody.data.token).toEqual('string');
    expect(responseBody.data).toHaveProperty('token')

    //JSON Schema validation
    const result = validateJsonSchema(responseBody, loginResponseSchema);
    console.log(result);

    expect(result.result).toBe(true)

    const apiInfoData = {
        requestUrl: await response.url(),
        httpVerb: 'POST',
        requestPayload: {
            username: 'iamfd', password: 'password'
        },
        headers: {
            'Content-Type': 'application/json'
        },
        responseBody: JSON.stringify(responseBody, null, 2)
    }
    await attachTestInfo('Login API Information', apiInfoData)
})