import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

const VALID_USERNAME: string = 'Admin';
const VALID_PASSWORD: string = 'admin123';

test.describe('OrangeHRM - Login', () => {
  test('successful login lands on the dashboard @smoke', async ({ page }) => {
    const loginPage: LoginPage = new LoginPage(page);
    const dashboardPage: DashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);

    await expect(page).toHaveURL(/.*\/dashboard\/index/);
    await dashboardPage.expectLoaded();
  });

  test('failed login with wrong password shows an error', async ({ page }) => {
    const loginPage: LoginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USERNAME, 'wrong-password');

    const error: string = await loginPage.getErrorMessage();
    expect(error).toBe('Invalid credentials');
  });
});
