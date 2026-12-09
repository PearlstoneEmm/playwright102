import { Page, Locator, expect } from '@playwright/test';
import { InputFormData } from '../testdata/inputFormData';

export class InputFormPage {
  readonly page: Page;
  readonly inputFormSubmitLink: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly companyInput: Locator;
  readonly websiteInput: Locator;
  readonly countrySelect: Locator;
  readonly cityInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly stateInput: Locator;
  readonly zipInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inputFormSubmitLink = page.getByRole('link', { name: 'Input Form Submit' });
    this.nameInput = page.getByPlaceholder('Name', { exact: true });
    this.emailInput = page.getByPlaceholder('Email', { exact: true });
    this.passwordInput = page.getByPlaceholder('Password', { exact: true });
    this.companyInput = page.getByPlaceholder('Company', { exact: true });
    this.websiteInput = page.getByPlaceholder('Website', { exact: true });
    this.countrySelect = page.locator('select[name="country"]');
    this.cityInput = page.getByPlaceholder('City', { exact: true });
    this.address1Input = page.getByPlaceholder('Address 1', { exact: true });
    this.address2Input = page.getByPlaceholder('Address 2', { exact: true });
    this.stateInput = page.getByPlaceholder('State', { exact: true });
    this.zipInput = page.getByPlaceholder('Zip code', { exact: true });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
  }

  async gotoPlayground(): Promise<void> {
    await this.page.goto('https://www.testmuai.com/selenium-playground/');
  }

  async openInputFormSubmit(): Promise<void> {
    await this.inputFormSubmitLink.click();
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  // Required-field errors are native browser validation bubbles, not DOM text,
  // so read the message from the field's validationMessage property.
  async expectRequiredMessageOn(field: Locator, expected: string): Promise<void> {
    await expect
      .poll(() => field.evaluate((el: HTMLInputElement) => el.validationMessage))
      .toBe(expected);
  }

  async fillForm(data: InputFormData): Promise<void> {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website);
    await this.countrySelect.selectOption({ label: data.country });
    await this.cityInput.fill(data.city);
    await this.address1Input.fill(data.address1);
    await this.address2Input.fill(data.address2);
    await this.stateInput.fill(data.state);
    await this.zipInput.fill(data.zip);
  }

  async expectSuccessMessage(expected: string): Promise<void> {
    await expect(this.page.getByText(expected)).toBeVisible();
  }
}
