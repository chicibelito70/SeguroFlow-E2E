import { expect, Locator, Page } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async validateUrlContains(expected: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expected, 'i'));
  }

  async assertButtonVisibleByText(text: string): Promise<void> {
    await expect(this.page.locator(`text=${text}`)).toBeVisible();
  }

  async clickByXPath(xpath: string): Promise<void> {
    const element = this.page.locator(`xpath=${xpath}`);
    await expect(element).toBeVisible();
    await element.click();
  }

  async clickByText(text: string): Promise<void> {
    const element = this.page.locator(`text=${text}`);
    await expect(element).toBeVisible();
    await element.click();
  }

  async validateTextVisible(text: string): Promise<void> {
    await expect(this.page.locator(`text=${text}`)).toBeVisible();
  }

  async clickOptionalByXPath(xpath?: string): Promise<void> {
    if (!xpath) {
      return;
    }
    await this.clickByXPath(xpath);
  }

  async getLocator(locator: string): Promise<Locator> {
    return this.page.locator(locator);
  }
}
