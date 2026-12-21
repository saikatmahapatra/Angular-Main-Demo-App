import { expect, test } from '@playwright/test';

const row = {
  id: '1', user_id: '7', user_full_name: 'Example Employee',
  cl: 2, sl: 0, pl: '0', ol: null, co: 3,
  leave_balance_bulk_updated_on: '2026-03-05T13:45:00'
};

test('renders leave balances and retains server-side pagination', async ({ page }) => {
  await page.route('**/user/userData**', route => {
    const requestUrl = new URL(route.request().url());
    const rows = requestUrl.searchParams.get('page') === '1'
      ? [{ ...row, id: '2', user_full_name: 'Next Employee' }]
      : [row];
    return route.fulfill({ json: { data: { num_rows: 101, data_rows: rows } } });
  });
  await page.goto('http://localhost:4200/leave/balance');

  const table = page.locator('app-table table');
  await expect(table.getByRole('columnheader')).toHaveText([
    'Active Employee Name', 'CL', 'SL', 'PL', 'OL', 'CO', 'Bulk Updated On', 'Actions'
  ]);
  const cells = table.locator('tbody tr').first().locator('td');
  await expect(cells).toHaveCount(8);
  await expect(cells.nth(0)).toHaveText('Example Employee');
  await expect(cells.nth(1)).toHaveText('2');
  await expect(cells.nth(2)).toHaveText('--');
  await expect(cells.nth(3)).toHaveText('0');
  await expect(cells.nth(4)).toHaveText('--');
  await expect(cells.nth(5)).toHaveText('3');
  await expect(cells.nth(6)).toHaveText('05/03/2026 1:45:00 PM');
  await expect(page.getByRole('button', { name: 'Download Template' })).toBeEnabled();

  const nextRequest = page.waitForRequest(request =>
    request.url().includes('/user/userData') && new URL(request.url()).searchParams.get('page') === '1'
  );
  await page.getByRole('button', { name: 'Next Page' }).click();
  expect(new URL((await nextRequest).url()).searchParams.get('perPage')).toBe('100');
  await expect(table.locator('tbody tr').first()).toContainText('Next Employee');
});

test('opens the selected employee and reports a missing employee ID', async ({ page }) => {
  await page.route('**/user/userData**', route => route.fulfill({
    json: { data: { num_rows: 2, data_rows: [row, { ...row, id: '2', user_id: null }] } }
  }));
  await page.goto('http://localhost:4200/leave/balance');
  const actions = page.locator('app-table tbody button');
  await expect(actions).toHaveCount(2);
  await actions.nth(1).click();
  await expect(page.getByText('Cannot open this employee because the employee ID is missing.')).toBeVisible();
  await expect(page).toHaveURL(/\/leave\/balance$/);
  await actions.first().click();
  await expect(page).toHaveURL(/\/emp\/edit\/7$/);
});

test('shows the existing empty message', async ({ page }) => {
  await page.route('**/user/userData**', route => route.fulfill({
    json: { data: { num_rows: 0, data_rows: [] } }
  }));
  await page.goto('http://localhost:4200/leave/balance');
  await expect(page.locator('app-table')).toContainText('No records found.');
});
