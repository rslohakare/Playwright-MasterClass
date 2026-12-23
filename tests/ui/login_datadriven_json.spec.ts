
import { test, expect } from "@playwright/test";
import { getJSONData } from "../../src/utils/read_json_util";
const users = getJSONData('src/data/users.json');

for (const user of users) {
    test(`Verify if ${user.role} able to login into the site`, async ({ page }) => {
        await page.goto("http://phoenix.techwithjatin.com/sign-in");
        await page.getByRole('textbox', { name: 'username' }).fill(user.username);
        await page.getByRole('textbox', { name: 'password' }).fill("password");
        await page.getByRole('button', { name: 'Sign in' }).click();

        await expect(page).toHaveURL(new RegExp(user.url));
    })
}

test(`Verify if able to login into the site`, async ({ page }) => {
    await page.goto("http://phoenix.techwithjatin.com/sign-in");
    await page.getByRole('textbox', { name: 'username' }).fill('iamfd');
    await page.getByRole('textbox', { name: 'password' }).fill("password");
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(/frontdesk\/dashboard/)
})