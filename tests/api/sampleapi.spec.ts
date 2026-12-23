
import { test, expect } from "@playwright/test";

test("Verify if 'GET' post API is working", async ({ request }) => {

    const startTime = Date.now();
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const responseBody = await response.json();
    console.log(responseBody);
    console.log("Status Code", response.status());
    expect(responseBody.userId).toBe(1)
    expect(response.status()).toBe(200)
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    console.log("Test Duration:", totalTime);
    expect(totalTime).toBeLessThan(800)
})


test("Verify if the create post api is working", async ({ request }) => {
    const startTime = Date.now();
    const response = await request.post("https://jsonplaceholder.typicode.com/posts", {
        data: {
            title: 'SDET master Class',
            body: 'Playwright Testing',
            userId: 1,
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
    const responseBody = await response.json()
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    console.log("Test Duration:", totalTime);
    console.log("Response Body", await response.json());

    console.log("Status Code:", response.status());
    expect(responseBody.title).toEqual("SDET master Class");
    expect(responseBody.body).toEqual("Playwright Testing");
    expect(responseBody.userId).toBe(1)
    expect(responseBody.id).toBe(101)

})

test("Verify Update post api ", async ({ request }) => {
    const response = await request.put("https://jsonplaceholder.typicode.com/posts/1", {
        data: {
            title: 'SDET master Class',
            body: 'Playwright Testing',
            userId: 2
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })

    console.log("Response Body", await response.json());

})
