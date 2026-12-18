import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test('uses the saved language in the lazy-loaded login route', async ({ page }) => {
    await page.goto('http://localhost:4200/auth');
    await page.evaluate(() => localStorage.setItem('appLang', 'bn-IN'));

    const englishRequests: string[] = [];
    page.on('request', request => {
      if (request.url().includes('/assets/i18n/en-US.json')) {
        englishRequests.push(request.url());
      }
    });
    await page.reload();

    await expect(page.locator('h1.page-title')).toHaveText('আপনার অ্যাকাউন্টে সাইন ইন করুন');
    await expect(page.getByText('আপনার ইমেল', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'নিবন্ধন করুন' })).toBeVisible();
    expect(englishRequests).toHaveLength(1);
  });

  test('switches languages and preserves the selection after reload', async ({ page }) => {
    await page.goto('http://localhost:4200/auth');
    await page.locator('[data-bs-toggle="dropdown"]').first().click();
    await page.getByRole('button', { name: 'বাংলা (ভারত) (bn-IN)' }).click();
    await expect(page.locator('h1.page-title')).toHaveText('আপনার অ্যাকাউন্টে সাইন ইন করুন');

    await page.reload();
    await expect(page.locator('h1.page-title')).toHaveText('আপনার অ্যাকাউন্টে সাইন ইন করুন');
    await page.locator('[data-bs-toggle="dropdown"]').first().click();
    await page.getByRole('button', { name: 'English (US) (en-US)' }).click();
    await expect(page.locator('h1.page-title')).toHaveText('Sign in to your account');
  });

  test('has title', async ({ page }) => {
    await page.goto('http://localhost:4200/auth/login');
  
    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/MyApp - Login/);
  });
});