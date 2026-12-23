
import { test, expect } from "@playwright/test";
import userData from "../../src/data/users.json";


for (const user of userData) {
    test(`Verify if Login api works for ${user.role} `, async ({ request }) => {
        const startTime = Date.now();
        const response = await request.post("v1/login", {
            data:
            {
                "username": user.username,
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
    })
}