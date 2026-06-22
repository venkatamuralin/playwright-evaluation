import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';

const VALID_USERNAME: string = 'Admin';
const VALID_PASSWORD: string = 'admin123';

test.describe('OrangeHRM - Employee (PIM)', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage: LoginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    const dashboardPage: DashboardPage = new DashboardPage(page);
    await dashboardPage.expectLoaded();
  });

  test('search an employee and collect all result names', async ({ page }) => {
    const employeeListPage: EmployeeListPage = new EmployeeListPage(page);
    await employeeListPage.goto();

    // Pull a real name from the live demo data so the search always matches.
    const knownName: string = await employeeListPage.getFirstEmployeeName();
    expect(knownName.length).toBeGreaterThan(0);

    // Search using pressSequentially() on the autocomplete field.
    await employeeListPage.searchEmployee(knownName);

    // Assert we got search results.
    const resultCount: number = await employeeListPage.getResultCount();
    expect(resultCount).toBeGreaterThan(0);

    // Iterate all rows, collect names into a typed string array.
    const names: string[] = await employeeListPage.getAllEmployeeNames();
    expect(names.length).toBe(resultCount);

    // Assert no collected name is empty.
    for (const name of names) {
      expect(name).not.toBe('');
    }
  });

  test('navigate to Add Employee and verify the form renders', async ({ page }) => {
    const dashboardPage: DashboardPage = new DashboardPage(page);
    await dashboardPage.openPim();

    const addEmployeePage: AddEmployeePage = new AddEmployeePage(page);
    await addEmployeePage.goto();
    await addEmployeePage.expectFormVisible();
  });
});
