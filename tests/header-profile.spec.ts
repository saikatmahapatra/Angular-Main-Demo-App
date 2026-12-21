import { expect, test } from '@playwright/test';

for (const width of [320, 1440]) {
  test(`profile menu supports keyboard and outside dismissal at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('http://localhost:4200/emp/view-employees');

    const profile = page.getByRole('button', { name: 'Profile', exact: true });
    const notifications = page.getByRole('button', { name: 'Notifications' });
    await expect(profile).toHaveAttribute('aria-expanded', 'false');
    await profile.focus();
    await page.keyboard.press('Enter');
    const menu = page.locator('#header-profile');
    await expect(profile).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link')).toHaveText(['My Profile', 'Change Password', 'Logout']);
    await expect(menu.getByRole('link', { name: 'My Profile' })).toHaveAttribute('href', '/emp/my-profile');
    await expect(menu.getByRole('link', { name: 'Change Password' })).toHaveAttribute('href', '/emp/change-password');
    await expect(menu.getByRole('link', { name: 'Logout' })).toHaveAttribute('href', '/auth/logout');
    const box = await menu.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }

    await page.keyboard.press('Tab');
    await expect(menu.getByRole('link', { name: 'My Profile' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(profile).toBeFocused();
    await expect(menu).toBeHidden();

    await profile.click();
    await notifications.click();
    await expect(menu).toBeHidden();
    await expect(notifications).toHaveAttribute('aria-expanded', 'true');
    await profile.click();
    await expect(notifications).toHaveAttribute('aria-expanded', 'false');
    await page.mouse.click(5, 400);
    await expect(menu).toBeHidden();

    await profile.click();
    await menu.getByRole('link', { name: 'Logout' }).focus();
    await page.keyboard.press('Tab');
    await expect(menu).toBeHidden();
  });
}

test('profile option navigates and closes the dropdown', async ({ page }) => {
  await page.route('**/user/userDetails**', route => route.fulfill({
    json: { status: 'success', data: { user: [], address: [], workExp: [], payrollInfo: [], education: [], econtact: [], userGovtIds: [], approvers: [] } }
  }));
  await page.goto('http://localhost:4200/emp/view-employees');
  await page.getByRole('button', { name: 'Profile', exact: true }).click();
  await page.locator('#header-profile').getByRole('link', { name: 'Change Password' }).click();
  await expect(page).toHaveURL(/\/emp\/change-password$/);
  await expect(page.locator('#header-profile')).toBeHidden();
});
