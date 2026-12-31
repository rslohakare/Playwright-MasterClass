
import { test, expect } from "@playwright/test";
import userDetailsSchema from '../../src/schema/userdetailsapi-response.schema.json';
import { validateJsonSchema } from "../../src/utils/validate_jsonSchema";
import { attachTestInfo } from '../../src/utils/testInfo_util'

test("Verify user Api request for FD user", async ({ request }) => {

    const response = await request.post("v1/login", {
        data:
        {
            "username": "iamfd",
            "password": "password"
        }
    })

    const responseBody = await response.json();
    console.log(responseBody);

    const token = await responseBody.data.token;
    console.log(token);

    const startTime = Date.now();
    const userDetailsFDResponse = await request.get("/v1/userdetails", {
        headers: {
            authorization: token
        }
    })
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    expect(userDetailsFDResponse.status()).toBe(200);
    expect(totalTime).toBeLessThan(500)

    //key value check
    const userDetailsFDResponseData = await userDetailsFDResponse.json();
    expect(userDetailsFDResponseData.message).toEqual('Success')
    expect(userDetailsFDResponseData).toHaveProperty('message', 'Success');
    //validate
    const result = validateJsonSchema(userDetailsFDResponseData, userDetailsSchema);
    console.log(result);

    expect(result.result).toBe(true)

    const apiInfoData = {
        requestUrl: await userDetailsFDResponse.url(),
        httpVerb: 'GET',
        headers: {
            authorization: token
        },
        responseBody: JSON.stringify(userDetailsFDResponseData, null, 2)
    }
    await attachTestInfo('userDetail API Information', apiInfoData)

})