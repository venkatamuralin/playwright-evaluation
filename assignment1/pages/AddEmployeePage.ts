import { Page, Locator, expect } from '@playwright/test';

export class AddEmployeePage {
  private readonly page: Page;
  private readonly pageHeading: Locator;
  private readonly firstNameInput: Locator;
  private readonly middleNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.locator('.orangehrm-main-title');
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.saveButton = page.locator('button[type="submit"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await expect(this.pageHeading).toHaveText('Add Employee');
  }

  async expectFormVisible(): Promise<void> {
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.saveButton).toBeVisible();
  }

  async fillName(firstName: string, middleName: string, lastName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.fill(lastName);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }
}
