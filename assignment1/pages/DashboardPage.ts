import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  private readonly page: Page;
  private readonly headerTitle: Locator;
  private readonly pimMenuItem: Locator;
  private readonly userDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerTitle = page.locator('.oxd-topbar-header-breadcrumb h6');
    this.pimMenuItem = page.locator('.oxd-main-menu a', { hasText: 'PIM' });
    this.userDropdown = page.locator('.oxd-userdropdown-name');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/dashboard\/index/);
    await expect(this.headerTitle).toHaveText('Dashboard');
  }

  async getHeaderTitle(): Promise<string> {
    const text: string | null = await this.headerTitle.textContent();
    return (text ?? '').trim();
  }

  async openPim(): Promise<void> {
    await this.pimMenuItem.click();
    await expect(this.page).toHaveURL(/.*\/pim\//);
  }

  async isLoggedIn(): Promise<boolean> {
    return this.userDropdown.isVisible();
  }
}
