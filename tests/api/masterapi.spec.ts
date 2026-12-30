import { test, expect } from "@playwright/test";
import masterapischema from '../../src/schema/masterapi-response.schema.json';
import { validateJsonSchema } from "../../src/utils/validate_jsonSchema";

test("Verify if the masterr api is working properly", async ({ request }) => {

    const loginResponse = await request.post('/v1/login', {
        data: {
            username: 'iamfd',
            password: 'password'
        },
        headers: {
            "Content-Type": "application/json"
        }
    })

    const loginResponseBody = await loginResponse.json();

    const fdtoken = loginResponseBody.data.token;

    //step:2

    const masterAPIResponse = await request.post("/v1/master", {
        headers: {
            'Authorization': fdtoken
        }
    })

    const masterAPIResponseBody = await masterAPIResponse.json();

    console.log(JSON.stringify(masterAPIResponseBody, null, 2));

    expect(masterAPIResponse.status()).toBe(200);
    expect(masterAPIResponseBody.message).toEqual("Success")
    expect(masterAPIResponseBody.data).toBeTruthy();

    expect(masterAPIResponseBody.data.mst_oem.length).toBe(2);
    expect(masterAPIResponseBody.data.mst_model.length).toBe(3);
    expect(masterAPIResponseBody.data.mst_problem.length).toBe(23)


    for (let item of masterAPIResponseBody.data.mst_oem) {
        expect(item).toHaveProperty('id');
        expect(item).toHaveProperty('name');
        expect(item).toHaveProperty('code');
    }

    const result = validateJsonSchema(masterAPIResponseBody, masterapischema)
    console.log(result.result, result.error);

})