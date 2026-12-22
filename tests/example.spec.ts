import { test, expect } from '@playwright/test';

test('has title @smoke-101', async ({ page }, testInfo) => {
    await page.goto('https://www.amazon.in/s?i=toys&rh=n%3A1378445031%2Cp_85%3A10440599031&s=exact-aware-popularity-rank&dc&ds=v1%3AZw7XwPUNHCcwgIKZ8E9kqiPdMI3TbyDLOQ%2FnjXUqfRg&_encoding=UTF8&content-id=amzn1.sym.7b23b353-d6f7-401f-845e-00eb84607b4a&pd_rd_r=f3a9b7d8-45b4-4229-b56a-28cba20f01ca&pd_rd_w=jpIYD&pd_rd_wg=CZcjV&pf_rd_p=7b23b353-d6f7-401f-845e-00eb84607b4a&pf_rd_r=PPV5B9CZ1G1PB9R532YQ&qid=1796296895&rnid=10440598031&ref=pd_hp_d_r_atf_unk');
    await page.waitForTimeout(3000);
    const text = await page.getByRole('presentation')
        .getByText('Free Shipping', { exact: true })
        .innerText();

    expect(text).toBe('Free Shipping');
});

test('get started link @smoke-102', async ({ page }) => {
    await page.goto('https://www.adiglobaldistribution.us/');
});
