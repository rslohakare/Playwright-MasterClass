
import { test, expect } from "@playwright/test";


test("Verify if FD able to login into the site", async ({ page }) => {
    await page.goto("http://phoenix.techwithjatin.com/sign-in");
    await page.getByRole('textbox', { name: 'username' }).fill('iamfd');
    await page.getByRole('textbox', { name: 'password' }).fill("password");
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(/frontdesk\/dashboard/)
})