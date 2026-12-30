
import { test, expect } from "@playwright/test";
import { validateJsonSchema } from "../../src/utils/validate_jsonSchema";
import dashboardCountSchema from '../../src/schema/dashboardcount-response.schema.json';


test("Verify if the dashboard count api is working properly for FD user", async ({ request }) => {
    const loginResponse = await request.post("v1/login", {
        data: {
            "username": "iamfd",
            "password": "password"
        },
        headers: {
            'Content-Type': "application/json"
        }
    })

    const loginResponseBody = await loginResponse.json();
    console.log(loginResponseBody);

    const fdtoken = loginResponseBody.data.token;

    //console.log(fdtoken);

    //step-2 : 

    const dashboardCountResponse = await request.get("v1/dashboard/count", {
        headers: {
            'Authorization': fdtoken
        }
    });
    const dashboardCountResponseBody = await dashboardCountResponse.json();

    const result = validateJsonSchema(dashboardCountResponseBody, dashboardCountSchema);
    console.log(result);
    expect(result.result, result.error).toBe(true);
    expect(dashboardCountResponseBody.message).toEqual('Success');
    expect(Array.isArray(dashboardCountResponseBody.data)).toBeTruthy();

    for (const items of dashboardCountResponseBody.data) {
        expect(items).toHaveProperty('label')
        expect(items).toHaveProperty('key')
        expect(items).toHaveProperty('count')
    }

    const expectedLabelArray = ['Pending for delivery', 'Created today', 'Pending for FST assignment'];
    const expectedKeyArray = ['pending_for_delivery', 'created_today', 'pending_fst_assignment']

    for (let i = 0; i < dashboardCountResponseBody.data; i++) {
        expect(dashboardCountResponseBody.data[i].label).toEqual(expectedLabelArray[i])
        expect(dashboardCountResponseBody.data[i].key).toEqual(expectedKeyArray[i])
        expect(dashboardCountResponseBody.data[i].count).toBeGreaterThan(-1)
    }

})

