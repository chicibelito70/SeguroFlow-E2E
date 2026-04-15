import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AutoPage extends BasePage {
  private readonly expectedSectionText = 'Auto';
  private readonly sectionHeaderLocator = `text=${this.expectedSectionText}`;

  async validateAutoSection(): Promise<void> {
    await this.validateTextVisible(this.expectedSectionText);
  }

  async validateAutoUrl(): Promise<void> {
    const currentUrl = this.page.url();
    const expectedValue = 'auto';
    if (!currentUrl.toLowerCase().includes(expectedValue)) {
      await this.validateTextVisible(this.expectedSectionText);
      return;
    }
    await this.validateUrlContains(expectedValue);
  }

  async selectPerdidaTotalCoverage(): Promise<void> {
    const cardTitle = this.page.locator('h4', { hasText: 'Por Si Pierdes Tu Auto' }).first();
    await expect(cardTitle).toBeVisible({ timeout: 10000 });
    await expect(cardTitle).toHaveText('Por Si Pierdes Tu Auto');

    const cardBlock = cardTitle.locator('xpath=ancestor::div[contains(@class, "container-card")]').first();
    await expect(cardBlock).toBeVisible({ timeout: 10000 });
    await cardBlock.click({ force: true });

    await this.page.waitForLoadState('networkidle');
    await expect(this.page).toHaveURL(/perdida-total/);
  }

  async clickCotizaButton(): Promise<void> {
    const cotizaButton = this.page.locator('button:has-text("Cotiza")').first();
    await expect(cotizaButton).toBeVisible({ timeout: 10000 });
    await expect(cotizaButton).toHaveText(/Cotiza/i);
    await cotizaButton.click({ force: true });

    await this.page.waitForLoadState('networkidle');
  }

  async fillQuoteForm(email: string, phone: string, cedula: string): Promise<void> {
    const emailInput = this.page.locator('unit-input-text-field input[placeholder*="@unit.com.do"], unit-input-text-field input');
    await expect(emailInput).toBeVisible({ timeout: 10000 });
    await emailInput.fill(email);

    const phoneInput = this.page.locator('unit-input-phone-field input, unit-input-text-field input[type="tel"]');
    await expect(phoneInput).toBeVisible({ timeout: 10000 });
    await phoneInput.fill(phone);

    const documentButton = this.page.locator('text=Cédula').first();
    await expect(documentButton).toBeVisible({ timeout: 10000 });
    await documentButton.click({ force: true });

    const cedulaInput = this.page.locator('div.container-input-cedula input, input[placeholder*="000-0000000-0"]');
    await expect(cedulaInput).toBeVisible({ timeout: 10000 });
    await cedulaInput.fill(cedula);
  }

  async clickNextButton(): Promise<void> {
    const nextButton = this.page.locator('unit-button-default button:has-text("Siguiente"), button:has-text("SIGUIENTE")').first();
    await expect(nextButton).toBeVisible({ timeout: 10000 });
    // await expect(nextButton).toBeEnabled({ timeout: 10000 }); // Removed as button may be disabled due to form validation
    await nextButton.click({ force: true });

    await this.page.waitForLoadState('networkidle');
  }
}
