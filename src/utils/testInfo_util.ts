
import { test } from "@playwright/test";

export async function attachTestInfo(infoName: string, apiInfoData: object) {
    await test.info().attach(infoName, {
        body: JSON.stringify(apiInfoData, null, 2),
        contentType: 'application/json'
    })
}