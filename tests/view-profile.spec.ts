import { expect, test } from '@playwright/test';

const longEmail = `${'employee'.repeat(12)}@example.test`;
const profileData = {
  user: [{
    id: '42',
    user_full_name: 'Example Employee',
    user_email: longEmail,
    user_status: 'Y',
    designation_name: 'Engineer',
    user_doj: '2020-01-01',
    user_dob: '1990-01-01'
  }],
  address: [],
  workExp: [],
  payrollInfo: [],
  education: [],
  econtact: [],
  userGovtIds: [],
  approvers: [],
  selfAccount: true,
  leaveBalance: { data_rows: [] }
};

test.beforeEach(async ({ page }) => {
  await page.route('**/user/userDetails**', route => route.fulfill({
    json: {
      status: 'success',
      data: profileData
    }
  }));
});

for (const [label, path] of [
  ['employee profile', '/emp/view-emp-profile/42'],
  ['my profile', '/emp/my-profile']
]) {
  for (const width of [320, 768, 1440]) {
  test(`keeps ${label} readable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`http://localhost:4200${path}`);

    await expect(page.getByRole('heading', { name: 'Example Employee' })).toBeVisible();
    await expect(page.getByRole('link', { name: longEmail })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Edit', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Account Information' })).toBeVisible();
    if (path === '/emp/my-profile') {
      await expect(page.getByRole('link', { name: 'Add New Address' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Add Qualification' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Add or Change Approvers' })).toBeVisible();
    }

    const profile = page.locator('.profile-page');
    expect(await profile.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);

    const address = await page.getByRole('heading', { name: 'Address', exact: true }).locator('..').boundingBox();
    const education = await page.getByRole('heading', { name: 'Highest Qualification' }).locator('..').boundingBox();
    expect(address).not.toBeNull();
    expect(education).not.toBeNull();
    if (address && education) {
      if (width < 1200) {
        expect(education.y).toBeGreaterThanOrEqual(address.y + address.height);
      } else {
        expect(education.x).toBeGreaterThan(address.x);
       }
    }

    test('profile record buttons retain their edit and delete actions', async ({ page }) => {
       await page.route('**/user/userDetails**', route => route.fulfill({
         json: {
           status: 'success',
           data: {
             ...profileData,
             address: [{ id: '123', address_type: 'P', address: 'Example address' }],
             education: [{ id: '234', degree_name: 'Example degree' }],
             workExp: [{ id: '345', designation_name: 'Example role' }],
             payrollInfo: [{ id: '456', bank_name: 'Example bank' }],
             econtact: [{ id: '567', contact_person_name: 'Example contact' }]
           }
         }
       }));
       await page.route('**/address/deleteAddress**', route => route.fulfill({ json: { message: 'Deleted' } }));
       await page.route('**/address/getAddress**', route => route.fulfill({
         json: { data: { address: [{ id: '123', address_type: 'P', address: 'Example address' }] } }
       }));
       await page.route('**/user/userFormData**', route => route.fulfill({
         json: { data: { states: [], cities: [] } }
       }));
       await page.goto('http://localhost:4200/emp/my-profile');

       for (const name of [
         'Edit address', 'Delete address', 'Edit qualification', 'Delete qualification',
         'Edit work experience', 'Delete work experience', 'Edit payroll information',
         'Delete payroll information', 'Edit emergency contact', 'Delete emergency contact'
       ]) {
         await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
       }

       const deletion = page.waitForRequest(request =>
         request.method() === 'DELETE' && request.url().includes('/address/deleteAddress')
       );
       await page.getByRole('button', { name: 'Delete address', exact: true }).click();
       expect(new URL((await deletion).url()).searchParams.get('id')).toBe('123');

       await page.getByRole('button', { name: 'Edit address', exact: true }).click();
       await expect(page).toHaveURL(/\/emp\/edit-address\/123$/);
    });
  });
 }
}
