import { expect, test } from '@playwright/test';

const url = 'http://localhost:4200/emp/view-employees';

for (const width of [320, 768, 991]) {
  test(`mobile navigation can be opened and dismissed at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(url);

    const toggle = page.getByRole('button', { name: 'Toggle navigation' });
    const sidebar = page.locator('#primary-navigation');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(sidebar).toHaveAttribute('inert', '');

    await toggle.click();
    const close = page.getByRole('button', { name: 'Close navigation' });
    await expect(close).toBeVisible();
    await expect(close).toBeFocused();
    await expect(sidebar).toHaveAttribute('role', 'dialog');
    await expect(sidebar).toHaveAttribute('aria-modal', 'true');
    await expect(page.locator('.layout-main-container')).toHaveAttribute('inert', '');
    await expect(page.locator('body')).toHaveClass(/blocked-scroll/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await close.press('Shift+Tab');
    await expect(sidebar.getByRole('link').last()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await close.click();
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(sidebar).toHaveAttribute('inert', '');
    await expect(page.locator('body')).not.toHaveClass(/blocked-scroll/);

    await toggle.click();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    await page.locator('.layout-mask').click({ position: { x: width - 5, y: 100 } });
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
}

test('mobile navigation closes on selection and on crossing the desktop breakpoint', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(url);
  const toggle = page.getByRole('button', { name: 'Toggle navigation' });

  await toggle.click();
  await page.getByRole('link', { name: 'Manage Employees' }).click();
  await expect(page).toHaveURL(/\/emp\/manage/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await toggle.click();
  await page.setViewportSize({ width: 992, height: 800 });
  await expect(page.locator('body')).not.toHaveClass(/blocked-scroll/);
  await expect(page.locator('#primary-navigation')).not.toHaveAttribute('inert', '');
  await page.setViewportSize({ width: 375, height: 800 });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#primary-navigation')).toHaveAttribute('inert', '');
});

for (const width of [992, 1440]) {
  test(`desktop sidebar toggles without trapping focus at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(url);
    const toggle = page.getByRole('button', { name: 'Toggle navigation' });
    const sidebar = page.locator('#primary-navigation');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: 'Close navigation' })).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(sidebar).toHaveAttribute('inert', '');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(sidebar).not.toHaveAttribute('inert', '');
    await expect(page.locator('.layout-main-container')).not.toHaveAttribute('inert', '');
  });
}
