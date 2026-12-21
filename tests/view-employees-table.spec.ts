import { expect, test } from '@playwright/test';

const employees = [
  {
    id: '1', user_full_name: 'Zoe Example', user_email: 'zoe.long.address@example.test',
    user_account_id: 'EMP-002', designation_name: 'Developer', department_name: 'Engineering',
    base_work_location_name: 'London', user_phone: '123456'
  },
  {
    id: '2', user_full_name: 'Alex Example', user_email: 'alex@example.test',
    user_account_id: 'EMP-001', designation_name: 'Analyst', department_name: 'Accounts',
    base_work_location_name: 'Paris', user_phone: '654321'
  }
];

test('renders, sorts and pages employee records', async ({ page }) => {
  await page.route('**/user/getEmp**', route => {
    const requestUrl = new URL(route.request().url());
    const secondPage = requestUrl.searchParams.get('page') === '1';
    return route.fulfill({
      json: { data: { num_rows: 12, data_rows: secondPage ? [employees[1]] : employees } }
    });
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:4200/emp/view-employees');

  const table = page.locator('app-data-table table');
  await expect(table.getByRole('columnheader')).toHaveText([
    'Name', 'Email', 'Emp ID', 'Designation', 'Department', 'Work Loc.', 'Phone'
  ]);
  const rows = table.locator('tbody tr');
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText('Zoe Example');
  await expect(rows.first()).toContainText('EMP-002');
  await expect(rows.first()).toContainText('Engineering');
  await expect(rows.first()).toContainText('London');
  await expect(rows.first()).toContainText('123456');
  await expect(rows.first().locator('td').nth(1)).toHaveText('zoe.long.address@exa...');
  await rows.first().locator('td').nth(1).hover();
  await expect(page.getByRole('tooltip')).toHaveText('zoe.long.address@example.test');

  await table.getByRole('columnheader', { name: 'Emp ID' }).click();
  await expect(rows.first()).toContainText('Alex Example');

  const nextRequest = page.waitForRequest(request =>
    request.url().includes('/user/getEmp') && new URL(request.url()).searchParams.get('page') === '1'
  );
  await page.getByRole('button', { name: 'Next Page' }).click();
  expect(new URL((await nextRequest).url()).searchParams.get('perPage')).toBe('10');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Alex Example');
  await expect(page.getByText('Showing 11 to 12 of 12 entries')).toBeVisible();

  await page.locator('app-pagination').getByRole('combobox').click();
  for (const option of ['10', '20', '30', '50', '100', '150', '200']) {
    await expect(page.getByRole('option', { name: option, exact: true })).toBeVisible();
  }
  const sizeRequest = page.waitForRequest(request =>
    request.url().includes('/user/getEmp') && new URL(request.url()).searchParams.get('perPage') === '20'
  );
  await page.getByRole('option', { name: '20', exact: true }).click();
  expect(new URL((await sizeRequest).url()).searchParams.get('page')).toBe('0');
});

test('keeps the employee table within a narrow viewport', async ({ page }) => {
  await page.route('**/user/getEmp**', route => route.fulfill({
    json: { data: { num_rows: employees.length, data_rows: employees } }
  }));
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('http://localhost:4200/emp/view-employees');
  await expect(page.getByText('Zoe Example')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('shows the existing empty message', async ({ page }) => {
  await page.route('**/user/getEmp**', route => route.fulfill({
    json: { data: { num_rows: 0, data_rows: [] } }
  }));
  await page.goto('http://localhost:4200/emp/view-employees');
  await expect(page.locator('app-data-table')).toContainText('No records found.');
});
