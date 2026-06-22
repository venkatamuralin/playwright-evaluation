import { Page, Locator, expect } from '@playwright/test';

export class EmployeeListPage {
  private readonly page: Page;
  private readonly pageHeading: Locator;
  private readonly employeeNameInput: Locator;
  private readonly searchButton: Locator;
  private readonly resetButton: Locator;
  private readonly tableRows: Locator;
  private readonly spinner: Locator;

  private static readonly FIRST_NAME_CELL_INDEX: number = 2;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.locator('.oxd-topbar-header-breadcrumb h6');
    this.employeeNameInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.searchButton = page.locator('button[type="submit"]');
    this.resetButton = page.locator('button[type="reset"]');
    this.tableRows = page.locator('.oxd-table-body .oxd-table-card');
    this.spinner = page.locator('.oxd-loading-spinner');
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await expect(this.pageHeading).toHaveText('PIM');
    await this.waitForTableLoaded();
  }

  private async waitForTableLoaded(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await expect(this.spinner).toHaveCount(0);
  }

  async getFirstEmployeeName(): Promise<string> {
    await expect(this.tableRows.first()).toBeVisible();
    const cell: Locator = this.tableRows
      .first()
      .locator('.oxd-table-cell')
      .nth(EmployeeListPage.FIRST_NAME_CELL_INDEX);
    const text: string | null = await cell.textContent();
    return (text ?? '').trim();
  }

  async searchEmployee(name: string): Promise<void> {
    await this.employeeNameInput.click();
    await this.employeeNameInput.fill('');
    await this.employeeNameInput.pressSequentially(name, { delay: 100 });
    await this.page.waitForTimeout(1500);
    await this.searchButton.click();
    await this.waitForTableLoaded();
  }

  async getResultCount(): Promise<number> {
    return this.tableRows.count();
  }

  async getAllEmployeeNames(): Promise<string[]> {
    const names: string[] = [];
    const count: number = await this.tableRows.count();
    for (let i = 0; i < count; i++) {
      const cell: Locator = this.tableRows
        .nth(i)
        .locator('.oxd-table-cell')
        .nth(EmployeeListPage.FIRST_NAME_CELL_INDEX);
      const text: string | null = await cell.textContent();
      names.push((text ?? '').trim());
    }
    return names;
  }
}
