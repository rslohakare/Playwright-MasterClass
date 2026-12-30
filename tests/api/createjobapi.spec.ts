import { test, expect } from '@playwright/test';

import createApiResponseSchema from '../../src/schema/createapi-response.schema.json';
import createjobPayload from '../../src/data/createjobpayload.json';
import { validateJsonSchema } from '../../src/utils/validate_jsonSchema';
import { faker } from '@faker-js/faker';

import { generateFakeCreateJobPayload } from '../../src/utils/faker_createJob_util'

test("Verify if the create job api us working is working properly", async ({ request }) => {

    //step:1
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



    //step:2
    const createJobResponse = await request.post('/v1/job/create', {
        data: {
            ...generateFakeCreateJobPayload(),
        },
        headers: {
            "Content-type": "application/json",
            "Authorization": fdtoken
        }
    });

    const creaateJobAPIResponseBody = await createJobResponse.json();
    console.log(creaateJobAPIResponseBody);

})