import { expect, test } from '@playwright/test';

const reportees = [
  { id: '1', user_full_name: 'Zoe Example', user_email: 'zoe@example.test', user_phone: '123456', designation_name: 'Engineer' },
  { id: '2', user_full_name: 'Alex Example', user_email: 'alex@example.test', user_phone: '654321', designation_name: 'Analyst' }
];

test('renders, sorts and pages reportees', async ({ page }) => {
  await page.route('**/user/getReportees**', route => {
    const requestUrl = new URL(route.request().url());
    const rows = requestUrl.searchParams.get('page') === '1' ? [reportees[1]] : reportees;
    return route.fulfill({ json: { data: { num_rows: 12, data_rows: rows } } });
  });
  await page.goto('http://localhost:4200/emp/view-reportees');

  const table = page.locator('app-table table');
  await expect(table.getByRole('columnheader')).toHaveText(['Name', 'Email', 'Phone', 'Designation']);
  const rows = table.locator('tbody tr');
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText('Zoe Example');
  await expect(rows.first()).toContainText('zoe@example.test');
  await expect(rows.first()).toContainText('123456');
  await expect(rows.first()).toContainText('Engineer');

  await table.getByRole('columnheader', { name: 'Name' }).click();
  await expect(rows.first()).toContainText('Alex Example');

  const nextRequest = page.waitForRequest(request =>
    request.url().includes('/user/getReportees') && new URL(request.url()).searchParams.get('page') === '1'
  );
  await page.getByRole('button', { name: 'Next Page' }).click();
  expect(new URL((await nextRequest).url()).searchParams.get('perPage')).toBe('10');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Alex Example');
  await expect(page.getByText('Showing 11 to 12 of 12 entries')).toBeVisible();
});

test('shows the existing empty message', async ({ page }) => {
  await page.route('**/user/getReportees**', route => route.fulfill({
    json: { data: { num_rows: 0, data_rows: [] } }
  }));
  await page.goto('http://localhost:4200/emp/view-reportees');
  await expect(page.locator('app-table')).toContainText('No records found.');
});
